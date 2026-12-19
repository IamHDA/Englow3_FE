// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "./route";
import { CSRF_HEADER, CSRF_VALUE } from "@/lib/security/csrf";
import { performanceRoute } from "@/shared/performance/metrics";
afterEach(() => vi.restoreAllMocks());
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("https://englow.test/api/performance", {
    method: "POST",
    headers: { host: "englow.test", [CSRF_HEADER]: CSRF_VALUE, ...headers },
    body: JSON.stringify(body),
  });
it("records only an allowlisted metric, omitting all identities and supplied extras", async () => {
  const log = vi.spyOn(console, "info").mockImplementation(() => undefined);
  expect(
    (
      await POST(
        request({
          name: "LCP",
          value: 1234,
          route: "/exams",
          token: "secret",
          userId: "private",
        }),
      )
    ).status,
  ).toBe(204);
  expect(log).toHaveBeenCalledExactlyOnceWith(
    JSON.stringify({
      event: "web_vital",
      name: "LCP",
      value: 1234,
      route: "/exams",
    }),
  );
  expect(performanceRoute("/exams/abc?token=secret")).toBe("/exams");
});
it("refuses cross-site, arbitrary labels and oversized bodies", async () => {
  expect(
    (await POST(request({}, { origin: "https://evil.test" }))).status,
  ).toBe(403);
  expect(
    (
      await POST(
        request({ name: "LCP", value: 1, route: "/profile/private-id" }),
      )
    ).status,
  ).toBe(400);
  expect(
    (await POST(request({ name: "LCP", value: -1, route: "/exams" }))).status,
  ).toBe(400);
  expect((await POST(request({ data: "x".repeat(2000) }))).status).toBe(413);
});
