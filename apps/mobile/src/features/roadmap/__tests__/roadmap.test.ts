import { RoadmapContentKind } from "@/lib/graphql/generated";

import { CONTENT_KIND_LABELS, contentHref } from "../roadmap";

describe("roadmap exam part items", () => {
  it("opens the paper the part belongs to", () => {
    expect(
      contentHref(RoadmapContentKind.EXAM_PART, "part-1", "WRITING", "exam-1"),
    ).toEqual({ pathname: "/exams/[id]", params: { id: "exam-1" } });
  });

  it("falls back to the exam library without a paper", () => {
    expect(
      contentHref(RoadmapContentKind.EXAM_PART, "part-1", "WRITING", null),
    ).toBe("/exams");
  });

  it("has a label", () => {
    expect(CONTENT_KIND_LABELS[RoadmapContentKind.EXAM_PART]).toBe(
      "Viết / Nói IELTS",
    );
  });
});
