import type { ExamDraftQuery } from "@/lib/graphql/generated/documents";
import { EXAM_LOCAL_STORAGE_PREFIX } from "./constants/examSitting";
import {
  fromDraftAnswers,
  isStoredExamAnswer,
  sanitizeExamAnswers,
  type AnswerSlot,
  type ExamAnswers,
} from "./examAnswers";

/** Bài đang làm dở, giữ trong trình duyệt để tải lại trang không mất. */
export type StoredProgress = {
  updatedAt?: number;
  answers: ExamAnswers;
  flaggedIds: string[];
  currentIndex: number;
};

/**
 * Bản nháp cục bộ được khoá theo lượt thi chứ không theo đề: mỗi lượt là một
 * phiên riêng, dùng chung khoá thì bài làm của lượt trước sẽ chảy sang lượt sau.
 */
export function storageKey(attemptId: string): string {
  return `${EXAM_LOCAL_STORAGE_PREFIX}${attemptId}`;
}

/** Bản nháp cục bộ của lượt thi, hoặc null nếu không có hay không còn hợp lệ. */
export function readProgress(attemptId: string): StoredProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(storageKey(attemptId));
    if (!saved) return null;
    const value = JSON.parse(saved);
    if (
      !value ||
      !value.answers ||
      typeof value.answers !== "object" ||
      Array.isArray(value.answers) ||
      !Object.values(value.answers).every(isStoredExamAnswer) ||
      !Array.isArray(value.flaggedIds) ||
      !value.flaggedIds.every((id: unknown) => typeof id === "string") ||
      !Number.isInteger(value.currentIndex) ||
      value.currentIndex < 0
    )
      return null;
    return value as StoredProgress;
  } catch {
    return null;
  }
}

export function saveProgress(attemptId: string, progress: StoredProgress) {
  try {
    sessionStorage.setItem(storageKey(attemptId), JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function clearProgress(attemptId: string) {
  try {
    sessionStorage.removeItem(storageKey(attemptId));
  } catch {
    // ignore storage errors
  }
}

/** What the sitting shows once an attempt is opened or resumed. */
export type RestoredSitting = {
  /** The server's draft, as the autosave measures what is still unsaved. */
  serverAnswers: ExamAnswers;
  /** The answers to put on screen. */
  currentAnswers: ExamAnswers;
  flaggedIds: Set<string>;
  currentIndex: number;
};

/**
 * Dựng lại màn hình làm bài từ bản nháp trên máy chủ và bản nháp cục bộ. Bản
 * nào lưu sau thì thắng; bản cục bộ không có `updatedAt` thì coi như cũ hơn. Câu
 * đã bị gỡ khỏi đề thì bỏ cả đáp án lẫn dấu cờ, và vị trí câu đang đứng không
 * vượt quá câu cuối của đề.
 */
export function restoreSitting(
  questions: readonly AnswerSlot[],
  draft: Pick<ExamDraftQuery["examDraft"], "answers" | "savedAt">,
  local: StoredProgress | null,
): RestoredSitting {
  const serverAnswers = fromDraftAnswers(draft.answers);
  const useLocal =
    local !== null && (local.updatedAt ?? 0) > Date.parse(draft.savedAt);
  const questionIds = new Set(questions.map((question) => question.id));
  return {
    serverAnswers: sanitizeExamAnswers(questions, serverAnswers),
    currentAnswers: sanitizeExamAnswers(
      questions,
      useLocal ? local.answers : serverAnswers,
    ),
    flaggedIds: new Set(
      (local?.flaggedIds ?? []).filter((id) => questionIds.has(id)),
    ),
    currentIndex: Math.min(
      local?.currentIndex ?? 0,
      Math.max(0, questions.length - 1),
    ),
  };
}
