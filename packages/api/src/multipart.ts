/**
 * A file as both apps hold it: its bytes, and the type to send it as. The type
 * is the caller's, not guessed from a name, because the backend refuses a
 * media upload whose type it does not list.
 */
export type UploadFile = { contentType: string; bytes: Uint8Array };

/** Where a boundary starts; what follows is random, so it cannot be in the file. */
const BOUNDARY_PREFIX = "----englow3";

function boundary(): string {
  const random = () => Math.random().toString(36).slice(2);
  return `${BOUNDARY_PREFIX}${random()}${random()}${random()}`;
}

/**
 * The options of a call to one of Spring's `multipart/form-data` endpoints,
 * which take their file as a single part named `file`. Spread them into
 * `api.POST`: the spec calls the part a `string` (binary has no better type
 * there), and the placeholder body only gets the serializer called.
 *
 * The body is written out by hand rather than handed over as `FormData`. A
 * browser could do it, but a phone cannot make a `Blob` out of bytes, and what
 * one writes here is the same on both.
 */
export function filePart(file: UploadFile, filename: string) {
  const edge = boundary();
  const encoder = new TextEncoder();
  const head = encoder.encode(
    `--${edge}\r\n` +
      `content-disposition: form-data; name="file"; filename="${filename}"\r\n` +
      `content-type: ${file.contentType}\r\n\r\n`,
  );
  const tail = encoder.encode(`\r\n--${edge}--\r\n`);
  const body = new Uint8Array(head.length + file.bytes.length + tail.length);
  body.set(head, 0);
  body.set(file.bytes, head.length);
  body.set(tail, head.length + file.bytes.length);
  return {
    body: { file: filename },
    bodySerializer: () => body,
    headers: { "content-type": `multipart/form-data; boundary=${edge}` },
  };
}

/** A JSON text as the file an import takes: Spring reads a batch from the part, not from the body. */
export function jsonFile(json: string): UploadFile {
  return {
    contentType: "application/json",
    bytes: new TextEncoder().encode(json),
  };
}
