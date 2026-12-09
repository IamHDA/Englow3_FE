import type {
  ExamAttempt,
  ExamAttemptQuestionReview,
  ExamOutlineSection as OutlineSection,
  ExamPaper as Paper,
  LearnerExam,
  TargetLevel,
} from "@englow3/api";
import type { SortKey } from "./constants/examLibrary";

/**
 * Đề thi như người học nhìn thấy trong lúc làm bài. Lấy từ `attemptPaper` chứ
 * không phải từ id đề: backend chỉ trả đề qua một lượt thi đang mở, và bản này
 * đã bị gỡ đáp án đúng.
 *
 * Khai báo một lần ở đây vì năm block đều cần - trước đó mỗi file tự dựng lại
 * kiểu này và cả năm phải sửa khi backend đổi.
 */
export type ExamPaper = Paper;
export type ExamPaperSection = ExamPaper["sections"][number];
export type ExamPaperPart = ExamPaperSection["parts"][number];
export type ExamPaperQuestionSet = ExamPaperPart["questionSets"][number];
export type ExamPaperQuestion = ExamPaperQuestionSet["questions"][number];

/** Các kỹ năng và part của đề, kèm số câu - để chọn part luyện tập. */
export type ExamOutlineSection = OutlineSection;

/**
 * Người học muốn mở đề theo cách nào. Thi thật luôn làm cả đề theo giờ của đề;
 * luyện tập chỉ gồm các part đã chọn, với giờ tự chọn hoặc không giới hạn.
 */
export type ExamStartChoice =
  | { mode: "FULL" }
  | { mode: "PRACTICE"; partIds: string[]; timeLimitMinutes: number | null };

/** Bản tóm tắt đề, đọc được trước khi mở lượt thi. */
export type ExamSummary = LearnerExam;

/**
 * Một dòng trong thư viện đề, kèm hai con số của riêng người học. Lấy từ
 * `@englow3/api` chứ không tự khai lại: `ExamCard` từng tự viết shape này, nên
 * khi backend đổi tên `bestScore` thành `bestScorePercentage` thì không có gì
 * báo lỗi - thẻ chỉ lặng lẽ đọc `undefined` và không hiện điểm nào.
 */
export type ExamListItem = LearnerExam;

/** Lượt thi đã chấm, kèm đáp án đúng - chỉ có sau khi nộp bài. */
export type ExamAttemptResult = ExamAttempt;
export type AttemptQuestionReview = ExamAttemptQuestionReview;

export type ExamFiltersState = {
  searchQuery: string;
  tabId: string;
  skill: string;
  targetLevel: TargetLevel | "ALL";
  attemptStatus: string;
  sortBy: SortKey;
  page: number;
};
