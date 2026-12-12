import {
  ExamQuestionType,
  type ExamSectionType,
  type SectionSitting,
} from "@englow3/api";

import type { ExamAttemptResult, ExamPaper, ExamPaperQuestion } from "../types";

/** A small IELTS-style attempt for the review tests: two Listening questions with a key and one Writing task. */
export const REVIEW_IDS = {
  attempt: "a1",
  exam: "e1",
  listeningRight: "q-listening-right",
  listeningWrong: "q-listening-wrong",
  listeningSkipped: "q-listening-skipped",
  writing: "q-writing",
  writingTask2: "q-writing-2",
} as const;

export const LISTENING_RIGHT_PROMPT = "Where is the library?";
export const LISTENING_WRONG_PROMPT = "When does the tour start?";
export const LISTENING_SKIPPED_PROMPT = "What is the guide called?";
export const WRITING_PROMPT =
  "The chart shows visitors by month. Summarise the information.";
export const WRITING_TASK_2_PROMPT =
  "Some people prefer to work from home. Discuss both views.";
export const ESSAY = "Visitors rose steadily from January to June.";

function question(
  id: string,
  questionType: ExamPaperQuestion["questionType"],
  content: string,
  numberFrom: number,
  skillType: ExamSectionType,
): ExamPaperQuestion {
  const keyed = questionType === ExamQuestionType.SINGLE_CHOICE;
  return {
    id,
    questionType,
    content,
    difficultyLevel: "MEDIUM",
    skillType,
    questionCategory: null,
    orderNo: numberFrom,
    maxRawScore: keyed ? 1 : 9,
    options: keyed
      ? [
          { id: `${id}-a`, content: "The north wing", orderNo: 1 },
          { id: `${id}-b`, content: "The south wing", orderNo: 2 },
        ]
      : [],
    numberFrom,
    numberTo: numberFrom,
    choiceLimit: keyed ? 1 : 0,
    taskType: keyed ? null : "TASK_1",
  };
}

type PaperPart = ExamPaper["sections"][number]["parts"][number];

/** One part holding its questions in a single set. `id` makes the part's and the set's own ids. */
function part(
  id: string,
  orderNo: number,
  title: string,
  questions: ExamPaperQuestion[],
): PaperPart {
  return {
    id: `part-${id}`,
    orderNo,
    title,
    instruction: null,
    content: null,
    audioUrl: null,
    imageUrl: null,
    questionSets: [
      {
        id: `set-${id}`,
        title: null,
        instruction: null,
        orderNo: 1,
        content: null,
        audioUrl: null,
        imageUrl: null,
        questions,
        setOptions: [],
      },
    ],
  };
}

function sectionOfParts(
  sectionType: ExamSectionType,
  orderNo: number,
  parts: PaperPart[],
): ExamPaper["sections"][number] {
  return {
    id: `section-${sectionType}`,
    sectionType,
    orderNo,
    maxRawScore: parts.reduce(
      (total, { questionSets }) =>
        total +
        questionSets.reduce((sum, set) => sum + set.questions.length, 0),
      0,
    ),
    scoredByCriteria: false,
    timeLimitSeconds: 1800,
    parts,
  };
}

function section(
  sectionType: ExamSectionType,
  orderNo: number,
  title: string,
  questions: ExamPaperQuestion[],
): ExamPaper["sections"][number] {
  return sectionOfParts(sectionType, orderNo, [
    part(sectionType, 1, title, questions),
  ]);
}

const listeningRightAndWrong = () => [
  question(
    REVIEW_IDS.listeningRight,
    ExamQuestionType.SINGLE_CHOICE,
    LISTENING_RIGHT_PROMPT,
    1,
    "LISTENING",
  ),
  question(
    REVIEW_IDS.listeningWrong,
    ExamQuestionType.SINGLE_CHOICE,
    LISTENING_WRONG_PROMPT,
    2,
    "LISTENING",
  ),
];

const listeningSection = () =>
  section("LISTENING", 1, "Listening Part 1", listeningRightAndWrong());

const paperShell = (sections: ExamPaper["sections"]): ExamPaper => ({
  id: REVIEW_IDS.exam,
  title: "IELTS Academic mock",
  description: "",
  examType: "MOCK",
  certificateType: "IELTS",
  certificateVariant: "ACADEMIC",
  targetLevel: null,
  durationSeconds: 7200,
  maxRawScore: 11,
  passScore: null,
  sections,
});

/** Listening and Writing: two skills, so the review offers a skill filter. */
export const listeningAndWritingPaper = (): ExamPaper =>
  paperShell([
    listeningSection(),
    section("WRITING", 2, "Writing Task 1", [
      question(
        REVIEW_IDS.writing,
        ExamQuestionType.WRITTEN_RESPONSE,
        WRITING_PROMPT,
        1,
        "WRITING",
      ),
    ]),
  ]);

/** Listening alone: one skill, so no skill filter. */
export const listeningOnlyPaper = (): ExamPaper =>
  paperShell([listeningSection()]);

/**
 * Four parts of two skills: Listening Part 1 (one question right, one wrong),
 * Listening Part 2 (one with no answer) and the two Writing tasks. The review
 * groups them by part, in this order.
 */
