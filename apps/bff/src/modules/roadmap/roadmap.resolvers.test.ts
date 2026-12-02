import { describe, expect, it, vi } from "vitest";

import { roadmapResolvers } from "./roadmap.resolvers.js";
import { makeContext } from "../../test/makeContext.js";

describe("roadmap resolvers", () => {
  it("fails before calling the backend when there is no token", () => {
    const getRoadmap = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { roadmapApi: { getRoadmap } },
    });

    expect(() => roadmapResolvers.Query.roadmap({}, {}, ctx)).toThrow(
      "Missing or invalid access token",
    );
    expect(getRoadmap).not.toHaveBeenCalled();
  });

  /** A learner who never had a roadmap reads null, not an error. */
  it("passes on the absence of a roadmap as null", async () => {
    const getRoadmap = vi.fn().mockResolvedValue(null);
    const ctx = makeContext({ apis: { roadmapApi: { getRoadmap } } });

    await expect(
      roadmapResolvers.Query.roadmap({}, {}, ctx),
    ).resolves.toBeNull();
  });

  /** An exam part is opened through its paper, so the item keeps both ids. */
  it("hands on an exam part item with the paper it belongs to", async () => {
    const roadmap = {
      stages: [
        {
          items: [{ kind: "EXAM_PART", contentId: "part-1", examId: "exam-1" }],
        },
      ],
    };
    const getRoadmap = vi.fn().mockResolvedValue(roadmap);
    const ctx = makeContext({ apis: { roadmapApi: { getRoadmap } } });

    await expect(roadmapResolvers.Query.roadmap({}, {}, ctx)).resolves.toBe(
      roadmap,
    );
  });

  it("starts the level check without any argument", async () => {
    const startLevelCheck = vi.fn().mockResolvedValue({
      examAttemptId: "attempt-1",
      examId: "exam-1",
      resumed: false,
    });
    const ctx = makeContext({ apis: { roadmapApi: { startLevelCheck } } });

    await expect(
      roadmapResolvers.Mutation.startLevelCheck({}, {}, ctx),
    ).resolves.toEqual({
      examAttemptId: "attempt-1",
      examId: "exam-1",
      resumed: false,
    });

    expect(startLevelCheck).toHaveBeenCalledWith();
  });

  it("fails before starting a level check when there is no token", () => {
    const startLevelCheck = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { roadmapApi: { startLevelCheck } },
    });

    expect(() =>
      roadmapResolvers.Mutation.startLevelCheck({}, {}, ctx),
    ).toThrow("Missing or invalid access token");
    expect(startLevelCheck).not.toHaveBeenCalled();
  });

  it("passes on the absence of a level check as null", async () => {
    const getLatestLevelCheck = vi.fn().mockResolvedValue(null);
    const ctx = makeContext({
      apis: { roadmapApi: { getLatestLevelCheck } },
    });

    await expect(
      roadmapResolvers.Query.latestLevelCheck({}, {}, ctx),
    ).resolves.toBeNull();
  });

  it("hands a mock sitting to the milestone it closes", async () => {
    const recordMilestoneSitting = vi.fn().mockResolvedValue({ id: "r" });
    const ctx = makeContext({
      apis: { roadmapApi: { recordMilestoneSitting } },
    });

    await roadmapResolvers.Mutation.recordMilestoneSitting(
      {},
      { milestoneId: "m-1", examAttemptId: "a-1" },
      ctx,
    );

    expect(recordMilestoneSitting).toHaveBeenCalledWith("m-1", "a-1");
  });
});
