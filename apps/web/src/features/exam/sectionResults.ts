import {
  ExamAttemptStatus,
  ExamQuestionType,
  type SectionSitting,
} from "@englow3/api";
import {
  AWAITING_GRADE_STATUS,
  GRADED_STATUS,
  answerBand,
  parseGradingReport,
  writingTaskOf,
  type AwaitingAnswer,
} from "@englow3/contracts";
import {
  MARKING_POLL_INTERVAL_MS,
  SITTING_POLL_INTERVAL_MS,
} from "./constants/sectionSitting";

const WRITING = "WRITING";

/**
 * How an answer waiting for marks is named to the learner: "Writing Task 1",
 * "Speaking question 2". Before the paper has loaded there is only "Answer".
 */
export function awaitingLabel(answer: AwaitingAnswer, isVi: boolean): string {
  const { place } = answer;
  if (!place) return isVi ? "Bài làm" : "Answer";
  if (place.sectionType === WRITING)
    return writingTaskOf(place) === "TASK_1"
      ? "Writing Task 1"
      : "Writing Task 2";
  return isVi
    ? `Speaking câu ${place.numberFrom}`
    : `Speaking question ${place.numberFrom}`;
}

/**
 * Whether the sitting can still change under the learner, so the page reads it
 * again: while it is open or waiting for marks, and also after it closed for
 * as long as any written or spoken answer has not been marked yet (a teacher's
 * review can land after the attempt itself is scored).
 */
export function sittingStillChanging(
  sitting: Pick<SectionSitting, "status" | "answers">,
): boolean {
  switch (sitting.status) {
    case ExamAttemptStatus.IN_PROGRESS:
    case ExamAttemptStatus.AWAITING_GRADES:
      return true;
    case ExamAttemptStatus.SCORED:
    case ExamAttemptStatus.EXPIRED:
      return sitting.answers.some(
        (answer) => answer.gradingStatus === AWAITING_GRADE_STATUS,
      );
  }
}

/**
 * How many Writing and Speaking answers have their mark. It only grows as the
 * AI or a teacher marks, so a page that reads the sitting again sees from it
 * that a mark has come in.
 */
export function markedCount(
  sitting: Pick<SectionSitting, "answers"> | undefined,
): number {
  return (
    sitting?.answers.filter((answer) => answer.gradingStatus === GRADED_STATUS)
      .length ?? 0
  );
}

export type ProductiveKind = "WRITING" | "SPEAKING";

/**
 * Whether a question is answered in writing or in speech. Those are marked
 * against a rubric by the AI or a teacher and never come out right or wrong, so
 * a review keeps them out of the right/wrong/skipped counts. Null for every
 * question with a key.
 */
export function productiveKindOf(question: {
  questionType: ExamQuestionType;
}): ProductiveKind | null {
  switch (question.questionType) {
    case ExamQuestionType.WRITTEN_RESPONSE:
      return "WRITING";
    case ExamQuestionType.SPOKEN_RESPONSE:
      return "SPEAKING";
    case ExamQuestionType.SINGLE_CHOICE:
    case ExamQuestionType.MULTIPLE_CHOICE:
    case ExamQuestionType.TEXT_ENTRY:
    case ExamQuestionType.MATCHING:
      return null;
  }
}

export type ProductiveState =
  | { status: "UNANSWERED" }
  | { status: "WAITING" }
  /** Marked; `band` is null when the mark stands for no band (an answer that earned nothing). */
  | { status: "MARKED"; band: number | null };

/**
 * Where one Writing or Speaking answer stands, for the badge on its row: not
 * answered, with the AI or a teacher, or marked (and its band). Reads the answer
 * the way `ProductiveAnswerResult` does, so the badge and the panel agree.
 */
export function productiveState(
  result: SectionSitting["answers"][number] | undefined,
  maxRawScore: number,
): ProductiveState {
  const waiting = result?.gradingStatus === AWAITING_GRADE_STATUS;
  if (
    !result ||
    !(result.textAnswer?.trim() || result.audioUrl || waiting || result.report)
  )
    return { status: "UNANSWERED" };
  if (waiting) return { status: "WAITING" };
  return {
    status: "MARKED",
    band: answerBand({
      report: parseGradingReport(result.report),
      marked: result.gradingStatus === GRADED_STATUS,
      rawScore: result.rawScore,
      maxRawScore,
    }),
  };
}

/**
 * How long to wait before reading the sitting again. A practice's answers are
 * marked by the AI within moments, so it is read often while one is waiting.
 */
export function sittingPollInterval(
  sitting: Pick<SectionSitting, "mode" | "answers"> | undefined,
): number {
  return sitting?.mode === "PRACTICE" &&
    sitting.answers.some(
      (answer) => answer.gradingStatus === AWAITING_GRADE_STATUS,
    )
    ? MARKING_POLL_INTERVAL_MS
    : SITTING_POLL_INTERVAL_MS;
}
