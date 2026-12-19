import type { SectionAnswerResult } from "@englow3/api";
import {
  AWAITING_GRADE_STATUS,
  GRADED_STATUS,
  awaitingAnswers,
  type PaperQuestions,
} from "@englow3/contracts";
import { describe, expect, it } from "vitest";

import {
  awaitingLabel,
  markedCount,
  productiveKindOf,
  productiveState,
  sittingStillChanging,
} from "./sectionResults";

const paper: PaperQuestions = {
  sections: [
    {
      sectionType: "WRITING",
      parts: [
        {
          questionSets: [
            {
              questions: [{ id: "w1", numberFrom: 1, taskType: "TASK_1" }],
            },
            {
              questions: [{ id: "w2", numberFrom: 2, taskType: "TASK_2" }],
            },
          ],
        },
      ],
    },
    {
      sectionType: "SPEAKING",
      parts: [
        {
          questionSets: [
            { questions: [{ id: "s3", numberFrom: 3, taskType: "PART_1" }] },
          ],
        },
      ],
    },
  ],
};
const answer = (
  questionId: string,
  gradingStatus: SectionAnswerResult["gradingStatus"],
) => ({
  questionId,
  gradingStatus,
});

describe("awaitingAnswers", () => {
  it("keeps the answers still being marked with where their question sits", () => {
    expect(
      awaitingAnswers(
        [
          answer("w1", AWAITING_GRADE_STATUS),
          answer("w2", GRADED_STATUS),
          answer("s3", AWAITING_GRADE_STATUS),
        ],
        paper,
      ),
    ).toEqual([
      {
        questionId: "w1",
        place: { sectionType: "WRITING", numberFrom: 1, taskType: "TASK_1" },
      },
      {
        questionId: "s3",
        place: { sectionType: "SPEAKING", numberFrom: 3, taskType: "PART_1" },
      },
    ]);
  });

  it("still counts an answer before the paper has loaded", () => {
    expect(
      awaitingAnswers([answer("w1", AWAITING_GRADE_STATUS)], undefined),
    ).toEqual([{ questionId: "w1", place: null }]);
  });
});

