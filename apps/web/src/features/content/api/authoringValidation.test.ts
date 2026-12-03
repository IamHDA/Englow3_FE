import { describe, expect, it } from "vitest";
import { validateAuthoring } from "./authoringValidation";
import type {
  AuthoringDocument,
  Entry,
  ExamQuestion,
  ExamSetOption,
} from "../types/authoring";
import { changeQuestionType } from "../components/blocks/ExamTreeEditor";
const document = (entry: Entry): AuthoringDocument => ({
  version: 0,
  metadata: {
    title: "Vocabulary",
    category: "Practice",
    timeLimitSeconds: 600,
    passingScorePercent: 60,
  },
  content: {
    questions: [
      { title: "Question", prompt: "Build the sentence", points: 1, ...entry },
    ],
  },
});

it("rejects a word bank missing a repeated answer token", () => {
  const result = validateAuthoring(
    "QUIZ",
    document({
      questionType: "REWRITE",
      originalSentence: "It is very very good",
      correctWords: ["very", "very", "good"],
      wordBank: ["very", "good"],
    }),
    false,
  );
  expect(result["content.questions[0].wordBank"]).toMatch(/repeated/);
});

it("allows optional banks but rejects reorder tiles that add words", () => {
  const entry = { questionType: "REORDER", correctOrder: ["I", "like", "tea"] };
  expect(validateAuthoring("QUIZ", document(entry), false)).toEqual({});
  expect(
    validateAuthoring(
      "QUIZ",
      document({ ...entry, scrambledWords: ["tea", "like", "I", "too"] }),
      false,
    )["content.questions[0].scrambledWords"],
  ).toBeTruthy();
  expect(
    validateAuthoring(
      "QUIZ",
      document({ ...entry, scrambledWords: ["tea", "I", "like"] }),
      false,
    ),
  ).toEqual({});
});

describe("IELTS exam questions", () => {
  const question = (extra: Partial<ExamQuestion>): ExamQuestion => ({
    questionType: "SINGLE_CHOICE",
    content: "Question",
    difficultyLevel: "MEDIUM",
    skillType: "READING",
    orderNo: 1,
    maxRawScore: 1,
    options: [],
    ...extra,
  });
  const exam = (
    questions: ExamQuestion[],
    setOptions?: ExamSetOption[],
  ): AuthoringDocument => ({
    version: 0,
    metadata: { title: "IELTS", description: "Mock", durationSeconds: 3600 },
    content: {
      sections: [
        {
          sectionType: "READING",
          orderNo: 1,
          maxRawScore: 1,
          scoredByCriteria: false,
          parts: [
            {
              title: "Passage 1",
              orderNo: 1,
              questionSets: [{ orderNo: 1, questions, setOptions }],
            },
          ],
        },
      ],
    },
  });
  const path = "content.sections[0].parts[0].questionSets[0]";
  const entries = [
    { label: "i", content: "Heading one", orderNo: 1 },
    { label: "ii", content: "Heading two", orderNo: 2 },
  ];

  it("accepts a gap with a spelling and no options", () => {
    const gap = question({
      questionType: "TEXT_ENTRY",
      acceptedAnswers: [{ text: "museum", caseSensitive: false, orderNo: 1 }],
    });
    expect(validateAuthoring("EXAM", exam([gap]), false)).toEqual({});
  });

  it("asks a gap for a spelling and refuses empty rows", () => {
    const none = question({ questionType: "TEXT_ENTRY", acceptedAnswers: [] });
    const blank = question({
      questionType: "TEXT_ENTRY",
      acceptedAnswers: [
        { text: "museum", caseSensitive: false, orderNo: 1 },
        { text: " ", caseSensitive: false, orderNo: 2 },
      ],
    });
    expect(
      validateAuthoring("EXAM", exam([none]), false)[
        `${path}.questions[0].acceptedAnswers`
      ],
    ).toMatch(/at least one/);
    expect(
      validateAuthoring("EXAM", exam([blank]), false)[
        `${path}.questions[0].acceptedAnswers`
      ],
    ).toMatch(/empty/);
  });

  it("accepts a matching question answered by a label of its group", () => {
    const match = question({
      questionType: "MATCHING",
      matchingLabels: ["ii"],
    });
    expect(validateAuthoring("EXAM", exam([match], entries), false)).toEqual(
      {},
    );
  });

  it("refuses a matching label the group's list does not have", () => {
    const match = question({ questionType: "MATCHING", matchingLabels: ["v"] });
    expect(
      validateAuthoring("EXAM", exam([match], entries), false)[
        `${path}.questions[0].matchingLabels`
      ],
    ).toBeDefined();
  });

  it("refuses two list entries sharing a label", () => {
    const twice = [entries[0], { ...entries[1], label: " i " }];
    expect(
      validateAuthoring("EXAM", exam([], twice), false)[`${path}.setOptions`],
    ).toBeDefined();
  });
});

