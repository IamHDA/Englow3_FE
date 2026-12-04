import { describe, expect, it } from "vitest";

import { DailyTaskKind } from "@/lib/graphql/generated/schemaTypes";

import {
  completedAsScore,
  TASK_KIND_HREFS,
  TASK_KIND_LABELS,
  TASK_UNIT_LABELS,
  taskKey,
} from "./dailyPath";

const PAPER = "12345678-1234-1234-1234-123456789012";
const WRITING_PART = "aaaaaaaa-1234-1234-1234-123456789012";
const SPEAKING_PART = "bbbbbbbb-1234-1234-1234-123456789012";

describe("TASK_KIND_HREFS", () => {
  it("opens a Writing or Speaking node as a part practice of its paper", () => {
    expect(
      TASK_KIND_HREFS[DailyTaskKind.WRITING]({
        targetId: PAPER,
        partId: WRITING_PART,
      }),
    ).toBe(`/exams/${PAPER}?part=${WRITING_PART}`);
    expect(
      TASK_KIND_HREFS[DailyTaskKind.SPEAKING]({
        targetId: PAPER,
        partId: SPEAKING_PART,
      }),
    ).toBe(`/exams/${PAPER}?part=${SPEAKING_PART}`);
  });

  it("falls back to the paper itself when a node has no part", () => {
    expect(
      TASK_KIND_HREFS[DailyTaskKind.WRITING]({ targetId: PAPER, partId: null }),
    ).toBe(`/exams/${PAPER}`);
  });

  it("leaves the other kinds on their own screens", () => {
    expect(TASK_KIND_HREFS[DailyTaskKind.QUIZ]({ targetId: "q1" })).toBe(
      "/study/quiz/q1",
    );
    expect(TASK_KIND_HREFS[DailyTaskKind.MILESTONE]({ targetId: "m1" })).toBe(
      "/study/roadmap",
    );
  });

  it("opens a translation set and a pronunciation prompt on their practice screens", () => {
    expect(TASK_KIND_HREFS[DailyTaskKind.TRANSLATION]({ targetId: "t1" })).toBe(
      "/study/translation/t1",
    );
    expect(
      TASK_KIND_HREFS[DailyTaskKind.PRONUNCIATION]({ targetId: "p1" }),
    ).toBe("/study/pronunciation/p1");
  });
});

describe("labels", () => {
  it("names every kind in both languages", () => {
    for (const kind of Object.values(DailyTaskKind)) {
      expect(TASK_KIND_LABELS[kind].vi).not.toBe("");
      expect(TASK_KIND_LABELS[kind].en).not.toBe("");
      expect(TASK_UNIT_LABELS[kind].vi).not.toBe("");
    }
    expect(TASK_KIND_LABELS[DailyTaskKind.TRANSLATION].vi).toBe("Luyện dịch");
    expect(TASK_UNIT_LABELS[DailyTaskKind.TRANSLATION].enPlural).toBe(
      "sentences left",
    );
  });
});

describe("completedAsScore", () => {
  it("sums up a finished quiz or prompt by its score and counts the rest", () => {
    expect(completedAsScore(DailyTaskKind.QUIZ)).toBe(true);
    expect(completedAsScore(DailyTaskKind.PRONUNCIATION)).toBe(true);
    expect(completedAsScore(DailyTaskKind.TRANSLATION)).toBe(false);
    expect(completedAsScore(DailyTaskKind.DICTATION)).toBe(false);
  });
});

describe("taskKey", () => {
  it("tells apart two parts of one paper", () => {
    const writing = taskKey({
      kind: DailyTaskKind.WRITING,
      targetId: PAPER,
      partId: WRITING_PART,
    });
    const speaking = taskKey({
      kind: DailyTaskKind.WRITING,
      targetId: PAPER,
      partId: SPEAKING_PART,
    });
    expect(writing).not.toBe(speaking);
  });
});
