const KIB = 1024;
const MIB = 1024 * KIB;

/**
 * What a body may weigh before the proxy refuses it, so that an oversized
 * request is stopped here rather than streamed on to Spring, which would read
 * all of it before saying no. A small JSON body gets 128 KiB; the endpoints
 * that carry more are named below, each by name.
 */

/** Spring's own `spring.servlet.multipart.max-request-size`: a bigger upload is refused there anyway. */
export const MULTIPART_LIMIT = 13 * MIB;

/**
 * What a batch import may weigh: 8 MiB of the text, and a kilobyte over it for
 * the form around the file. Spring's own ceiling is five thousand cards.
 */
const IMPORT_LIMIT = 8 * MIB + KIB;

/** Everything that is not an upload and not named below - JSON above all. */
export const DEFAULT_LIMIT = 128 * KIB;

type Allowance = {
  method: string;
  /** The path without its leading slash, as the route builds it. */
  path: RegExp;
  bytes: number;
};

const ID = "[A-Za-z0-9_-]+";
const SECTION = "[A-Za-z_]+";
const ADMIN_CONTENT = "(?:flashcards/sets|dictation/lessons|exams)";

/**
 * The endpoints that carry a lot of JSON, each with what it may weigh.
 * An endpoint is listed by name, never by a pattern wide enough to take a
 * neighbour with it: a new one that needs more than the default has to be
 * added here, with the reason.
 */
export const ALLOWANCES: readonly Allowance[] = [
  // A learner's own flashcards: a set created with its cards, and a batch of
  // cards imported into one.
  { method: "POST", path: /^api\/flashcards\/my-sets$/, bytes: 4 * MIB },
  {
    method: "POST",
    path: new RegExp(`^api/flashcards/my-sets/${ID}/cards/import$`),
    bytes: 4 * MIB,
  },
  // An exam being sat: every answer so far, saved as a draft and handed in, for
  // the whole attempt and for one section of it. The other exam calls carry no
  // answers and keep the default.
  {
    method: "PUT",
    path: new RegExp(`^api/exam-attempts/${ID}/draft$`),
    bytes: 256 * KIB,
  },
  {
    method: "POST",
    path: new RegExp(`^api/exam-attempts/${ID}/submit$`),
    bytes: 256 * KIB,
  },
  {
    method: "PUT",
    path: new RegExp(`^api/exam-attempts/${ID}/sections/${SECTION}/draft$`),
    bytes: 256 * KIB,
  },
  {
    method: "POST",
    path: new RegExp(`^api/exam-attempts/${ID}/sections/${SECTION}/submit$`),
    bytes: 256 * KIB,
  },
  // A marking's report and transcript, with its review and its correction.
  {
    method: "POST",
    path: new RegExp(`^api/admin/gradings/${ID}/(?:assign|review|correct)$`),
    bytes: 256 * KIB,
  },
  // A spoken question, sent as a raw `audio/wav` body rather than JSON or a
  // form. Spring refuses a longer recording itself (`TUTOR_AUDIO_TOO_LARGE`),
  // so this only has to stop a body that is far too big. It is the only
  // endpoint with a body that is neither JSON nor multipart.
  { method: "POST", path: /^api\/tutor\/recordings$/, bytes: 2_100_000 },
  // A batch of cards or lessons being checked or imported by an administrator.
  // It goes as a form whose one part is the batch's JSON text, held to 8 MiB of
  // that text rather than to the 13 MiB any form may weigh. Media is not named. It is
  // a form too (`/media` on flashcards, dictation and exams), 12 MiB of file at
  // most, and Spring refuses anything over 13 MiB of request: that is
  // `MULTIPART_LIMIT`, so the default for a form already is the right one.
  {
    method: "POST",
    path: /^api\/admin\/(?:flashcards|dictation)\/import\/validate$/,
    bytes: IMPORT_LIMIT,
  },
  {
    method: "POST",
    path: new RegExp(`^api/admin/flashcards/sets/${ID}/import$`),
    bytes: IMPORT_LIMIT,
  },
  {
    method: "POST",
    path: /^api\/admin\/dictation\/import$/,
    bytes: IMPORT_LIMIT,
  },
  // A content tree being checked, created or saved by an administrator.
  {
    method: "POST",
    path: /^api\/admin\/exams\/authoring\/validate$/,
    bytes: 2 * MIB,
  },
  {
    method: "POST",
    path: new RegExp(`^api/admin/${ADMIN_CONTENT}/authoring$`),
    bytes: 2 * MIB,
  },
  {
    method: "PUT",
    path: new RegExp(`^api/admin/${ADMIN_CONTENT}/${ID}/authoring$`),
    bytes: 2 * MIB,
  },
];

/** The largest body the request may carry, from what it is and where it goes. */
export function bodyLimit(
  method: string,
  path: string,
  contentType: string | null,
): number {
  const allowed = ALLOWANCES.find(
    (entry) => entry.method === method && entry.path.test(path),
  );
  if (allowed) return allowed.bytes;
  const type = contentType?.split(";")[0]?.trim().toLowerCase();
  return type === "multipart/form-data" ? MULTIPART_LIMIT : DEFAULT_LIMIT;
}

/** The answer to a body over its limit. */
export function requestTooLarge(): Response {
  return Response.json(
    { code: "REQUEST_TOO_LARGE" },
    { status: 413, headers: { "cache-control": "no-store" } },
  );
}

class BodyTooLarge extends Error {
  constructor(readonly limit: number) {
    super(`Request body is over ${limit} bytes`);
    this.name = "BodyTooLarge";
  }
}

export type GuardedBody = {
  /** Set when the declared length is already over: answer with it and read nothing. */
  refusal: Response | null;
  /** The body to send on. It fails, and stops reading the upload, the moment it passes the limit. */
  body: ReadableStream<Uint8Array> | null;
  /** Whether the stream was cut for being over the limit - what a failed send is then put down to. */
  exceeded: () => boolean;
};

/**
 * Holds a request body to `limit` bytes, in two ways. A `Content-Length` over
 * the limit is refused before a byte is read. And since the header may be
 * missing (a chunked upload) or not be believed, the bytes are counted as they
 * pass as well: the body fails when it crosses the limit, which stops the read
 * from the client and aborts the send to Spring.
 */
export function guardBody(request: Request, limit: number): GuardedBody {
  let exceeded = false;
  const declared = request.headers.get("content-length");
  if (declared !== null && /^\d+$/.test(declared) && Number(declared) > limit) {
    exceeded = true;
    return { refusal: requestTooLarge(), body: null, exceeded: () => exceeded };
  }
  if (!request.body) {
    return { refusal: null, body: null, exceeded: () => exceeded };
  }

  let seen = 0;
  const body = request.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        seen += chunk.byteLength;
        if (seen > limit) {
          exceeded = true;
          controller.error(new BodyTooLarge(limit));
          return;
        }
        controller.enqueue(chunk);
      },
    }),
  );
  return { refusal: null, body, exceeded: () => exceeded };
}
