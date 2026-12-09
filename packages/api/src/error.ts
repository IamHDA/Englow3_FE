import type { components } from "./generated/backend";

/** What Spring sends for any failure: `code`, `message`, `fieldErrors`, `traceId`. */
type ApiErrorResponse =
  components["schemas"]["com.englow3.shared.error.ApiErrorResponse"];

/** The code of a failure that carried none, as `RestError` used before. */
export const UNKNOWN_ERROR_CODE = "UNKNOWN";

/**
 * Why a request failed, in the words the BFF used for the same failure
 * (`extensions.code`), so a screen that told the cases apart keeps telling them
 * apart. Unlike `ApiError.code`, which names the backend's rule that was
 * broken, this is only the HTTP status's class.
 */
export type ApiErrorKind =
  | "BAD_USER_INPUT"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "TOO_MANY_REQUESTS"
  | "BACKEND_UNAVAILABLE"
  | "INTERNAL_SERVER_ERROR";

/**
 * The sentence the BFF put in a GraphQL error's `message`: fixed for each kind,
 * never the backend's own text. A screen that shows a failure as it came
 * (rather than in its own words) uses `ApiError.safeMessage` to keep showing
 * these.
 */
const SAFE_MESSAGES: Record<ApiErrorKind, string> = {
  BAD_USER_INPUT: "The request was invalid",
  UNAUTHENTICATED: "Missing or invalid access token",
  FORBIDDEN: "You do not have permission to perform this action",
  NOT_FOUND: "The requested resource was not found",
  CONFLICT: "The request could not be completed due to a conflict",
  TOO_MANY_REQUESTS: "Too many requests. Please try again later",
  BACKEND_UNAVAILABLE: "The backend service is currently unavailable",
  INTERNAL_SERVER_ERROR: "An unexpected error occurred",
};

const KIND_OF_STATUS: Partial<Record<number, ApiErrorKind>> = {
  400: "BAD_USER_INPUT",
  401: "UNAUTHENTICATED",
  403: "FORBIDDEN",
  404: "NOT_FOUND",
  409: "CONFLICT",
  422: "BAD_USER_INPUT",
  429: "TOO_MANY_REQUESTS",
  502: "BACKEND_UNAVAILABLE",
  503: "BACKEND_UNAVAILABLE",
  504: "BACKEND_UNAVAILABLE",
};

type ApiErrorInit = {
  status: number;
  code?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
  traceId?: string;
};

/**
 * A request that reached the server (or the web app's proxy in front of it)
 * and was refused. `code` is what screens branch on; `message` is for logs.
 * A request that never got an answer - offline, timed out - is not an
 * `ApiError`: the underlying `fetch` error is thrown as it came.
 */
export class ApiError extends Error {
  readonly status: number;
  /** What the status says: "NOT_FOUND" for a 404, whatever the backend's own `code`. */
  readonly kind: ApiErrorKind;
  readonly code: string;
  /**
   * What the response's own `message` said, when it said anything. `message`
   * falls back to the code, so this is the one to ask when a screen shows the
   * backend's words and has its own for a failure that came without any.
   */
  readonly serverMessage: string | undefined;
  /** Field name to message, for a rejected form; empty when there are none. */
  readonly fieldErrors: Readonly<Record<string, string>>;
  readonly traceId: string | undefined;

  constructor({ status, code, message, fieldErrors, traceId }: ApiErrorInit) {
    super(message ?? code ?? `Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.kind = KIND_OF_STATUS[status] ?? "INTERNAL_SERVER_ERROR";
    this.code = code ?? UNKNOWN_ERROR_CODE;
    this.serverMessage = message;
    this.fieldErrors = fieldErrors ?? {};
    this.traceId = traceId;
  }

  /**
   * What the BFF used to show for this kind of failure, not the backend's own text; see
   * `SAFE_MESSAGES`.
   */
  get safeMessage(): string {
    return SAFE_MESSAGES[this.kind];
  }

  /**
   * Reads an error response body. Anything may arrive here - a JSON object
   * from Spring or the proxy, an HTML page from something in between, nothing
   * at all - so each field is checked rather than trusted.
   */
  static fromBody(status: number, body: unknown): ApiError {
    const response: ApiErrorResponse =
      typeof body === "object" && body !== null ? body : {};
    const { code, message, traceId } = response;
    return new ApiError({
      status,
      code: typeof code === "string" && code ? code : undefined,
      message: typeof message === "string" && message ? message : undefined,
      traceId: typeof traceId === "string" && traceId ? traceId : undefined,
      fieldErrors: stringEntries(response.fieldErrors),
    });
  }
}

function stringEntries(value: unknown): Record<string, string> {
  if (typeof value !== "object" || value === null) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
}
