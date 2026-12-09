import { ApiError, type ApiErrorKind } from "@englow3/api";

const STATUS_OF_KIND: Record<ApiErrorKind, number> = {
  BAD_USER_INPUT: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  BACKEND_UNAVAILABLE: 503,
  INTERNAL_SERVER_ERROR: 500,
};

/** The error a call rejects with when Spring refuses it: the status of its kind, and the backend's own code. */
export function refusal(
  backendCode: string,
  kind: ApiErrorKind = "BAD_USER_INPUT",
) {
  return new ApiError({ status: STATUS_OF_KIND[kind], code: backendCode });
}
