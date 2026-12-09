import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { AuthoringKind, type SaveAuthoringBody } from "./authoring";
import {
  authoringAutosaveKeys,
  authoringAutosaveMutations,
  authoringAutosaveQueries,
} from "./authoringAutosave";
import { createApiClient } from "./client";
import { ApiError } from "./error";

function setup(respond: () => Response = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(async () =>
    respond(),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = () => {
    const request = fetchMock.mock.calls[0]?.[0];
    if (!request) throw new Error("no request");
    return request;
  };
  return { api, client, sent, pathname: () => new URL(sent().url).pathname };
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
const STORED = {
  version: 4,
  savedAt: "2026-12-09T10:00:00Z",
  document: { version: 2, metadata: {}, content: {} },
};
const DOCUMENT = { version: 2, metadata: {}, content: {} } as SaveAuthoringBody;

describe("authoringAutosaveQueries.get", () => {
  it("reads the autosave of a document by its kind and id", async () => {
    const context = setup(() => Response.json(STORED));

    await expect(
      context.client.fetchQuery(
        authoringAutosaveQueries.get(context.api, AuthoringKind.EXAM, ID),
      ),
    ).resolves.toEqual(STORED);

    expect(context.sent().method).toBe("GET");
    expect(context.pathname()).toBe(`/api/admin/authoring-drafts/EXAM/${ID}`);
  });

  it("asks for `new` when the document has no id yet", async () => {
    const context = setup(() => Response.json(STORED));

    await context.client.fetchQuery(
      authoringAutosaveQueries.get(
        context.api,
        AuthoringKind.FLASHCARD_SET,
        null,
      ),
    );

    expect(context.pathname()).toBe(
      "/api/admin/authoring-drafts/FLASHCARD_SET/new",
    );
  });

  it("settles to null when there is no autosave", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      context.client.fetchQuery(
        authoringAutosaveQueries.get(
          context.api,
          AuthoringKind.DICTATION_LESSON,
          ID,
        ),
      ),
    ).resolves.toBeNull();
  });

  it("keys an autosave by its kind and id, apart from every other", () => {
    expect(
      authoringAutosaveKeys.document(AuthoringKind.EXAM, null),
    ).not.toEqual(authoringAutosaveKeys.document(AuthoringKind.EXAM, ID));
    expect(
      authoringAutosaveKeys.document(AuthoringKind.EXAM, ID).slice(0, 1),
    ).toEqual(authoringAutosaveKeys.all);
  });
});

describe("authoringAutosaveMutations.save", () => {
  it("writes over the autosave, quoting the version it holds, and settles to the next", async () => {
    const context = setup(() =>
      Response.json({ version: 5, savedAt: STORED.savedAt }),
    );

    await expect(
      run(context, authoringAutosaveMutations.save(context.api), {
        kind: AuthoringKind.EXAM,
        contentId: ID,
        version: 4,
        document: DOCUMENT,
      }),
    ).resolves.toEqual({ version: 5, savedAt: STORED.savedAt });

    expect(context.sent().method).toBe("PUT");
    expect(context.pathname()).toBe(`/api/admin/authoring-drafts/EXAM/${ID}`);
    expect(await context.sent().clone().json()).toEqual({
      version: 4,
      document: DOCUMENT,
    });
  });

  it("leaves the version out when the server holds no autosave yet", async () => {
    const context = setup(() =>
      Response.json({ version: 0, savedAt: STORED.savedAt }),
    );

    await run(context, authoringAutosaveMutations.save(context.api), {
      kind: AuthoringKind.EXAM,
      contentId: null,
      version: null,
      document: DOCUMENT,
    });

    expect(context.pathname()).toBe("/api/admin/authoring-drafts/EXAM/new");
    expect(await context.sent().clone().json()).toEqual({
      document: DOCUMENT,
    });
  });

  it("tells a write over an autosave another tab changed by its conflict code", async () => {
    const context = setup(() =>
      Response.json({ code: "CONTENT_CHANGED" }, { status: 409 }),
    );

    const failure = await run(
      context,
      authoringAutosaveMutations.save(context.api),
      {
        kind: AuthoringKind.EXAM,
        contentId: ID,
        version: 1,
        document: DOCUMENT,
      },
    ).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      kind: "CONFLICT",
      code: "CONTENT_CHANGED",
    });
  });
});

describe("authoringAutosaveMutations.discard", () => {
  it("deletes the autosave and settles to nothing", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, authoringAutosaveMutations.discard(context.api), {
        kind: AuthoringKind.FLASHCARD_SET,
        contentId: ID,
      }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("DELETE");
    expect(context.pathname()).toBe(
      `/api/admin/authoring-drafts/FLASHCARD_SET/${ID}`,
    );
  });

  it("fails with the backend's own code when it is refused", async () => {
    const context = setup(() =>
      Response.json({ code: "ACCESS_DENIED" }, { status: 403 }),
    );

    await expect(
      run(context, authoringAutosaveMutations.discard(context.api), {
        kind: AuthoringKind.EXAM,
        contentId: null,
      }),
    ).rejects.toMatchObject({ kind: "FORBIDDEN", code: "ACCESS_DENIED" });
  });
});