export const partedPaper = (): ExamPaper =>
  paperShell([
    sectionOfParts("LISTENING", 1, [
      part("LISTENING-1", 1, "Listening Part 1", listeningRightAndWrong()),
      part("LISTENING-2", 2, "Listening Part 2", [
        question(
          REVIEW_IDS.listeningSkipped,
          ExamQuestionType.SINGLE_CHOICE,
          LISTENING_SKIPPED_PROMPT,
          3,
          "LISTENING",
        ),
      ]),
    ]),
    sectionOfParts("WRITING", 2, [
      part("WRITING-1", 1, "Writing Task 1", [
        question(
          REVIEW_IDS.writing,
          ExamQuestionType.WRITTEN_RESPONSE,
          WRITING_PROMPT,
          1,
          "WRITING",
        ),
      ]),
      part("WRITING-2", 2, "Writing Task 2", [
        question(
          REVIEW_IDS.writingTask2,
          ExamQuestionType.WRITTEN_RESPONSE,
          WRITING_TASK_2_PROMPT,
          2,
          "WRITING",
        ),
      ]),
    ]),
  ]);

/**
 * A scored attempt: the first Listening question answered right, the second
 * wrong. `questionCount` counts the Writing task as the backend may, so a review
 * that took its totals from it would call the Writing task wrong.
 */
export const scoredAttempt = (
  overrides: Partial<ExamAttemptResult> = {},
): ExamAttemptResult => ({
  id: REVIEW_IDS.attempt,
  examId: REVIEW_IDS.exam,
  status: "SCORED",
  startedAt: "2026-12-12T08:00:00Z",
  expiresAt: "2026-12-12T10:00:00Z",
  submittedAt: "2026-12-12T09:00:00Z",
  scoredAt: "2026-12-12T09:05:00Z",
  rawScore: 1,
  maxRawScore: 2,
  scorePercentage: 50,
  correctAnswerCount: 1,
  questionCount: 3,
  resumed: false,
  examTitle: "IELTS Academic mock",
  questions: [
    {
      questionId: REVIEW_IDS.listeningRight,
      selectedOptionIds: [`${REVIEW_IDS.listeningRight}-a`],
      correctOptionIds: [`${REVIEW_IDS.listeningRight}-a`],
      correct: true,
      awardedRawScore: 1,
      explanation: null,
      options: [
        {
          optionId: `${REVIEW_IDS.listeningRight}-a`,
          correct: true,
          explanation: null,
        },
        {
          optionId: `${REVIEW_IDS.listeningRight}-b`,
          correct: false,
          explanation: null,
        },
      ],
      textAnswer: null,
      acceptedAnswers: [],
      numberFrom: 1,
      numberTo: 1,
    },
    {
      questionId: REVIEW_IDS.listeningWrong,
      selectedOptionIds: [`${REVIEW_IDS.listeningWrong}-b`],
      correctOptionIds: [`${REVIEW_IDS.listeningWrong}-a`],
      correct: false,
      awardedRawScore: 0,
      explanation: null,
      options: [
        {
          optionId: `${REVIEW_IDS.listeningWrong}-a`,
          correct: true,
          explanation: null,
        },
        {
          optionId: `${REVIEW_IDS.listeningWrong}-b`,
          correct: false,
          explanation: null,
        },
      ],
      textAnswer: null,
      acceptedAnswers: [],
      numberFrom: 2,
      numberTo: 2,
    },
  ],
  mode: "FULL",
  timeLimitSeconds: 7200,
  parts: [],
  sections: [],
  convertedScore: 6.5,
  deadlineAt: "2026-12-12T10:00:00Z",
  ...overrides,
});

/** The sections read of the same attempt, with the Writing answer in the state given. */
export const writingAnswer = (
  patch: Partial<SectionSitting["answers"][number]> = {},
): SectionSitting["answers"][number] => ({
  questionId: REVIEW_IDS.writing,
  gradingStatus: "AWAITING_GRADE",
  textAnswer: ESSAY,
  audioUrl: null,
  report: null,
  rawScore: 0,
  ...patch,
});

export const sectionSitting = (
  overrides: Partial<SectionSitting> = {},
): SectionSitting => ({
  attemptId: REVIEW_IDS.attempt,
  examId: REVIEW_IDS.exam,
  title: "IELTS Academic mock",
  status: "AWAITING_GRADES",
  sectioned: true,
  mode: "FULL",
  timeLimitSeconds: null,
  deadlineAt: "2026-12-12T10:00:00Z",
  gradingDeadlineAt: null,
  draftVersion: 0,
  draftAnswers: [],
  sections: [
    {
      id: "state-listening",
      type: "LISTENING",
      status: "SUBMITTED",
      startedAt: "2026-12-12T08:00:00Z",
      expiresAt: "2026-12-12T08:30:00Z",
      submittedAt: "2026-12-12T08:25:00Z",
      rawScore: 1,
      maxRawScore: 2,
      band: 5.5,
      questionCount: 2,
    },
    {
      id: "state-writing",
      type: "WRITING",
      status: "SUBMITTED",
      startedAt: "2026-12-12T08:30:00Z",
      expiresAt: "2026-12-12T09:30:00Z",
      submittedAt: "2026-12-12T09:00:00Z",
      rawScore: null,
      maxRawScore: 9,
      band: null,
      questionCount: 1,
    },
  ],
  answers: [writingAnswer()],
  overallBand: null,
  estimated: true,
  ...overrides,
});
