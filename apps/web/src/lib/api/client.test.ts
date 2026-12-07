// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CSRF_HEADER, CSRF_VALUE } from "@/lib/security/csrf";

const beginRequest = vi.fn();
const endRequest = vi.fn();
vi.mock("@/shared/network/pendingRequests", () => ({
  beginRequest: () => beginRequest(),
  endRequest: () => endRequest(),
}));

const backendUnavailable = vi.fn();
vi.mock("@/shared/network/serviceAvailability", () => ({
  backendUnavailable: () => backendUnavailable(),
}));

import { createBrowserApi } from "./client";

const fetchMock = vi.fn();

/** Node cannot resolve the browser's relative address, so the test names an origin. */
const api = () => createBrowserApi("https://englow.example/api/backend");

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock
    .mockReset()
    .mockImplementation(async () => Response.json({ completed: true }));
  beginRequest.mockReset();
  endRequest.mockReset();
  backendUnavailable.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("the browser API client", () => {
  it("sends through the proxy with the cross-site header and no token of its own", async () => {
    const { data } = await api().GET("/api/user/me/tour");

    expect(data).toEqual({ completed: true });
    const [request, init] = fetchMock.mock.calls[0];
    expect(request.url).toBe(
      "https://englow.example/api/backend/api/user/me/tour",
    );
    expect(request.headers.get(CSRF_HEADER)).toBe(CSRF_VALUE);
    expect(request.headers.has("authorization")).toBe(false);
    expect(init.cache).toBe("no-store");
  });

  it("counts a request as pending until it has an answer, then no longer", async () => {
    let answer!: (response: Response) => void;
    fetchMock.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );

    const pending = api().GET("/api/user/me/tour");
    await vi.waitFor(() => expect(beginRequest).toHaveBeenCalledOnce());
    expect(endRequest).not.toHaveBeenCalled();
    answer(Response.json({ completed: true }));
    await pending;

    expect(endRequest).toHaveBeenCalledOnce();
  });

  it.each([400, 401, 404, 409, 429])(
    "does not call a %i an outage",
    async (status) => {
      fetchMock.mockResolvedValue(Response.json({ code: "X" }, { status }));

      const { error } = await api().GET("/api/user/me/tour");

      expect(error).toEqual({ code: "X" });
      expect(backendUnavailable).not.toHaveBeenCalled();
      expect(endRequest).toHaveBeenCalledOnce();
    },
  );

  it.each([500, 502, 503])(
    "calls a %i an outage, and does not replay it",
    async (status) => {
      fetchMock.mockResolvedValue(
        Response.json({ code: "BACKEND_UNAVAILABLE" }, { status }),
      );

      const { response } = await api().GET("/api/user/me/tour");

      expect(response.status).toBe(status);
      expect(backendUnavailable).toHaveBeenCalledOnce();
      expect(fetchMock).toHaveBeenCalledOnce();
      expect(endRequest).toHaveBeenCalledOnce();
    },
  );

  it("calls a request that got no answer an outage, and passes the failure on", async () => {
    const offline = new TypeError("Failed to fetch");
    fetchMock.mockRejectedValue(offline);

    await expect(api().GET("/api/user/me/tour")).rejects.toBe(offline);

    expect(backendUnavailable).toHaveBeenCalledOnce();
    expect(endRequest).toHaveBeenCalledOnce();
  });

  it("does not call a request its caller abandoned an outage", async () => {
    const abandoned = new AbortController();
    fetchMock.mockImplementation(
      (_request: Request, init: RequestInit) =>
        new Promise((_, reject) => {
          init.signal?.addEventListener("abort", () =>
            reject(init.signal?.reason),
          );
        }),
    );

    const pending = api().GET("/api/user/me/tour", {
      signal: abandoned.signal,
    });
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    abandoned.abort();

    await expect(pending).rejects.toBeDefined();
    expect(backendUnavailable).not.toHaveBeenCalled();
    expect(endRequest).toHaveBeenCalledOnce();
  });

  it("gives up after a minute, and calls that an outage", async () => {
    const deadline = new AbortController();
    vi.spyOn(AbortSignal, "timeout").mockReturnValue(deadline.signal);
    fetchMock.mockImplementation(
      (_request: Request, init: RequestInit) =>
        new Promise((_, reject) => {
          init.signal?.addEventListener("abort", () =>
            reject(init.signal?.reason),
          );
        }),
    );

    const pending = api().GET("/api/user/me/tour");
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    deadline.abort(new DOMException("Deadline expired", "TimeoutError"));

    await expect(pending).rejects.toMatchObject({ name: "TimeoutError" });
    expect(AbortSignal.timeout).toHaveBeenCalledExactlyOnceWith(60_000);
    expect(backendUnavailable).toHaveBeenCalledOnce();
  });
});
