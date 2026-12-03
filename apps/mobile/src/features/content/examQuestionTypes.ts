/**
 * How an exam question is answered, as the backend's QuestionType names it. The
 * authoring document travels as plain JSON through the REST proxy, so these are
 * not generated - keep them in step with `com.englow3.exam.entity.QuestionType`.
 */
export const ExamQuestionKind = {
  SINGLE_CHOICE: "SINGLE_CHOICE",
  MULTIPLE_CHOICE: "MULTIPLE_CHOICE",
  TEXT_ENTRY: "TEXT_ENTRY",
  MATCHING: "MATCHING",
  WRITTEN_RESPONSE: "WRITTEN_RESPONSE",
  SPOKEN_RESPONSE: "SPOKEN_RESPONSE",
} as const;
// A const and its value type share the name on purpose, as an enum would.
// eslint-disable-next-line @typescript-eslint/no-redeclare
export type ExamQuestionKind =
  (typeof ExamQuestionKind)[keyof typeof ExamQuestionKind];

/** Longest list-entry label the backend stores ("viii", "B"). */
export const MAX_SET_OPTION_LABEL_LENGTH = 10;
/** Longest accepted spelling the backend stores. */
export const MAX_ACCEPTED_ANSWER_LENGTH = 200;

/** Question types a learner answers by picking from the question's own options. */
export function hasOwnOptions(questionType: string) {
  return (
    questionType === ExamQuestionKind.SINGLE_CHOICE ||
    questionType === ExamQuestionKind.MULTIPLE_CHOICE
  );
}

/**
 * Which task a written or spoken response question is, as the backend's
 * ResponseTaskType names it: the grader marks a chart description differently
 * from an argument. Keep in step with `com.englow3.exam.entity.ResponseTaskType`.
 */
export const ResponseTaskType = {
  TASK_1: "TASK_1",
  TASK_2: "TASK_2",
  PART_1: "PART_1",
  PART_2: "PART_2",
  PART_3: "PART_3",
} as const;
// A const and its value type share the name on purpose, as an enum would.
// eslint-disable-next-line @typescript-eslint/no-redeclare
export type ResponseTaskType =
  (typeof ResponseTaskType)[keyof typeof ResponseTaskType];

/** The task types each productive question type may carry, in display order. */
export const TASK_TYPES_BY_QUESTION_TYPE: Record<string, ResponseTaskType[]> = {
  [ExamQuestionKind.WRITTEN_RESPONSE]: [
    ResponseTaskType.TASK_1,
    ResponseTaskType.TASK_2,
  ],
  [ExamQuestionKind.SPOKEN_RESPONSE]: [
    ResponseTaskType.PART_1,
    ResponseTaskType.PART_2,
    ResponseTaskType.PART_3,
  ],
};

export const RESPONSE_TASK_LABELS: Record<ResponseTaskType, string> = {
  [ResponseTaskType.TASK_1]: "Task 1 (mô tả biểu đồ, thư)",
  [ResponseTaskType.TASK_2]: "Task 2 (bài luận)",
  [ResponseTaskType.PART_1]: "Part 1 (giới thiệu, câu hỏi quen thuộc)",
  [ResponseTaskType.PART_2]: "Part 2 (bài nói dài)",
  [ResponseTaskType.PART_3]: "Part 3 (thảo luận)",
};

/** Question types answered by writing or recording; they carry a task type. */
export function isProductiveQuestionType(questionType: string) {
  return questionType in TASK_TYPES_BY_QUESTION_TYPE;
}

/** The task type to start a productive question on; null for any other type. */
export function defaultTaskType(questionType: string): ResponseTaskType | null {
  return TASK_TYPES_BY_QUESTION_TYPE[questionType]?.[0] ?? null;
}

/** Whether `taskType` is one the question type accepts. */
export function taskTypeFits(questionType: string, taskType: unknown) {
  return (TASK_TYPES_BY_QUESTION_TYPE[questionType] ?? []).some(
    (allowed) => allowed === taskType,
  );
}
