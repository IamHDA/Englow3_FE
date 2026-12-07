import type {
  ExamMediaTicket,
  StartExamMediaUploadVariables,
  UploadedExamMedia,
} from "@englow3/api";

/** Why an upload stopped before or while the bytes went to storage, as a code. */
export class ExamMediaError extends Error {
  constructor(readonly code: string) {
    super(code);
    this.name = "ExamMediaError";
  }
}

/** The two calls to the backend that frame the upload; see `useExamMediaUpload`. */
export type ExamMediaSteps = {
  start: (input: StartExamMediaUploadVariables) => Promise<ExamMediaTicket>;
  complete: (input: {
    id: string;
    objectKey: string;
  }) => Promise<UploadedExamMedia>;
};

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
    throw new ExamMediaError("MEDIA_SIZE_OR_FORMAT_INVALID");
  return type;
}
/** Large bytes go directly to storage, never through a Vercel function. No write is retried automatically. */
export async function uploadExamMedia(
  id: string,
  file: File,
  steps: ExamMediaSteps,
): Promise<UploadedExamMedia> {
  const contentType = examMediaType(file);
  const ticket = await steps.start({
    id,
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
    throw new ExamMediaError("MEDIA_UPLOAD_URL_INVALID");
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
    throw new ExamMediaError("MEDIA_STORAGE_UNREACHABLE");
  }
  return steps.complete({ id, objectKey: ticket.objectKey });
}
