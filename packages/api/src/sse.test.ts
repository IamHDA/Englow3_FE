import { describe, expect, it, vi } from "vitest";

import { readEventData } from "./sse";

const encoder = new TextEncoder();

/** A body that delivers `chunks` as they are, one read each, then ends. */
function body(chunks: Uint8Array[], onCancel = vi.fn()) {
  let next = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      const chunk = chunks[next++];
      if (chunk) controller.enqueue(chunk);
      else controller.close();
    },
    cancel: onCancel,
  });
}

/** The same text cut into pieces of `size` bytes, wherever that falls. */
function cut(text: string, size: number) {
  const bytes = encoder.encode(text);
  const chunks: Uint8Array[] = [];
  for (let at = 0; at < bytes.length; at += size)
    chunks.push(bytes.slice(at, at + size));
  return chunks;
}

async function all(source: AsyncIterable<string>) {
  const read: string[] = [];
  for await (const data of source) read.push(data);
  return read;
}

describe("reading the frames of an event stream", () => {
  it("gives the data of each frame, in order", async () => {
    const text = 'data: {"n":1}\n\ndata: {"n":2}\n\n';

    expect(await all(readEventData(body([encoder.encode(text)])))).toEqual([
      '{"n":1}',
      '{"n":2}',
    ]);
  });

  it.each([1, 2, 3, 5, 7])(
    "reads the same frames when the bytes arrive %i at a time, across UTF-8 characters and CRLF line breaks",
    async (size) => {
      const text =
        'event: reset\r\ndata: {"type":"reset","id":"0:-:0","delta":""}\r\n\r\nevent: delta\r\ndata: {"type":"delta","id":"0:-:2","delta":"âm \u{1F600}"}\r\n\r\n';

      expect(await all(readEventData(body(cut(text, size))))).toEqual([
        '{"type":"reset","id":"0:-:0","delta":""}',
        '{"type":"delta","id":"0:-:2","delta":"âm \u{1F600}"}',
      ]);
    },
  );

  it("joins the data lines of one frame with a line break", async () => {
    const text = "data: first\ndata:second\ndata:   third\n\n";

    expect(await all(readEventData(body([encoder.encode(text)])))).toEqual([
      "first\nsecond\nthird",
    ]);
  });

  it("skips comments, heartbeats, frames with no data and the lines that are not data", async () => {
    const text =
      ": keep-alive\n\n" +
      "event: ping\n\n" +
      "id: 7\nretry: 1000\nevent: delta\ndata: kept\n\n" +
      ":\n\n" +
      "data:\n\n" +
      "data: also kept\n\n";

    expect(await all(readEventData(body(cut(text, 4))))).toEqual([
      "kept",
      "also kept",
    ]);
  });

  it("drops what follows the last blank line when the stream closes", async () => {
    const text = "data: whole\n\ndata: cut off";

    expect(await all(readEventData(body([encoder.encode(text)])))).toEqual([
      "whole",
    ]);
  });

  it("refuses a frame that grows past a million characters", async () => {
    const huge = encoder.encode(`data: ${"x".repeat(1_000_001)}`);

    await expect(all(readEventData(body([huge])))).rejects.toThrow(
      "Stream frame too large",
    );
  });

  it("gives the frames it has read before it refuses a later one", async () => {
    const read: string[] = [];
    const chunks = [
      encoder.encode("data: first\n\n"),
      encoder.encode(`data: ${"x".repeat(1_000_001)}`),
    ];

    await expect(
      (async () => {
        for await (const data of readEventData(body(chunks))) read.push(data);
      })(),
    ).rejects.toThrow("Stream frame too large");
    expect(read).toEqual(["first"]);
  });

  it("closes the body when the caller stops reading", async () => {
    const cancelled = vi.fn();
    const stream = body(
      [encoder.encode("data: one\n\ndata: two\n\n"), encoder.encode("data: x")],
      cancelled,
    );

    for await (const data of readEventData(stream)) {
      expect(data).toBe("one");
      break;
    }

    expect(cancelled).toHaveBeenCalledOnce();
    expect(stream.locked).toBe(false);
  });

  it("closes the body and passes the failure on when the read fails", async () => {
    const cancelled = vi.fn();
    const failure = new DOMException("aborted", "AbortError");
    let sent = false;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (sent) controller.error(failure);
        else controller.enqueue(encoder.encode("data: before\n\n"));
        sent = true;
      },
      cancel: cancelled,
    });
    const read: string[] = [];

    await expect(
      (async () => {
        for await (const data of readEventData(stream)) read.push(data);
      })(),
    ).rejects.toBe(failure);

    expect(read).toEqual(["before"]);
    expect(stream.locked).toBe(false);
  });
});
