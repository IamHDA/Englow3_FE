import {
  AWAITING_GRADE_STATUS,
  awaitingAnswers,
  type PaperQuestions,
} from "@englow3/contracts";

import { awaitingLabel } from "../sectionLabels";

const paper: PaperQuestions = {
  sections: [
    {
      sectionType: "WRITING",
      parts: [
        {
          questionSets: [
            {
              questions: [
                { id: "w1", numberFrom: 1, taskType: "TASK_1" },
                { id: "w2", numberFrom: 2, taskType: "TASK_2" },
              ],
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

describe("awaitingLabel", () => {
  it("names each answer being marked by task or question", () => {
    const waiting = ["w1", "w2", "s3"].map((questionId) => ({
      questionId,
      gradingStatus: AWAITING_GRADE_STATUS,
    }));
    expect(awaitingAnswers(waiting, paper).map(awaitingLabel)).toEqual([
      "Writing Task 1",
      "Writing Task 2",
      "Speaking câu 3",
    ]);
  });

  it("names a Writing answer by its task type, not by its number", () => {
    const practice: PaperQuestions = {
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
    };
    const waiting = [
      { questionId: "only", gradingStatus: AWAITING_GRADE_STATUS },
    ];
    expect(awaitingAnswers(waiting, practice).map(awaitingLabel)).toEqual([
      "Writing Task 2",
    ]);
  });

  it("falls back to a plain word before the paper has loaded", () => {
    const waiting = [
      { questionId: "w1", gradingStatus: AWAITING_GRADE_STATUS },
    ];
    expect(awaitingAnswers(waiting, undefined).map(awaitingLabel)).toEqual([
      "Bài làm",
    ]);
  });
});
