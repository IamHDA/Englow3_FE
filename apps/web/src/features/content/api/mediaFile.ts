import type { UploadFile } from "@englow3/api";

/**
 * A chosen file as the backend takes it. Its type comes from its name where
 * that says (a browser reports `audio/x-wav`, or nothing, for the same WAV),
 * and from the file itself otherwise.
 */
export async function mediaFile(file: File): Promise<UploadFile> {
  const name = file.name.toLowerCase();
  const contentType = name.endsWith(".wav")
    ? "audio/wav"
    : name.endsWith(".mp3")
      ? "audio/mpeg"
      : file.type;
  return { contentType, bytes: new Uint8Array(await file.arrayBuffer()) };
}
