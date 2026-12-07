import {
  ExamSectionType,
  type ExamMetadataDraft,
  type ExamPartDraft,
  type ExamQuestionDraft,
  type ExamSectionDraft,
  type ExamSetDraft,
} from "@englow3/api";

import {
  defaultTaskType,
  ExamQuestionKind,
  hasOwnOptions,
  isProductiveQuestionType,
  taskTypeFits,
} from "./examQuestionTypes";
import {
  DEFAULT_SECTION_SECONDS,
  DEFAULT_SUBMISSION_WINDOW_SECONDS,
} from "./examSubmissionWindow";

/** The exam tree's building blocks and rules, as the web's ExamTreeEditor keeps them. */
export const blankSet = (): ExamSetDraft => ({
  title: "",
  content: "",
  instruction: "",
  orderNo: 1,
  questions: [],
});

export const blankPart = (): ExamPartDraft => ({
  title: "",
  content: "",
  instruction: "",
  orderNo: 1,
  questionSets: [blankSet()],
});

/** The answer type a section's questions have by default. */
export const questionTypeOf = (skill: ExamSectionType) =>
  skill === "WRITING"
    ? ExamQuestionKind.WRITTEN_RESPONSE
    : skill === "SPEAKING"
      ? ExamQuestionKind.SPOKEN_RESPONSE
      : ExamQuestionKind.SINGLE_CHOICE;

export const blankQuestion = (skill: ExamSectionType): ExamQuestionDraft => {
  const questionType = questionTypeOf(skill);
  const productive = isProductiveQuestionType(questionType);
  return {
    content: "",
    questionType,
    // The backend refuses a written or spoken question saved without one.
    taskType: defaultTaskType(questionType),
    difficultyLevel: "MEDIUM",
    skillType: skill,
    orderNo: 1,
    maxRawScore: productive ? 9 : 1,
    explanation: "",
    options: productive
      ? []
      : [
          { content: "", correct: false, orderNo: 1 },
          { content: "", correct: false, orderNo: 2 },
        ],
  };
};

const blankOptions = () => blankQuestion(ExamSectionType.READING).options;

/**
 * Switch how a question is answered, dropping what the new type cannot hold -
 * the backend refuses options on a gap or a matching question, and accepted
 * spellings or list labels on anything else.
 */
export function changeQuestionType(
  question: ExamQuestionDraft,
  questionType: ExamQuestionKind,
): ExamQuestionDraft {
  const own = hasOwnOptions(questionType);
  const productive = isProductiveQuestionType(questionType);
  return {
    ...question,
    questionType,
    rubricNotes: productive ? question.rubricNotes : null,
    sampleAnswer: productive ? question.sampleAnswer : null,
    minimumWords:
      questionType === ExamQuestionKind.WRITTEN_RESPONSE
        ? question.minimumWords
        : null,
    // Kept while it still fits the new type (Task 2 stays Task 2); otherwise
    // the new type's first one, since a productive question must carry one.
    taskType: taskTypeFits(questionType, question.taskType)
      ? question.taskType
      : defaultTaskType(questionType),
    options: own
      ? question.options.length
        ? question.options
        : blankOptions()
      : [],
    acceptedAnswers:
      questionType === ExamQuestionKind.TEXT_ENTRY
        ? question.acceptedAnswers?.length
          ? question.acceptedAnswers
          : [{ text: "", caseSensitive: false, orderNo: 1 }]
        : [],
    matchingLabels:
      questionType === ExamQuestionKind.MATCHING
        ? (question.matchingLabels ?? [])
        : [],
  };
}

/** Sections answered by writing or recording: a grader marks them after hand-in. */
export function isProductive(sectionType: ExamSectionType): boolean {
  return (
    sectionType === ExamSectionType.WRITING ||
    sectionType === ExamSectionType.SPEAKING
  );
}

export const hasProductiveSection = (sections: ExamSectionDraft[]) =>
  sections.some((section) => isProductive(section.sectionType));

/**
 * A mock that gains its first Writing or Speaking section starts with the usual
 * 7-day submission window, so the author is not left on a required field they
 * have never seen. A window already chosen is never replaced.
 */
export function withSubmissionWindowDefault(
  metadata: ExamMetadataDraft,
  sections: ExamSectionDraft[],
): ExamMetadataDraft {
  if (
    metadata.submissionWindowSeconds != null ||
    metadata.examType !== "MOCK" ||
    !hasProductiveSection(sections)
  )
    return metadata;
  return {
    ...metadata,
    submissionWindowSeconds: DEFAULT_SUBMISSION_WINDOW_SECONDS,
  };
}

/**
 * Give a section another skill. Its questions follow (answer type, task type,
 * skill), a Writing/Speaking section starts on its default clock, and a
 * leftover Writing/Speaking clock goes when it becomes Listening or Reading.
 */
export function changeSectionSkill(
  section: ExamSectionDraft,
  skill: ExamSectionType,
): ExamSectionDraft {
  const was = section.sectionType;
  if (was === skill) return section;
  const converts = isProductive(was) || isProductive(skill);
  return {
    ...section,
    sectionType: skill,
    scoredByCriteria: isProductive(skill),
    timeLimitSeconds: isProductive(skill)
      ? (DEFAULT_SECTION_SECONDS[skill] ?? null)
      : isProductive(was)
        ? null
        : section.timeLimitSeconds,
    parts: section.parts.map((part) => ({
      ...part,
      questionSets: part.questionSets.map((set) => ({
        ...set,
        questions: set.questions.map((question) => ({
          ...(converts
            ? {
                ...changeQuestionType(question, questionTypeOf(skill)),
                minimumWords: null,
              }
            : question),
          skillType: skill,
        })),
      })),
    })),
  };
}

/** Renumbers every level and totals each section's points from its questions. */
export function normalizeExam(
  sections: ExamSectionDraft[],
): ExamSectionDraft[] {
  let questionOrder = 1;
  return sections.map((section, si) => {
    const parts = section.parts.map((part, pi) => ({
      ...part,
      orderNo: pi + 1,
      questionSets: part.questionSets.map((set, qi) => ({
        ...set,
        orderNo: qi + 1,
        questions: set.questions.map((question) => ({
          ...question,
          orderNo: questionOrder++,
          options: question.options.map((option, oi) => ({
            ...option,
            orderNo: oi + 1,
          })),
        })),
      })),
    }));
    return {
      ...section,
      orderNo: si + 1,
      maxRawScore: parts.reduce(
        (n, part) =>
          n +
          part.questionSets.reduce(
            (m, set) =>
              m + set.questions.reduce((k, q) => k + q.maxRawScore, 0),
            0,
          ),
        0,
      ),
      parts,
    };
  });
}

/** The order a paper's sections are offered in. */
const NEW_SECTION_ORDER: ExamSectionType[] = [
  ExamSectionType.READING,
  ExamSectionType.LISTENING,
  ExamSectionType.WRITING,
  ExamSectionType.SPEAKING,
];

export const newSection = (sections: ExamSectionDraft[]): ExamSectionDraft => {
  const sectionType =
    NEW_SECTION_ORDER.find(
      (skill) => !sections.some((s) => s.sectionType === skill),
    ) ?? ExamSectionType.READING;
  return {
    sectionType,
    orderNo: sections.length + 1,
    maxRawScore: 0,
    scoredByCriteria: isProductive(sectionType),
    // A Writing/Speaking section needs its own clock to be published.
    timeLimitSeconds: isProductive(sectionType)
      ? (DEFAULT_SECTION_SECONDS[sectionType] ?? null)
      : null,
    parts: [blankPart()],
  };
};
