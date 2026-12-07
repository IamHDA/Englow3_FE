import { describe, expect, expectTypeOf, it } from "vitest";

import {
  AuthoringKind,
  type DictationAuthoring,
  type ExamAuthoring,
  type FlashcardAuthoring,
  type SaveDictationAuthoringBody,
  type SaveExamAuthoringBody,
  type SaveFlashcardAuthoringBody,
} from "./authoring";
import {
  ExamDifficultyLevel,
  ExamLearningPurpose,
  ExamTaskType,
  blankCard,
  blankSentence,
  enumValue,
  isDictationDocument,
  isExamDocument,
  isFlashcardDocument,
  newAuthoringDocument,
  toAuthoringDocument,
  toSaveAuthoring,
  type AuthoringDocument,
  type ExamAuthoringDocument,
  type ExamQuestionDraft,
  type FlashcardAuthoringDocument,
} from "./authoringDraft";

/*
 * The backend sends `null` for a field a document left empty, which the spec
 * calls a plain `string`: these answers are what it really sends, so they are
 * written as JSON and read as the spec's type.
 */
const answer =
  <Response>(json: string) =>
  () =>
    JSON.parse(json) as Response;

const flashcardResponse = answer<FlashcardAuthoring>(`{
  "id": "11111111-1111-4111-8111-111111111111",
  "version": 4,
  "status": "DRAFT",
  "reviewNote": "Fix the IPA",
  "metadata": { "slug": "food", "name": "Food", "description": null, "topic": "Daily life", "targetLevel": "B1" },
  "cards": [
    { "lemma": "apple", "partOfSpeech": "noun", "senseLabel": "fruit", "ipaUs": "/ap/", "ipaUk": null,
      "audioUsObjectKey": "us.mp3", "audioUkObjectKey": null, "definitionEn": "A fruit.", "definitionVi": "Quả táo.",
      "exampleSentence": "An apple.", "exampleTranslationVi": null, "mnemonicTipVi": null, "cefrLevel": "A1" }
  ],
  "media": { "us.mp3": "https://cdn.example/us.mp3" }
}`);

const dictationResponse = answer<DictationAuthoring>(`{
  "id": "22222222-2222-4222-8222-222222222222",
  "version": 7,
  "status": "REJECTED",
  "reviewNote": null,
  "metadata": { "slug": "airport", "title": "At the airport", "topic": "Travel", "targetLevel": null, "certificateType": "IELTS" },
  "sentences": [
    { "text": "Show your pass.", "translationVi": null, "audioObjectKey": "s1.mp3", "audioDurationSeconds": 4,
      "hintFirstLetters": "S y p", "hintRevealWord": null, "hintPartialTranscript": null, "audioStartMs": 120, "audioEndMs": 3900 }
  ],
  "media": { "s1.mp3": "https://cdn.example/s1.mp3" }
}`);

const examResponse = answer<ExamAuthoring>(`{
  "id": "33333333-3333-4333-8333-333333333333",
  "version": 2,
  "status": "DRAFT",
  "reviewNote": null,
  "metadata": { "title": "Mock", "description": "A paper", "examType": "MOCK", "certificateType": "IELTS",
    "certificateVariant": "ACADEMIC", "targetLevel": "B2", "durationSeconds": 9900, "maxRawScore": 5.5,
    "passScore": 4, "submissionWindowSeconds": 604800, "learningPurpose": null },
  "content": {
    "examId": "33333333-3333-4333-8333-333333333333",
    "sections": [
      { "sectionType": "READING", "orderNo": 1, "maxRawScore": 5.5, "scoredByCriteria": false, "timeLimitSeconds": null,
        "parts": [
          { "orderNo": 1, "title": "Passage", "instruction": null, "content": "Text", "audioObjectKey": null, "imageObjectKey": "chart.png",
            "questionSets": [
              { "title": null, "instruction": null, "orderNo": 1, "content": null, "audioObjectKey": "a.mp3", "imageObjectKey": null,
                "sourceQuestionSetId": null,
                "setOptions": [ { "label": "i", "content": null, "orderNo": 1 } ],
                "questions": [
                  { "questionType": "SINGLE_CHOICE", "content": "Q1", "difficultyLevel": "EASY", "skillType": "READING",
                    "questionCategory": null, "orderNo": 1, "maxRawScore": 1, "explanation": null, "sourceQuestionId": null,
                    "options": [ { "content": "A", "orderNo": 1, "correct": true, "explanation": null }, { "content": "B", "orderNo": 2, "correct": false, "explanation": "No" } ],
                    "acceptedAnswers": [], "matchingLabels": [], "rubricNotes": null, "sampleAnswer": null, "minimumWords": null, "taskType": null },
                  { "questionType": "TEXT_ENTRY", "content": "Q2", "difficultyLevel": "MEDIUM", "skillType": "READING",
                    "questionCategory": null, "orderNo": 2, "maxRawScore": 1.5, "explanation": null, "sourceQuestionId": null,
                    "options": [], "acceptedAnswers": [ { "text": "tea", "caseSensitive": true, "orderNo": 1 } ],
                    "matchingLabels": [], "rubricNotes": null, "sampleAnswer": null, "minimumWords": null, "taskType": null }
                ] }
            ] }
        ] }
    ]
  },
  "media": { "a.mp3": "https://cdn.example/a.mp3", "chart.png": "https://cdn.example/chart.png" }
}`);