describe("awaitingLabel", () => {
  const [task1, task2, speaking] = awaitingAnswers(
    [
      answer("w1", AWAITING_GRADE_STATUS),
      answer("w2", AWAITING_GRADE_STATUS),
      answer("s3", AWAITING_GRADE_STATUS),
    ],
    paper,
  );
  it("names a Writing answer by its task, in either language", () => {
    expect(awaitingLabel(task1, false)).toBe("Writing Task 1");
    expect(awaitingLabel(task2, true)).toBe("Writing Task 2");
  });
  it("names a Writing answer by its task type, not by its number", () => {
    const [practice] = awaitingAnswers(
      [answer("only", AWAITING_GRADE_STATUS)],
      {
        sections: [
          {
            sectionType: "WRITING",
            parts: [
              {
                questionSets: [
                  {
                    questions: [
                      { id: "only", numberFrom: 1, taskType: "TASK_2" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    );
    expect(awaitingLabel(practice, false)).toBe("Writing Task 2");
  });
  it("names a Speaking answer by its question number", () => {
    expect(awaitingLabel(speaking, false)).toBe("Speaking question 3");
    expect(awaitingLabel(speaking, true)).toBe("Speaking câu 3");
  });
  it("falls back to a plain word before the paper has loaded", () => {
    const unplaced = { questionId: "x", place: null };
    expect(awaitingLabel(unplaced, true)).toBe("Bài làm");
    expect(awaitingLabel(unplaced, false)).toBe("Answer");
  });
});

describe("sittingStillChanging", () => {
  const awaiting = { gradingStatus: AWAITING_GRADE_STATUS };
  const graded = { gradingStatus: GRADED_STATUS };
  const sitting = (
    status: "IN_PROGRESS" | "AWAITING_GRADES" | "SCORED" | "EXPIRED",
    answers: Pick<SectionAnswerResult, "gradingStatus">[],
  ) => ({ status, answers: answers as SectionAnswerResult[] });

  it("keeps reading an open sitting or one waiting for marks", () => {
    expect(sittingStillChanging(sitting("IN_PROGRESS", []))).toBe(true);
    expect(sittingStillChanging(sitting("AWAITING_GRADES", [graded]))).toBe(
      true,
    );
  });

  it("keeps reading a closed sitting while an answer still waits for its mark", () => {
    expect(sittingStillChanging(sitting("SCORED", [graded, awaiting]))).toBe(
      true,
    );
    expect(sittingStillChanging(sitting("EXPIRED", [awaiting]))).toBe(true);
  });

  it("stops once every answer is marked", () => {
    expect(sittingStillChanging(sitting("SCORED", [graded]))).toBe(false);
    expect(sittingStillChanging(sitting("EXPIRED", []))).toBe(false);
  });
});

describe("productiveKindOf", () => {
  it("tells a written or spoken question from one with a key", () => {
    expect(productiveKindOf({ questionType: "WRITTEN_RESPONSE" })).toBe(
      "WRITING",
    );
    expect(productiveKindOf({ questionType: "SPOKEN_RESPONSE" })).toBe(
      "SPEAKING",
    );
    for (const questionType of [
      "SINGLE_CHOICE",
      "MULTIPLE_CHOICE",
      "TEXT_ENTRY",
      "MATCHING",
    ] as const)
      expect(productiveKindOf({ questionType })).toBeNull();
  });
});

describe("productiveState", () => {
  const result = (
    patch: Partial<SectionAnswerResult> = {},
  ): SectionAnswerResult => ({
    questionId: "w1",
    gradingStatus: GRADED_STATUS,
    textAnswer: "An essay.",
    audioUrl: null,
    report: null,
    rawScore: 0,
    ...patch,
  });

  it("is unanswered without an answer, or with an empty one", () => {
    expect(productiveState(undefined, 9)).toEqual({ status: "UNANSWERED" });
    expect(productiveState(result({ textAnswer: "  " }), 9)).toEqual({
      status: "UNANSWERED",
    });
  });

  it("is waiting while the AI or a teacher has it, even with no text", () => {
    expect(
      productiveState(
        result({ gradingStatus: AWAITING_GRADE_STATUS, textAnswer: null }),
        9,
      ),
    ).toEqual({ status: "WAITING" });
  });

  it("reads the band from the report, else from the mark", () => {
    expect(
      productiveState(result({ report: JSON.stringify({ overall: 6.5 }) }), 9),
    ).toEqual({ status: "MARKED", band: 6.5 });
    expect(productiveState(result({ rawScore: 4.5 }), 9)).toEqual({
      status: "MARKED",
      band: 4.5,
    });
  });

  it("is marked without a band when the answer earned nothing", () => {
    expect(productiveState(result(), 9)).toEqual({
      status: "MARKED",
      band: null,
    });
  });
});

describe("markedCount", () => {
  const answers = (...statuses: SectionAnswerResult["gradingStatus"][]) => ({
    answers: statuses.map((gradingStatus, index): SectionAnswerResult => ({
      questionId: `q${index}`,
      gradingStatus,
      textAnswer: null,
      audioUrl: null,
      report: null,
      rawScore: 0,
    })),
  });

  it("counts the answers whose mark is in, which only grows as marking comes in", () => {
    expect(markedCount(answers(AWAITING_GRADE_STATUS, GRADED_STATUS))).toBe(1);
    expect(markedCount(answers(GRADED_STATUS, GRADED_STATUS))).toBe(2);
  });

  it("is none before the sitting has been read", () => {
    expect(markedCount(undefined)).toBe(0);
    expect(markedCount(answers())).toBe(0);
  });
});
