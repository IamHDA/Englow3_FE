// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const probeServices = vi.hoisted(() => vi.fn());
vi.mock("@/server/serviceStatus", () => ({ probeServices }));

const { GET } = await import("./route");

let caller = 0;
/** Each test is a different address, so the ceiling of one never counts against another. */
const request = (headers: Record<string, string> = {}) =>
  new Request("https://englow.test/api/system/status", {
    headers: { "x-forwarded-for": `203.0.113.${(caller += 1)}`, ...headers },
  });

beforeEach(() => {
  probeServices.mockResolvedValue({ backend: "ready", ai: "unconfigured" });
});

afterEach(() => vi.clearAllMocks());

describe("GET /api/system/status", () => {
  it("answers with what was probed, and says not to keep it", async () => {
    const response = await GET(request());

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({
      backend: "ready",
      ai: "unconfigured",
    });
  });

  it("is open to a page that is not signed in, and to a caller with no cross-site header", async () => {
    const response = await GET(
      request({ origin: "https://other.test", "x-requested-with": "" }),
    );

    expect(response.status).toBe(200);
    expect(probeServices).toHaveBeenCalledOnce();
  });

  it("answers 429 with a retry-after once one address asks more than 60 times a minute", async () => {
    const headers = { "x-forwarded-for": "198.51.100.7" };
    for (let i = 0; i < 60; i += 1) {
      expect((await GET(request(headers))).status).toBe(200);
    }

    const refused = await GET(request(headers));

    expect(refused.status).toBe(429);
    expect(refused.headers.get("retry-after")).toBe("60");
    expect(probeServices).toHaveBeenCalledTimes(60);
    // Another address is not held back by it.
    expect((await GET(request())).status).toBe(200);
  });
});
