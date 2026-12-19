/**
 * Bytes to object storage, at an address a typed endpoint has just handed out.
 *
 * This is the one `fetch` of a backend-adjacent upload that is allowed, and it
 * lives here, outside any component, so that web and phone send the same
 * request. It is addressed to storage, not to Spring: it is not a call of the
 * typed client, and nothing of ours goes with it - no cookie, no token, no CSRF
 * header, only the content type the address was signed for. The "start" and
 * "complete" calls around it are factory mutations.
 */

/** What can be sent: a `File` or `Blob` as the browser holds it, or the raw bytes the phone holds. */
export type StorageBody = Blob | ArrayBuffer | Uint8Array;

/** What storage answered: the part of a `Response` this helper reads. */
export type StorageResponse = { ok: boolean; status: number };

/**
 * The part of `fetch` the upload uses. The global `fetch` fits it, and so does
 * `expo/fetch`, which the phone hands in.
 */
export type StorageFetch = (
  url: string,
  init: {
    method: "PUT";
    headers: Record<string, string>;
    body: Blob | ArrayBuffer | Uint8Array<ArrayBuffer>;
    credentials: "omit";
    signal?: AbortSignal;
  },
) => Promise<StorageResponse>;

export type UploadToSignedUrlOptions = {
  /** Ends the upload: a deadline (`AbortSignal.timeout`) or the learner leaving. The `fetch` error is thrown as it came. */
  signal?: AbortSignal;
  /** The `fetch` to send with; the global one when left out. */
  fetch?: StorageFetch;
};

/**
 * Storage answered, and refused the bytes (an expired or wrong signature, a
 * type or size it was not signed for). It is not an `ApiError`: the answer is
 * not Spring's, so it carries no backend `code` and no `kind`, and a screen
 * that branches on those reads it as a plain failure.
 *
 * A request that got no answer - offline, timed out, aborted - is not this
 * either: the `fetch` error (`TypeError`, `TimeoutError`, `AbortError`) is
 * thrown as it came.
 */
export class StorageUploadError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Upload failed with ${status}`);
    this.name = "StorageUploadError";
    this.status = status;
  }
}

/**
 * PUTs `body` to a presigned `url`. `contentType` must be the one the address
 * was signed for (`ticket.contentType`), or storage refuses the upload.
 * Settles once storage has answered 2xx; rejects with a `StorageUploadError`
 * for any other status.
 */
export async function uploadToSignedUrl(
  url: string,
  body: StorageBody,
  contentType: string,
  options: UploadToSignedUrlOptions = {},
): Promise<void> {
  // Read when called, not when loaded, so a test that replaces `fetch` is heard.
  const send: StorageFetch = options.fetch ?? globalThis.fetch;
  const response = await send(url, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    // Bytes go as a standalone buffer: a view may sit inside a larger one.
    body: body instanceof Uint8Array ? body.slice() : body,
    // Storage must never get a cookie. The phone's fetch sends them unless told not to.
    credentials: "omit",
    signal: options.signal,
  });
  if (!response.ok) throw new StorageUploadError(response.status);
}
