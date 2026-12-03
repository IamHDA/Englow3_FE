import { awaitingAnswers } from "@englow3/contracts";

import { awaitingLabel } from "../sectionLabels";

const paper = {
  sections: [
    {
      sectionType: "WRITING",
      parts: [
        {
          questionSets: [
            {
              questions: [
                { id: "w1", numberFrom: 1 },
                { id: "w2", numberFrom: 2 },
              ],
            },
          ],
        },
      ],
    },
    {
      sectionType: "SPEAKING",
      parts: [{ questionSets: [{ questions: [{ id: "s3", numberFrom: 3 }] }] }],
    },
  ],
};

describe("awaitingLabel", () => {
  it("names each answer being marked by task or question", () => {
    const waiting = ["w1", "w2", "s3"].map((questionId) => ({
      questionId,
      gradingStatus: "AWAITING_MARKS",
    }));
    expect(awaitingAnswers(waiting, paper).map(awaitingLabel)).toEqual([
      "Writing Task 1",
      "Writing Task 2",
      "Speaking câu 3",
    ]);
  });

  it("falls back to a plain word before the paper has loaded", () => {
    const waiting = [{ questionId: "w1", gradingStatus: "AWAITING_MARKS" }];
    expect(awaitingAnswers(waiting, undefined).map(awaitingLabel)).toEqual([
      "Bài làm",
    ]);
  });
});
