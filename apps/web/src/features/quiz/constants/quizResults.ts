import type { QuizQuestionType } from "../types";

export const QUIZ_REVIEW_FILTERS = [
  "all",
  "incorrect",
  "correct",
  "unanswered",
] as const;
export type QuizReviewFilter = (typeof QUIZ_REVIEW_FILTERS)[number];
export const QUIZ_REVIEW_PAGE_SIZE = 20;
export const QUIZ_FILTER_SHORT_LABELS: Record<
  "vi" | "en",
  Record<QuizReviewFilter, string>
> = {
  vi: {
    all: "Tất cả",
    incorrect: "Sai",
    correct: "Đúng",
    unanswered: "Bỏ trống",
  },
  en: {
    all: "All",
    incorrect: "Wrong",
    correct: "Right",
    unanswered: "Skipped",
  },
};

export const QUIZ_RESULT_COPY = {
  vi: {
    result: "Kết quả trắc nghiệm",
    passed: "Bạn đã đạt yêu cầu của bài trắc nghiệm này.",
    failed:
      "Bạn chưa đạt yêu cầu. Xem lại các câu sai để biết phần cần luyện thêm.",
    correct: "Câu đúng",
    incorrect: "Câu sai",
    all: "Tất cả",
    review: "Xem lại bài làm",
    reviewHint: "Mở từng câu để xem đáp án, giải thích và hỏi gia sư AI.",
    viewMistakes: "Xem {count} câu sai",
    showing: "Đang hiển thị {shown}/{total} câu",
    noIncorrect: "Không có câu sai trong bài này.",
    noCorrect: "Chưa có câu trả lời đúng. Mở từng câu để xem lại cách làm.",
    noReviews: "Chưa có chi tiết đáp án cho lượt làm bài này.",
    noUnanswered: "Không có câu bỏ trống trong bài này.",
    showAll: "Xem tất cả câu hỏi",
    unanswered: "Chưa trả lời",
    tutor: "Nhờ Tutor giải thích câu này",
  },
  en: {
    result: "Quiz result",
    passed: "You have passed this quiz.",
    failed:
      "You have not passed yet. Review the incorrect answers to see what to practise.",
    correct: "Correct",
    incorrect: "Incorrect",
    all: "All",
    review: "Review your answers",
    reviewHint:
      "Open a question to see the answers, explanation and AI tutor link.",
    viewMistakes: "Review incorrect answers ({count})",
    showing: "Showing {shown}/{total} questions",
    noIncorrect: "There are no incorrect answers in this quiz.",
    noCorrect:
      "There are no correct answers yet. Open each question to review the solution.",
    noReviews: "Answer details are not available for this attempt yet.",
    noUnanswered: "There are no unanswered questions in this quiz.",
    showAll: "Show all questions",
    unanswered: "Not answered",
    tutor: "Ask Tutor to explain this question",
  },
};

export const QUIZ_QUESTION_TYPE_LABELS: Record<
  QuizQuestionType,
  { vi: string; en: string }
> = {
  MULTIPLE_CHOICE: { vi: "Chọn đáp án", en: "Multiple choice" },
  FILL_BLANK: { vi: "Điền từ", en: "Fill in the blank" },
  REWRITE: { vi: "Viết lại câu", en: "Sentence rewrite" },
  REORDER: { vi: "Sắp xếp từ", en: "Word order" },
  MATCHING: { vi: "Ghép cặp", en: "Matching" },
};
