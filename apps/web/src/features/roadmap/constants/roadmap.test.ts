import { describe, expect, it } from "vitest";
import { CONTENT_KIND_LABELS, contentHref } from "./roadmap";
import type { RoadmapContentKind } from "../types";

describe("contentHref", () => {
  it("opens each kind of practice on its own screen", () => {
    expect(contentHref("FLASHCARD_SET", "set-1")).toBe(
      "/study/flashcards/set-1/study",
    );
    expect(contentHref("DICTATION_LESSON", "lesson-1")).toBe(
      "/study/dictation/lesson-1",
    );
  });
  it("opens the paper of an IELTS Writing/Speaking part item", () => {
    expect(contentHref("EXAM_PART", "part-1", "exam-1")).toBe("/exams/exam-1");
    expect(contentHref("EXAM_PART", "part-1", null)).toBe("/exams");
  });
});

describe("CONTENT_KIND_LABELS", () => {
  it("names every content kind in both languages", () => {
    const kinds: RoadmapContentKind[] = [
      "FLASHCARD_SET",
      "DICTATION_LESSON",
      "EXAM_PART",
    ];
    for (const kind of kinds) {
      expect(CONTENT_KIND_LABELS[kind].vi).not.toBe("");
      expect(CONTENT_KIND_LABELS[kind].en).not.toBe("");
    }
  });
});
