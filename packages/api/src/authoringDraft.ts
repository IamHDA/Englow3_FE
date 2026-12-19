import {
  AuthoringKind,
  type Authoring,
  type DictationAuthoring,
  type ExamAuthoring,
  type FlashcardAuthoring,
  type Nullish,
  type SaveDictationAuthoring,
  type SaveDictationAuthoringBody,
  type SaveExamAuthoring,
  type SaveExamAuthoringBody,
  type SaveFlashcardAuthoring,
  type SaveFlashcardAuthoringBody,
  type SaveAuthoringBody,
} from "./authoring";

/** `T` with some of its fields replaced. */
type With<T, Fields> = Omit<T, keyof Fields> & Fields;

/*
 * The editor's model of a piece of content, built once from the spec's save
 * requests so that a backend change is a compile error here and not a bad save.
 *
 * A draft is a save request with three differences:
 *
 *  - every field the spec leaves optional may also be `null` (`Nullish`: the
 *    editor clears a field to `null`, which the backend reads as missing);
 *  - `version` is always there, `0` for a document that has never been saved
 *    (the request leaves it out on create);
 *  - the author's preview of media just uploaded rides along on the node it
 *    belongs to (`audioUrl`, `imageUrl`, `audioUsUrl`, `audioUkUrl`): the
 *    request has no place for it, the editor needs it to play the file before
 *    the next save brings back the document's `media`, and `toSaveAuthoring`
 *    leaves it out.
 *
 * Everything a draft has to carry to be saved stays required, so a blank
 * paper, card or sentence is built with all of it (blank text, not missing
 * text) and `validateAuthoring` in each app is what says what is not yet
 * fit to save.
 */

type CardRequest = SaveFlashcardAuthoring["content"]["cards"][number];
type SentenceRequest = SaveDictationAuthoring["sentences"][number];
type SectionRequest = SaveExamAuthoring["content"]["sections"][number];
type PartRequest = SectionRequest["parts"][number];
type SetRequest = PartRequest["questionSets"][number];
type QuestionRequest = SetRequest["questions"][number];

/** One vocabulary card. `audioUsUrl` and `audioUkUrl` are where the file just uploaded plays from. */
export type FlashcardCardDraft = Nullish<CardRequest> & {
  audioUsUrl?: string;
  audioUkUrl?: string;
};
/** One dictation sentence. `audioUrl` is where the file just uploaded plays from. */
export type DictationSentenceDraft = Nullish<SentenceRequest> & {
  audioUrl?: string;
};

export type ExamQuestionDraft = Nullish<QuestionRequest>;
export type ExamOptionDraft = ExamQuestionDraft["options"][number];
/** A spelling a TEXT_ENTRY question accepts. */
export type ExamAcceptedAnswerDraft = NonNullable<
  ExamQuestionDraft["acceptedAnswers"]
>[number];
/** A question group: the questions that share a passage, a recording or a list to match from. `audioUrl` and `imageUrl` are where the files just uploaded play from. */
export type ExamSetDraft = Nullish<SetRequest> & {
  audioUrl?: string;
  imageUrl?: string;
};
/** One entry of the list a group's MATCHING questions share: "iv", "B", "F". */
export type ExamSetOptionDraft = NonNullable<
  ExamSetDraft["setOptions"]
>[number];
/** One part of a section: a passage or a recording with its question groups. Previews as on a group. */
export type ExamPartDraft = With<
  Nullish<PartRequest>,
  { questionSets: ExamSetDraft[] }
> & { audioUrl?: string; imageUrl?: string };
/**
 * One skill of the paper. Every section runs on a clock of its own (the
 * paper's time is their sum), so the request requires `timeLimitSeconds`; the
 * draft lets it be `null` while the author has the field cleared, and
 * `validateAuthoring` says so before a save.
 */
export type ExamSectionDraft = With<
  Nullish<SectionRequest>,
  { parts: ExamPartDraft[]; timeLimitSeconds: number | null }
>;

export type FlashcardMetadataDraft = FlashcardAuthoringDraft["metadata"];
export type DictationMetadataDraft = DictationAuthoringDraft["metadata"];
export type ExamMetadataDraft = ExamAuthoringDraft["metadata"];

export type FlashcardAuthoringDraft = With<
  Nullish<SaveFlashcardAuthoring>,
  { version: number; content: { cards: FlashcardCardDraft[] } }
>;
export type DictationAuthoringDraft = With<
  Nullish<SaveDictationAuthoring>,
  { version: number; sentences: DictationSentenceDraft[] }
