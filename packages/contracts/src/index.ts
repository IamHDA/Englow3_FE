/** REST contracts shared by web and native clients. No browser or framework imports. */
export { createSectionDraftWriter, isSubmittedAnswers } from "./draftWriter";
export * from "./gradingReport";
export * from "./stableAudio";
export type SubmittedAnswer = {
  questionId: string;
  selectedOptionIds: string[];
  textAnswer?: string | null;
  audioUploadId?: string | null;
};
export type SectionType = "LISTENING" | "READING" | "WRITING" | "SPEAKING";
export type SectionState = {
  id: string;
  type: SectionType;
  status: "NOT_STARTED" | "IN_PROGRESS" | "SUBMITTED" | "EXPIRED" | "SKIPPED";
  startedAt: string | null;
  expiresAt: string | null;
  submittedAt: string | null;
  rawScore: number | null;
  maxRawScore: number;
  band: number | null;
  questionCount: number;
};
export type SectionSitting = {
  attemptId: string;
  examId: string;
  title: string;
  status: "IN_PROGRESS" | "AWAITING_GRADES" | "SCORED" | "EXPIRED";
  sectioned: boolean;
  /** FULL for the test as sat, PRACTICE for a practice of chosen parts. */
  mode: "FULL" | "PRACTICE";
  /** The clock the attempt was started with; null for an untimed practice, which shows no countdown. */
  timeLimitSeconds: number | null;
  deadlineAt: string | null;
  gradingDeadlineAt: string | null;
  draftVersion: number;
  draftAnswers: SubmittedAnswer[];
  sections: SectionState[];
  answers: {
    questionId: string;
    gradingStatus: string;
    textAnswer: string | null;
    audioUrl: string | null;
    report: string | null;
    rawScore: number;
  }[];
  overallBand: number | null;
  estimated: boolean;
};
export type RecordingTicket = {
  uploadId: string;
  uploadUrl: string;
  contentType: string;
  contentLength: number;
  maximumSeconds: number;
  expiresAt: string;
};
export type GradingReview = {
  id: string;
  answerId: string;
  submittedBy: string;
  skill: "WRITING" | "SPEAKING";
  revision: number;
  status: "QUEUED" | "NEEDS_REVIEW" | "COMPLETED" | "FAILED";
  promptSnapshot: string;
  answerText: string | null;
  audioUrl: string | null;
  report: string | null;
  transcript: string | null;
  overall: number | null;
  assignedTo: string | null;
  reviewerId: string | null;
  note: string | null;
  createdAt: string;
  gradedAt: string | null;
};
export type PageResult<T> = {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
};
export type PaymentOrder = {
  id: string;
  billingPeriod: "MONTHLY" | "YEARLY";
  amount: number;
  currency: "VND";
  status: "CREATING" | "PENDING" | "PAID" | "CANCELLED" | "EXPIRED";
  checkoutUrl: string | null;
  expiresAt: string;
  paidAt: string | null;
};
export function checkoutDestination(value: string): string {
  const target = new URL(value);
  if (
    target.protocol !== "https:" ||
    target.hostname !== "pay.payos.vn" ||
    target.username ||
    target.password ||
    (target.port && target.port !== "443")
  )
    throw new Error("Invalid checkout destination");
  return target.href;
}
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
} as const;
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
export function gradingForm(grading: GradingReview): ReviewForm {
  let report: {
    criteria?: { key: string; score: number; feedback: string }[];
    summary?: string;
  } = {};
  try {
    report = JSON.parse(grading.report ?? "{}");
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
    transcript: grading.transcript ?? "",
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
