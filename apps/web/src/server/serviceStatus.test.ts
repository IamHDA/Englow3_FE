// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const SPRING = "https://spring.test";
const AI = "https://ai.test/health/ready";

/** The module keeps one shared answer, so each test starts from a fresh copy. */
async function load() {
  vi.resetModules();
  return import("./serviceStatus");
}

beforeEach(() => {
  vi.stubEnv("BACKEND_URL", `${SPRING}/`);
  vi.stubEnv("AI_HEALTH_URL", AI);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("probeService", () => {
  it("does not infer health from an HTML loading page or HTTP 200 alone", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("<html>Starting</html>")),
    );
    const { probeService } = await load();

    expect(await probeService("https://service.example/health")).toBe(
      "unavailable",
    );
  });

  it("reports missing configuration separately and accepts actual readiness", async () => {
    const fetchMock = vi
      .fn()
      .mockImplementation(() =>
        Promise.resolve(Response.json({ status: "UP" })),
      );
    vi.stubGlobal("fetch", fetchMock);
    const { probeService } = await load();

    expect(await probeService(undefined)).toBe("unconfigured");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await probeService("https://service.example/health")).toBe("ready");
  });

  it("reads Spring's UP and the AI service's lower-case up", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(Response.json({ status: "up" }))
        .mockResolvedValueOnce(Response.json({ status: "DOWN" })),
    );
    const { probeService } = await load();

    expect(await probeService("https://a.example/health")).toBe("ready");
    expect(await probeService("https://b.example/health")).toBe("unavailable");
  });

  it("treats an error status as unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(Response.json({ status: "UP" }, { status: 503 })),
    );
    const { probeService } = await load();

    expect(await probeService("https://service.example/health")).toBe(
      "unavailable",
    );
  });

  it("contains connection failures, and sends no credentials, cookies or redirects", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError("Offline"));
    vi.stubGlobal("fetch", fetchMock);
    const { probeService } = await load();

    expect(await probeService("https://service.example/health")).toBe(
      "unavailable",
    );
    const init = fetchMock.mock.calls[0][1];
    expect(init.headers).toBeUndefined();
    expect(init.credentials).toBeUndefined();
    expect(init.redirect).toBe("error");
    expect(init.cache).toBe("no-store");
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });
});

describe("probeServices", () => {
  it("asks Spring's readiness endpoint and the configured AI health URL", async () => {
    const fetchMock = vi
      .fn()
      .mockImplementation(() =>
        Promise.resolve(Response.json({ status: "UP" })),
      );
    vi.stubGlobal("fetch", fetchMock);
    const { probeServices } = await load();

    expect(await probeServices()).toEqual({ backend: "ready", ai: "ready" });
    expect(fetchMock.mock.calls.map(([url]) => url).sort()).toEqual([
      AI,
      `${SPRING}/actuator/health/readiness`,
    ]);
  });

  it("reports each service on its own", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) =>
        url.startsWith(SPRING)
          ? Promise.reject(new TypeError("Starting"))
          : Promise.resolve(Response.json({ status: "UP" })),
      ),
    );
    const { probeServices } = await load();

    expect(await probeServices()).toEqual({
      backend: "unavailable",
      ai: "ready",
    });
  });

  it("calls the AI service unconfigured when no health URL is set", async () => {
    vi.stubEnv("AI_HEALTH_URL", "");
    const fetchMock = vi
      .fn()
      .mockImplementation(() =>
        Promise.resolve(Response.json({ status: "UP" })),
      );
    vi.stubGlobal("fetch", fetchMock);
    const { probeServices } = await load();

    expect(await probeServices()).toEqual({
      backend: "ready",
      ai: "unconfigured",
    });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("lets callers that arrive together, or within two seconds, share one probe", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    const fetchMock = vi
      .fn()
      .mockImplementation(() =>
        Promise.resolve(Response.json({ status: "UP" })),
      );
    vi.stubGlobal("fetch", fetchMock);
    const { probeServices } = await load();

    await Promise.all([probeServices(), probeServices(), probeServices()]);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    vi.setSystemTime(new Date("2026-01-01T00:00:01.500Z"));
    await probeServices();
    expect(fetchMock).toHaveBeenCalledTimes(2);

    vi.setSystemTime(new Date("2026-01-01T00:00:02.500Z"));
    await probeServices();
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });
});
