import { describe, expect, it } from "vitest";
import { RoadmapContentKind } from "@/lib/graphql/generated/schemaTypes";
import { getStudyLinks } from "@/shared/constants/navigation";
import { CONTENT_KIND_LABELS, contentHref } from "./roadmap";

describe("scheduled speaking content", () => {
  it("opens the pronunciation prompt whose attempt satisfies roadmap progress", () => {
    expect(contentHref(RoadmapContentKind.SPEAKING_PROMPT, "prompt-1")).toBe(
      "/study/pronunciation/prompt-1",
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
  it("makes the restored pronunciation library discoverable from the study menu", () => {
    expect(
      getStudyLinks().some((link) => link.href === "/study/pronunciation"),
    ).toBe(true);
  });
});

describe("scheduled translation content", () => {
  it("opens the translation set on its practice screen", () => {
    expect(contentHref(RoadmapContentKind.TRANSLATION_SET, "set-1")).toBe(
      "/study/translation/set-1",
    );
  });
  it("names every content kind in both languages", () => {
    for (const kind of Object.values(RoadmapContentKind)) {
      expect(CONTENT_KIND_LABELS[kind].vi).not.toBe("");
      expect(CONTENT_KIND_LABELS[kind].en).not.toBe("");
    }
    expect(CONTENT_KIND_LABELS[RoadmapContentKind.TRANSLATION_SET].vi).toBe(
      "Luyện dịch",
    );
  });
});
