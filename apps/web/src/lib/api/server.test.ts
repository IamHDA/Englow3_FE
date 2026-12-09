// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const getSession = vi.fn();
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: async () => ({
    auth: { getSession: () => getSession() },
  }),
}));

const fetchMock = vi.fn();

/** Loaded afresh, because the backend address is read when the module loads. */
async function loadApi() {
  vi.resetModules();
  return (await import("./server")).api;
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock
    .mockReset()
    .mockImplementation(async () => Response.json({ completed: true }));
  getSession.mockReset().mockResolvedValue({
    data: { session: { access_token: "the-token" } },
  });
  vi.stubEnv("BACKEND_URL", "http://backend.test:8080/");
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("the Server Component API client", () => {
  it("calls Spring directly, not through /api/backend, with the user's token", async () => {
    const api = await loadApi();

    const { data } = await api.GET("/api/user/me/tour");

    expect(data).toEqual({ completed: true });
    const [request] = fetchMock.mock.calls[0];
    expect(request.url).toBe("http://backend.test:8080/api/user/me/tour");
    expect(request.headers.get("authorization")).toBe("Bearer the-token");
  });

  it("falls back to a local backend when BACKEND_URL is not set", async () => {
    vi.stubEnv("BACKEND_URL", undefined);
    const api = await loadApi();

    await api.GET("/api/user/me/tour");

    expect(fetchMock.mock.calls[0][0].url).toBe(
      "http://localhost:8080/api/user/me/tour",
    );
  });

  it("sends a guest without any token", async () => {
    getSession.mockResolvedValue({ data: { session: null } });
    const api = await loadApi();

    await api.GET("/api/blog/posts");

    expect(fetchMock.mock.calls[0][0].headers.has("authorization")).toBe(false);
  });

  it("never lets the answer be cached", async () => {
    const api = await loadApi();

    await api.GET("/api/user/me/tour");

    expect(fetchMock.mock.calls[0][1].cache).toBe("no-store");
  });

  it("gives up on a backend that does not answer", async () => {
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
    const api = await loadApi();

    const pending = api.GET("/api/user/me/tour");
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    deadline.abort(new DOMException("Deadline expired", "TimeoutError"));

    await expect(pending).rejects.toMatchObject({ name: "TimeoutError" });
    expect(AbortSignal.timeout).toHaveBeenCalledExactlyOnceWith(12_000);
  });
});
