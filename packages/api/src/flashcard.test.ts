import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import {
  flashcardKeys,
  flashcardMutations,
  flashcardQueries,
} from "./flashcard";

type Responder = (request: Request) => Response | Promise<Response>;

function setup(respond: Responder = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(
    async (request) => respond(request),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const paths = () =>
    fetchMock.mock.calls.map(([request]) => new URL(request.url).pathname);
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  return { api, client, sent, paths, params };
}

/** Runs a mutation the way `useMutation` would, without React. */
function run<Data, Variables>(
  context: ReturnType<typeof setup>,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const refuse = (status: number, code?: string) =>
  Response.json(code ? { code } : {}, { status });

const SET_PAGE = { items: [], page: 0, size: 20, totalItems: 0, totalPages: 0 };
const CATALOGUE_INFO = { topics: ["IELTS", "Travel"], totalDueCount: 4 };

/** Answers the two reads a shelf is made of. */
function shelfAnswers(request: Request) {
  return new URL(request.url).pathname.endsWith("/catalogue-info")
    ? Response.json(CATALOGUE_INFO)
    : Response.json(SET_PAGE);
}

describe("flashcardQueries.shelf", () => {
  it("reads the library's info and the sets side by side and answers both", async () => {
    const context = setup(shelfAnswers);

    await expect(
      context.client.fetchQuery(flashcardQueries.shelf(context.api)),
    ).resolves.toEqual({ catalogueInfo: CATALOGUE_INFO, sets: SET_PAGE });

    expect(context.paths().sort()).toEqual([
      "/api/flashcards/sets",
      "/api/flashcards/sets/catalogue-info",
    ]);
  });

  it("asks for the catalogue's first page of 20, due first, when nothing is given", async () => {
    const context = setup(shelfAnswers);

    await context.client.fetchQuery(flashcardQueries.shelf(context.api));

    const call = context.paths().indexOf("/api/flashcards/sets");
    expect(context.params(call)).toEqual({
      scope: "CATALOGUE",
      sortBy: "due",
      page: "0",
      size: "20",
    });
  });

  it("sends the filters a screen set, leaves out the ones it did not, and caps the size at 100", async () => {
    const context = setup(shelfAnswers);

    await context.client.fetchQuery(
      flashcardQueries.shelf(context.api, {
        scope: "MINE",
        topic: "Travel",
        title: null,
        sortBy: "progress",
        page: 2,
        size: 900,
      }),
    );

    const call = context.paths().indexOf("/api/flashcards/sets");
    expect(context.params(call)).toEqual({
      scope: "MINE",
      topic: "Travel",
      sortBy: "progress",
      page: "2",
      size: "100",
    });
  });

  it("leaves out a filter that is an empty string, as the BFF's query string did", async () => {
    const context = setup(shelfAnswers);

    await context.client.fetchQuery(
      flashcardQueries.shelf(context.api, { topic: "", title: "" }),
    );

    const call = context.paths().indexOf("/api/flashcards/sets");
    expect(context.params(call)).not.toHaveProperty("topic");
    expect(context.params(call)).not.toHaveProperty("title");
  });

  it("fails when the sets cannot be read, whatever the info says", async () => {
    const context = setup((request) =>
      new URL(request.url).pathname.endsWith("/catalogue-info")
        ? Response.json(CATALOGUE_INFO)
        : refuse(500),
    );

    await expect(
      context.client.fetchQuery(flashcardQueries.shelf(context.api)),
    ).rejects.toMatchObject({ kind: "INTERNAL_SERVER_ERROR" });
  });

  it("fails when the info cannot be read, whatever the sets say", async () => {
    const context = setup((request) =>
      new URL(request.url).pathname.endsWith("/catalogue-info")
        ? refuse(401)
        : Response.json(SET_PAGE),
    );

    await expect(
      context.client.fetchQuery(flashcardQueries.shelf(context.api)),
    ).rejects.toMatchObject({ kind: "UNAUTHENTICATED" });
  });

  it("treats a shelf left to its defaults and one that asks for them as the same query", () => {
    expect(flashcardKeys.shelf()).toEqual(
      flashcardKeys.shelf({
        scope: "CATALOGUE",
        topic: null,
        title: "",
        sortBy: "due",
        page: 0,
        size: 20,
      }),
    );
    expect(flashcardKeys.shelf({ size: 500 })).toEqual(
      flashcardKeys.shelf({ size: 100 }),
    );
    expect(flashcardKeys.shelf({ page: 1 })).not.toEqual(flashcardKeys.shelf());
    expect(flashcardKeys.shelf({ scope: "MINE" })).not.toEqual(
      flashcardKeys.shelf(),
    );
  });
});

describe("flashcardQueries.catalogueInfo", () => {
  it("reads the topics and the due count", async () => {
    const context = setup(() => Response.json(CATALOGUE_INFO));

    await expect(
      context.client.fetchQuery(flashcardQueries.catalogueInfo(context.api)),
    ).resolves.toEqual(CATALOGUE_INFO);

    expect(context.paths()).toEqual(["/api/flashcards/sets/catalogue-info"]);
  });
});

describe("flashcardQueries.setSummary", () => {
  it("reads one set with the id made safe for the path", async () => {
    const context = setup(() => Response.json({ id: "a/b" }));

    await context.client.fetchQuery(
      flashcardQueries.setSummary(context.api, "a/b"),
    );

    expect(new URL(context.sent().url).pathname).toBe(
      "/api/flashcards/sets/a%2Fb/summary",
    );
  });

  it("fails with the backend's code for a set that is not there", async () => {
    const context = setup(() => refuse(404, "FLASHCARD_SET_NOT_FOUND"));

    await expect(
      context.client.fetchQuery(flashcardQueries.setSummary(context.api, "x")),
    ).rejects.toMatchObject({
      kind: "NOT_FOUND",
      code: "FLASHCARD_SET_NOT_FOUND",
    });
  });
});

describe("flashcardQueries.setDetail", () => {
  it("asks for the first page of 30 when no page is given", async () => {
    const context = setup();

    await context.client.fetchQuery(
      flashcardQueries.setDetail(context.api, { id: "s1" }),
    );

    expect(context.paths()).toEqual(["/api/flashcards/sets/s1"]);
    expect(context.params()).toEqual({ page: "0", size: "30" });
  });

  it("keeps a page the screen asked for and caps the size at 100", async () => {
    const context = setup();

    await context.client.fetchQuery(
      flashcardQueries.setDetail(context.api, { id: "s1", page: 3, size: 400 }),
    );

    expect(context.params()).toEqual({ page: "3", size: "100" });
  });

  it("keeps the pages of one set under one prefix, apart from another set's", () => {
    const first = flashcardKeys.setDetail({ id: "s1", page: 0 });
    expect(first.slice(0, 3)).toEqual(flashcardKeys.setDetails("s1"));
    expect(flashcardKeys.setDetail({ id: "s1" })).toEqual(
      flashcardKeys.setDetail({ id: "s1", page: 0, size: 30 }),
    );
    expect(flashcardKeys.setDetail({ id: "s1", page: 1 })).not.toEqual(first);
    expect(flashcardKeys.setDetail({ id: "s2" })).not.toEqual(
      flashcardKeys.setDetail({ id: "s1" }),
    );
  });
});

describe("flashcardQueries.studyQueue", () => {
  it("asks for 20 cards when no limit is given, from the set's own path", async () => {
    const context = setup(() => Response.json([]));

    await expect(
      context.client.fetchQuery(
        flashcardQueries.studyQueue(context.api, { setId: "s1" }),
      ),
    ).resolves.toEqual([]);

    expect(context.paths()).toEqual(["/api/flashcards/sets/s1/study-queue"]);
    expect(context.params()).toEqual({ limit: "20" });
  });

  it("caps the limit at 100 and keeps a smaller one", async () => {
    const context = setup(() => Response.json([]));

    await context.client.fetchQuery(
      flashcardQueries.studyQueue(context.api, { setId: "s1", limit: 500 }),
    );
    await context.client.fetchQuery(
      flashcardQueries.studyQueue(context.api, { setId: "s1", limit: 5 }),
    );

    expect(context.params(0)).toEqual({ limit: "100" });
    expect(context.params(1)).toEqual({ limit: "5" });
  });
});

describe("flashcardQueries.stats", () => {
  it("covers 7 days when no period is given", async () => {
    const context = setup();

    await context.client.fetchQuery(flashcardQueries.stats(context.api));

    expect(context.paths()).toEqual(["/api/flashcards/stats"]);
    expect(context.params()).toEqual({ periodDays: "7" });
  });

  it("covers the period a screen asked for, as a query of its own", async () => {
    const context = setup();

    await context.client.fetchQuery(
      flashcardQueries.stats(context.api, { periodDays: 90 }),
    );

    expect(context.params()).toEqual({ periodDays: "90" });
    expect(flashcardKeys.stats({ periodDays: 90 })).not.toEqual(
      flashcardKeys.stats(),
    );
    expect(flashcardKeys.stats({ periodDays: 7 })).toEqual(
      flashcardKeys.stats(),
    );
  });
});

describe("flashcardQueries.mySet", () => {
  it("reads one of the viewer's own sets", async () => {
    const context = setup();

    await context.client.fetchQuery(flashcardQueries.mySet(context.api, "s1"));

    expect(context.paths()).toEqual(["/api/flashcards/my-sets/s1"]);
  });
});

describe("flashcardMutations.rate", () => {
  it("posts the rating and the seconds to the card's own path, and answers the review", async () => {
    const review = { flashcardId: "c1", status: "LEARNING", xpAwarded: 2 };
    const context = setup(() => Response.json(review));

    await expect(
      run(context, flashcardMutations.rate(context.api), {
        flashcardId: "c1",
        rating: "GOOD",
        timeSpentSeconds: 6,
      }),
    ).resolves.toEqual(review);

    expect(context.sent().method).toBe("POST");
    expect(new URL(context.sent().url).pathname).toBe(
      "/api/flashcards/c1/reviews",
    );
    await expect(context.sent().json()).resolves.toEqual({
      rating: "GOOD",
      timeSpentSeconds: 6,
    });
  });

  it("fails with the backend's refusal", async () => {
    const context = setup(() => refuse(404, "FLASHCARD_NOT_FOUND"));

    await expect(
      run(context, flashcardMutations.rate(context.api), {
        flashcardId: "c1",
        rating: "AGAIN",
        timeSpentSeconds: 0,
      }),
    ).rejects.toMatchObject({ kind: "NOT_FOUND", code: "FLASHCARD_NOT_FOUND" });
  });
});

describe("flashcardMutations on the viewer's own sets", () => {
  const input = {
    name: "Travel",
    description: null,
    topic: "Trips",
    targetLevel: null,
    visibility: "PRIVATE" as const,
    friendIds: null,
    cards: [
      {
        lemma: "ticket",
        definitionVi: "vé",
        partOfSpeech: null,
        ipaUs: "/ˈtɪkɪt/",
      },
    ],
    version: null,
  };

  it("creates a set without the fields a screen left null, with no friends unless it names some", async () => {
    const context = setup(() => Response.json({ id: "s1" }, { status: 201 }));

    await expect(
      run(context, flashcardMutations.createMySet(context.api), { input }),
    ).resolves.toEqual({ id: "s1" });

    expect(context.sent().method).toBe("POST");
    expect(new URL(context.sent().url).pathname).toBe(
      "/api/flashcards/my-sets",
    );
    const body = await context.sent().json();
    expect(body).toEqual({
      name: "Travel",
      topic: "Trips",
      visibility: "PRIVATE",
      friendIds: [],
      cards: [{ lemma: "ticket", definitionVi: "vé", ipaUs: "/ˈtɪkɪt/" }],
    });
  });

  it("sends no cards when the screen sends none, and the friends it names", async () => {
    const context = setup();

    await run(context, flashcardMutations.createMySet(context.api), {
      input: {
        ...input,
        visibility: "SELECTED_FRIENDS",
        friendIds: ["f1"],
        cards: null,
      },
    });

    const body = await context.sent().json();
    expect(body).toMatchObject({
      visibility: "SELECTED_FRIENDS",
      friendIds: ["f1"],
    });
    expect(body).not.toHaveProperty("cards");
  });

  it("updates a set at its own path with the version the editor loaded", async () => {
    const context = setup();

    await run(context, flashcardMutations.updateMySet(context.api), {
      id: "s1",
      input: { ...input, cards: null, version: 4 },
    });

    expect(context.sent().method).toBe("PUT");
    expect(new URL(context.sent().url).pathname).toBe(
      "/api/flashcards/my-sets/s1",
    );
    await expect(context.sent().json()).resolves.toMatchObject({ version: 4 });
  });

  it("fails an update of a stale version with the backend's code", async () => {
    const context = setup(() => refuse(409, "FLASHCARD_SET_VERSION_CONFLICT"));

    await expect(
      run(context, flashcardMutations.updateMySet(context.api), {
        id: "s1",
        input: { ...input, version: 1 },
      }),
    ).rejects.toMatchObject({
      kind: "CONFLICT",
      code: "FLASHCARD_SET_VERSION_CONFLICT",
    });
  });

  it("deletes a set with no content to answer", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, flashcardMutations.deleteMySet(context.api), { id: "s1" }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("DELETE");
    expect(new URL(context.sent().url).pathname).toBe(
      "/api/flashcards/my-sets/s1",
    );
  });

  it("adds, updates and deletes one card at the set's card paths", async () => {
    const context = setup((request) =>
      request.method === "DELETE"
        ? new Response(null, { status: 204 })
        : Response.json({ id: "c1" }),
    );
    const card = { lemma: "gate", definitionVi: "cổng", ipaUs: null };

    await run(context, flashcardMutations.addMyCard(context.api), {
      setId: "s1",
      input: card,
    });
    await run(context, flashcardMutations.updateMyCard(context.api), {
      setId: "s1",
      cardId: "c1",
      input: card,
    });
    await run(context, flashcardMutations.deleteMyCard(context.api), {
      setId: "s1",
      cardId: "c1",
    });

    expect(
      context
        .paths()
        .map((path, call) => `${context.sent(call).method} ${path}`),
    ).toEqual([
      "POST /api/flashcards/my-sets/s1/cards",
      "PUT /api/flashcards/my-sets/s1/cards/c1",
      "DELETE /api/flashcards/my-sets/s1/cards/c1",
    ]);
    await expect(context.sent(0).json()).resolves.toEqual({
      lemma: "gate",
      definitionVi: "cổng",
    });
  });

  it("imports many cards in one request with the duplicate policy, and answers the counts", async () => {
    const result = { setId: "s1", importedCount: 2, skippedCount: 1 };
    const context = setup(() => Response.json(result, { status: 201 }));

    await expect(
      run(context, flashcardMutations.importCards(context.api), {
        setId: "s1",
        duplicatePolicy: "SKIP_EXACT",
        cards: [
          { lemma: "a", definitionVi: "một", mnemonicTipVi: null },
          { lemma: "b", definitionVi: "hai" },
        ],
      }),
    ).resolves.toEqual(result);

    expect(context.sent().method).toBe("POST");
    expect(new URL(context.sent().url).pathname).toBe(
      "/api/flashcards/my-sets/s1/cards/import",
    );
    await expect(context.sent().json()).resolves.toEqual({
      cards: [
        { lemma: "a", definitionVi: "một" },
        { lemma: "b", definitionVi: "hai" },
      ],
      duplicatePolicy: "SKIP_EXACT",
    });
  });

  it("fails an import the backend finds too large with that status", async () => {
    const context = setup(() => refuse(413));

    await expect(
      run(context, flashcardMutations.importCards(context.api), {
        setId: "s1",
        duplicatePolicy: "KEEP",
        cards: [{ lemma: "a", definitionVi: "một" }],
      }),
    ).rejects.toMatchObject({ status: 413 });
  });
});

describe("flashcardKeys", () => {
  it("keeps every read and write under the one prefix", () => {
    for (const key of [
      flashcardKeys.shelf(),
      flashcardKeys.catalogueInfo(),
      flashcardKeys.setSummary("s1"),
      flashcardKeys.setDetail({ id: "s1" }),
      flashcardKeys.studyQueue({ setId: "s1" }),
      flashcardKeys.stats(),
      flashcardKeys.mySet("s1"),
    ]) {
      expect(key.slice(0, flashcardKeys.all.length)).toEqual(flashcardKeys.all);
    }
  });

  it("keeps the shelves under one prefix a screen can refresh", () => {
    expect(flashcardKeys.shelf({ scope: "MINE" }).slice(0, 2)).toEqual(
      flashcardKeys.shelves(),
    );
  });
});
