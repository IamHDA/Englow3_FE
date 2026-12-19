import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import { ApiError } from "./error";
import {
  ContentKind,
  ContentStatus,
  contentImportMutations,
  contentKeys,
  contentMutations,
  contentQueries,
} from "./content";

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
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  const pathname = (call = 0) => new URL(sent(call).url).pathname;
  return { api, client, sent, params, pathname };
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
const PAGE = { items: [], page: 0, size: 20, totalItems: 0, totalPages: 0 };

describe("contentQueries.list", () => {
  it.each([
    [ContentKind.FLASHCARD_SET, "/api/admin/flashcards/sets"],
    [ContentKind.DICTATION_LESSON, "/api/admin/dictation/lessons"],
  ])("reads the %s list from %s", async (kind, path) => {
    const context = setup(() => Response.json(PAGE));

    await expect(
      context.client.fetchQuery(contentQueries.list(context.api, { kind })),
    ).resolves.toEqual(PAGE);

    expect(context.sent().method).toBe("GET");
    expect(context.pathname()).toBe(path);
  });

  it("asks for the first 20 at every status, and sends no filter that is not set", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      contentQueries.list(context.api, {
        kind: ContentKind.FLASHCARD_SET,
        status: null,
        title: "",
      }),
    );

    expect(context.params()).toEqual({ page: "0", size: "20" });
  });

  it("sends the status, the title and the page it is given", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      contentQueries.list(context.api, {
        kind: ContentKind.DICTATION_LESSON,
        status: ContentStatus.PENDING_REVIEW,
        title: "ielts",
        page: 2,
        size: 10,
      }),
    );

    expect(context.params()).toEqual({
      status: "PENDING_REVIEW",
      title: "ielts",
      page: "2",
      size: "10",
    });
  });

  it("caps a page at 100 as the BFF did", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      contentQueries.list(context.api, {
        kind: ContentKind.FLASHCARD_SET,
        size: 5000,
      }),
    );

    expect(context.params().size).toBe("100");
  });

  it("keys a read by its kind and what is sent, so a default and an explicit default are one read", () => {
    const flashcards = { kind: ContentKind.FLASHCARD_SET };

    expect(contentKeys.list(flashcards)).toEqual(
      contentKeys.list({ ...flashcards, page: 0, size: 20, title: "" }),
    );
    expect(contentKeys.list(flashcards)).not.toEqual(
      contentKeys.list({ kind: ContentKind.DICTATION_LESSON }),
    );
    expect(contentKeys.list(flashcards).slice(0, 2)).toEqual(
      contentKeys.lists(),
    );
  });

  it("fails with the backend's own code when the account is not staff", async () => {
    const context = setup(() =>
      Response.json({ code: "ACCESS_DENIED" }, { status: 403 }),
    );

    const failure = await context.client
      .fetchQuery(
        contentQueries.list(context.api, { kind: ContentKind.FLASHCARD_SET }),
      )
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ kind: "FORBIDDEN", status: 403 });
  });
});

describe("contentMutations", () => {
  const actions = [
    ["submitForReview", "submit-for-review"],
    ["approve", "approve"],
    ["publish", "publish"],
    ["archive", "archive"],
    ["restore", "restore"],
  ] as const;

  it.each(
    actions.flatMap(([name, segment]) => [
      [
        name,
        ContentKind.FLASHCARD_SET,
        `/api/admin/flashcards/sets/${ID}/${segment}`,
      ],
      [
        name,
        ContentKind.DICTATION_LESSON,
        `/api/admin/dictation/lessons/${ID}/${segment}`,
      ],
    ]),
  )("%s on a %s posts to %s with no body", async (name, kind, path) => {
    const context = setup(() => Response.json({ id: ID, status: "PUBLISHED" }));

    await expect(
      run(context, contentMutations[name](context.api), { kind, id: ID }),
    ).resolves.toMatchObject({ id: ID });

    expect(context.sent().method).toBe("POST");
    expect(context.pathname()).toBe(path);
    expect(await context.sent().clone().text()).toBe("");
  });

  it.each([
    [ContentKind.FLASHCARD_SET, `/api/admin/flashcards/sets/${ID}/reject`],
    [ContentKind.DICTATION_LESSON, `/api/admin/dictation/lessons/${ID}/reject`],
  ])("rejects a %s with the note as it stands, at %s", async (kind, path) => {
    const context = setup(() => Response.json({ id: ID }));

    await run(context, contentMutations.reject(context.api), {
      kind,
      id: ID,
      note: "  the audio is unusable ",
    });

    expect(context.pathname()).toBe(path);
    expect(await context.sent().clone().json()).toEqual({
      note: "  the audio is unusable ",
    });
  });

  it("does not trim a blank note: refusing it is the backend's rule", async () => {
    const context = setup(() =>
      Response.json({ code: "REVIEW_NOTE_REQUIRED" }, { status: 400 }),
    );

    const failure = await run(context, contentMutations.reject(context.api), {
      kind: ContentKind.FLASHCARD_SET,
      id: ID,
      note: " ",
    }).catch((error: unknown) => error);

    expect(await context.sent().clone().json()).toEqual({ note: " " });
    expect(failure).toMatchObject({
      kind: "BAD_USER_INPUT",
      code: "REVIEW_NOTE_REQUIRED",
    });
  });

  it("surfaces the kind's own refusal code", async () => {
    const context = setup(() =>
      Response.json({ code: "DICTATION_LESSON_NOT_ARCHIVED" }, { status: 409 }),
    );

    const failure = await run(context, contentMutations.restore(context.api), {
      kind: ContentKind.DICTATION_LESSON,
      id: ID,
    }).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      kind: "CONFLICT",
      code: "DICTATION_LESSON_NOT_ARCHIVED",
    });
  });
});

