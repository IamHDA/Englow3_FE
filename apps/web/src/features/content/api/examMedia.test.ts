import { afterEach, expect, it, vi } from "vitest";
import { examMediaType, uploadExamMedia } from "./examMedia";
const mocks = vi.hoisted(() => ({ start: vi.fn(), complete: vi.fn() }));
const steps = { start: mocks.start, complete: mocks.complete };
afterEach(() => {
  vi.restoreAllMocks();
  mocks.start.mockReset();
  mocks.complete.mockReset();
});
it("sends bytes only to storage without cookies and finalizes only after PUT succeeds", async () => {
  const file = new File([new Uint8Array(24)], "track.MP3");
  mocks.start.mockResolvedValueOnce({
    objectKey: "exam/incoming/pending.mp3",
    uploadUrl: "https://storage.example/signed",
  });
  mocks.complete.mockResolvedValueOnce({
    objectKey: "exam/audios/sealed.mp3",
    mediaUrl: "https://storage.example/read",
  });
  const fetch = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValue(new Response(null, { status: 200 }));
  const result = await uploadExamMedia("exam", file, steps);
  expect(mocks.start).toHaveBeenCalledExactlyOnceWith({
    id: "exam",
    contentType: "audio/mpeg",
    contentLength: 24,
  });
  expect(fetch).toHaveBeenCalledExactlyOnceWith(
    "https://storage.example/signed",
    expect.objectContaining({
      method: "PUT",
      credentials: "omit",
      signal: expect.any(AbortSignal),
      body: file,
      headers: { "Content-Type": "audio/mpeg" },
    }),
  );
  expect(mocks.complete).toHaveBeenCalledExactlyOnceWith({
    id: "exam",
    objectKey: "exam/incoming/pending.mp3",
  });
  expect(result.objectKey).toBe("exam/audios/sealed.mp3");
});
it("does not finalize or automatically retry a failed storage upload", async () => {
  mocks.start.mockResolvedValueOnce({
    objectKey: "pending",
    uploadUrl: "https://storage.example/signed",
  });
  const fetch = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValue(new Response(null, { status: 503 }));
  await expect(
    uploadExamMedia("exam", new File([new Uint8Array(24)], "track.mp3"), steps),
  ).rejects.toThrow("MEDIA_STORAGE_UNREACHABLE");
  expect(mocks.start).toHaveBeenCalledOnce();
  expect(mocks.complete).not.toHaveBeenCalled();
  expect(fetch).toHaveBeenCalledOnce();
});
it("rejects insecure non-local upload destinations before sending bytes", async () => {
  mocks.start.mockResolvedValueOnce({
    objectKey: "pending",
    uploadUrl: "http://external.example/upload",
  });
  const fetch = vi.spyOn(globalThis, "fetch");
  await expect(
    uploadExamMedia("exam", new File([new Uint8Array(24)], "track.mp3"), steps),
  ).rejects.toThrow("MEDIA_UPLOAD_URL_INVALID");
  expect(mocks.complete).not.toHaveBeenCalled();
  expect(fetch).not.toHaveBeenCalled();
});
it("enforces different image/audio size limits before requesting a ticket", () => {
  const audio = new File([new Uint8Array(24)], "track.wav"),
    image = new File([new Uint8Array(24)], "image.png");
  Object.defineProperty(audio, "size", { value: 50 * 1024 * 1024 });
  Object.defineProperty(image, "size", { value: 10 * 1024 * 1024 + 1 });
  expect(examMediaType(audio)).toBe("audio/wav");
  expect(() => examMediaType(image)).toThrow();
  expect(() =>
    examMediaType(new File([new Uint8Array(24)], "image.svg")),
  ).toThrow();
  expect(mocks.start).not.toHaveBeenCalled();
});