/*
 * Every use reads the answer afresh: a document shares its nodes with the
 * answer it was read from, and a test that edits one must not edit the others.
 */

/** The request each answer is saved back as: version, metadata and content, nothing else. */
const flashcardRequest = () => {
  const response = flashcardResponse();
  return {
    version: response.version,
    metadata: response.metadata,
    content: { cards: response.cards },
  };
};
const dictationRequest = () => {
  const response = dictationResponse();
  return {
    version: response.version,
    metadata: response.metadata,
    sentences: response.sentences,
  };
};
const examRequest = () => {
  const response = examResponse();
  return {
    version: response.version,
    metadata: response.metadata,
    content: { sections: response.content.sections },
  };
};

describe("newAuthoringDocument", () => {
  it("starts a flashcard set at version 0 with one blank card", () => {
    const document = newAuthoringDocument(AuthoringKind.FLASHCARD_SET);

    expect(document).toEqual({
      version: 0,
      metadata: {
        slug: "",
        name: "",
        description: "",
        topic: "",
        targetLevel: null,
      },
      content: { cards: [blankCard()] },
    });
    expect(document.id).toBeUndefined();
  });

  it("starts a dictation lesson at version 0 with one blank sentence", () => {
    expect(newAuthoringDocument(AuthoringKind.DICTATION_LESSON)).toEqual({
      version: 0,
      metadata: {
        slug: "",
        title: "",
        topic: "",
        targetLevel: null,
        certificateType: null,
      },
      sentences: [blankSentence()],
    });
  });

  it("starts an exam as a mock of half an hour with no sections", () => {
    expect(newAuthoringDocument(AuthoringKind.EXAM)).toEqual({
      version: 0,
      metadata: {
        title: "",
        description: "",
        targetLevel: null,
        examType: "MOCK",
        certificateType: null,
        certificateVariant: null,
        durationSeconds: 1800,
        maxRawScore: 1,
        passScore: null,
        submissionWindowSeconds: null,
        learningPurpose: null,
      },
      content: { sections: [] },
    });
  });

  it("gives a blank card and a blank sentence what each of them needs to be saved", () => {
    expect(blankCard()).toEqual({
      lemma: "",
      partOfSpeech: "",
      senseLabel: "",
      ipaUs: "",
      definitionEn: "",
      definitionVi: "",
      exampleSentence: "",
    });
    expect(blankSentence()).toEqual({
      text: "",
      translationVi: "",
      audioObjectKey: "",
      audioDurationSeconds: 1,
    });
  });

  it("answers with the document of the kind it was asked for", () => {
    expectTypeOf(
      newAuthoringDocument(AuthoringKind.EXAM),
    ).toEqualTypeOf<ExamAuthoringDocument>();
    expectTypeOf(
      newAuthoringDocument(AuthoringKind.FLASHCARD_SET),
    ).toEqualTypeOf<FlashcardAuthoringDocument>();
  });
});

describe("toAuthoringDocument", () => {
  it("keeps a flashcard set's cards under content, where the save has them", () => {
    const response = flashcardResponse();
    const document = toAuthoringDocument(response);

    expect(document).toEqual({
      id: response.id,
      version: 4,
      status: "DRAFT",
      reviewNote: "Fix the IPA",
      metadata: response.metadata,
      content: { cards: response.cards },
      media: response.media,
    });
    expect(document).not.toHaveProperty("cards");
  });

  it("keeps a dictation lesson's sentences where the save has them", () => {
    const response = dictationResponse();

    expect(toAuthoringDocument(response)).toEqual({
      ...dictationRequest(),
      id: response.id,
      status: "REJECTED",
      reviewNote: null,
      media: response.media,
    });
  });

  it("leaves out what an exam's content carries beside its sections", () => {
    const document = toAuthoringDocument(examResponse());

    expect(document.content).toEqual({
      sections: examRequest().content.sections,
    });
    expect(document.content).not.toHaveProperty("examId");
  });

  it("tells what it was given apart by what is in it", () => {
    const flashcards = toAuthoringDocument(flashcardResponse());
    const dictation = toAuthoringDocument(dictationResponse());
    const exam = toAuthoringDocument(examResponse());

    expect([
      isFlashcardDocument(flashcards),
      isFlashcardDocument(dictation),
      isFlashcardDocument(exam),
    ]).toEqual([true, false, false]);
    expect([
      isDictationDocument(flashcards),
      isDictationDocument(dictation),
      isDictationDocument(exam),
    ]).toEqual([false, true, false]);
    expect([
      isExamDocument(flashcards),
      isExamDocument(dictation),
      isExamDocument(exam),
    ]).toEqual([false, false, true]);
  });

  it("reads a response of any kind as a document of any kind", () => {
    const responses: Array<
      FlashcardAuthoring | DictationAuthoring | ExamAuthoring
    > = [flashcardResponse(), dictationResponse(), examResponse()];

    const documents: AuthoringDocument[] = responses.map((response) =>
      toAuthoringDocument(response),
    );

    expect(documents.map((document) => document.version)).toEqual([4, 7, 2]);
  });
});

