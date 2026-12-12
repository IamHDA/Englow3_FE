import { ExamAttemptStatus, type ExamAttempt } from "@englow3/api";
import {
  attemptResultPath,
  paperPath,
  sectionSittingPath,
} from "@/shared/constants/examNavigation";

type AttemptRow = Pick<ExamAttempt, "id" | "examId" | "status" | "deadlineAt">;

/**
 * Where a row of the history leads. An attempt that is still open goes back to
 * where it is sat: the sections page when it is handed in section by section
 * (it has a deadline), the paper's own page when it is sat in one go. One that
 * has closed - waiting for marks, scored or expired - goes to the result page
 * whichever way it was sat, so the learner reads their answers rather than
 * landing in the exam-taking screen.
 */
export function attemptPath(attempt: AttemptRow): string {
  switch (attempt.status) {
    case ExamAttemptStatus.IN_PROGRESS:
      return attempt.deadlineAt
        ? sectionSittingPath(attempt.id)
        : paperPath(attempt.examId);
    case ExamAttemptStatus.AWAITING_GRADES:
    case ExamAttemptStatus.SCORED:
    case ExamAttemptStatus.EXPIRED:
      return attemptResultPath(attempt.id);
  }
}

/**
 * The score a row shows: the converted score (TOEIC 10-990, IELTS band) when
 * the paper has one, otherwise the share of raw marks. Nothing while the
 * attempt is open or still waiting for marks.
 */
export function attemptScoreLabel(
  attempt: Pick<ExamAttempt, "status" | "convertedScore" | "scorePercentage">,
): string | null {
  switch (attempt.status) {
    case ExamAttemptStatus.IN_PROGRESS:
    case ExamAttemptStatus.AWAITING_GRADES:
      return null;
    case ExamAttemptStatus.SCORED:
    case ExamAttemptStatus.EXPIRED:
      if (attempt.convertedScore != null) return String(attempt.convertedScore);
      if (attempt.scorePercentage != null)
        return `${Math.round(attempt.scorePercentage)}%`;
      return null;
  }
}
