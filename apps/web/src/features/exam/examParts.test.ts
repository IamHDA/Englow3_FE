import { describe, expect, it } from "vitest";

import type { FlatQuestionItem } from "./components/blocks/QuestionPalette";
import {
  flattenPaper,
  partIndexOf,
  partLabel,
  partsOf,
  progressByPart,
  questionScrollAnchorId,
} from "./examParts";
import type { ExamPaper, ExamPaperQuestionSet } from "./types";

let next = 0;
function question(
  sectionIndex: number,
  partIndex: number,
  label: string,
): FlatQuestionItem {
  return {
    globalIndex: next++,
    sectionIndex,
    partIndex,
    questionSetIndex: 0,
    questionId: `q${label}`,
    sectionType: sectionIndex === 0 ? "LISTENING" : "READING",
    partTitle: `Part ${partIndex + 1}`,
    label,
  };
}

describe("partsOf", () => {
  it("groups the questions by part, in paper order, across sections", () => {
    next = 0;
    const questions = [
      question(0, 0, "1"),
      question(0, 0, "2"),
      question(0, 1, "3"),
      question(1, 0, "4"),
      question(1, 0, "5"),
    ];

    const parts = partsOf(questions);

    expect(parts.map((part) => part.key)).toEqual(["0:0", "0:1", "1:0"]);
    expect(parts.map((part) => part.firstIndex)).toEqual([0, 2, 3]);
    expect(parts.map((part) => part.questions.map((q) => q.label))).toEqual([
      ["1", "2"],
      ["3"],
      ["4", "5"],
    ]);
    expect(parts[2]).toMatchObject({
      sectionType: "READING",
      title: "Part 1",
    });
  });

  it("finds the part of a question by its position", () => {
    next = 0;
    const parts = partsOf([
      question(0, 0, "1"),
      question(0, 0, "2"),
      question(0, 1, "3"),
    ]);

    expect(partIndexOf(parts, 0)).toBe(0);
    expect(partIndexOf(parts, 1)).toBe(0);
    expect(partIndexOf(parts, 2)).toBe(1);
    expect(partIndexOf(parts, 3)).toBe(-1);
  });

  it("has no part for a paper with no question", () => {
    expect(partsOf([])).toEqual([]);
  });

  it("names a part after its section only when the paper has more than one", () => {
    next = 0;
    const twoSections = partsOf([question(0, 0, "1"), question(1, 0, "2")]);
    expect(partLabel(twoSections[0], twoSections)).toBe("Listening · Part 1");
    expect(partLabel(twoSections[1], twoSections)).toBe("Reading · Part 1");

    const oneSection = partsOf([question(0, 0, "1"), question(0, 1, "2")]);
    expect(partLabel(oneSection[1], oneSection)).toBe("Part 2");
  });
});

describe("questionScrollAnchorId", () => {
  function set(material: Partial<ExamPaperQuestionSet>) {
    return {
      id: "s1",
      questions: [{ id: "q1" }, { id: "q2" }],
      ...material,
    } as unknown as ExamPaperQuestionSet;
  }

  it("brings up the whole set for its first question, so its picture is seen with it", () => {
    expect(
      questionScrollAnchorId(set({ imageUrl: "https://x.test/a.png" }), "q1"),
    ).toBe("exam-question-set-s1");
  });

  it("brings up the question itself further into the set", () => {
    expect(
      questionScrollAnchorId(set({ imageUrl: "https://x.test/a.png" }), "q2"),
    ).toBe("exam-question-q2");
  });

  it("brings up the question itself when the set has no material", () => {
    expect(questionScrollAnchorId(set({}), "q1")).toBe("exam-question-q1");
  });
});

