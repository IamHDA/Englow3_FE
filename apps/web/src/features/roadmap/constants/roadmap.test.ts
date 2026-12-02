import { describe, expect, it } from "vitest";
import { RoadmapContentKind } from "@/lib/graphql/generated/schemaTypes";
import { getStudyLinks } from "@/shared/constants/navigation";
import { contentHref } from "./roadmap";

describe("scheduled speaking content", () => {
  it("opens the pronunciation prompt whose attempt satisfies roadmap progress", () => {
    expect(
      contentHref(RoadmapContentKind.SPEAKING_PROMPT, "prompt-1", "SPEAKING"),
    ).toBe("/study/pronunciation/prompt-1");
    expect(
      contentHref(RoadmapContentKind.ASSESSMENT_TASK, "task-1", "SPEAKING"),
    ).toBe("/study/speaking/task-1");
  });
  it("opens the paper of an IELTS Writing/Speaking part item", () => {
    expect(
      contentHref(RoadmapContentKind.EXAM_PART, "part-1", "WRITING", "exam-1"),
    ).toBe("/exams/exam-1");
    expect(
      contentHref(RoadmapContentKind.EXAM_PART, "part-1", "WRITING", null),
    ).toBe("/exams");
  });
  it("makes the restored pronunciation library discoverable from the study menu", () => {
    expect(
      getStudyLinks().some((link) => link.href === "/study/pronunciation"),
    ).toBe(true);
  });
});
