import { describe, expect, it } from "vitest";

import { filePart, jsonFile } from "./multipart";

const encode = (text: string) => new TextEncoder().encode(text);

/** The body a form with one file would be, byte for byte. */
function form(
  boundary: string,
  filename: string,
  contentType: string,
  bytes: Uint8Array,
) {
  const head = encode(
    `--${boundary}\r\n` +
      `content-disposition: form-data; name="file"; filename="${filename}"\r\n` +
      `content-type: ${contentType}\r\n\r\n`,
  );
  const tail = encode(`\r\n--${boundary}--\r\n`);
  return Uint8Array.from([...head, ...bytes, ...tail]);
}

function boundaryOf(contentType: string) {
  const match = /^multipart\/form-data; boundary=(----englow3[a-z0-9]+)$/.exec(
    contentType,
  );
  if (!match?.[1]) throw new Error(`not a form: ${contentType}`);
  return match[1];
}

describe("filePart", () => {
  it("writes the file as the one part named `file`, with its type and name", () => {
    const bytes = new Uint8Array([1, 2, 3]);
    const part = filePart({ contentType: "audio/mpeg", bytes }, "media");

    expect(part.bodySerializer()).toEqual(
      form(
        boundaryOf(part.headers["content-type"]),
        "media",
        "audio/mpeg",
        bytes,
      ),
    );
  });

  it("carries every byte value untouched, line breaks and boundary-like text included", () => {
    const bytes = Uint8Array.from([
      ...Array.from({ length: 256 }, (_, index) => index),
      ...encode("\r\n--x--\r\n"),
    ]);
    const part = filePart({ contentType: "audio/wav", bytes }, "media");

    expect(part.bodySerializer()).toEqual(
      form(
        boundaryOf(part.headers["content-type"]),
        "media",
        "audio/wav",
        bytes,
      ),
    );
  });

  it("hands the serializer a placeholder body, which is what makes openapi-fetch call it", () => {
    expect(
      filePart({ contentType: "image/png", bytes: new Uint8Array(1) }, "media")
        .body,
    ).toEqual({ file: "media" });
  });

  it("gives every call its own boundary", () => {
    const file = { contentType: "image/png", bytes: new Uint8Array(1) };

    expect(filePart(file, "media").headers["content-type"]).not.toBe(
      filePart(file, "media").headers["content-type"],
    );
  });
});

describe("jsonFile", () => {
  it("is the text as UTF-8 bytes, typed as JSON", () => {
    const file = jsonFile('[{"lemma":"café"}]');

    expect(file.contentType).toBe("application/json");
    expect(new TextDecoder().decode(file.bytes)).toBe('[{"lemma":"café"}]');
    expect(file.bytes.length).toBe(encode('[{"lemma":"café"}]').length);
  });
});
