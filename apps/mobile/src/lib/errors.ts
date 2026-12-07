import { ApiError, UNKNOWN_ERROR_CODE, type ApiErrorKind } from "@englow3/api";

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
 * A sentence a learner can act on. Screens pass their own messages for the
 * backend codes they know; anything else gets a generic line by kind.
 */
export function errorMessage(
  error: unknown,
  known: Record<string, string> = {},
): string {
  const backend = backendCodeOf(error);
  if (backend && known[backend]) return known[backend];
  const code = errorCodeOf(error);
  if (code && known[code]) return known[code];
  switch (code) {
    case "FORBIDDEN":
      return "Bạn không có quyền thực hiện thao tác này.";
    case "UNAUTHENTICATED":
      return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
    case "NOT_FOUND":
      return "Không tìm thấy nội dung bạn cần.";
    case "BAD_USER_INPUT":
      return "Dữ liệu chưa hợp lệ. Vui lòng kiểm tra lại.";
    case "CONFLICT":
      return "Dữ liệu vừa thay đổi ở nơi khác. Vui lòng tải lại rồi thử lại.";
    case "TOO_MANY_REQUESTS":
      return "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.";
    case "BACKEND_UNAVAILABLE":
      return "Máy chủ đang khởi động hoặc bận. Vui lòng thử lại sau giây lát.";
    default:
      return "Không kết nối được máy chủ. Vui lòng thử lại.";
  }
}
