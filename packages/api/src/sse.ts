/**
 * The most a frame may grow before it is refused: a frame that never ends must
 * not fill the page's memory.
 */
const MAX_FRAME_LENGTH = 1_000_000;

/**
 * The `data` of each frame of a `text/event-stream` body, in order.
 *
 * A frame ends at a blank line. Its `data:` lines are joined with `\n`; a
 * frame without any (a `:` comment, a heartbeat, an `event:` line on its own)
 * is skipped, and so is whatever the stream still holds when it closes without
 * a blank line after it. Bytes may be cut anywhere - in the middle of a
 * UTF-8 character, between the `\r` and the `\n` of a line break - and the
 * lines are told apart all the same.
 *
 * The body is cancelled and released when the caller stops reading, however it
 * stops: the end of the stream, an error, or a `break` out of the loop.
 */
export async function* readEventData(
  body: ReadableStream<Uint8Array>,
): AsyncGenerator<string, void, undefined> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      buffer = (buffer + decoder.decode(value, { stream: true })).replace(
        /\r\n/g,
        "\n",
      );
      if (buffer.length > MAX_FRAME_LENGTH)
        throw new Error("Stream frame too large");
      let boundary: number;
      while ((boundary = buffer.indexOf("\n\n")) >= 0) {
        const frame = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);
        const data = frame
          .split("\n")
          .filter((line) => line.startsWith("data:"))
          .map((line) => line.slice(5).trimStart())
          .join("\n");
        if (data) yield data;
      }
    }
  } finally {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}
