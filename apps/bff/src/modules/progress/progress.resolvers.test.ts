import { ApolloServer } from "@apollo/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { progressResolvers } from "./progress.resolvers.js";
import { resolvers, typeDefs } from "../../graphql/schema.js";
import { makeContext } from "../../test/makeContext.js";

describe("Query.dailyPath", () => {
  it("fails before calling the backend when there is no token", () => {
    const getDailyPath = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { progressApi: { getDailyPath } },
    });

    expect(() => progressResolvers.Query.dailyPath({}, {}, ctx)).toThrow(
      "Missing or invalid access token",
    );
    expect(getDailyPath).not.toHaveBeenCalled();
  });

  /**
   * No arguments to forward, and none to accept: a learner id in the query would
   * be a way to read someone else's plan. The backend takes it from the token.
   */
  it("asks for the caller's own path with no arguments", async () => {
    const getDailyPath = vi
      .fn()
      .mockResolvedValue({ streakDays: 3, tasks: [], quests: [] });
    const ctx = makeContext({ apis: { progressApi: { getDailyPath } } });

    const path = await progressResolvers.Query.dailyPath({}, {}, ctx);

    expect(getDailyPath).toHaveBeenCalledWith();
    expect(path).toEqual({ streakDays: 3, tasks: [], quests: [] });
  });
});

/**
 * A Writing or Speaking node is an exam paper (targetId) and one of its parts
 * (partId); two nodes can share the paper. The BFF must hand both through, and
 * leave partId null for every other kind.
 */
describe("DailyTask.partId - schema wiring", () => {
  const server = new ApolloServer({ typeDefs, resolvers });
  beforeAll(() => server.start());
  afterAll(() => server.stop());

  it("passes partId through for exam-part nodes and null for the rest", async () => {
    const task = {
      status: "CURRENT",
      title: "t",
      order: 1,
      unitsRemaining: 1,
      unitsDoneToday: 0,
      completionPercent: null,
      xpReward: 10,
    };
    const getDailyPath = vi.fn().mockResolvedValue({
      streakDays: 0,
      totalXp: 0,
      level: 1,
      xpIntoLevel: 0,
      levelCostXp: 100,
      roadmapStageTitle: null,
      quests: [],
      tasks: [
        { ...task, kind: "WRITING", targetId: "paper", partId: "writing-1" },
        { ...task, kind: "SPEAKING", targetId: "paper", partId: "speaking-2" },
        { ...task, kind: "DICTATION", targetId: "lesson", partId: null },
      ],
    });
    const ctx = makeContext({ apis: { progressApi: { getDailyPath } } });

    const response = await server.executeOperation(
      { query: "query { dailyPath { tasks { kind targetId partId } } }" },
      { contextValue: ctx },
    );
    if (response.body.kind !== "single")
      throw new Error("expected single result");

    expect(response.body.singleResult.errors).toBeUndefined();
    expect(response.body.singleResult.data).toEqual({
      dailyPath: {
        tasks: [
          { kind: "WRITING", targetId: "paper", partId: "writing-1" },
          { kind: "SPEAKING", targetId: "paper", partId: "speaking-2" },
          { kind: "DICTATION", targetId: "lesson", partId: null },
        ],
      },
    });
  });
});
