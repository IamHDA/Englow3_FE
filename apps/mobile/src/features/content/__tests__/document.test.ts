import {
  newAuthoringDocument,
  toAuthoringDocument,
  type ExamAuthoringDocument,
  type ExamMetadataDraft,
  type ExamSectionDraft,
  type FlashcardAuthoring,
} from "@englow3/api";

import {
  dictationMetadataFields,
  examMetadataFields,
  flashcardMetadataFields,
  isAuthoringKind,
  saveBody,
} from "../document";
import {
  blankPart,
  blankQuestion,
  changeQuestionType,
  changeSectionSkill,
  newSection,
  normalizeExam,
  withSubmissionWindowDefault,
} from "../exam";

describe("authoring documents", () => {
  it("asks for a topic on dictation and a required description on an exam", () => {
    expect(dictationMetadataFields.map((f) => f.key)).toEqual([
      "title",
      "topic",
    ]);
    expect(flashcardMetadataFields.map((f) => f.key)).toEqual([
      "name",
      "topic",
      "description",
    ]);
    expect(
      examMetadataFields.find((f) => f.key === "description")?.required,
    ).toBe(true);
    expect(examMetadataFields.find((f) => f.key === "title")?.maxLength).toBe(
      100,
    );
  });

  it("fills a missing slug and leaves the document and its media out of the body", () => {
    const doc = toAuthoringDocument({
      id: "11111111-1111-4111-8111-111111111111",
      version: 3,
      status: "DRAFT",
      reviewNote: "",
      metadata: {
        slug: "",
        name: "Set",
        description: "About food",
        topic: "Food",
        targetLevel: "B1",
      },
      cards: [],
      media: { key: "https://cdn/x.mp3" },
    } satisfies FlashcardAuthoring);

    const body = saveBody(doc, () => "abc");

    expect(body).toEqual({
      version: 3,
      metadata: {
        slug: "lesson-abc",
        name: "Set",
        description: "About food",
        topic: "Food",
        targetLevel: "B1",
      },
      content: { cards: [] },
    });
    expect(doc.metadata.slug).toBe("");
  });

  it("keeps a slug the author wrote, and does not ask for a new id", () => {
    const doc = newAuthoringDocument("DICTATION_LESSON");
    doc.metadata.slug = "my-lesson";
    const newId = jest.fn(() => "abc");

    expect(saveBody(doc, newId).metadata).toMatchObject({ slug: "my-lesson" });
    expect(newId).not.toHaveBeenCalled();
  });

  it("totals an exam from its questions, which has no slug", () => {
    const doc: ExamAuthoringDocument = {
      ...newAuthoringDocument("EXAM"),
      media: { key: "https://cdn/x.mp3" },
      content: {
        sections: normalizeExam([
          {
            ...newSection([]),
            parts: [
              {
                ...blankPart(),
                questionSets: [
                  {
                    ...blankPart().questionSets[0]!,
                    questions: [
                      { ...blankQuestion("READING"), maxRawScore: 2 },
                      { ...blankQuestion("READING"), maxRawScore: 1.5 },
                    ],
                  },
                ],
              },
            ],
          },
        ]),
      },
    };

    const body = saveBody(doc, () => "abc");

    expect(body.metadata).toMatchObject({ maxRawScore: 3.5 });
    expect(body.metadata).not.toHaveProperty("slug");
    expect(body).not.toHaveProperty("media");
    expect(doc.metadata.maxRawScore).toBe(1);
  });

  it("knows the authoring kinds", () => {
    expect(isAuthoringKind("EXAM")).toBe(true);
    expect(isAuthoringKind("UNKNOWN")).toBe(false);
  });
});

