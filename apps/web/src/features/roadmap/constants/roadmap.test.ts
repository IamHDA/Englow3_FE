import { describe, expect, it } from "vitest";
import { RoadmapContentKind } from "@/lib/graphql/generated/schemaTypes";
import { CONTENT_KIND_LABELS, contentHref } from "./roadmap";

describe("contentHref", () => {
  it("opens each kind of practice on its own screen", () => {
    expect(contentHref(RoadmapContentKind.FLASHCARD_SET, "set-1")).toBe(
      "/study/flashcards/set-1/study",
    );
    expect(contentHref(RoadmapContentKind.DICTATION_LESSON, "lesson-1")).toBe(
      "/study/dictation/lesson-1",
    );
    expect(contentHref(RoadmapContentKind.QUIZ, "quiz-1")).toBe(
      "/study/quiz/quiz-1",
    );
  });
  it("opens the paper of an IELTS Writing/Speaking part item", () => {
    expect(contentHref(RoadmapContentKind.EXAM_PART, "part-1", "exam-1")).toBe(
      "/exams/exam-1",
    );
    expect(contentHref(RoadmapContentKind.EXAM_PART, "part-1", null)).toBe(
      "/exams",
    );
  });
});

describe("CONTENT_KIND_LABELS", () => {
  it("names every content kind in both languages", () => {
    for (const kind of Object.values(RoadmapContentKind)) {
      expect(CONTENT_KIND_LABELS[kind].vi).not.toBe("");
      expect(CONTENT_KIND_LABELS[kind].en).not.toBe("");
    }
  });
});
