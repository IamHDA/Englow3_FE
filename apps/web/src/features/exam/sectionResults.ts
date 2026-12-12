import { ExamAttemptStatus, type SectionSitting } from "@englow3/api";
import {
  AWAITING_GRADE_STATUS,
  writingTaskOf,
  type AwaitingAnswer,
} from "@englow3/contracts";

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