describe("contentImportMutations", () => {
  const REPORT = {
    committed: false,
    acceptedCount: 1,
    rejectedCount: 1,
    rejections: [{ index: 1, lemma: "run", reason: "Duplicate" }],
  };

  /** The one part of the form the request carries: its headers, then the file as text. */
  async function part(context: Context) {
    const text = new TextDecoder().decode(
      new Uint8Array(await context.sent().clone().arrayBuffer()),
    );
    const [head, rest] = text.split("\r\n\r\n") as [string, string];
    return { head, file: rest.split("\r\n--")[0] };
  }

  it.each([
    [
      "validateFlashcardImport",
      undefined,
      "/api/admin/flashcards/import/validate",
    ],
    [
      "importFlashcards",
      { setId: ID },
      `/api/admin/flashcards/sets/${ID}/import`,
    ],
    [
      "validateDictationImport",
      undefined,
      "/api/admin/dictation/import/validate",
    ],
    ["importDictation", undefined, "/api/admin/dictation/import"],
  ] as const)(
    "%s sends the batch as the form's `import.json` file, to %s",
    async (name, extra, path) => {
      const context = setup(() => Response.json(REPORT));
      const json = '[{"lemma":"run"}]';

      const options = contentImportMutations[name](context.api);
      await run(
        context,
        options as MutationOptions<unknown, Error, never>,
        (extra ? { ...extra, json } : json) as never,
      );

      const request = context.sent();
      expect(request.method).toBe("POST");
      expect(context.pathname()).toBe(path);
      expect(request.headers.get("content-type")).toMatch(
        /^multipart\/form-data; boundary=/,
      );
      const { head, file } = await part(context);
      expect(head).toContain(
        'content-disposition: form-data; name="file"; filename="import.json"',
      );
      expect(head).toContain("content-type: application/json");
      expect(file).toBe(json);
    },
  );

  it("settles to the backend's report, rejected rows and all", async () => {
    const context = setup(() => Response.json(REPORT));

    await expect(
      run(
        context,
        contentImportMutations.validateFlashcardImport(context.api),
        "[]",
      ),
    ).resolves.toEqual(REPORT);
  });

  it("settles to a dictation report with its sentence count", async () => {
    const report = {
      committed: true,
      acceptedCount: 2,
      sentenceCount: 9,
      rejectedCount: 0,
      rejections: [],
    };
    const context = setup(() => Response.json(report));

    await expect(
      run(context, contentImportMutations.importDictation(context.api), "[]"),
    ).resolves.toEqual(report);
  });

  it("fails with the backend's own message for a file it refuses, which the screen shows as it came", async () => {
    const context = setup(() =>
      Response.json(
        { code: "IMPORT_TOO_LARGE", message: "At most 5000 cards" },
        { status: 400 },
      ),
    );

    const failure = await run(
      context,
      contentImportMutations.importFlashcards(context.api),
      { setId: ID, json: "[]" },
    ).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      code: "IMPORT_TOO_LARGE",
      serverMessage: "At most 5000 cards",
    });
  });

  it("fails with no message of its own when the proxy refuses the size", async () => {
    const context = setup(() =>
      Response.json({ code: "REQUEST_TOO_LARGE" }, { status: 413 }),
    );

    const failure = await run(
      context,
      contentImportMutations.importDictation(context.api),
      "[]",
    ).catch((error: unknown) => error);

    expect(failure).toMatchObject({
      status: 413,
      code: "REQUEST_TOO_LARGE",
      serverMessage: undefined,
    });
  });
});
