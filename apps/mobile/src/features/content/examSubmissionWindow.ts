/**
 * How long a learner has, from starting, to hand in every section of a paper
 * with a Writing or Speaking section. The bounds are the backend's
 * (`Exam.MIN_SUBMISSION_WINDOW_SECONDS` / `MAX_...`, EXAM_SUBMISSION_WINDOW_INVALID).
 */
export const SECONDS_PER_HOUR = 3600;
export const SECONDS_PER_DAY = 24 * SECONDS_PER_HOUR;
export const MIN_SUBMISSION_WINDOW_SECONDS = SECONDS_PER_HOUR;
export const MAX_SUBMISSION_WINDOW_SECONDS = 30 * SECONDS_PER_DAY;
/** What a mock starts with when its first Writing/Speaking section is added. */
export const DEFAULT_SUBMISSION_WINDOW_SECONDS = 7 * SECONDS_PER_DAY;

/** Section clocks, in seconds. The IELTS blueprint is the backend's `ExamBlueprint`. */
export const IELTS_WRITING_SECONDS = 3600;
export const IELTS_SPEAKING_MIN_SECONDS = 660;
export const IELTS_SPEAKING_MAX_SECONDS = 840;
/** A Writing/Speaking section starts on the IELTS clock; the author may change it. */
export const DEFAULT_SECTION_SECONDS: Record<string, number> = {
  WRITING: IELTS_WRITING_SECONDS,
  SPEAKING: 12 * 60,
};

export type SubmissionWindowUnit = "hours" | "days";
export const SUBMISSION_WINDOW_UNIT_SECONDS: Record<
  SubmissionWindowUnit,
  number
> = { hours: SECONDS_PER_HOUR, days: SECONDS_PER_DAY };

/** Whole days when the window is a round number of them, otherwise hours. */
export function unitForWindow(
  seconds: number | null | undefined,
): SubmissionWindowUnit {
  return seconds && seconds % SECONDS_PER_DAY === 0 ? "days" : "hours";
}
