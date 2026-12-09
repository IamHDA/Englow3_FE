import { ApiError, UNKNOWN_ERROR_CODE, type ApiErrorKind } from "@englow3/api";
import { requestErrorWords } from "@englow3/contracts";

/**
 * Reading what went wrong with a call through `@englow3/api`. Mirrors
 * apps/web/src/shared/network/loadError.ts: an `ApiError` has the kind its HTTP
 * status says (`errorCodeOf`) and the backend's own code (`backendCodeOf`).
 */
export type LoadErrorKind = "not-found" | "unavailable";

const NOT_FOUND_KINDS = new Set<ApiErrorKind>(["NOT_FOUND", "BAD_USER_INPUT"]);

export function loadErrorKind(error: unknown): LoadErrorKind {
  return error instanceof ApiError && NOT_FOUND_KINDS.has(error.kind)
    ? "not-found"
    : "unavailable";
}

export function backendCodeOf(error: unknown): string | null {
  return error instanceof ApiError && error.code !== UNKNOWN_ERROR_CODE
    ? error.code
    : null;
}

export function errorCodeOf(error: unknown): ApiErrorKind | null {
  return error instanceof ApiError ? error.kind : null;
}

/**
 * A sentence a learner can act on: the screen's own message for the backend's
 * code (or the HTTP kind) first, then the shared words for that code, then
 * words by kind. Only a request that got no answer at all is worded as a
 * network failure (`offline` when the screen has a sentence with more to say).
 */
export function errorMessage(
  error: unknown,
  known: Record<string, string> = {},
  offline?: string,
): string {
  if (!(error instanceof ApiError)) {
    return offline ?? requestErrorWords(error).vi;
  }
  const backend = backendCodeOf(error);
  return (
    (backend && known[backend]) ||
    known[error.kind] ||
    requestErrorWords(error).vi
  );
}
