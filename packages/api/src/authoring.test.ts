import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import {
  AuthoringKind,
  authoringKeys,
  authoringMutations,
  authoringQueries,
  type SaveAuthoring,
} from "./authoring";
import { createApiClient } from "./client";
import { ApiError } from "./error";

function setup(respond: () => Response = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(async () =>
    respond(),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const pathname = (call = 0) => new URL(sent(call).url).pathname;
  return { api, client, sent, pathname };
}

type Context = ReturnType<typeof setup>;

/** Runs a mutation the way `useMutation` would, without React. */
function run<Data, Variables>(
  context: Context,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const ID = "11111111-1111-4111-8111-111111111111";
const DOCUMENT = { id: ID, version: 3, status: "DRAFT" };
const BODY = { version: 2, metadata: {}, content: {} } as SaveAuthoring;

const KINDS = [
  [AuthoringKind.FLASHCARD_SET, "/api/admin/flashcards/sets"],
  [AuthoringKind.DICTATION_LESSON, "/api/admin/dictation/lessons"],
  [AuthoringKind.EXAM, "/api/admin/exams"],
] as const;

describe("authoringQueries.document", () => {
  it.each(KINDS)("reads a %s from %s/{id}/authoring", async (kind, base) => {
    const context = setup(() => Response.json(DOCUMENT));

    await expect(
      context.client.fetchQuery(
        authoringQueries.document(context.api, kind, ID),
      ),
    ).resolves.toEqual(DOCUMENT);

    expect(context.sent().method).toBe("GET");
    expect(context.pathname()).toBe(`${base}/${ID}/authoring`);
  });

  it("keys a document by its kind and id", () => {
    expect(authoringKeys.document(AuthoringKind.EXAM, ID)).not.toEqual(
      authoringKeys.document(AuthoringKind.FLASHCARD_SET, ID),
    );
    expect(authoringKeys.document(AuthoringKind.EXAM, ID).slice(0, 1)).toEqual(
      authoringKeys.all,
    );
  });

  it("fails with the backend's own code and status", async () => {
    const context = setup(() =>
      Response.json({ code: "EXAM_NOT_FOUND" }, { status: 404 }),
    );

    const failure = await context.client
      .fetchQuery(
        authoringQueries.document(context.api, AuthoringKind.EXAM, ID),
      )
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      kind: "NOT_FOUND",
      code: "EXAM_NOT_FOUND",
    });
  });
});

describe("authoringMutations.save", () => {
  it.each(KINDS)(
    "creates a %s with a POST to %s/authoring",
    async (kind, base) => {
      const context = setup(() => Response.json(DOCUMENT));

      await expect(
        run(context, authoringMutations.save(context.api), {
          kind,
          body: BODY,
        }),
      ).resolves.toEqual(DOCUMENT);

      expect(context.sent().method).toBe("POST");
      expect(context.pathname()).toBe(`${base}/authoring`);
      expect(await context.sent().clone().json()).toEqual(BODY);
    },
  );

  it.each(KINDS)(
    "saves a %s over its document with a PUT to %s/{id}/authoring",
    async (kind, base) => {
      const context = setup(() => Response.json(DOCUMENT));

      await run(context, authoringMutations.save(context.api), {
        kind,
        id: ID,
        body: BODY,
      });

      expect(context.sent().method).toBe("PUT");
      expect(context.pathname()).toBe(`${base}/${ID}/authoring`);
      expect(await context.sent().clone().json()).toEqual(BODY);
    },
  );

  it("fails with the codes and the fields the backend refused it for", async () => {
    const context = setup(() =>
      Response.json(
        {
          code: "VALIDATION_FAILED",
          fieldErrors: { "metadata.title": "must not be blank" },
        },
        { status: 400 },
      ),
    );

    const failure = await run(context, authoringMutations.save(context.api), {
      kind: AuthoringKind.EXAM,
      body: BODY,
    }).catch((error: unknown) => error);

    expect(failure).toMatchObject({
      kind: "BAD_USER_INPUT",
      code: "VALIDATION_FAILED",
      fieldErrors: { "metadata.title": "must not be blank" },
    });
  });

  it("tells a save over a document someone else changed by its conflict code", async () => {
    const context = setup(() =>
      Response.json({ code: "CONTENT_CHANGED" }, { status: 409 }),
    );

    const failure = await run(context, authoringMutations.save(context.api), {
      kind: AuthoringKind.DICTATION_LESSON,
      id: ID,
      body: BODY,
    }).catch((error: unknown) => error);

    expect(failure).toMatchObject({
      kind: "CONFLICT",
      code: "CONTENT_CHANGED",
    });
  });
});