>;
export type ExamAuthoringDraft = With<
  Nullish<SaveExamAuthoring>,
  { version: number; content: { sections: ExamSectionDraft[] } }
>;

/**
 * What a document carries beside what is saved: where it stands in review and
 * the URLs of its media, as the backend answered. Never sent back.
 * `reviewNote` is `null` for a document nobody has returned, which the spec
 * calls a `string` (backend follow-up: it should say nullable).
 */
export type AuthoringInfo = Partial<
  With<
    Pick<Authoring, "id" | "status" | "reviewNote" | "media">,
    { reviewNote: string | null }
  >
>;

/** A draft with its `AuthoringInfo`: what the editor holds for a piece of content. */
export type FlashcardAuthoringDocument = FlashcardAuthoringDraft &
  AuthoringInfo;
export type DictationAuthoringDocument = DictationAuthoringDraft &
  AuthoringInfo;
export type ExamAuthoringDocument = ExamAuthoringDraft & AuthoringInfo;
export type AuthoringDocument =
  | FlashcardAuthoringDocument
  | DictationAuthoringDocument
  | ExamAuthoringDocument;

/*
 * Fixed sets of the exam tree, each spelled out once as a value and a type of
 * the same name. The record type makes the compiler check that every member
 * of the spec's enum is listed and none is made up.
 */

export const ExamDifficultyLevel: {
  readonly [Level in QuestionRequest["difficultyLevel"]]: Level;
} = { EASY: "EASY", MEDIUM: "MEDIUM", HARD: "HARD" };
export type ExamDifficultyLevel = QuestionRequest["difficultyLevel"];

/** Which task a written or spoken response question is: IELTS Writing Task 1 or 2, Speaking Part 1 to 3. */
export const ExamTaskType: {
  readonly [Task in NonNullable<QuestionRequest["taskType"]>]: Task;
} = {
  TASK_1: "TASK_1",
  TASK_2: "TASK_2",
  PART_1: "PART_1",
  PART_2: "PART_2",
  PART_3: "PART_3",
};
export type ExamTaskType = NonNullable<QuestionRequest["taskType"]>;

/** The learners a LEVEL_CHECK paper is written for. */
export const ExamLearningPurpose: {
  readonly [
    Purpose in NonNullable<SaveExamAuthoring["metadata"]["learningPurpose"]>
  ]: Purpose;
} = {
  COMMUNICATION: "COMMUNICATION",
  WORK: "WORK",
  STUDY_ABROAD: "STUDY_ABROAD",
  SCHOOL: "SCHOOL",
  TRAVEL: "TRAVEL",
};
export type ExamLearningPurpose = NonNullable<
  SaveExamAuthoring["metadata"]["learningPurpose"]
>;

/**
 * Narrows what a form control hands back, a plain string, to one of an enum's
 * values (`undefined` for anything else, so a control cannot put a value in a
 * draft that the backend would refuse).
 */
export function enumValue<Value extends string>(
  values: Readonly<Record<string, Value>>,
  raw: string | null | undefined,
): Value | undefined {
  return Object.values(values).find((value) => value === raw);
}

/** A card with nothing written yet, but everything a card needs to have. */
export const blankCard = (): FlashcardCardDraft => ({
  lemma: "",
  partOfSpeech: "",
  senseLabel: "",
  ipaUs: "",
  definitionEn: "",
  definitionVi: "",
  exampleSentence: "",
});

/** A sentence with nothing written yet; its audio lasts a second until a file says otherwise. */
export const blankSentence = (): DictationSentenceDraft => ({
  text: "",
  translationVi: "",
  audioObjectKey: "",
  audioDurationSeconds: 1,
});

/** A piece of content that has never been saved: version 0, one blank entry, an exam with no sections. */
export function newAuthoringDocument(
  kind: typeof AuthoringKind.FLASHCARD_SET,
): FlashcardAuthoringDocument;
export function newAuthoringDocument(
  kind: typeof AuthoringKind.DICTATION_LESSON,
): DictationAuthoringDocument;
export function newAuthoringDocument(
  kind: typeof AuthoringKind.EXAM,
): ExamAuthoringDocument;
export function newAuthoringDocument(kind: AuthoringKind): AuthoringDocument;
export function newAuthoringDocument(kind: AuthoringKind): AuthoringDocument {
  switch (kind) {
    case AuthoringKind.FLASHCARD_SET:
      return {
        version: 0,
        metadata: {
          slug: "",
          name: "",
          description: "",
          topic: "",
          targetLevel: null,
        },
        content: { cards: [blankCard()] },
      };
    case AuthoringKind.DICTATION_LESSON:
      return {
        version: 0,
        metadata: {
          slug: "",
          title: "",
          topic: "",
          targetLevel: null,
          certificateType: null,
        },
        sentences: [blankSentence()],
      };
    case AuthoringKind.EXAM:
      return {
        version: 0,
        metadata: {
          title: "",
          description: "",
          targetLevel: null,
          examType: "MOCK",
          certificateType: null,
          certificateVariant: null,
          maxRawScore: 1,
          passScore: null,
          learningPurpose: null,
        },
        content: { sections: [] },
      };
  }
}

