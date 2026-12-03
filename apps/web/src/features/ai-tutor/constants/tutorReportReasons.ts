/** Why a learner reports a tutor reply. Sent to the reviewer as the start of the note. */
export const TutorReportReason = {
  INCORRECT: "INCORRECT",
  UNSUITABLE: "UNSUITABLE",
  OTHER: "OTHER",
} as const;
export type TutorReportReason =
  (typeof TutorReportReason)[keyof typeof TutorReportReason];

type TutorReportReasonOption = {
  value: TutorReportReason;
  label: { vi: string; en: string };
};

/** The reasons in the order a learner is offered them. */
export const TUTOR_REPORT_REASONS: readonly TutorReportReasonOption[] = [
  {
    value: TutorReportReason.INCORRECT,
    label: { vi: "Kiến thức chưa đúng", en: "Incorrect explanation" },
  },
  {
    value: TutorReportReason.UNSUITABLE,
    label: { vi: "Không phù hợp", en: "Inappropriate" },
  },
  {
    value: TutorReportReason.OTHER,
    label: { vi: "Vấn đề khác", en: "Other issue" },
  },
];