describe("changing a question's type", () => {
  const choice: ExamQuestion = {
    questionType: "SINGLE_CHOICE",
    content: "Q",
    difficultyLevel: "MEDIUM",
    skillType: "READING",
    orderNo: 1,
    maxRawScore: 1,
    options: [
      { label: "A", content: "yes", correct: true, orderNo: 1 },
      { label: "B", content: "no", correct: false, orderNo: 2 },
    ],
  };

  it("drops options for a gap and starts one empty spelling", () => {
    const gap = changeQuestionType(choice, "TEXT_ENTRY");
    expect(gap.options).toEqual([]);
    expect(gap.acceptedAnswers).toEqual([
      { text: "", caseSensitive: false, orderNo: 1 },
    ]);
    expect(gap.matchingLabels).toEqual([]);
  });

  it("drops spellings when a gap becomes a matching question", () => {
    const gap = changeQuestionType(choice, "TEXT_ENTRY");
    const match = changeQuestionType(gap, "MATCHING");
    expect(match.acceptedAnswers).toEqual([]);
    expect(match.options).toEqual([]);
  });

  it("gives a choice question two blank options back", () => {
    const back = changeQuestionType(
      changeQuestionType(choice, "MATCHING"),
      "MULTIPLE_CHOICE",
    );
    expect(back.options).toHaveLength(2);
    expect(back.matchingLabels).toEqual([]);
  });
});

