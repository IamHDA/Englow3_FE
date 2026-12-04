import type { Href } from "expo-router";

import { DailyQuestKind, DailyTaskKind } from "@/lib/graphql/generated";
import type { IconName } from "@/ui/components";

/** Mirrors apps/web/src/features/quiz/constants/dailyPath.ts; the routes are the web's paths. */
export const TASK_KIND_LABELS: Record<DailyTaskKind, string> = {
  [DailyTaskKind.FLASHCARD_REVIEW]: "Ôn thẻ từ",
  [DailyTaskKind.DICTATION]: "Nghe chép",
  [DailyTaskKind.QUIZ]: "Trắc nghiệm",
  [DailyTaskKind.WRITING]: "Luyện viết",
  [DailyTaskKind.SPEAKING]: "Luyện nói",
  [DailyTaskKind.PRONUNCIATION]: "Phát âm",
  [DailyTaskKind.TRANSLATION]: "Luyện dịch",
  [DailyTaskKind.MILESTONE]: "Kiểm tra giai đoạn",
};

export const TASK_KIND_ICONS: Record<DailyTaskKind, IconName> = {
  [DailyTaskKind.FLASHCARD_REVIEW]: "albums-outline",
  [DailyTaskKind.DICTATION]: "headset-outline",
  [DailyTaskKind.QUIZ]: "checkbox-outline",
  [DailyTaskKind.WRITING]: "create-outline",
  [DailyTaskKind.SPEAKING]: "mic-outline",
  [DailyTaskKind.PRONUNCIATION]: "chatbubble-ellipses-outline",
  [DailyTaskKind.TRANSLATION]: "language-outline",
  [DailyTaskKind.MILESTONE]: "flag-outline",
};

/**
 * What identifies a task's destination. Two Writing or Speaking tasks can be
 * parts of the same paper, so `targetId` alone does not tell them apart.
 */
export type TaskTarget = {
  kind: DailyTaskKind;
  targetId: string;
  partId?: string | null;
};

/** A stable list key: kind, target and part together. */
export const taskKey = ({ kind, targetId, partId }: TaskTarget) =>
  `${kind}:${targetId}:${partId ?? ""}`;

export function taskHref({ kind, targetId, partId }: TaskTarget): Href {
  switch (kind) {
    case DailyTaskKind.FLASHCARD_REVIEW:
      return {
        pathname: "/study/flashcards/[setId]/study",
        params: { setId: targetId },
      };
    case DailyTaskKind.DICTATION:
      return {
        pathname: "/study/dictation/[lessonId]",
        params: { lessonId: targetId },
      };
    case DailyTaskKind.QUIZ:
      return { pathname: "/study/quiz/[quizId]", params: { quizId: targetId } };
    // Writing and Speaking are parts of an IELTS paper: `targetId` is the paper
    // and `partId` the part. The paper screen opens in practice mode with that
    // part chosen; starting it sits the part on /exams/sections/[attemptId].
    case DailyTaskKind.WRITING:
    case DailyTaskKind.SPEAKING:
      return partId
        ? { pathname: "/exams/[id]", params: { id: targetId, part: partId } }
        : { pathname: "/exams/[id]", params: { id: targetId } };
    case DailyTaskKind.PRONUNCIATION:
      return {
        pathname: "/study/pronunciation/[lessonId]",
        params: { lessonId: targetId },
      };
    case DailyTaskKind.TRANSLATION:
      return { pathname: "/study/translation/[id]", params: { id: targetId } };
    case DailyTaskKind.MILESTONE:
      return "/study/roadmap";
  }
}

export const TASK_UNIT_LABELS: Record<DailyTaskKind, string> = {
  [DailyTaskKind.FLASHCARD_REVIEW]: "thẻ đến hạn",
  [DailyTaskKind.DICTATION]: "câu chưa đạt",
  [DailyTaskKind.WRITING]: "bài viết",
  [DailyTaskKind.SPEAKING]: "bài nói",
  [DailyTaskKind.QUIZ]: "câu hỏi",
  [DailyTaskKind.PRONUNCIATION]: "bài phát âm",
  [DailyTaskKind.TRANSLATION]: "câu chưa dịch",
  [DailyTaskKind.MILESTONE]: "bài kiểm tra",
};

export const QUEST_LABELS: Record<DailyQuestKind, string> = {
  [DailyQuestKind.REVIEW_DUE_CARDS]: "Trả hết thẻ đến hạn hôm nay",
  [DailyQuestKind.PASS_A_QUIZ]: "Đạt điểm qua một bài trắc nghiệm",
  [DailyQuestKind.TYPE_SENTENCES]: "Chép lại câu nghe được",
  [DailyQuestKind.PRACTISE_EVERY_DAY]: "Học đủ bảy ngày gần nhất",
};

/** Level names, looked up by floor so any level has one. Same bands as the web. */
const LEVEL_TITLES: { from: number; title: string }[] = [
  { from: 12, title: "Kỳ cựu" },
  { from: 8, title: "Vững vàng" },
  { from: 4, title: "Học giả Tiềm năng" },
  { from: 2, title: "Đang bắt nhịp" },
  { from: 1, title: "Người mới" },
];

export function levelTitle(level: number): string {
  return (
    LEVEL_TITLES.find((entry) => level >= entry.from)?.title ?? "Người mới"
  );
}
