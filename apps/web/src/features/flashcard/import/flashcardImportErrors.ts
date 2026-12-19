import { ApiError } from "@englow3/api";

/**
 * What to tell a learner whose save or import did not go through, from how the
 * backend refused it. A failure that is not a refusal - the request never got
 * an answer - is the service being unavailable.
 */
export function flashcardImportErrorMessage(
  failure: unknown,
  copy: {
    authExpired: string;
    forbidden: string;
    missingSet: string;
    conflict: string;
    validation: string;
    tooLarge: string;
    serverUnavailable: string;
    saveFallback: string;
  },
) {
  if (!(failure instanceof ApiError)) return copy.serverUnavailable;
  switch (failure.status) {
    case 400:
    case 422:
      return copy.validation;
    case 401:
      return copy.authExpired;
    case 403:
      return copy.forbidden;
    case 404:
      return copy.missingSet;
    case 409:
      return copy.conflict;
    case 413:
      return copy.tooLarge;
    default:
      return failure.status >= 500 ? copy.serverUnavailable : copy.saveFallback;
  }
}
