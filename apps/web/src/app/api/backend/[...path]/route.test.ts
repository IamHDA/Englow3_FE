// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CSRF_HEADER, CSRF_VALUE } from "@/lib/security/csrf";

// Read when the route module loads, so they are set before it does. The
// trailing slash is deliberate: the route must not double it.
vi.hoisted(() => {
  process.env.BACKEND_URL = "http://backend.test:8080/";
  process.env.RATE_LIMIT_MAX = "30";
});

const getSession = vi.fn();
const signOut = vi.fn();
const rememberSessionPreference = vi.fn();
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: async () => ({
    auth: { getSession: () => getSession(), signOut },
  }),
  rememberSessionPreference: (...args: unknown[]) =>
    rememberSessionPreference(...args),
}));

import { DELETE, GET, POST, PUT } from "./route";

const fetchMock = vi.fn();
const UUID = "123e4567-e89b-12d3-a456-426614174000";
const HANDLERS = { GET, POST, PUT, DELETE };
let caller = 0;

function call(
  method: keyof typeof HANDLERS,
  path: string,
  {
    headers = {},
    body,
    search = "",
    signal,
  }: {
    headers?: Record<string, string>;
    body?: BodyInit;
    search?: string;
    signal?: AbortSignal;
  } = {},
) {
  const request = new Request(
    `https://englow.example/api/backend/${path}${search}`,
    {
      method,
      headers: {
        host: "englow.example",
        // A fresh caller per request, so one test's calls never use up
        // another's allowance.
        "x-forwarded-for": `10.0.${Math.floor(caller / 250)}.${caller++ % 250}`,
        [CSRF_HEADER]: CSRF_VALUE,
        ...(typeof body === "string"
          ? { "content-type": "application/json" }
          : {}),
        ...headers,
      },
      body,
      signal,
      // A request whose body is a stream says it will not be replayed.
      ...(body instanceof ReadableStream ? { duplex: "half" } : {}),
    } as RequestInit,
  );
  return HANDLERS[method](request, {
    params: Promise.resolve({ path: path.split("/") }),
  });
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock
    .mockReset()
    .mockImplementation(async () => Response.json({ ok: true }));
  getSession.mockReset().mockResolvedValue({
    data: { session: { access_token: "the-token" } },
  });
  signOut.mockReset().mockResolvedValue({ error: null });
  rememberSessionPreference.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("/api/backend/[...path]", () => {
  it("passes a read on to Spring with the signed-in user's token", async () => {
    fetchMock.mockResolvedValue(Response.json({ completed: true }));

    const response = await call("GET", "api/user/me/tour");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ completed: true });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://backend.test:8080/api/user/me/tour");
    expect(init.method).toBe("GET");
    expect(init.headers.authorization).toBe("Bearer the-token");
  });

  it.each([
    ["GET", `api/flashcards/sets/${UUID}`, ""],
    ["GET", "api/dictation/lessons", "?page=2&size=20"],
    ["GET", "api/tutor/data", "?kind=MESSAGES&page=2"],
    ["POST", "api/admin/dictation/import/validate", ""],
    ["PUT", `api/admin/exams/${UUID}`, ""],
    ["DELETE", `api/tutor/recordings/${UUID}`, ""],
    [
      "GET",
      `api/tutor/conversations/${UUID}/messages/${UUID}/events`,
      "?cursor=abc",
    ],
  ] as const)(
    "passes %s %s%s on unchanged, path and query alike",
    async (method, path, search) => {
      const response = await call(method, path, {
        search,
        body: method === "POST" || method === "PUT" ? "{}" : undefined,
      });

      expect(response.status).toBe(200);
      const [url, init] = fetchMock.mock.calls[0];
      expect(url).toBe(`http://backend.test:8080/${path}${search}`);
      expect(init.method).toBe(method);
      expect(init.headers.authorization).toBe("Bearer the-token");
    },
  );

  it("passes a JSON body on with its content type", async () => {
    await call("POST", "api/user/me/erase", {
      body: '{"confirmEmail":"a@example.com"}',
    });

    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers["content-type"]).toBe("application/json");
    expect(await new Response(init.body).text()).toBe(
      '{"confirmEmail":"a@example.com"}',
    );
  });

  it("streams a multipart upload on untouched, boundary included", async () => {
    const form = new FormData();
    form.append(
      "file",
      new Blob(["RIFF....WAVE"], { type: "audio/wav" }),
      "a.wav",
    );
    form.append("kind", "SPEAKING");
    const encoded = new Response(form);
    const contentType = encoded.headers.get("content-type")!;
    const bytes = new Uint8Array(await encoded.arrayBuffer());

    await call("POST", "api/tutor/recordings", {
      body: bytes,
      headers: { "content-type": contentType },
    });

    const [, init] = fetchMock.mock.calls[0];
    expect(contentType).toMatch(/^multipart\/form-data; boundary=/);
    expect(init.headers["content-type"]).toBe(contentType);
    // Handed on as the stream it arrived as, which must say it is not replayed.
    expect(init.body).toBeInstanceOf(ReadableStream);
    expect(init.duplex).toBe("half");
    expect(new Uint8Array(await new Response(init.body).arrayBuffer())).toEqual(
      bytes,
    );
  });

  it("streams the answer back as it arrives instead of waiting for all of it", async () => {
    const encoder = new TextEncoder();
    let releaseSecond!: () => void;
    const secondMayCome = new Promise<void>((resolve) => {
      releaseSecond = resolve;
    });
    fetchMock.mockResolvedValue(
      new Response(
        new ReadableStream({
          async start(controller) {
            controller.enqueue(encoder.encode("data: one\n\n"));
            await secondMayCome;
            controller.enqueue(encoder.encode("data: two\n\n"));
            controller.close();
          },
        }),
        { headers: { "content-type": "text/event-stream" } },
      ),
    );

    const response = await call(
      "GET",
      `api/tutor/conversations/${UUID}/messages/${UUID}/events`,
    );

    expect(response.headers.get("content-type")).toBe("text/event-stream");
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    // The first event is readable while the upstream has not sent the second.
    expect(decoder.decode((await reader.read()).value)).toBe("data: one\n\n");
    releaseSecond();
    expect(decoder.decode((await reader.read()).value)).toBe("data: two\n\n");
    expect((await reader.read()).done).toBe(true);
  });

  it.each([
    [201, "application/json", '{"id":"1"}'],
    [204, undefined, null],
    [
      400,
      "application/json",
      '{"code":"VALIDATION_FAILED","fieldErrors":{"name":"required"}}',
    ],
    [409, "application/json", '{"code":"CONFLICT"}'],
    [200, "text/csv; charset=utf-8", "a,b\n1,2\n"],
    [200, "application/octet-stream", "bytes"],
  ])(
    "hands back status %i, content type %s and the body as Spring sent them",
    async (status, contentType, body) => {
      fetchMock.mockResolvedValue(
        new Response(body, {
          status,
          headers: contentType ? { "content-type": contentType } : {},
        }),
      );

      const response = await call("GET", "api/user/me/export");

      expect(response.status).toBe(status);
      if (contentType)
        expect(response.headers.get("content-type")).toBe(contentType);
      expect(response.body === null ? null : await response.text()).toBe(body);
    },
  );

  it("keeps what Spring sets for its own use off this origin", async () => {
    fetchMock.mockResolvedValue(
      new Response("{}", {
        headers: {
          "content-type": "application/json",
          "set-cookie": "JSESSIONID=abc; Path=/",
          "access-control-allow-origin": "*",
          "x-request-id": "spring-request",
        },
      }),
    );

    const response = await call("GET", "api/user/me/tour");

    expect(response.headers.get("set-cookie")).toBeNull();
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-request-id")).toBe("spring-request");
  });

  it("hands on how to save a download and when to try again, and nothing else of Spring's", async () => {
    fetchMock.mockResolvedValue(
      new Response("{}", {
        status: 429,
        headers: {
          "content-type": "application/json",
          "content-disposition": 'attachment; filename="englow3-my-data.json"',
          "retry-after": "30",
          "x-powered-by": "spring",
        },
      }),
    );

    const response = await call("GET", "api/user/me/export");

    expect(response.headers.get("content-disposition")).toBe(
      'attachment; filename="englow3-my-data.json"',
    );
    expect(response.headers.get("retry-after")).toBe("30");
    expect(response.headers.get("x-powered-by")).toBeNull();
  });

  it("adds neither header when Spring sent neither", async () => {
    const response = await call("GET", "api/user/me/tour");

    expect(response.headers.get("content-disposition")).toBeNull();
    expect(response.headers.get("retry-after")).toBeNull();
  });

  /** Spring counts its limits per user and has no use for where the browser connected from. */
  it("never sends the caller's address to Spring", async () => {
    await call("GET", "api/user/me/tour", {
      headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1" },
    });

    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers).not.toHaveProperty("x-forwarded-for");
    expect(init.headers).not.toHaveProperty("x-englow-client-ip");
    expect(JSON.stringify(init.headers)).not.toContain("203.0.113.7");
  });

  it("sends a guest on without any token", async () => {
    getSession.mockResolvedValue({ data: { session: null } });

    await call("GET", "api/blog/posts");

    expect(fetchMock.mock.calls[0][1].headers.authorization).toBeUndefined();
  });

  it("never passes the caller's own Authorization header through", async () => {
    getSession.mockResolvedValue({ data: { session: null } });

    await call("GET", "api/user/me/tour", {
      headers: { authorization: "Bearer forged" },
    });

    expect(fetchMock.mock.calls[0][1].headers.authorization).toBeUndefined();
  });

  it.each([
    // What Spring serves outside /api, and routes the app once had.
    "graphql",
    "rest/account/export",
    "system/status",
    "actuator/health",
    "v3/api-docs",
    "swagger-ui/index.html",
    // Nothing after /api, or a way out of it.
    "api",
    "api/../actuator/env",
    "api/./user/me",
    "api//user/me",
    "api/user%2Fme",
    "api/user/me.json",
    "API/user/me",
    "",
  ])("does not reach %j, which is outside Spring's /api", async (path) => {
    const response = await call("GET", path);

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ code: "NOT_FOUND" });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(getSession).not.toHaveBeenCalled();
  });

  it("refuses a request another site could have caused, before reading the session", async () => {
    const response = await call("POST", "api/user/me/erase", {
      body: "{}",
      headers: { origin: "https://evil.example" },
    });

    expect(response.status).toBe(403);
    expect(getSession).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("requires the cross-site header on a read too", async () => {
    const response = await call("GET", "api/user/me/tour", {
      headers: { [CSRF_HEADER]: "" },
    });

    expect(response.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("allows a caller only so many requests a minute, and no one else is affected", async () => {
    const heavy = { "x-forwarded-for": "10.9.9.9" };
    const statuses = [];
    for (let attempt = 0; attempt < 31; attempt++) {
      statuses.push(
        (await call("GET", "api/user/me/tour", { headers: heavy })).status,
      );
    }
    const other = await call("GET", "api/user/me/tour");

    expect(statuses.slice(0, 30).every((status) => status === 200)).toBe(true);
    expect(statuses[30]).toBe(429);
    expect(other.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(31);
  });

  it("answers with a code when Spring cannot be reached", async () => {
    fetchMock.mockRejectedValue(new Error("down"));

    const response = await call("GET", "api/user/me/tour");

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ code: "BACKEND_UNAVAILABLE" });
  });

  it("bounds a stalled session refresh and never forwards the write after timeout", async () => {
    const deadline = new AbortController();
    vi.spyOn(AbortSignal, "timeout").mockReturnValue(deadline.signal);
    let finishSession!: (value: unknown) => void;
    getSession.mockReturnValue(
      new Promise((resolve) => {
        finishSession = resolve;
      }),
    );
    const pending = call("POST", "api/user/me/erase", { body: "{}" });
    await vi.waitFor(() => expect(getSession).toHaveBeenCalledOnce());
    deadline.abort(new DOMException("Deadline expired", "TimeoutError"));
    const response = await pending;
    expect(response.status).toBe(502);
    expect((await response.json()).code).toBe("BACKEND_UNAVAILABLE");
    finishSession({ data: { session: { access_token: "late-token" } } });
    await Promise.resolve();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(AbortSignal.timeout).toHaveBeenCalledExactlyOnceWith(58_000);
  });

  it("stops a read when the browser leaves, but never a write", async () => {
    const browserLeft = new AbortController();
    browserLeft.abort();

    await call("GET", "api/user/me/export", { signal: browserLeft.signal });
    await call("POST", "api/user/me/erase", {
      body: "{}",
      signal: browserLeft.signal,
    });

    // A cancelled read stops before session lookup or forwarding; a write
    // still completes independently of the browser disconnecting.
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][1].method).toBe("POST");
    expect(fetchMock.mock.calls[0][1].signal.aborted).toBe(false);
  });

  describe("how big a body it will carry", () => {
    const KIB = 1024;
    const MIB = 1024 * KIB;
    const SET = "my-set_1";

    /** A request that says how long its body is, without the test holding that many bytes. */
    const declaring = (bytes: number) => ({
      "content-length": String(bytes),
    });

    /** A body of `total` bytes that arrives in pieces and says nothing of its length. */
    function chunked(total: number, piece = 16 * KIB) {
      let sent = 0;
      return new ReadableStream<Uint8Array>({
        pull(controller) {
          const size = Math.min(piece, total - sent);
          if (size <= 0) {
            controller.close();
            return;
          }
          controller.enqueue(new Uint8Array(size));
          sent += size;
        },
      });
    }

    /** Has the upstream read the body it is sent, as the real one does, and counts what reached it. */
    function readUpstreamBody() {
      const received = { bytes: 0 };
      fetchMock.mockImplementation(
        async (_url: string, init: { body: ReadableStream<Uint8Array> }) => {
          const reader = init.body.getReader();
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            received.bytes += value.byteLength;
          }
          return Response.json({ ok: true });
        },
      );
      return received;
    }

    async function expectRefused(response: Response) {
      expect(response.status).toBe(413);
      expect(await response.json()).toEqual({ code: "REQUEST_TOO_LARGE" });
      expect(response.headers.get("cache-control")).toBe("no-store");
    }

    describe("when it says how long it is", () => {
      it("carries a JSON body of 128 KiB", async () => {
        const response = await call("POST", "api/user/me/tour", {
          body: "x".repeat(128 * KIB),
        });

        expect(response.status).toBe(200);
        expect(fetchMock).toHaveBeenCalledTimes(1);
      });

      it("refuses a JSON body over 128 KiB before reading any of it or asking Spring", async () => {
        const response = await call("POST", "api/user/me/tour", {
          body: "{}",
          headers: declaring(128 * KIB + 1),
        });

        await expectRefused(response);
        expect(fetchMock).not.toHaveBeenCalled();
        expect(getSession).not.toHaveBeenCalled();
      });

      it("refuses a write of any other type that is over 128 KiB", async () => {
        const response = await call("PUT", "api/tutor/recordings", {
          body: new Uint8Array(4),
          headers: { "content-type": "audio/wav", ...declaring(200 * KIB) },
        });

        await expectRefused(response);
        expect(fetchMock).not.toHaveBeenCalled();
      });

      it.each([
        ["POST", "api/flashcards/my-sets", 4 * MIB],
        ["POST", `api/flashcards/my-sets/${SET}/cards/import`, 4 * MIB],
        ["POST", "api/admin/exams/authoring/validate", 2 * MIB],
        ["POST", "api/admin/flashcards/sets/authoring", 2 * MIB],
        ["POST", "api/admin/dictation/lessons/authoring", 2 * MIB],
        ["PUT", `api/admin/exams/${UUID}/authoring`, 2 * MIB],
        // An import is a form around the batch's text: 8 MiB of the text, and
        // a kilobyte for the form.
        ["POST", "api/admin/flashcards/import/validate", 8 * MIB + KIB],
        ["POST", `api/admin/flashcards/sets/${SET}/import`, 8 * MIB + KIB],
        ["POST", "api/admin/dictation/import/validate", 8 * MIB + KIB],
        ["POST", "api/admin/dictation/import", 8 * MIB + KIB],
      ] as const)(
        "takes more for %s %s, up to %d bytes, and no more",
        async (method, path, limit) => {
          const within = await call(method, path, {
            body: "{}",
            headers: {
              "content-type": "multipart/form-data; boundary=abc",
              ...declaring(limit),
            },
          });
          expect(within.status).toBe(200);

          fetchMock.mockClear();
          const over = await call(method, path, {
            body: "{}",
            headers: {
              "content-type": "multipart/form-data; boundary=abc",
              ...declaring(limit + 1),
            },
          });
          await expectRefused(over);
          expect(fetchMock).not.toHaveBeenCalled();
        },
      );

      it.each([
        ["PUT", "api/flashcards/my-sets"],
        ["POST", `api/flashcards/my-sets/${SET}/cards`],
        ["POST", `api/flashcards/my-sets/${SET}/cards/import/extra`],
        ["POST", "api/admin/exams"],
        ["PUT", "api/admin/flashcards/sets/authoring"],
      ] as const)(
        "does not let %s %s take the allowance of a neighbour",
        async (method, path) => {
          const response = await call(method, path, {
            body: "{}",
            headers: declaring(MIB),
          });

          await expectRefused(response);
        },
      );

      it("carries a multipart upload up to Spring's 13 MiB, and refuses one byte more", async () => {
        const form = new FormData();
        form.append("file", new Blob(["x"]), "a.txt");
        const encoded = new Response(form);
        const headers = {
          "content-type": encoded.headers.get("content-type")!,
        };
        const bytes = new Uint8Array(await encoded.arrayBuffer());

        const within = await call("POST", "api/admin/dictation/media", {
          body: bytes,
          headers: { ...headers, ...declaring(13 * MIB) },
        });
        expect(within.status).toBe(200);

        fetchMock.mockClear();
        const over = await call("POST", "api/admin/dictation/media", {
          body: bytes,
          headers: { ...headers, ...declaring(13 * MIB + 1) },
        });
        await expectRefused(over);
        expect(fetchMock).not.toHaveBeenCalled();
      });

      it("reads the multipart type whatever its case and parameters", async () => {
        const response = await call("POST", "api/admin/dictation/media", {
          body: "x",
          headers: {
            "content-type": "Multipart/Form-Data ; boundary=abc",
            ...declaring(MIB),
          },
        });

        expect(response.status).toBe(200);
      });

      it("does not give a JSON body the multipart allowance", async () => {
        const response = await call("POST", "api/user/me/tour", {
          body: "{}",
          headers: declaring(MIB),
        });

        await expectRefused(response);
      });
    });

    describe("when it does not say, or is not believed", () => {
      it("counts a streamed body and carries one of exactly 128 KiB", async () => {
        const received = readUpstreamBody();

        const response = await call("POST", "api/user/me/tour", {
          body: chunked(128 * KIB),
          headers: { "content-type": "application/json" },
        });

        expect(response.status).toBe(200);
        expect(received.bytes).toBe(128 * KIB);
      });

      it("cuts a streamed body that passes 128 KiB, and stops it reaching Spring", async () => {
        const received = readUpstreamBody();

        const response = await call("POST", "api/user/me/tour", {
          body: chunked(128 * KIB + 1),
          headers: { "content-type": "application/json" },
        });

        await expectRefused(response);
        // Not a Spring failure, and not a byte past the limit sent on.
        expect(received.bytes).toBeLessThanOrEqual(128 * KIB);
      });

      it("stops reading the upload once it is over", async () => {
        readUpstreamBody();
        let pulls = 0;
        // Long enough to show a read that never stops, and ending so that a
        // guard that failed would fail this test rather than hang the run.
        const long = new ReadableStream<Uint8Array>({
          pull(controller) {
            if (pulls >= 100) {
              controller.close();
              return;
            }
            pulls += 1;
            controller.enqueue(new Uint8Array(16 * KIB));
          },
        });

        const response = await call("POST", "api/user/me/tour", {
          body: long,
          headers: { "content-type": "application/json" },
        });

        await expectRefused(response);
        // 8 pieces fill 128 KiB; the ninth crosses it. A few more may already be queued.
        expect(pulls).toBeLessThan(20);
      });

      it("holds a streamed upload to the allowance of its endpoint", async () => {
        const received = readUpstreamBody();
        const path = `api/flashcards/my-sets/${SET}/cards/import`;

        const within = await call("POST", path, {
          body: chunked(4 * MIB, 64 * KIB),
          headers: { "content-type": "application/json" },
        });
        expect(within.status).toBe(200);
        expect(received.bytes).toBe(4 * MIB);

        const over = await call("POST", path, {
          body: chunked(4 * MIB + 1, 64 * KIB),
          headers: { "content-type": "application/json" },
        });
        await expectRefused(over);
      });

      it("holds a streamed multipart upload to 13 MiB", async () => {
        const received = readUpstreamBody();
        const type = { "content-type": "multipart/form-data; boundary=abc" };

        const within = await call("POST", "api/admin/dictation/media", {
          body: chunked(13 * MIB, 256 * KIB),
          headers: type,
        });
        expect(within.status).toBe(200);
        expect(received.bytes).toBe(13 * MIB);

        const over = await call("POST", "api/admin/dictation/media", {
          body: chunked(13 * MIB + 1, 256 * KIB),
          headers: type,
        });
        await expectRefused(over);
      });

      it.each(["abc", "-5", "1e9", "12 "])(
        "does not trust a Content-Length of %j, and counts instead",
        async (declared) => {
          readUpstreamBody();

          const response = await call("POST", "api/user/me/tour", {
            body: chunked(128 * KIB + 1),
            headers: {
              "content-type": "application/json",
              "content-length": declared,
            },
          });

          await expectRefused(response);
        },
      );

      it("does not trust a Content-Length that understates the body", async () => {
        readUpstreamBody();

        const response = await call("POST", "api/user/me/tour", {
          body: chunked(200 * KIB),
          headers: {
            "content-type": "application/json",
            ...declaring(10),
          },
        });

        await expectRefused(response);
      });

      it("still says the backend is unavailable when Spring fails for any other reason", async () => {
        fetchMock.mockRejectedValue(new TypeError("fetch failed"));

        const response = await call("POST", "api/user/me/tour", {
          body: chunked(KIB),
          headers: { "content-type": "application/json" },
        });

        expect(response.status).toBe(502);
        expect(await response.json()).toEqual({ code: "BACKEND_UNAVAILABLE" });
      });
    });

    it("does not look at a read", async () => {
      const response = await call("GET", "api/user/me/tour", {
        headers: declaring(10 * MIB),
      });

      expect(response.status).toBe(200);
    });
  });

  describe("erasing an account", () => {
    const erase = (headers: Record<string, string> = {}) =>
      call("POST", "api/user/me/erase", {
        body: '{"confirmEmail":"a@example.com"}',
        headers,
      });

    it.each([204, 200])(
      "signs this browser out once Spring answers %i",
      async (status) => {
        fetchMock.mockResolvedValue(
          status === 204
            ? new Response(null, { status })
            : Response.json({}, { status }),
        );

        const response = await erase();

        expect(response.status).toBe(status);
        expect(signOut).toHaveBeenCalledWith({ scope: "local" });
        expect(rememberSessionPreference).toHaveBeenCalledWith(false);
      },
    );

    it("leaves the session alone when Spring refuses", async () => {
      fetchMock.mockResolvedValue(
        Response.json({ code: "ACCOUNT_AI_WORK_PENDING" }, { status: 409 }),
      );

      const response = await erase();

      expect(response.status).toBe(409);
      expect(await response.json()).toEqual({
        code: "ACCOUNT_AI_WORK_PENDING",
      });
      expect(signOut).not.toHaveBeenCalled();
      expect(rememberSessionPreference).not.toHaveBeenCalled();
    });

    it("leaves the session alone when Spring cannot be reached", async () => {
      fetchMock.mockRejectedValue(new Error("down"));

      const response = await erase();

      expect(response.status).toBe(502);
      expect(signOut).not.toHaveBeenCalled();
    });

    it("answers even when signing out fails, since the account is already gone", async () => {
      fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
      signOut.mockRejectedValue(new Error("no session"));

      const response = await erase();

      expect(response.status).toBe(204);
      expect(rememberSessionPreference).toHaveBeenCalledWith(false);
    });

    it("signs nobody out for other writes", async () => {
      await call("PUT", "api/user/me/tour");

      expect(signOut).not.toHaveBeenCalled();
    });

    it("allows only a handful of tries a minute from one caller", async () => {
      const headers = { "x-forwarded-for": "10.8.8.8" };
      const statuses = [];
      for (let attempt = 0; attempt < 6; attempt++) {
        statuses.push((await erase(headers)).status);
      }

      expect(statuses.slice(0, 5).every((status) => status === 200)).toBe(true);
      expect(statuses[5]).toBe(429);
      expect(fetchMock).toHaveBeenCalledTimes(5);
    });
  });
});
