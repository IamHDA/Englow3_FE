import { describe, expect, it } from "vitest";
import {
  normalizeExam,
  sumExamScores,
  withSubmissionWindowDefault,
} from "./examDocument";
import { changeQuestionType } from "./components/blocks/ExamTreeEditor";
import type {
  ExamMetadataDraft,
  ExamQuestionDraft,
  ExamSectionDraft,
  ExamSectionType,
} from "@englow3/api";
function section(skill: ExamSectionType, parts: number): ExamSectionDraft {
  return {
    sectionType: skill,
    orderNo: 9,
    maxRawScore: 999,
    scoredByCriteria: false,
    parts: Array.from({ length: parts }, (_, i) => ({
      title: `${skill} ${i}`,
      orderNo: 99,
      questionSets: [
        {
          orderNo: 99,
          questions: [
            {
              questionType: "SINGLE_CHOICE",
              content: "Q",
              difficultyLevel: "MEDIUM",
              skillType: skill,
              orderNo: 99,
              maxRawScore: 1,
              options: [],
            },
          ],
        },
      ],
    })),
  };
}
it("keeps decimal question and section totals on the database's two-decimal scale", () => {
  const value = section("READING", 2);
  value.parts[0].questionSets[0].questions[0].maxRawScore = 0.1;
  value.parts[1].questionSets[0].questions[0].maxRawScore = 0.2;
  expect(normalizeExam([value])[0].maxRawScore).toBe(0.3);
  expect(sumExamScores([0.1, 0.2])).toBe(0.3);
});
it("keeps TOEIC Listening before Reading, parts 1–7 and continuous question numbers", () => {
  const original = [section("READING", 3), section("LISTENING", 4)];
  const result = normalizeExam(original, "TOEIC");
  expect(result.map((s) => s.sectionType)).toEqual(["LISTENING", "READING"]);
  expect(result.flatMap((s) => s.parts.map((p) => p.orderNo))).toEqual([
    1, 2, 3, 4, 5, 6, 7,
  ]);
  expect(
    result.flatMap((s) =>
      s.parts.map((p) => p.questionSets[0].questions[0].orderNo),
    ),
  ).toEqual([1, 2, 3, 4, 5, 6, 7]);
  expect(result.map((s) => s.maxRawScore)).toEqual([4, 3]);
  expect(original[0].sectionType).toBe("READING");
  expect(original[0].parts[0].orderNo).toBe(99);
});
it("restarts IELTS question and part numbering for each section", () => {
  const result = normalizeExam(
    [section("WRITING", 2), section("READING", 3), section("LISTENING", 4)],
    "IELTS",
  );
  expect(result.map((s) => s.sectionType)).toEqual([
    "LISTENING",
    "READING",
    "WRITING",
  ]);
  expect(
    result.map((s) => s.parts[0].questionSets[0].questions[0].orderNo),
  ).toEqual([1, 1, 1]);
  expect(result[1].parts.map((p) => p.orderNo)).toEqual([1, 2, 3]);
});
it("drops private grading fields when a written response becomes a choice question", () => {
  const question = {
    ...section("WRITING", 1).parts[0].questionSets[0].questions[0],
    questionType: "WRITTEN_RESPONSE" as const,
    rubricNotes: "Rubric",
    sampleAnswer: "Sample",
    minimumWords: 150,
  } satisfies ExamQuestionDraft;
  const next = changeQuestionType(question, "SINGLE_CHOICE");
  expect(next.rubricNotes).toBeNull();
  expect(next.sampleAnswer).toBeNull();
  expect(next.minimumWords).toBeNull();
  expect(next.options).toHaveLength(2);
  expect(next.content).toBe(question.content);
});

describe("the submission window a mock starts with", () => {
  const sectionOf = (sectionType: ExamSectionType): ExamSectionDraft => ({
    sectionType,
    maxRawScore: 1,
    parts: [],
  });
  const paperOf = (extra: Partial<ExamMetadataDraft>): ExamMetadataDraft => ({
    title: "Mock",
    description: "Mock",
    examType: "MOCK",
    maxRawScore: 1,
    ...extra,
  });

  it("is 7 days once a Writing or Speaking section is added", () => {
    for (const skill of ["WRITING", "SPEAKING"] as const)
      expect(
        withSubmissionWindowDefault(paperOf({}), [
          sectionOf("LISTENING"),
          sectionOf(skill),
        ]).submissionWindowSeconds,
      ).toBe(7 * 24 * 3600);
  });

  it("never replaces a window the author chose", () => {
    const metadata = paperOf({ submissionWindowSeconds: 86400 });
    expect(withSubmissionWindowDefault(metadata, [sectionOf("WRITING")])).toBe(
      metadata,
    );
  });

  it("leaves a paper without Writing or Speaking, or a placement test, alone", () => {
    const mock = paperOf({});
    expect(withSubmissionWindowDefault(mock, [sectionOf("READING")])).toBe(
      mock,
    );
    const placement = paperOf({ examType: "PLACEMENT" });
    expect(withSubmissionWindowDefault(placement, [sectionOf("WRITING")])).toBe(
      placement,
    );
  });
});
