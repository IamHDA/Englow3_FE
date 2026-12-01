import { afterEach, expect, it, vi } from "vitest";
import { BackendClient } from "./backendClient.js";
afterEach(() => vi.unstubAllGlobals());
it("coalesces only concurrent reads within one caller and retries after a failure", async () => {
  let finish!: (response: Response) => void;
  const fetch = vi.fn(
    () =>
      new Promise<Response>((r) => {
        finish = r;
      }),
  );
  vi.stubGlobal("fetch", fetch);
  const first = new BackendClient("https://be.test", 10000, "token-a");
  const a = first.get("/api/user/me"),
    b = first.get("/api/user/me");
  expect(fetch).toHaveBeenCalledTimes(1);
  finish(Response.json({ id: "a" }));
  expect(await Promise.all([a, b])).toEqual([{ id: "a" }, { id: "a" }]);
  const next = first.get("/api/user/me");
  expect(fetch).toHaveBeenCalledTimes(2);
  finish(new Response(null, { status: 503 }));
  await expect(next).rejects.toThrow();
  const retry = first.get("/api/user/me");
  expect(fetch).toHaveBeenCalledTimes(3);
  finish(Response.json({ id: "a" }));
  await retry;
  const other = new BackendClient("https://be.test", 10000, "token-b").get(
    "/api/user/me",
  );
  expect(fetch).toHaveBeenCalledTimes(4);
  finish(Response.json({ id: "b" }));
  expect(await other).toEqual({ id: "b" });
});
