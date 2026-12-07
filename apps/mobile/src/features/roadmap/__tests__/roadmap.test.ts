import { CONTENT_KIND_LABELS, contentHref } from "../roadmap";

describe("roadmap exam part items", () => {
  it("opens the paper the part belongs to", () => {
    expect(contentHref("EXAM_PART", "part-1", "exam-1")).toEqual({
      pathname: "/exams/[id]",
      params: { id: "exam-1" },
    });
  });

  it("falls back to the exam library without a paper", () => {
    expect(contentHref("EXAM_PART", "part-1", null)).toBe("/exams");
  });

  it("has a label", () => {
    expect(CONTENT_KIND_LABELS["EXAM_PART"]).toBe("Viết / Nói IELTS");
  });
});
