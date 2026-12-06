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
    expect(TASK_KIND_HREFS[DailyTaskKind.DICTATION]({ targetId: "d1" })).toBe(
      "/study/dictation/d1",
    );
    expect(TASK_KIND_HREFS[DailyTaskKind.MILESTONE]({ targetId: "m1" })).toBe(
      "/study/roadmap",
    );
  });
});

describe("labels", () => {
  it("names every kind in both languages", () => {
    for (const kind of Object.values(DailyTaskKind)) {
      expect(TASK_KIND_LABELS[kind].vi).not.toBe("");
      expect(TASK_KIND_LABELS[kind].en).not.toBe("");
      expect(TASK_UNIT_LABELS[kind].vi).not.toBe("");
    }
    expect(TASK_KIND_LABELS[DailyTaskKind.DICTATION].vi).toBe("Nghe chép");
    expect(TASK_UNIT_LABELS[DailyTaskKind.DICTATION].enPlural).toBe(
      "sentences left",
    );
  });
});

describe("completedAsScore", () => {
  it("sums up a finished part or test as one piece of work and counts the rest", () => {
    expect(completedAsScore(DailyTaskKind.WRITING)).toBe(true);
    expect(completedAsScore(DailyTaskKind.SPEAKING)).toBe(true);
    expect(completedAsScore(DailyTaskKind.MILESTONE)).toBe(true);
    expect(completedAsScore(DailyTaskKind.DICTATION)).toBe(false);
    expect(completedAsScore(DailyTaskKind.FLASHCARD_REVIEW)).toBe(false);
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
