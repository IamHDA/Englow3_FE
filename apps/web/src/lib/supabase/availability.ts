import { beforeAbort } from "@/lib/network/deadline";

export const AUTH_TIMEOUT_MS = 8000;
export class AuthUnavailableError extends Error {
  constructor() {
    super("Authentication is temporarily unavailable");
    this.name = "AuthUnavailableError";
  }
}
export function isAuthUnavailable(error: unknown): boolean {
  const value = error as { name?: string; status?: number } | null;
  return (
    error instanceof TypeError ||
    error instanceof AuthUnavailableError ||
    ["AuthRetryableFetchError", "TimeoutError", "AbortError"].includes(
      value?.name ?? "",
    ) ||
    (typeof value?.status === "number" && value.status >= 500)
  );
}
/** Verified claims only; transient Auth failure must not become a guest redirect. */
export async function availableClaims<T extends { error?: unknown }>(
  operation: () => Promise<T>,
): Promise<T> {
  try {
    const result = await beforeAbort(
      operation,
      AbortSignal.timeout(AUTH_TIMEOUT_MS),
    );
    if (isAuthUnavailable(result.error)) throw new AuthUnavailableError();
    return result;
  } catch (error) {
    if (isAuthUnavailable(error)) throw new AuthUnavailableError();
    throw error;
  }
}
/** Bound each SDK network attempt as well, including a JWKS fetch or token refresh. */
export function authFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const caller =
    init?.signal ?? (input instanceof Request ? input.signal : undefined);
  const timeout = AbortSignal.timeout(AUTH_TIMEOUT_MS);
  return fetch(input, {
    ...init,
    signal: caller ? AbortSignal.any([caller, timeout]) : timeout,
  });
}
