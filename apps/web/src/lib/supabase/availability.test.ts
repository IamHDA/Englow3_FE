// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { availableClaims, AuthUnavailableError } from "./availability";
afterEach(() => vi.restoreAllMocks());
it("bounds a stalled auth promise and consumes a late rejection", async () => {
  const deadline = new AbortController();
  vi.spyOn(AbortSignal, "timeout").mockReturnValue(deadline.signal);
  let reject!: (reason: unknown) => void;
  const pending = availableClaims(
    () =>
      new Promise<{ error?: unknown }>((_, r) => {
        reject = r;
      }),
  );
  await Promise.resolve();
  deadline.abort(new DOMException("timeout", "TimeoutError"));
  await expect(pending).rejects.toBeInstanceOf(AuthUnavailableError);
  reject(new Error("late SDK failure"));
  await Promise.resolve();
});
it("keeps a temporary auth outage distinct from an invalid session", async () => {
  await expect(
    availableClaims(async () => ({
      error: { name: "AuthRetryableFetchError", status: 0 },
    })),
  ).rejects.toBeInstanceOf(AuthUnavailableError);
  await expect(
    availableClaims(async () => ({
      data: null,
      error: { name: "AuthApiError", status: 401 },
    })),
  ).resolves.toMatchObject({ data: null });
});
