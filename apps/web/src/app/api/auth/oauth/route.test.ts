// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { OAUTH_RETURN_COOKIE } from "@/lib/supabase/cookies";
const signIn = vi.hoisted(() => vi.fn());
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: async () => ({
    auth: { signInWithOAuth: signIn },
  }),
}));
import { POST } from "./route";
beforeEach(() => {
  signIn.mockReset();
  signIn.mockResolvedValue({
    data: { url: "https://provider.example/authorize" },
    error: null,
  });
});
it("uses an exact allowlisted callback and keeps the destination in a protected temporary cookie", async () => {
  const response = await POST(
    new Request("http://0.0.0.0:3000/api/auth/oauth", {
      method: "POST",
      headers: {
        host: "0.0.0.0:3000",
        "x-forwarded-host": "englow3.duckdns.org",
        "x-forwarded-proto": "https",
        origin: "https://englow3.duckdns.org",
        "x-englow-request": "1",
        "content-type": "application/json",
      },
      body: JSON.stringify({ provider: "google", next: "/study/daily-path" }),
    }),
  );
  expect(response.status).toBe(200);
  expect(signIn).toHaveBeenCalledWith({
    provider: "google",
    options: {
      redirectTo: "https://englow3.duckdns.org/auth/callback",
      skipBrowserRedirect: true,
    },
  });
  const cookie = response.headers.get("set-cookie")!;
  expect(cookie).toContain(OAUTH_RETURN_COOKIE);
  expect(cookie).toContain("HttpOnly");
  expect(cookie).toContain("Secure");
  expect(cookie).toContain("SameSite=lax");
  expect(cookie).toContain("Max-Age=600");
});