describe("Writing and Speaking papers", () => {
  const response = (
    questionType: "WRITTEN_RESPONSE" | "SPOKEN_RESPONSE",
    taskType?: string | null,
  ): ExamQuestion => ({
    questionType,
    content: "Prompt",
    difficultyLevel: "MEDIUM",
    skillType: questionType === "WRITTEN_RESPONSE" ? "WRITING" : "SPEAKING",
    orderNo: 1,
    maxRawScore: 9,
    options: [],
    taskType,
  });
  const section = (
    sectionType: "WRITING" | "SPEAKING",
    timeLimitSeconds: number | null | undefined,
    questions: ExamQuestion[],
  ) => ({
    sectionType,
    orderNo: 1,
    maxRawScore: 9 * questions.length,
    scoredByCriteria: true,
    timeLimitSeconds,
    parts: [
      {
        title: "Part",
        orderNo: 1,
        questionSets: [{ orderNo: 1, questions }],
      },
    ],
  });
  const paper = (
    sections: ReturnType<typeof section>[],
    metadata: Partial<AuthoringDocument["metadata"]> = {},
  ): AuthoringDocument => ({
    version: 0,
    metadata: {
      title: "Mock",
      description: "Mock",
      examType: "MOCK",
      durationSeconds: 3600,
      submissionWindowSeconds: 604800,
      ...metadata,
    },
    content: { sections },
  });
  const writing = (taskType: string | null = "TASK_1") =>
    section("WRITING", 1800, [response("WRITTEN_RESPONSE", taskType)]);

  it("accepts a complete Writing paper", () => {
    expect(validateAuthoring("EXAM", paper([writing()]), false)).toEqual({});
  });

  it("asks a Writing or Speaking section for a clock of its own", () => {
    for (const clock of [null, undefined, 0]) {
      const errors = validateAuthoring(
        "EXAM",
        paper([
          section("SPEAKING", clock, [response("SPOKEN_RESPONSE", "PART_1")]),
        ]),
        false,
      );
      expect(errors["content.sections[0].timeLimitSeconds"]).toMatch(
        /time limit/,
      );
    }
  });

  it("does not ask a Listening or Reading section for one", () => {
    expect(
      validateAuthoring(
        "EXAM",
        {
          ...paper([]),
          content: {
            sections: [
              {
                sectionType: "READING",
                orderNo: 1,
                maxRawScore: 1,
                scoredByCriteria: false,
                parts: [
                  {
                    title: "Passage",
                    orderNo: 1,
                    questionSets: [
                      {
                        orderNo: 1,
                        questions: [
                          {
                            questionType: "TEXT_ENTRY",
                            content: "Gap",
                            difficultyLevel: "MEDIUM",
                            skillType: "READING",
                            orderNo: 1,
                            maxRawScore: 1,
                            options: [],
                            acceptedAnswers: [
                              { text: "x", caseSensitive: false, orderNo: 1 },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
        false,
      ),
    ).toEqual({});
  });

  it("requires a submission window once there is a Writing or Speaking section", () => {
    for (const window of [null, undefined]) {
      expect(
        validateAuthoring(
          "EXAM",
          paper([writing()], { submissionWindowSeconds: window }),
          false,
        )["metadata.submissionWindowSeconds"],
      ).toMatch(/submission window/);
    }
  });

  it("does not require a window for a paper without them", () => {
    expect(
      validateAuthoring(
        "EXAM",
        paper([], { submissionWindowSeconds: null }),
        false,
      )["metadata.submissionWindowSeconds"],
    ).toBeUndefined();
  });

  it.each([3599, 2592001, 90.5, 0])(
    "refuses the submission window %s",
    (window) => {
      expect(
        validateAuthoring(
          "EXAM",
          paper([writing()], { submissionWindowSeconds: window }),
          false,
        )["metadata.submissionWindowSeconds"],
      ).toMatch(/1 hour and 30 days/);
    },
  );

  it.each([3600, 604800, 2592000])("accepts the submission window %s", (w) => {
    expect(
      validateAuthoring(
        "EXAM",
        paper([writing()], { submissionWindowSeconds: w }),
        false,
      )["metadata.submissionWindowSeconds"],
    ).toBeUndefined();
  });

  it("needs a task type on every productive question that fits its type", () => {
    for (const taskType of [null, undefined, "", "PART_1", "TASK_3"]) {
      expect(
        validateAuthoring(
          "EXAM",
          paper([
            section("WRITING", 1800, [response("WRITTEN_RESPONSE", taskType)]),
          ]),
          false,
        )["content.sections[0].parts[0].questionSets[0].questions[0].taskType"],
      ).toMatch(/Task 1 or Task 2/);
    }
    expect(
      validateAuthoring(
        "EXAM",
        paper([
          section("SPEAKING", 720, [response("SPOKEN_RESPONSE", "TASK_1")]),
        ]),
        false,
      )["content.sections[0].parts[0].questionSets[0].questions[0].taskType"],
    ).toMatch(/Part 1, 2 or 3/);
  });

  it("refuses a task type on a question that is neither written nor spoken", () => {
    const gap: ExamQuestion = {
      questionType: "TEXT_ENTRY",
      content: "Gap",
      difficultyLevel: "MEDIUM",
      skillType: "READING",
      orderNo: 1,
      maxRawScore: 1,
      options: [],
      taskType: "TASK_1",
      acceptedAnswers: [{ text: "x", caseSensitive: false, orderNo: 1 }],
    };
    const doc = paper([]);
    doc.content = {
      sections: [
        {
          sectionType: "READING",
          orderNo: 1,
          maxRawScore: 1,
          scoredByCriteria: false,
          parts: [
            {
              title: "P",
              orderNo: 1,
              questionSets: [{ orderNo: 1, questions: [gap] }],
            },
          ],
        },
      ],
    };
    expect(
      validateAuthoring("EXAM", doc, false)[
        "content.sections[0].parts[0].questionSets[0].questions[0].taskType"
      ],
    ).toMatch(/Only a written or spoken/);
  });

  it("keeps minimum words to written responses", () => {
    const spoken = response("SPOKEN_RESPONSE", "PART_1");
    spoken.minimumWords = 100;
    expect(
      validateAuthoring(
        "EXAM",
        paper([section("SPEAKING", 720, [spoken])]),
        false,
      )[
        "content.sections[0].parts[0].questionSets[0].questions[0].minimumWords"
      ],
    ).toBeDefined();
  });

  it("keeps Writing and Speaking out of a TOEIC paper", () => {
    const errors = validateAuthoring(
      "EXAM",
      paper([writing()], {
        certificateType: "TOEIC",
        certificateVariant: "LR",
      }),
      false,
    );
    expect(errors["content.sections[0].sectionType"]).toMatch(/TOEIC/);
  });

  describe("the IELTS mock blueprint", () => {
    const ielts = { certificateType: "IELTS", certificateVariant: "ACADEMIC" };
    const task = (taskType: string) => response("WRITTEN_RESPONSE", taskType);
    const part = (taskType: string) => response("SPOKEN_RESPONSE", taskType);
    const at = "content.sections[0]";

    it("accepts Writing of 3600 s with one Task 1 and one Task 2", () => {
      expect(
        validateAuthoring(
          "EXAM",
          paper(
            [section("WRITING", 3600, [task("TASK_1"), task("TASK_2")])],
            ielts,
          ),
          false,
        ),
      ).toEqual({});
    });

    it("refuses another Writing clock or task mix", () => {
      const errors = validateAuthoring(
        "EXAM",
        paper(
          [section("WRITING", 1800, [task("TASK_1"), task("TASK_1")])],
          ielts,
        ),
        false,
      );
      expect(errors[`${at}.timeLimitSeconds`]).toMatch(/3600/);
      expect(errors[`${at}.taskTypes`]).toMatch(/one Task 1 and one Task 2/);
    });

    it("accepts Speaking of 660-840 s with every part", () => {
      const parts = [part("PART_1"), part("PART_2"), part("PART_3")];
      for (const seconds of [660, 750, 840])
        expect(
          validateAuthoring(
            "EXAM",
            paper([section("SPEAKING", seconds, parts)], ielts),
            false,
          ),
        ).toEqual({});
    });

    it("refuses a Speaking clock outside 11-14 minutes or a missing part", () => {
      for (const seconds of [659, 841]) {
        expect(
          validateAuthoring(
            "EXAM",
            paper(
              [
                section("SPEAKING", seconds, [
                  part("PART_1"),
                  part("PART_2"),
                  part("PART_3"),
                ]),
              ],
              ielts,
            ),
            false,
          )[`${at}.timeLimitSeconds`],
        ).toMatch(/660-840/);
      }
      expect(
        validateAuthoring(
          "EXAM",
          paper(
            [section("SPEAKING", 720, [part("PART_1"), part("PART_3")])],
            ielts,
          ),
          false,
        )[`${at}.taskTypes`],
      ).toMatch(/Part 1, one Part 2 and one Part 3/);
    });

    it("leaves a mock without a certificate to the plain rules", () => {
      expect(
        validateAuthoring(
          "EXAM",
          paper([section("WRITING", 1800, [task("TASK_1")])]),
          false,
        ),
      ).toEqual({});
    });
  });
});

describe("a productive question's task type when its type changes", () => {
  const written: ExamQuestion = {
    questionType: "WRITTEN_RESPONSE",
    content: "Q",
    difficultyLevel: "MEDIUM",
    skillType: "WRITING",
    orderNo: 1,
    maxRawScore: 9,
    options: [],
    taskType: "TASK_2",
  };

  it("keeps a task type that still fits", () => {
    expect(changeQuestionType(written, "WRITTEN_RESPONSE").taskType).toBe(
      "TASK_2",
    );
  });

  it("starts a spoken response on Part 1", () => {
    expect(changeQuestionType(written, "SPOKEN_RESPONSE").taskType).toBe(
      "PART_1",
    );
  });

  it("drops it when the question is no longer productive", () => {
    expect(changeQuestionType(written, "SINGLE_CHOICE").taskType).toBeNull();
  });
});