describe("toSaveAuthoring", () => {
  it.each([
    ["flashcard set", flashcardResponse, flashcardRequest],
    ["dictation lesson", dictationResponse, dictationRequest],
    ["exam", examResponse, examRequest],
  ] as const)(
    "saves a %s as the request it was read from, null for null, key for key",
    (_name, response, request) => {
      const body = toSaveAuthoring(toAuthoringDocument(response()));

      expect(JSON.stringify(body)).toBe(JSON.stringify(request()));
    },
  );

  it("does not send where the document stands, nor the previews of media just uploaded", () => {
    const document = toAuthoringDocument(examResponse());
    const [section] = document.content.sections;
    const [part] = section!.parts;
    const [set] = part!.questionSets;
    part!.audioUrl = "blob:part-audio";
    part!.imageUrl = "blob:part-image";
    set!.audioUrl = "blob:set-audio";
    set!.imageUrl = "blob:set-image";

    const body = toSaveAuthoring(document);

    expect(Object.keys(body)).toEqual(["version", "metadata", "content"]);
    expect(JSON.stringify(body)).toBe(JSON.stringify(examRequest()));
    // The document itself keeps them: the editor still plays them.
    expect(part!.audioUrl).toBe("blob:part-audio");
    expect(set!.imageUrl).toBe("blob:set-image");
  });

  it("does not send the preview of a card's or a sentence's audio", () => {
    const flashcards = toAuthoringDocument(flashcardResponse());
    flashcards.content.cards[0]!.audioUsUrl = "blob:us";
    flashcards.content.cards[0]!.audioUkUrl = "blob:uk";
    const dictation = toAuthoringDocument(dictationResponse());
    dictation.sentences[0]!.audioUrl = "blob:sentence";

    expect(JSON.stringify(toSaveAuthoring(flashcards))).toBe(
      JSON.stringify(flashcardRequest()),
    );
    expect(JSON.stringify(toSaveAuthoring(dictation))).toBe(
      JSON.stringify(dictationRequest()),
    );
  });

  it("sends a new document as it stands, with a version of 0", () => {
    const body = toSaveAuthoring(newAuthoringDocument(AuthoringKind.EXAM));

    expect(body.version).toBe(0);
    expect(body.metadata.examType).toBe("MOCK");
    expect(body.content.sections).toEqual([]);
  });

  it("answers with the request of the kind it was given", () => {
    const flashcards = toSaveAuthoring(
      newAuthoringDocument(AuthoringKind.FLASHCARD_SET),
    );
    const dictation = toSaveAuthoring(
      newAuthoringDocument(AuthoringKind.DICTATION_LESSON),
    );
    const exam = toSaveAuthoring(newAuthoringDocument(AuthoringKind.EXAM));

    expectTypeOf(flashcards).toEqualTypeOf<SaveFlashcardAuthoringBody>();
    expectTypeOf(dictation).toEqualTypeOf<SaveDictationAuthoringBody>();
    expectTypeOf(exam).toEqualTypeOf<SaveExamAuthoringBody>();
  });

  it("lets an edited field through and leaves the document it was given as it was", () => {
    const document = toAuthoringDocument(examResponse());
    const before = JSON.stringify(document);
    const [question] =
      document.content.sections[0]!.parts[0]!.questionSets[0]!.questions;
    const edited: ExamQuestionDraft = { ...question!, content: "Edited" };
    document.content.sections[0]!.parts[0]!.questionSets[0]!.questions[0] =
      edited;

    const body = toSaveAuthoring(document);

    expect(
      body.content.sections[0]!.parts[0]!.questionSets[0]!.questions[0]!
        .content,
    ).toBe("Edited");
    expect(JSON.stringify(document)).not.toBe(before);
    expect(
      document.content.sections[0]!.parts[0]!.questionSets[0]!.questions[0]!
        .content,
    ).toBe("Edited");
  });
});

describe("enumValue", () => {
  it("narrows a form control's string to a member of the enum", () => {
    expect(enumValue(ExamTaskType, "PART_2")).toBe("PART_2");
    expect(enumValue(ExamDifficultyLevel, "HARD")).toBe("HARD");
    expect(enumValue(ExamLearningPurpose, "STUDY_ABROAD")).toBe("STUDY_ABROAD");
    expect(enumValue(AuthoringKind, "EXAM")).toBe("EXAM");
  });

  it("has nothing for a string that is not one, or for no string", () => {
    expect(enumValue(ExamTaskType, "PART_9")).toBeUndefined();
    expect(enumValue(ExamDifficultyLevel, "")).toBeUndefined();
    expect(enumValue(AuthoringKind, null)).toBeUndefined();
    expect(enumValue(AuthoringKind, undefined)).toBeUndefined();
  });
});