describe("progressByPart", () => {
  const paper = {
    sections: [
      {
        sectionType: "LISTENING",
        parts: [
          {
            id: "p1",
            title: "Part 1",
            questionSets: [
              { questions: [{ id: "q1" }, { id: "q2" }] },
              { questions: [{ id: "q3" }] },
            ],
          },
          { id: "empty", title: "Part 2", questionSets: [] },
        ],
      },
      {
        sectionType: "READING",
        parts: [
          {
            id: "p5",
            title: "Part 5",
            questionSets: [{ questions: [{ id: "q4" }] }],
          },
        ],
      },
    ],
  } as unknown as ExamPaper;

  it("counts the answered questions of each part, naming the section on a paper of two", () => {
    expect(
      progressByPart(paper, { q1: "a", q3: { text: "Mitchell" }, q4: [] }),
    ).toEqual([
      { id: "p1", label: "Listening · Part 1", answered: 2, total: 3 },
      { id: "p5", label: "Reading · Part 5", answered: 0, total: 1 },
    ]);
  });
});

describe("flattenPaper", () => {
  const paper = {
    sections: [
      {
        sectionType: "LISTENING",
        parts: [
          {
            title: "Part 1",
            questionSets: [
              {
                questions: [
                  { id: "q1", numberFrom: 1, numberTo: 1 },
                  { id: "q2", numberFrom: 2, numberTo: 2 },
                ],
              },
              {
                questions: [{ id: "q3", numberFrom: 3, numberTo: 4 }],
              },
            ],
          },
          // A part with nothing to answer takes no number and leaves no gap.
          { title: "Part 2", questionSets: [{ questions: [] }] },
        ],
      },
      {
        sectionType: "READING",
        parts: [
          {
            title: "Passage 1",
            questionSets: [
              { questions: [{ id: "q4", numberFrom: 5, numberTo: 5 }] },
            ],
          },
        ],
      },
    ],
  } as unknown as ExamPaper;

  it("lists every question in paper order with where it sits in the paper", () => {
    const { flatQuestions } = flattenPaper(paper);

    expect(flatQuestions).toEqual([
      {
        globalIndex: 0,
        sectionIndex: 0,
        partIndex: 0,
        questionSetIndex: 0,
        questionId: "q1",
        sectionType: "LISTENING",
        partTitle: "Part 1",
        label: "1",
      },
      {
        globalIndex: 1,
        sectionIndex: 0,
        partIndex: 0,
        questionSetIndex: 0,
        questionId: "q2",
        sectionType: "LISTENING",
        partTitle: "Part 1",
        label: "2",
      },
      {
        globalIndex: 2,
        sectionIndex: 0,
        partIndex: 0,
        questionSetIndex: 1,
        questionId: "q3",
        sectionType: "LISTENING",
        partTitle: "Part 1",
        label: "3–4",
      },
      {
        globalIndex: 3,
        sectionIndex: 1,
        partIndex: 0,
        questionSetIndex: 0,
        questionId: "q4",
        sectionType: "READING",
        partTitle: "Passage 1",
        label: "5",
      },
    ]);
  });

  it("finds a question and its position by id", () => {
    const { questionById, indexByQuestionId } = flattenPaper(paper);

    expect([...questionById.keys()]).toEqual(["q1", "q2", "q3", "q4"]);
    expect(questionById.get("q3")).toMatchObject({ numberFrom: 3 });
    expect(questionById.get("missing")).toBeUndefined();
    expect([...indexByQuestionId]).toEqual([
      ["q1", 0],
      ["q2", 1],
      ["q3", 2],
      ["q4", 3],
    ]);
  });

  it("groups into the parts the tabs show, skipping the part with no question", () => {
    const { flatQuestions } = flattenPaper(paper);

    expect(partsOf(flatQuestions).map((part) => part.key)).toEqual([
      "0:0",
      "1:0",
    ]);
  });

  it("has nothing for a paper not loaded yet, or one without questions", () => {
    for (const none of [
      undefined,
      null,
      { sections: [] } as unknown as ExamPaper,
    ]) {
      const flat = flattenPaper(none);
      expect(flat.flatQuestions).toEqual([]);
      expect(flat.questionById.size).toBe(0);
      expect(flat.indexByQuestionId.size).toBe(0);
    }
  });
});
