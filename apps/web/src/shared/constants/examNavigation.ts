/**
 * Opening an exam paper's practice picker with one part already ticked. The
 * daily path and the home screen send a Writing or Speaking node here: the
 * node is a part of an IELTS paper, and the picker is where a part practice
 * starts, so the learner sees the part, its question count and the clock
 * before anything begins.
 */
export const PRACTICE_PART_PARAM = "part";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Only a well-formed part id is passed on; anything else is an ordinary visit. */
export function readPracticePart(value: string | string[] | undefined) {
  return typeof value === "string" && UUID.test(value) ? value : null;
}

export const paperPartPracticePath = (examId: string, partId: string) =>
  `/exams/${encodeURIComponent(examId)}?${PRACTICE_PART_PARAM}=${encodeURIComponent(partId)}`;

/** The paper's own page, for a node that carries no part. */
export const paperPath = (examId: string) =>
  `/exams/${encodeURIComponent(examId)}`;

/** The learner's own attempts, newest first. */
export const EXAM_HISTORY_PATH = "/exams/history";

/** A finished attempt of a paper sat in one go, with its answer review. */
export const attemptResultPath = (attemptId: string) =>
  `/exams/result/${encodeURIComponent(attemptId)}`;

/** A sectioned attempt (IELTS): its sections, their marks and the written and spoken answers. */
export const sectionSittingPath = (attemptId: string) =>
  `/exams/sections/${encodeURIComponent(attemptId)}`;
