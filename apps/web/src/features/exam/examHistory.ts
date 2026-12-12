import { ExamAttemptStatus, type ExamAttempt } from "@englow3/api";
import {
  attemptResultPath,
  paperPath,
  sectionSittingPath,
} from "@/shared/constants/examNavigation";

type AttemptRow = Pick<ExamAttempt, "id" | "examId" | "status" | "deadlineAt">;

/**
 * Where a row of the history leads. A sectioned attempt (it has a deadline)
 * has one page whatever its state: its sections, their marks and the written
 * and spoken answers. A paper sat in one go is resumed from its own page while
 * it is open, and read on the result page once it has closed.
 */
export function attemptPath(attempt: AttemptRow): string {
  if (attempt.deadlineAt) return sectionSittingPath(attempt.id);
  switch (attempt.status) {
    case ExamAttemptStatus.IN_PROGRESS:
      return paperPath(attempt.examId);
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