describe("authoringMutations.validateExam", () => {
  it("posts the tree to the validator and settles to nothing when it is accepted", async () => {
    const context = setup(() => new Response(null, { status: 200 }));

    await expect(
      run(context, authoringMutations.validateExam(context.api), BODY as never),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("POST");
    expect(context.pathname()).toBe("/api/admin/exams/authoring/validate");
    expect(await context.sent().clone().json()).toEqual(BODY);
  });

  it("fails with the rule the tree breaks", async () => {
    const context = setup(() =>
      Response.json({ code: "QUESTION_TYPE_NOT_IN_SECTION" }, { status: 400 }),
    );

    await expect(
      run(context, authoringMutations.validateExam(context.api), BODY as never),
    ).rejects.toMatchObject({ code: "QUESTION_TYPE_NOT_IN_SECTION" });
  });
});

describe("authoringMutations.uploadMedia", () => {
  const FILE = { contentType: "audio/mpeg", bytes: new Uint8Array([7, 8, 9]) };

  it.each([
    [AuthoringKind.FLASHCARD_SET, undefined, "/api/admin/flashcards/media"],
    [AuthoringKind.DICTATION_LESSON, undefined, "/api/admin/dictation/media"],
    [AuthoringKind.EXAM, ID, `/api/admin/exams/${ID}/media`],
  ] as const)("sends a %s file as a form to %s", async (kind, id, path) => {
    const context = setup(() => Response.json({ objectKey: "k", url: "u" }));

    await run(context, authoringMutations.uploadMedia(context.api), {
      kind,
      id,
      file: FILE,
    });

    const request = context.sent();
    expect(request.method).toBe("POST");
    expect(context.pathname()).toBe(path);
    expect(request.headers.get("content-type")).toMatch(
      /^multipart\/form-data; boundary=----englow3/,
    );
    const body = new TextDecoder().decode(
      new Uint8Array(await request.clone().arrayBuffer()),
    );
    expect(body).toContain(
      'content-disposition: form-data; name="file"; filename="media"',
    );
    expect(body).toContain(
      "content-type: audio/mpeg\r\n\r\n\u0007\u0008\u0009",
    );
  });

  it("settles to the key and where to read the file back", async () => {
    const context = setup(() =>
      Response.json({
        objectKey: "flashcards/a.mp3",
        url: "https://cdn/a.mp3",
      }),
    );

    await expect(
      run(context, authoringMutations.uploadMedia(context.api), {
        kind: AuthoringKind.FLASHCARD_SET,
        file: FILE,
      }),
    ).resolves.toEqual({
      objectKey: "flashcards/a.mp3",
      url: "https://cdn/a.mp3",
    });
  });

  it("settles to an empty url for an exam's file, which the backend answers with the key alone", async () => {
    const context = setup(() => Response.json({ objectKey: "exam/a.png" }));

    await expect(
      run(context, authoringMutations.uploadMedia(context.api), {
        kind: AuthoringKind.EXAM,
        id: ID,
        file: FILE,
      }),
    ).resolves.toEqual({ objectKey: "exam/a.png", url: "" });
  });

  it("sends nothing for an exam that has no id yet", async () => {
    const context = setup();

    await expect(
      run(context, authoringMutations.uploadMedia(context.api), {
        kind: AuthoringKind.EXAM,
        file: FILE,
      }),
    ).rejects.toThrow(/stored under the exam/);

    expect(context.sent).toThrow();
  });

  it("fails with the backend's code for a file it will not take", async () => {
    const context = setup(() =>
      Response.json({ code: "MEDIA_TYPE_NOT_ALLOWED" }, { status: 400 }),
    );

    await expect(
      run(context, authoringMutations.uploadMedia(context.api), {
        kind: AuthoringKind.DICTATION_LESSON,
        file: FILE,
      }),
    ).rejects.toMatchObject({ code: "MEDIA_TYPE_NOT_ALLOWED" });
  });
});

describe("an exam file's direct upload", () => {
  it("asks for a ticket with the type and the size", async () => {
    const context = setup(() =>
      Response.json({ objectKey: "pending", uploadUrl: "https://s3/x" }),
    );

    await expect(
      run(context, authoringMutations.startExamMediaUpload(context.api), {
        id: ID,
        contentType: "audio/mpeg",
        contentLength: 24,
      }),
    ).resolves.toEqual({ objectKey: "pending", uploadUrl: "https://s3/x" });

    expect(context.sent().method).toBe("POST");
    expect(context.pathname()).toBe(`/api/admin/exams/${ID}/media/uploads`);
    expect(await context.sent().clone().json()).toEqual({
      contentType: "audio/mpeg",
      contentLength: 24,
    });
  });

  it("completes the upload by the key the ticket named", async () => {
    const context = setup(() =>
      Response.json({ objectKey: "exam/sealed.mp3", mediaUrl: "https://s3/r" }),
    );

    await expect(
      run(context, authoringMutations.completeExamMediaUpload(context.api), {
        id: ID,
        objectKey: "pending",
      }),
    ).resolves.toEqual({
      objectKey: "exam/sealed.mp3",
      mediaUrl: "https://s3/r",
    });

    expect(context.pathname()).toBe(
      `/api/admin/exams/${ID}/media/uploads/complete`,
    );
    expect(await context.sent().clone().json()).toEqual({
      objectKey: "pending",
    });
  });
});
