import { authoringRequest, AuthoringError } from "./authoring";

const formats: Record<string, string> = {
  mp3: "audio/mpeg",
  wav: "audio/wav",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};
export function examMediaType(file: File): string {
  const type = formats[file.name.split(".").at(-1)?.toLowerCase() ?? ""];
  const limit = type?.startsWith("audio/")
    ? 50 * 1024 * 1024
    : 10 * 1024 * 1024;
  if (!type || file.size < 12 || file.size > limit)
    throw new AuthoringError("MEDIA_SIZE_OR_FORMAT_INVALID");
  return type;
}
/** Large bytes go directly to storage, never through a Vercel function. No write is retried automatically. */
export async function uploadExamMedia(id: string, file: File) {
  const contentType = examMediaType(file);
  const ticket = await authoringRequest<{
    objectKey: string;
    uploadUrl: string;
  }>(`EXAM/${id}/media/uploads`, "POST", {
    contentType,
    contentLength: file.size,
  });
  // Only an absolute HTTPS storage URL is accepted; localhost HTTP is useful for isolated S3 testing.
  const target = new URL(ticket.uploadUrl);
  if (
    target.protocol !== "https:" &&
    !(
      target.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(target.hostname)
    )
  )
    throw new AuthoringError("MEDIA_UPLOAD_URL_INVALID");
  try {
    const response = await fetch(target.href, {
      method: "PUT",
      headers: { "content-type": contentType },
      body: file,
      credentials: "omit",
      signal: AbortSignal.timeout(300000),
    });
    if (!response.ok) throw new Error("Storage upload failed");
  } catch {
    throw new AuthoringError("MEDIA_STORAGE_UNREACHABLE");
  }
  return authoringRequest<{ objectKey: string; mediaUrl: string }>(
    `EXAM/${id}/media/uploads/complete`,
    "POST",
    { objectKey: ticket.objectKey },
  );
}
