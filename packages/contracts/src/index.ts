/**
 * Logic shared by web and native clients. No browser or framework imports, and
 * no API shape of its own: every type of something the backend sends or accepts
 * is a type of `@englow3/api`, which derives it from the generated spec.
 */
import type { Grading, GradingSkill } from "@englow3/api";

export { createSectionDraftWriter, isSubmittedAnswers } from "./draftWriter";
export * from "./gradingReport";
export * from "./sectionTurn";
export * from "./stableAudio";
export * from "./copy/authErrorMessage";
export * from "./copy/contentErrors";
export * from "./copy/examAdminErrors";
export * from "./copy/learnerGoals";
export * from "./copy/requestErrors";
export * from "./copy/tutorStatus";
export * from "./copy/words";
export const gradingCriteria = {
  WRITING: [
    "TASK_RESPONSE",
    "COHERENCE_COHESION",
    "LEXICAL_RESOURCE",
    "GRAMMATICAL_RANGE",
  ],
  SPEAKING: [
    "FLUENCY_COHERENCE",
    "LEXICAL_RESOURCE",
    "GRAMMATICAL_RANGE",
    "PRONUNCIATION",
  ],
} as const satisfies Record<GradingSkill, readonly string[]>;
export const criterionLabels: Record<string, string> = {
  TASK_RESPONSE: "Đáp ứng đề bài",
  COHERENCE_COHESION: "Mạch lạc và liên kết",
  LEXICAL_RESOURCE: "Từ vựng",
  GRAMMATICAL_RANGE: "Ngữ pháp",
  FLUENCY_COHERENCE: "Trôi chảy và mạch lạc",
  PRONUNCIATION: "Phát âm",
};
export type ReviewForm = {
  criteria: { key: string; score: number; feedback: string }[];
  summary: string;
  note: string;
  transcript: string;
};
export function gradingForm(grading: Grading): ReviewForm {
  // A grading still waiting for a person has no result of its own: the AI's draft, if there is one, is where the form
  // starts. The reason (`note`) is never pre-filled: the teacher states their own.
  const source =
    grading.report == null && grading.aiDraft ? grading.aiDraft : grading;
  let report: {
    criteria?: { key: string; score: number; feedback: string }[];
    summary?: string;
  } = {};
  try {
    report = JSON.parse(source.report ?? "{}");
  } catch {
    /* A new grading has no report. */
  }
  return {
    criteria: gradingCriteria[grading.skill].map((key) => ({
      key,
      score: report.criteria?.find((c) => c.key === key)?.score ?? 0,
      feedback: report.criteria?.find((c) => c.key === key)?.feedback ?? "",
    })),
    summary: report.summary ?? "",
    note: "",
    transcript: source.transcript ?? "",
  };
}
export function reviewPayload(form: ReviewForm, revision: number) {
  if (
    !form.note.trim() ||
    !form.summary.trim() ||
    form.criteria.some(
      (c) =>
        !c.feedback.trim() ||
        !Number.isFinite(c.score) ||
        c.score < 0 ||
        c.score > 9 ||
        (c.score * 2) % 1 !== 0,
    )
  )
    throw new Error(
      "Nhập nhận xét, lý do và đủ bốn tiêu chí với điểm 0–9 theo bước 0,5.",
    );
  return {
    revision,
    note: form.note.trim(),
    transcript: form.transcript || null,
    report: JSON.stringify({
      criteria: form.criteria,
      summary: form.summary,
      strengths: [],
      improvements: [],
    }),
  };
}
