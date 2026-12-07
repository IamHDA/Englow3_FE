import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient, type ApiClient } from "./client";
import { ApiError } from "./error";
import { roadmapKeys, roadmapMutations, roadmapQueries } from "./roadmap";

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

const noContent = () => new Response(null, { status: 204 });

describe("roadmapQueries.current", () => {
  it("reads the learner's own roadmap", async () => {
    const { api, client, sent } = setup(() => Response.json({ id: "r1" }));

    await expect(
      client.fetchQuery(roadmapQueries.current(api)),
    ).resolves.toEqual({ id: "r1" });

    expect(sent().method).toBe("GET");
    expect(sent().url).toBe("http://api.test/api/roadmap");
  });

  it("answers null for a learner who never had a roadmap (204)", async () => {
    const { api, client } = setup(noContent);

    await expect(
      client.fetchQuery(roadmapQueries.current(api)),
    ).resolves.toBeNull();
  });

  it("fails with the backend's own code", async () => {
    const { api, client } = setup(() =>
      Response.json({ code: "ROADMAP_GENERATING" }, { status: 409 }),
    );

    const failure = await client
      .fetchQuery(roadmapQueries.current(api))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ status: 409, code: "ROADMAP_GENERATING" });
  });
});

describe("roadmapQueries.latestLevelCheck", () => {
  it("reads the most recent level check", async () => {
    const { api, client, sent } = setup(() =>
      Response.json({ examAttemptId: "a1", status: "SCORED" }),
    );

    await expect(
      client.fetchQuery(roadmapQueries.latestLevelCheck(api)),
    ).resolves.toEqual({ examAttemptId: "a1", status: "SCORED" });

    expect(sent().url).toBe("http://api.test/api/roadmap/level-checks/latest");
  });

  it("answers null when the learner never started one (204)", async () => {
    const { api, client } = setup(noContent);

    await expect(
      client.fetchQuery(roadmapQueries.latestLevelCheck(api)),
    ).resolves.toBeNull();
  });
});

describe("roadmapMutations", () => {
  /** Runs a mutation the way `useMutation` would, without React. */
  async function run<Data>(
    pick: (api: ApiClient) => MutationOptions<Data, Error, void>,
    respond: () => Response,
  ) {
    const context = setup(respond);
    const result = context.client
      .getMutationCache()
      .build(context.client, pick(context.api))
      .execute();
    return { ...context, result };
  }

  it("creates the roadmap with a POST and no body", async () => {
    const { result, sent } = await run(roadmapMutations.create, () =>
      Response.json({ id: "r1" }),
    );

    await expect(result).resolves.toEqual({ id: "r1" });
    expect(sent().method).toBe("POST");
    expect(sent().url).toBe("http://api.test/api/roadmap");
  });

  it("abandons the roadmap with a DELETE and settles without content", async () => {
    const { result, sent } = await run(roadmapMutations.abandon, noContent);

    await expect(result).resolves.toBeUndefined();
    expect(sent().method).toBe("DELETE");
    expect(sent().url).toBe("http://api.test/api/roadmap");
  });

  it("starts the level check, or resumes the open one", async () => {
    const { result, sent } = await run(roadmapMutations.startLevelCheck, () =>
      Response.json({ examAttemptId: "a1", examId: "e1", resumed: true }),
    );

    await expect(result).resolves.toEqual({
      examAttemptId: "a1",
      examId: "e1",
      resumed: true,
    });
    expect(sent().method).toBe("POST");
    expect(sent().url).toBe("http://api.test/api/roadmap/level-checks");
  });

  it("refuses with the backend's code when the paper is missing", async () => {
    const { result } = await run(roadmapMutations.startLevelCheck, () =>
      Response.json({ code: "LEVEL_CHECK_PAPER_NOT_FOUND" }, { status: 404 }),
    );

    await expect(result).rejects.toMatchObject({
      status: 404,
      kind: "NOT_FOUND",
      code: "LEVEL_CHECK_PAPER_NOT_FOUND",
    });
  });
});

describe("roadmapKeys", () => {
  it("puts every key under `all`, so one call can refresh the module", () => {
    for (const key of [roadmapKeys.current(), roadmapKeys.latestLevelCheck()]) {
      expect(key.slice(0, roadmapKeys.all.length)).toEqual(roadmapKeys.all);
    }
  });
});
