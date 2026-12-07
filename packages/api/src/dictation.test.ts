import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import {
  dictationKeys,
  dictationMutations,
  dictationQueries,
} from "./dictation";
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
  return { api, client, fetchMock, sent };
}

describe("dictationQueries.catalogue", () => {
  it("fills in what the BFF used to: newest first, first page of 12", async () => {
    const { api, client, sent } = setup();

    await client.fetchQuery(dictationQueries.catalogue(api));

    expect(sent().method).toBe("GET");
    expect(sent().url).toBe(
      "http://api.test/api/dictation/catalogue?order=recent&page=0&size=12",
    );
  });

  it("sends the filters that are set and leaves out those that are not", async () => {
    const { api, client, sent } = setup();

    await client.fetchQuery(
      dictationQueries.catalogue(api, {
        topic: "Travel",
        level: null,
        progress: "",
        title: undefined,
        order: "title",
        page: 0,
        size: 5,
      }),
    );

    expect(Object.fromEntries(new URL(sent().url).searchParams)).toEqual({
      topic: "Travel",
      order: "title",
      page: "0",
      size: "5",
    });
  });

  it("caps the page size, which the backend would otherwise trust", async () => {
    const { api, client, sent } = setup();

    await client.fetchQuery(dictationQueries.catalogue(api, { size: 5000 }));

    expect(new URL(sent().url).searchParams.get("size")).toBe("100");
  });

  it("gives back what the backend answered", async () => {
    const { api, client } = setup(() => Response.json({ items: [], page: 0 }));

    await expect(
      client.fetchQuery(dictationQueries.catalogue(api)),
    ).resolves.toEqual({ items: [], page: 0 });
  });
});

describe("dictationQueries.lessons", () => {
  it("asks for the first page of 20 and searches by title", async () => {
    const { api, client, sent } = setup();

    await client.fetchQuery(dictationQueries.lessons(api));
    await client.fetchQuery(
      dictationQueries.lessons(api, { title: "airport", page: 2, size: 15 }),
    );

    expect(sent(0).url).toBe(
      "http://api.test/api/dictation/lessons?page=0&size=20",
    );
    expect(Object.fromEntries(new URL(sent(1).url).searchParams)).toEqual({
      title: "airport",
      page: "2",
      size: "15",
    });
  });
});

describe("dictationQueries.lesson", () => {
  it("puts the id in the path, escaped", async () => {
    const { api, client, sent } = setup();

    await client.fetchQuery(dictationQueries.lesson(api, "a b/c"));

    expect(sent().url).toBe("http://api.test/api/dictation/lessons/a%20b%2Fc");
  });

  it("fails with the backend's own code when the lesson is not there", async () => {
    const { api, client } = setup(() =>
      Response.json({ code: "DICTATION_LESSON_NOT_FOUND" }, { status: 404 }),
    );

    const failure = await client
      .fetchQuery(dictationQueries.lesson(api, "missing"))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      status: 404,
      kind: "NOT_FOUND",
      code: "DICTATION_LESSON_NOT_FOUND",
    });
  });
});

describe("dictationQueries.stats", () => {
  it("covers 7 days unless asked for another period", async () => {
    const { api, client, sent } = setup();

    await client.fetchQuery(dictationQueries.stats(api));
    await client.fetchQuery(dictationQueries.stats(api, { periodDays: 30 }));

    expect(sent(0).url).toBe(
      "http://api.test/api/dictation/stats?periodDays=7",
    );
    expect(sent(1).url).toBe(
      "http://api.test/api/dictation/stats?periodDays=30",
    );
  });
});

describe("dictationQueries.mistakes", () => {
  it("reads the learner's mistakes across every lesson", async () => {
    const { api, client, sent } = setup(() => Response.json([]));

    await expect(
      client.fetchQuery(dictationQueries.mistakes(api)),
    ).resolves.toEqual([]);

    expect(sent().url).toBe("http://api.test/api/dictation/mistakes");
  });
});

describe("dictationMutations.submit", () => {
  const submission = { sentenceId: "s1", cleared: true };

  async function submit(variables: {
    sentenceId: string;
    response: string;
    submissionId?: string | null;
  }) {
    const context = setup(() => Response.json(submission));
    const result = await context.client
      .getMutationCache()
      .build(context.client, dictationMutations.submit(context.api))
      .execute(variables);
    return { ...context, result };
  }

  it("posts the answer to the sentence and returns the verdict", async () => {
    const { result, sent } = await submit({
      sentenceId: "s 1",
      response: "good morning",
      submissionId: "submission-1",
    });

    expect(result).toEqual(submission);
    expect(sent().method).toBe("POST");
    expect(sent().url).toBe(
      "http://api.test/api/dictation/sentences/s%201/attempts",
    );
    await expect(sent().json()).resolves.toEqual({
      response: "good morning",
      submissionId: "submission-1",
    });
  });

  it.each([undefined, null])(
    "leaves submissionId out when it is %s",
    async (submissionId) => {
      const { sent } = await submit({
        sentenceId: "s1",
        response: "hello",
        submissionId,
      });

      await expect(sent().json()).resolves.toEqual({ response: "hello" });
    },
  );

  it("rejects with an ApiError when the backend refuses", async () => {
    const { api, client } = setup(() =>
      Response.json({ code: "ATTEMPT_LIMIT" }, { status: 429 }),
    );

    await expect(
      client
        .getMutationCache()
        .build(client, dictationMutations.submit(api))
        .execute({ sentenceId: "s1", response: "hello" }),
    ).rejects.toMatchObject({
      kind: "TOO_MANY_REQUESTS",
      code: "ATTEMPT_LIMIT",
    });
  });
});

describe("dictationKeys", () => {
  it("treats a default asked for explicitly as the query that leaves it out", () => {
    expect(
      dictationKeys.catalogue({ page: 0, size: 12, order: "recent" }),
    ).toEqual(dictationKeys.catalogue());
    expect(dictationKeys.catalogue({ topic: null, title: "" })).toEqual(
      dictationKeys.catalogue(),
    );
    expect(dictationKeys.stats({ periodDays: 7 })).toEqual(
      dictationKeys.stats(),
    );
  });

  it("tells different queries apart", () => {
    expect(dictationKeys.catalogue({ page: 1 })).not.toEqual(
      dictationKeys.catalogue({ page: 0 }),
    );
    expect(dictationKeys.stats({ periodDays: 30 })).not.toEqual(
      dictationKeys.stats(),
    );
    expect(dictationKeys.lesson("a")).not.toEqual(dictationKeys.lesson("b"));
  });

  it("starts every key with `all`, so one call can refresh the module", () => {
    for (const key of [
      dictationKeys.catalogue(),
      dictationKeys.lessons(),
      dictationKeys.lesson("a"),
      dictationKeys.stats(),
      dictationKeys.mistakes(),
    ]) {
      expect(key.slice(0, dictationKeys.all.length)).toEqual(dictationKeys.all);
    }
  });

  it("has a prefix for every lesson and every stats period", () => {
    expect(dictationKeys.lesson("a").slice(0, 2)).toEqual(
      dictationKeys.anyLesson,
    );
    expect(dictationKeys.stats({ periodDays: 30 }).slice(0, 2)).toEqual(
      dictationKeys.anyStats,
    );
  });

  it("is the key the query options use", () => {
    const { api } = setup();

    expect(dictationQueries.lesson(api, "a").queryKey).toEqual(
      dictationKeys.lesson("a"),
    );
    expect(dictationQueries.mistakes(api).queryKey).toEqual(
      dictationKeys.mistakes(),
    );
  });
});
