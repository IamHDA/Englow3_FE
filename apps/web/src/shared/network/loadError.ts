import { ApiError, UNKNOWN_ERROR_CODE, type ApiErrorKind } from "@englow3/api";

/**
 * Why a page could not show what it was asked for.
 *
 * - "not-found": the backend looked and there is no such thing (404), or the id
 *   in the address is not even a well-formed id (400 or 422). Reloading will
 *   not help; the learner needs a way back.
 * - "unavailable": anything else - the server did not answer, or failed.
 *   Reloading later may well work.
 */
export type LoadErrorKind = "not-found" | "unavailable";

const NOT_FOUND_KINDS = new Set<ApiErrorKind>(["NOT_FOUND", "BAD_USER_INPUT"]);

export function loadErrorKind(error: unknown): LoadErrorKind {
  return error instanceof ApiError && NOT_FOUND_KINDS.has(error.kind)
    ? "not-found"
    : "unavailable";
}

/**
 * The backend's own error code (e.g. "FLASHCARD_SET_NOT_FOUND"). Null when the
 * error did not come from the backend at all - a network failure, say - or the
 * response carried none.
 */
export function backendCodeOf(error: unknown): string | null {
  return error instanceof ApiError && error.code !== UNKNOWN_ERROR_CODE
    ? error.code
    : null;
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Whether an id from the address bar could name anything at all. A page with
 * nothing to fetch up front (a tutor link naming an exam question) uses it to say "not found"
 * straight away rather than after the learner presses Start.
 */
export function isWellFormedId(id: string): boolean {
  return UUID_PATTERN.test(id);
}

/**
 * What the failure's HTTP status says (e.g. "FORBIDDEN", "NOT_FOUND"), as an
 * `ApiError.kind`. Null for an error that never got an answer.
 */
export function errorCodeOf(error: unknown): ApiErrorKind | null {
  return error instanceof ApiError ? error.kind : null;
}
