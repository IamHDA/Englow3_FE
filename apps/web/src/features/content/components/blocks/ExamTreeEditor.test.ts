import { describe, expect, it } from "vitest";

import type { ExamPartDraft, ExamQuestionDraft } from "@englow3/api";
import {
  partKey,
  partsWithErrors,
  questionCount,
  sectionErrorCount,
} from "./ExamTreeEditor";

describe("folded parts in the exam editor", () => {
  it("keeps open every part that holds a validation error, once each", () => {
    expect(
      partsWithErrors({
        "content.sections[0].parts[2].title": "Required",
        "content.sections[0].parts[2].questionSets[1].questions[0].content":
          "Required",
        "content.sections[1].parts[0].questionSets[0].instruction": "Too long",
        "metadata.title": "Required",
      }),
    ).toEqual([partKey(0, 2), partKey(1, 0)]);
  });

  it("counts the questions of a part across its sets for the folded header", () => {
    const q: ExamQuestionDraft = {
      questionType: "SINGLE_CHOICE",
      content: "Q",
      difficultyLevel: "MEDIUM",
      skillType: "READING",
      maxRawScore: 1,
      options: [],
    };
    const part: ExamPartDraft = {
      title: "Passage",
      questionSets: [{ questions: [q, q, q] }, { questions: [q] }],
    };
    expect(questionCount(part)).toBe(4);
  });
});

describe("errors that belong to a section itself", () => {
  const errors = {
    "content.sections[1].timeLimitSeconds": "Needs a clock",
    "content.sections[1].taskTypes": "Needs Task 1 and Task 2",
    "content.sections[1].parts[0].title": "Required",
    "content.sections[2].sectionType": "TOEIC",
    "metadata.submissionWindowSeconds": "Required",
  };

  it("counts the section's own fields, not its parts' or another section's", () => {
    expect(sectionErrorCount(errors, 0)).toBe(0);
    expect(sectionErrorCount(errors, 1)).toBe(2);
    expect(sectionErrorCount(errors, 2)).toBe(1);
  });

  it("does not mistake section 1 for section 10", () => {
    expect(
      sectionErrorCount({ "content.sections[10].timeLimitSeconds": "x" }, 1),
    ).toBe(0);
  });
});
