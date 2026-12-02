import { supportCopy } from "./constants/copy";
import { backendCodeOf, errorCodeOf } from "@/shared/network/loadError";
export function supportError(error: unknown, isVi: boolean): string {
  const copy = supportCopy[isVi ? "vi" : "en"];
  const code = backendCodeOf(error);
  if (errorCodeOf(error) === "FORBIDDEN") return copy.forbidden;
  if (errorCodeOf(error) === "UNAUTHENTICATED") return copy.sessionExpired;
  if (code === "SUPPORT_TICKET_CHANGED" || code === "CONCURRENT_UPDATE")
    return copy.conflict;
  if (code === "SUPPORT_INVALID_IMAGE" || code === "SUPPORT_IMAGE_MISSING")
    return copy.invalidUpload;
  if (errorCodeOf(error) === "TOO_MANY_REQUESTS") return copy.rateLimited;
  return copy.requestFailed;
}
