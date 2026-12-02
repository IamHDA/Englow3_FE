import { OverviewContentKind } from "@/lib/graphql/generated";

/**
 * How the overview names each kind of content, and where its list lives.
 * `statusFilter` says whether that list takes `?status=` - the exam list keeps
 * its filters in the page, not the address.
 */
type Words = { vi: string; en: string };

export const OVERVIEW_KINDS: Record<
  OverviewContentKind,
  { label: Words; unit: Words; href: string; statusFilter: boolean }
> = {
  // Writing and Speaking live in IELTS exam papers (WRITTEN_RESPONSE and
  // SPOKEN_RESPONSE questions); the counts follow each paper's status, so the
  // list to open is the exam list.
  [OverviewContentKind.WRITING_ASSESSMENT]: {
    label: {
      vi: "Câu Writing trong đề thi",
      en: "Writing questions in exam papers",
    },
    unit: {
      vi: "câu Writing trong đề thi",
      en: "Writing questions in exam papers",
    },
    href: "/admin/exams",
    statusFilter: false,
  },
  [OverviewContentKind.SPEAKING_ASSESSMENT]: {
    label: {
      vi: "Câu Speaking trong đề thi",
      en: "Speaking questions in exam papers",
    },
    unit: {
      vi: "câu Speaking trong đề thi",
      en: "Speaking questions in exam papers",
    },
    href: "/admin/exams",
    statusFilter: false,
  },
  [OverviewContentKind.FLASHCARD_SET]: {
    label: { vi: "Bộ thẻ từ", en: "Flashcard sets" },
    unit: { vi: "bộ thẻ", en: "sets" },
    href: "/admin/content?kind=FLASHCARD_SET",
    statusFilter: true,
  },
  [OverviewContentKind.QUIZ]: {
    label: { vi: "Bài trắc nghiệm", en: "Quizzes" },
    unit: { vi: "bài trắc nghiệm", en: "quizzes" },
    href: "/admin/content?kind=QUIZ",
    statusFilter: true,
  },
  [OverviewContentKind.DICTATION_LESSON]: {
    label: { vi: "Bài nghe chép", en: "Dictation lessons" },
    unit: { vi: "bài nghe chép", en: "dictation lessons" },
    href: "/admin/content?kind=DICTATION_LESSON",
    statusFilter: true,
  },
  [OverviewContentKind.SPEAKING_PROMPT]: {
    label: { vi: "Câu luyện nói", en: "Pronunciation prompts" },
    unit: { vi: "câu luyện nói", en: "prompts" },
    href: "/admin/content?kind=SPEAKING_PROMPT",
    statusFilter: true,
  },
  [OverviewContentKind.EXAM]: {
    label: { vi: "Đề thi", en: "Exams" },
    unit: { vi: "đề thi", en: "exams" },
    href: "/admin/exams",
    statusFilter: false,
  },
};

/** The list of a kind, narrowed to a status when that list can be. */
export function overviewKindHref(
  kind: OverviewContentKind,
  status: "DRAFT" | "PENDING_REVIEW",
): string {
  const { href, statusFilter } = OVERVIEW_KINDS[kind];
  return statusFilter ? `${href}&status=${status}` : href;
}