/**
 * The document a response describes. Flashcards come back with their cards
 * beside `metadata` and the editor keeps them under `content`, as the save
 * request does; an exam's `content.examId` is not part of a save, so it is
 * not kept.
 */
export function toAuthoringDocument(
  response: FlashcardAuthoring,
): FlashcardAuthoringDocument;
export function toAuthoringDocument(
  response: DictationAuthoring,
): DictationAuthoringDocument;
export function toAuthoringDocument(
  response: ExamAuthoring,
): ExamAuthoringDocument;
export function toAuthoringDocument(response: Authoring): AuthoringDocument;
export function toAuthoringDocument(response: Authoring): AuthoringDocument {
  const { id, version, status, reviewNote, media } = response;
  if ("cards" in response)
    return {
      id,
      version,
      status,
      reviewNote,
      metadata: response.metadata,
      content: { cards: response.cards },
      media,
    };
  if ("sentences" in response)
    return {
      id,
      version,
      status,
      reviewNote,
      metadata: response.metadata,
      sentences: response.sentences,
      media,
    };
  return {
    id,
    version,
    status,
    reviewNote,
    metadata: response.metadata,
    content: { sections: response.content.sections },
    media,
  };
}

export function isFlashcardDocument(
  document: AuthoringDocument,
): document is FlashcardAuthoringDocument {
  return "content" in document && "cards" in document.content;
}

export function isDictationDocument(
  document: AuthoringDocument,
): document is DictationAuthoringDocument {
  return "sentences" in document;
}

export function isExamDocument(
  document: AuthoringDocument,
): document is ExamAuthoringDocument {
  return "content" in document && "sections" in document.content;
}

const cardBody = ({
  audioUsUrl,
  audioUkUrl,
  ...card
}: FlashcardCardDraft): Nullish<CardRequest> => card;

const sentenceBody = ({
  audioUrl,
  ...sentence
}: DictationSentenceDraft): Nullish<SentenceRequest> => sentence;

const setBody = ({
  audioUrl,
  imageUrl,
  ...set
}: ExamSetDraft): Nullish<SetRequest> => set;

const partBody = ({
  audioUrl,
  imageUrl,
  ...part
}: ExamPartDraft): Nullish<PartRequest> => ({
  ...part,
  questionSets: part.questionSets.map(setBody),
});

const sectionBody = (section: ExamSectionDraft): Nullish<SectionRequest> => ({
  ...section,
  // A cleared clock goes as `null`, which the backend refuses (`@NotNull`):
  // the editor's validation has already named the field by then.
  timeLimitSeconds: section.timeLimitSeconds as number,
  parts: section.parts.map(partBody),
});

/**
 * What a save sends for a document: its `version`, `metadata` and content,
 * each node as the spec has it. Where the document stands (`id`, `status`,
 * `reviewNote`, `media`) and the previews of media just uploaded are left
 * out; a field cleared to `null` stays `null`.
 */
export function toSaveAuthoring(
  document: FlashcardAuthoringDocument,
): SaveFlashcardAuthoringBody;
export function toSaveAuthoring(
  document: DictationAuthoringDocument,
): SaveDictationAuthoringBody;
export function toSaveAuthoring(
  document: ExamAuthoringDocument,
): SaveExamAuthoringBody;
export function toSaveAuthoring(document: AuthoringDocument): SaveAuthoringBody;
export function toSaveAuthoring(
  document: AuthoringDocument,
): SaveAuthoringBody {
  if (isFlashcardDocument(document))
    return {
      version: document.version,
      metadata: document.metadata,
      content: { cards: document.content.cards.map(cardBody) },
    };
  if (isDictationDocument(document))
    return {
      version: document.version,
      metadata: document.metadata,
      sentences: document.sentences.map(sentenceBody),
    };
  return {
    version: document.version,
    metadata: document.metadata,
    content: { sections: document.content.sections.map(sectionBody) },
  };
}
