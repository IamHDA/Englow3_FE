/**
 * Section clocks, in seconds. Every section carries one, and the paper's
 * duration is their sum (the backend's `Exam.durationSeconds`). The IELTS
 * blueprint is the backend's `ExamBlueprint`.
 */
export const IELTS_WRITING_SECONDS = 3600;
export const IELTS_SPEAKING_MIN_SECONDS = 660;
export const IELTS_SPEAKING_MAX_SECONDS = 840;
/** What a new section starts with; the author may change it. */
export const DEFAULT_SECTION_SECONDS: Record<string, number> = {
  LISTENING: 30 * 60,
  READING: 60 * 60,
  WRITING: IELTS_WRITING_SECONDS,
  SPEAKING: 12 * 60,
};
