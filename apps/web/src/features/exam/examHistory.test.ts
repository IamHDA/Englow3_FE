import { describe, expect, it } from "vitest";

import { attemptPath, attemptScoreLabel } from "./examHistory";

const row = {
  id: "a1",
  examId: "e1",
  status: "SCORED" as const,
  deadlineAt: null,
};

describe("attemptPath", () => {
  it("opens a sectioned attempt on its sections page, whatever its state", () => {
    for (const status of [
      "IN_PROGRESS",
      "AWAITING_GRADES",
      "SCORED",
      "EXPIRED",
    ] as const)
      expect(
        attemptPath({ ...row, status, deadlineAt: "2026-12-12T08:00:00Z" }),
      ).toBe("/exams/sections/a1");
  });

  it("resumes an open one-go attempt from the paper's page", () => {
    expect(attemptPath({ ...row, status: "IN_PROGRESS" })).toBe("/exams/e1");
  });

  it("reads a closed one-go attempt on the result page", () => {
    expect(attemptPath(row)).toBe("/exams/result/a1");
    expect(attemptPath({ ...row, status: "EXPIRED" })).toBe("/exams/result/a1");
  });
});

describe("attemptScoreLabel", () => {
  const scored = {
    status: "SCORED" as const,
    convertedScore: null,
    scorePercentage: 66.6,
  };

  it("prefers the converted score", () => {
    expect(attemptScoreLabel({ ...scored, convertedScore: 785 })).toBe("785");
  });

  it("falls back to the rounded share of marks", () => {
    expect(attemptScoreLabel(scored)).toBe("67%");
  });

  it("shows nothing before the marks are in", () => {
    expect(attemptScoreLabel({ ...scored, status: "IN_PROGRESS" })).toBeNull();
    expect(
      attemptScoreLabel({ ...scored, status: "AWAITING_GRADES" }),
    ).toBeNull();
    expect(attemptScoreLabel({ ...scored, scorePercentage: null })).toBeNull();
  });
});
