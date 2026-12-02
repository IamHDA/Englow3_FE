import express from "express";
import http, { type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it, vi } from "vitest";

import { flashcardImportRoute } from "./flashcardImportRoute.js";

let server: Server | undefined;
const BACKEND = "http://localhost:8080";

function start(): Promise<string> {
  const app = express();
  app.use("/rest", flashcardImportRoute());

  return new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server!.address() as AddressInfo;
      resolve(`http://127.0.0.1:${port}`);
    });
  });
}

function call(
  base: string,
  path: string,
  options: { token?: string; body?: unknown; rawBody?: string } = {},
): Promise<{
  status: number;
  body: string;
  headers: http.IncomingHttpHeaders;
}> {
  const url = new URL(`${base}/rest${path}`);

  return new Promise((resolve, reject) => {
    const request = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname,
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(options.token ? { authorization: options.token } : {}),
        },
      },
      (response) => {
        let body = "";
        response.on("data", (chunk) => (body += chunk));
        response.on("end", () =>
          resolve({
            status: response.statusCode ?? 0,
            body,
            headers: response.headers,
          }),
        );
      },
    );
    request.on("error", reject);
    request.end(
      options.rawBody ??
        (options.body === undefined ? "{}" : JSON.stringify(options.body)),
    );
  });
}

afterEach(() => {
  server?.close();
  server = undefined;
  vi.restoreAllMocks();
});

describe("personal flashcard import REST routes", () => {
  it("requires a bearer token before contacting the backend", async () => {
    const fetcher = vi.spyOn(globalThis, "fetch");
    const base = await start();

    const response = await call(base, "/flashcards/my-sets", {
      body: { name: "Imported", topic: "English", visibility: "PRIVATE" },
    });

    expect(response.status).toBe(401);
    expect(JSON.parse(response.body)).toEqual({ code: "UNAUTHENTICATED" });
    expect(response.headers["cache-control"]).toBe("no-store");
    expect(response.headers["x-request-id"]).toMatch(/^[0-9a-f-]{36}$/);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("forwards a valid import larger than GraphQL's 128 KiB cap as JSON", async () => {
    const fetcher = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        Response.json({ id: "set-id", cards: [] }, { status: 201 }),
      );
    const base = await start();
    const body = {
      name: "Imported words",
      topic: "English",
      visibility: "PRIVATE",
      cards: Array.from({ length: 100 }, (_, index) => ({
        lemma: `term-${index}`,
        definitionVi: "a".repeat(1500),
      })),
    };

    expect(JSON.stringify(body).length).toBeGreaterThan(128 * 1024);
    const response = await call(base, "/flashcards/my-sets", {
      token: "Bearer learner-token",
      body,
    });

    expect(response.status).toBe(201);
    expect(response.headers["cache-control"]).toBe("no-store");
    const [url, init] = fetcher.mock.calls[0];
    expect(url).toBe(`${BACKEND}/api/flashcards/my-sets`);
    expect(init?.method).toBe("POST");
    expect((init?.headers as Record<string, string>).authorization).toBe(
      "Bearer learner-token",
    );
    expect(JSON.parse(init?.body as string)).toEqual(body);
  });

  it("forwards the bulk append path, request id, and backend result unchanged", async () => {
    const result = { setId: "set-id", importedCount: 1, skippedCount: 0 };
    const fetcher = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(Response.json(result, { status: 201 }));
    const base = await start();
    const id = "00000000-0000-0000-0000-000000000001";
    const body = {
      cards: [{ lemma: "hello", definitionVi: "xin chào" }],
      duplicatePolicy: "KEEP",
    };

    const response = await call(
      base,
      `/flashcards/my-sets/${id}/cards/import`,
      { token: "Bearer learner-token", body },
    );

    expect(response.status).toBe(201);
    expect(JSON.parse(response.body)).toEqual(result);
    const [url, init] = fetcher.mock.calls[0];
    expect(url).toBe(`${BACKEND}/api/flashcards/my-sets/${id}/cards/import`);
    expect((init?.headers as Record<string, string>).authorization).toBe(
      "Bearer learner-token",
    );
    expect((init?.headers as Record<string, string>)["x-request-id"]).toMatch(
      /^[0-9a-f-]{36}$/,
    );
    expect(response.headers["x-request-id"]).toBe(
      (init?.headers as Record<string, string>)["x-request-id"],
    );
    expect(JSON.parse(init?.body as string)).toEqual(body);
  });

  it("preserves the backend's owner-only 404 and validation response", async () => {
    const body = '{"code":"FLASHCARD_SET_NOT_FOUND"}';
    const fetcher = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(body, { status: 404 }));
    const base = await start();

    const response = await call(
      base,
      "/flashcards/my-sets/00000000-0000-0000-0000-000000000099/cards/import",
      {
        token: "Bearer learner-token",
        body: { cards: [{ lemma: "hello", definitionVi: "xin chào" }] },
      },
    );

    expect(response.status).toBe(404);
    expect(response.body).toBe(body);
    expect(fetcher).toHaveBeenCalledOnce();
  });

  it("rejects malformed JSON and bodies over the scoped 4 MiB limit", async () => {
    const fetcher = vi.spyOn(globalThis, "fetch");
    const base = await start();

    const unauthenticatedMalformed = await call(base, "/flashcards/my-sets", {
      rawBody: "{",
    });
    expect(unauthenticatedMalformed.status).toBe(401);

    const unauthenticatedOversized = await call(base, "/flashcards/my-sets", {
      rawBody: `{"name":"${"a".repeat(4 * 1024 * 1024)}"}`,
    });
    expect(unauthenticatedOversized.status).toBe(401);

    const malformed = await call(base, "/flashcards/my-sets", {
      token: "Bearer learner-token",
      rawBody: "{",
    });
    expect(malformed.status).toBe(400);
    expect(JSON.parse(malformed.body)).toEqual({ code: "INVALID_REQUEST" });

    const oversized = await call(base, "/flashcards/my-sets", {
      token: "Bearer learner-token",
      rawBody: `{"name":"${"a".repeat(4 * 1024 * 1024)}"}`,
    });
    expect(oversized.status).toBe(413);
    expect(JSON.parse(oversized.body)).toEqual({ code: "REQUEST_TOO_LARGE" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("redacts backend 5xx details and reports an unreachable backend safely", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const base = await start();
    const fetcher = vi.spyOn(globalThis, "fetch");

    fetcher.mockResolvedValueOnce(
      new Response('{"message":"internal exception","traceId":"trace-1"}', {
        status: 500,
      }),
    );
    const failure = await call(base, "/flashcards/my-sets", {
      token: "Bearer learner-token",
      body: { name: "Imported", topic: "English", visibility: "PRIVATE" },
    });
    expect(failure.status).toBe(500);
    expect(failure.body).not.toContain("internal exception");
    expect(JSON.parse(failure.body)).toEqual({
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred",
      traceId: "trace-1",
    });

    fetcher.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const unreachable = await call(base, "/flashcards/my-sets", {
      token: "Bearer learner-token",
      body: { name: "Imported", topic: "English", visibility: "PRIVATE" },
    });
    expect(unreachable.status).toBe(502);
    expect(JSON.parse(unreachable.body)).toEqual({
      code: "BACKEND_UNREACHABLE",
      message: "Could not reach the backend service",
    });
    expect(logged).toHaveBeenCalledTimes(2);
  });
});
