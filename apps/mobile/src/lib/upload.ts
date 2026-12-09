import {
  uploadToSignedUrl as putToStorage,
  type StorageBody,
  type UploadToSignedUrlOptions,
} from "@englow3/api";
import { fetch } from "expo/fetch";

/**
 * The phone's way to PUT bytes to a pre-signed storage address: the shared
 * `uploadToSignedUrl` of `@englow3/api` (type, no credentials, a
 * `StorageUploadError` for a refusal) sent with `expo/fetch`, which takes the raw
 * bytes as the body - a phone cannot make a `Blob` out of them, and this is how
 * the phone has always sent them. The content type must be the one the address
 * was signed for, or storage refuses the upload.
 */
export function uploadToSignedUrl(
  url: string,
  body: StorageBody,
  contentType: string,
  options: Omit<UploadToSignedUrlOptions, "fetch"> = {},
) {
  return putToStorage(url, body, contentType, { ...options, fetch });
}
