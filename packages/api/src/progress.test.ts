import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import { ApiError } from "./error";
import {
  DailyQuestKind,
  DailyTaskKind,
  DailyTaskStatus,
  OverviewContentKind,
  progressKeys,
  progressQueries,
} from "./progress";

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
  return { api, client, sent };
}

describe("progressKeys", () => {
  it("starts every key with `all`", () => {
    expect(progressKeys.dailyPath().slice(0, progressKeys.all.length)).toEqual(
      progressKeys.all,
    );
    expect(
      progressKeys.adminOverview().slice(0, progressKeys.all.length),
    ).toEqual(progressKeys.all);
  });
});

describe("progressQueries.dailyPath", () => {
  it("reads the learner's own path, which takes no argument", async () => {
    const path = { streakDays: 3, tasks: [], quests: [] };
    const { api, client, sent } = setup(() => Response.json(path));

    await expect(
      client.fetchQuery(progressQueries.dailyPath(api)),
    ).resolves.toEqual(path);

    expect(sent().method).toBe("GET");
    expect(sent().url).toBe("http://api.test/api/daily-path");
  });

  it("passes a missing roadmap stage on as it came", async () => {
    const { api, client } = setup(() =>
      Response.json({ streakDays: 0, roadmapStageTitle: null }),
    );

    await expect(
      client.fetchQuery(progressQueries.dailyPath(api)),
    ).resolves.toMatchObject({ roadmapStageTitle: null });
  });

  it("fails with the backend's own code", async () => {
    const { api, client } = setup(() =>
      Response.json({ code: "INTERNAL_ERROR" }, { status: 500 }),
    );

    const failure = await client
      .fetchQuery(progressQueries.dailyPath(api))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ status: 500 });
  });
});

describe("the enums", () => {
  it("name the values the backend sends", () => {
    expect(Object.values(DailyTaskKind)).toEqual([
      "FLASHCARD_REVIEW",
      "DICTATION",
      "WRITING",
      "SPEAKING",
      "MILESTONE",
    ]);
    expect(Object.values(DailyTaskStatus)).toEqual([
      "COMPLETED",
      "CURRENT",
      "UPCOMING",
    ]);
    expect(Object.values(DailyQuestKind)).toEqual([
      "REVIEW_DUE_CARDS",
      "TYPE_SENTENCES",
      "PRACTISE_EVERY_DAY",
    ]);
  });
});

describe("progressQueries.adminOverview", () => {
  it("reads the overview, which takes no argument", async () => {
    const overview = {
      content: [
        {
          kind: OverviewContentKind.EXAM,
          drafts: 1,
          pendingReview: 2,
          published: 3,
        },
      ],
      pendingReviewTotal: 2,
      learners: 4,
      periodDays: 7,
    };
    const { api, client, sent } = setup(() => Response.json(overview));

    await expect(
      client.fetchQuery(progressQueries.adminOverview(api)),
    ).resolves.toEqual(overview);

    expect(sent().method).toBe("GET");
    expect(sent().url).toBe("http://api.test/api/admin/overview");
  });

  it("fails as a refusal the screen can tell apart when the account is not staff", async () => {
    const { api, client } = setup(() =>
      Response.json({ code: "ACCESS_DENIED" }, { status: 403 }),
    );

    const failure = await client
      .fetchQuery(progressQueries.adminOverview(api))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ kind: "FORBIDDEN", status: 403 });
  });
});
