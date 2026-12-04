import {
  DailyQuestKind,
  DailyTaskKind,
} from "@/lib/graphql/generated/schemaTypes";
import {
  paperPartPracticePath,
  paperPath,
} from "@/shared/constants/examNavigation";

/**
 * What identifies a task's destination. Two Writing or Speaking tasks can be
 * parts of the same paper, so `targetId` alone does not tell them apart.
 */
export type TaskTarget = { targetId: string; partId?: string | null };

/** A stable list key: kind, target and part together. */
export const taskKey = (task: TaskTarget & { kind: DailyTaskKind }) =>
  `${task.kind}:${task.targetId}:${task.partId ?? ""}`;

/**
 * Chữ nghĩa của lộ trình. Backend trả về kiểu việc và các con số, không trả câu
 * tiếng Việt - nếu không thì một nửa giao diện sẽ nằm trong service Java và
 * không đổi được theo ngôn ngữ đang chọn.
 *
 * `Record` khoá bằng enum sinh ra: thêm một kiểu việc vào schema là lỗi biên
 * dịch ở đây, chứ không phải một ô trống lúc chạy.
 */
export const TASK_KIND_LABELS: Record<
  DailyTaskKind,
  { vi: string; en: string }
> = {
  [DailyTaskKind.FLASHCARD_REVIEW]: { vi: "Ôn thẻ từ", en: "Review" },
  [DailyTaskKind.DICTATION]: { vi: "Nghe chép", en: "Dictation" },
  [DailyTaskKind.QUIZ]: {
    vi: "Kiểm tra kiến thức",
    en: "Knowledge check",
  },
  [DailyTaskKind.WRITING]: { vi: "Luyện viết", en: "Writing" },
  [DailyTaskKind.SPEAKING]: { vi: "Luyện nói", en: "Speaking" },
  [DailyTaskKind.PRONUNCIATION]: { vi: "Phát âm", en: "Pronunciation" },
  [DailyTaskKind.TRANSLATION]: { vi: "Luyện dịch", en: "Translation" },
  [DailyTaskKind.MILESTONE]: { vi: "Kiểm tra giai đoạn", en: "Stage test" },
};

function examPartHref({ targetId, partId }: TaskTarget): string {
  return partId ? paperPartPracticePath(targetId, partId) : paperPath(targetId);
}

/** Trang luyện tập tương ứng với từng kiểu việc. */
export const TASK_KIND_HREFS: Record<
  DailyTaskKind,
  (task: TaskTarget) => string
> = {
  [DailyTaskKind.FLASHCARD_REVIEW]: ({ targetId }) =>
    `/study/flashcards/${targetId}/study`,
  [DailyTaskKind.DICTATION]: ({ targetId }) => `/study/dictation/${targetId}`,
  [DailyTaskKind.QUIZ]: ({ targetId }) => `/study/quiz/${targetId}`,
  // Writing and Speaking are parts of an IELTS paper: `targetId` is the paper
  // and `partId` the part. The paper's practice picker opens with that part
  // ticked, and starting it sits the part on /exams/sections/{attemptId}.
  [DailyTaskKind.WRITING]: examPartHref,
  [DailyTaskKind.SPEAKING]: examPartHref,
  [DailyTaskKind.PRONUNCIATION]: ({ targetId }) =>
    `/study/pronunciation/${targetId}`,
  [DailyTaskKind.TRANSLATION]: ({ targetId }) =>
    `/study/translation/${targetId}`,
  // The milestone's target is the milestone itself; the roadmap page says
  // which paper to sit or starts the level check.
  [DailyTaskKind.MILESTONE]: () => "/study/roadmap",
};

/**
 * Đơn vị của `unitsRemaining` - "12 thẻ" chứ không phải "12 đơn vị". Số nhiều
 * tiếng Anh xử lý ngay ở đây vì chỉ có ba trường hợp.
 */
export const TASK_UNIT_LABELS: Record<
  DailyTaskKind,
  { vi: string; en: string; enPlural: string }
> = {
  [DailyTaskKind.FLASHCARD_REVIEW]: {
    vi: "thẻ đến hạn",
    en: "card due",
    enPlural: "cards due",
  },
  [DailyTaskKind.DICTATION]: {
    vi: "câu chưa đạt",
    en: "sentence left",
    enPlural: "sentences left",
  },
  [DailyTaskKind.WRITING]: {
    vi: "bài viết",
    en: "response",
    enPlural: "responses",
  },
  [DailyTaskKind.SPEAKING]: {
    vi: "bài nói",
    en: "response",
    enPlural: "responses",
  },
  [DailyTaskKind.QUIZ]: {
    vi: "câu hỏi",
    en: "question",
    enPlural: "questions",
  },
  [DailyTaskKind.PRONUNCIATION]: {
    vi: "bài phát âm",
    en: "prompt",
    enPlural: "prompts",
  },
  [DailyTaskKind.TRANSLATION]: {
    vi: "câu chưa dịch",
    en: "sentence left",
    enPlural: "sentences left",
  },
  [DailyTaskKind.MILESTONE]: {
    vi: "bài kiểm tra",
    en: "test",
    enPlural: "tests",
  },
};

/**
 * Việc đã xong hôm nay được tóm bằng điểm tốt nhất ("Đã làm hôm nay - 72%")
 * thay vì đếm đơn vị: một bài trắc nghiệm hay một câu phát âm là một việc, làm
 * lại mấy lần cũng vậy. Các kiểu còn lại đếm thẻ hoặc câu đã làm.
 */
export function completedAsScore(kind: DailyTaskKind): boolean {
  return kind === DailyTaskKind.QUIZ || kind === DailyTaskKind.PRONUNCIATION;
}

export const QUEST_LABELS: Record<DailyQuestKind, { vi: string; en: string }> =
  {
    [DailyQuestKind.REVIEW_DUE_CARDS]: {
      vi: "Trả hết thẻ đến hạn hôm nay",
      en: "Clear today's due cards",
    },
    [DailyQuestKind.PASS_A_QUIZ]: {
      vi: "Đạt điểm qua một bài trắc nghiệm",
      en: "Pass one quiz",
    },
    [DailyQuestKind.TYPE_SENTENCES]: {
      vi: "Chép lại câu nghe được",
      en: "Transcribe sentences",
    },
    [DailyQuestKind.PRACTISE_EVERY_DAY]: {
      vi: "Học đủ bảy ngày gần nhất",
      en: "Study on all of the last seven days",
    },
  };

/**
 * Tên cấp bậc. Cấp là số thật, tính từ điểm kinh nghiệm thật; danh hiệu chỉ là
 * cách gọi cho dễ nhìn. Tra theo cấp sàn nên cấp 20 vẫn có tên chứ không rỗng.
 */
const LEVEL_TITLES: { from: number; vi: string; en: string }[] = [
  { from: 12, vi: "Kỳ cựu", en: "Veteran" },
  { from: 8, vi: "Vững vàng", en: "Steady" },
  { from: 4, vi: "Học giả Tiềm năng", en: "Rising Scholar" },
  { from: 2, vi: "Đang bắt nhịp", en: "Getting Started" },
  { from: 1, vi: "Người mới", en: "Newcomer" },
];

export function levelTitle(level: number, isVi: boolean): string {
  const band = LEVEL_TITLES.find((entry) => level >= entry.from);
  if (!band) return isVi ? "Người mới" : "Newcomer";
  return isVi ? band.vi : band.en;
}