describe("exam tree", () => {
  it("numbers questions across the whole exam and totals each section", () => {
    const section = (score: number): ExamSectionDraft => ({
      ...newSection([]),
      parts: [
        {
          ...blankPart(),
          questionSets: [
            {
              ...blankPart().questionSets[0]!,
              questions: [
                { ...blankQuestion("READING"), maxRawScore: score },
                { ...blankQuestion("READING"), maxRawScore: score },
              ],
            },
          ],
        },
      ],
    });
    const [first, second] = normalizeExam([section(1), section(2)]);
    expect(first?.maxRawScore).toBe(2);
    expect(second?.maxRawScore).toBe(4);
    expect(
      second?.parts[0]?.questionSets[0]?.questions.map((q) => q.orderNo),
    ).toEqual([3, 4]);
    expect(second?.orderNo).toBe(2);
  });

  it("adds Listening once Reading is there", () => {
    const reading = newSection([]);
    expect(reading.sectionType).toBe("READING");
    expect(newSection([reading]).sectionType).toBe("LISTENING");
  });

  it("adds Writing and Speaking on their own clock, each once", () => {
    const reading = newSection([]);
    const listening = newSection([reading]);
    const writing = newSection([reading, listening]);
    expect(writing.sectionType).toBe("WRITING");
    expect(writing.timeLimitSeconds).toBe(3600);
    expect(writing.scoredByCriteria).toBe(true);
    const speaking = newSection([reading, listening, writing]);
    expect(speaking.sectionType).toBe("SPEAKING");
    expect(speaking.timeLimitSeconds).toBe(720);
    expect(reading.timeLimitSeconds).toBeNull();
  });

  it("starts a Writing question as a written response on Task 1", () => {
    const question = blankQuestion("WRITING");
    expect(question.questionType).toBe("WRITTEN_RESPONSE");
    expect(question.taskType).toBe("TASK_1");
    expect(question.options).toEqual([]);
    expect(blankQuestion("SPEAKING").taskType).toBe("PART_1");
    expect(blankQuestion("READING").taskType).toBeNull();
  });

  it("moves a section's questions with its skill", () => {
    const writing: ExamSectionDraft = {
      ...newSection([newSection([]), newSection([newSection([])])]),
      parts: [
        {
          ...blankPart(),
          questionSets: [
            {
              ...blankPart().questionSets[0]!,
              questions: [{ ...blankQuestion("WRITING"), taskType: "TASK_2" }],
            },
          ],
        },
      ],
    };
    const speaking = changeSectionSkill(writing, "SPEAKING");
    const question = speaking.parts[0]?.questionSets[0]?.questions[0];
    expect(speaking.timeLimitSeconds).toBe(720);
    expect(question?.questionType).toBe("SPOKEN_RESPONSE");
    expect(question?.taskType).toBe("PART_1");
    expect(question?.skillType).toBe("SPEAKING");
    const reading = changeSectionSkill(speaking, "READING");
    expect(reading.timeLimitSeconds).toBeNull();
    expect(reading.scoredByCriteria).toBe(false);
    const gap = reading.parts[0]?.questionSets[0]?.questions[0];
    expect(gap?.questionType).toBe("SINGLE_CHOICE");
    expect(gap?.taskType).toBeNull();
    expect(gap?.options).toHaveLength(2);
  });

  it("starts a mock with a 7-day submission window once it has Writing or Speaking", () => {
    const reading = newSection([]);
    const writing = newSection([reading, newSection([reading])]);
    const paper = (extra: Partial<ExamMetadataDraft>): ExamMetadataDraft => ({
      ...newAuthoringDocument("EXAM").metadata,
      ...extra,
    });
    const mock = paper({ examType: "MOCK" });
    expect(withSubmissionWindowDefault(mock, [reading])).toEqual(mock);
    expect(
      withSubmissionWindowDefault(mock, [reading, writing])
        .submissionWindowSeconds,
    ).toBe(7 * 24 * 3600);
    const chosen = paper({ examType: "MOCK", submissionWindowSeconds: 86400 });
    expect(withSubmissionWindowDefault(chosen, [writing])).toBe(chosen);
    expect(
      withSubmissionWindowDefault(paper({ examType: "PLACEMENT" }), [writing])
        .submissionWindowSeconds,
    ).toBeNull();
  });

  it("drops what a new answer type cannot hold", () => {
    const choice = blankQuestion("READING");
    const gap = changeQuestionType(choice, "TEXT_ENTRY");
    expect(gap.options).toEqual([]);
    expect(gap.acceptedAnswers).toHaveLength(1);
    const back = changeQuestionType(gap, "SINGLE_CHOICE");
    expect(back.options).toHaveLength(2);
    expect(back.acceptedAnswers).toEqual([]);
  });
});
