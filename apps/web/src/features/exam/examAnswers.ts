import { ExamQuestionType } from "@/lib/graphql/generated/schemaTypes";
import type { ExamPaper } from "./types";

/**
 * Một câu trả lời trong lúc làm bài: mã lựa chọn (chọn một, hoặc một mục trong
 * danh sách chung của câu matching), danh sách mã (câu "choose N"), chữ người
 * học gõ (câu điền từ, bài viết Writing), hoặc bản ghi âm đã tải lên (Speaking).
 */
export type ExamAnswer =
  string | string[] | { text: string } | { audioUploadId: string };
export type ExamAnswers = Record<string, ExamAnswer>;

/** Backend nhận tối đa 200 ký tự cho một câu điền từ. */
export const MAX_TEXT_ANSWER_LENGTH = 200;

/** Backend nhận tối đa 30 000 ký tự cho một bài viết. */
export const MAX_ESSAY_LENGTH = 30_000;

/**
 * Cách một câu được trả lời: chọn trong các mã của nó, gõ một cụm từ, viết một
 * bài, hoặc ghi âm.
 */
export type AnswerKind = "choice" | "text" | "essay" | "recording";

/**
 * Điều một câu chấp nhận, đủ để lọc câu trả lời: cách trả lời, và các mã được
 * chọn - với câu matching là danh sách chung của nhóm câu.
 */
export type AnswerSlot = {
  id: string;
  kind: AnswerKind;
  options: readonly { id: string }[];
};

/** Cách trả lời một câu, theo loại câu. */
export function answerKindOf(questionType: ExamQuestionType): AnswerKind {
  switch (questionType) {
    case ExamQuestionType.TEXT_ENTRY:
      return "text";
    case ExamQuestionType.WRITTEN_RESPONSE:
      return "essay";
    case ExamQuestionType.SPOKEN_RESPONSE:
      return "recording";
    case ExamQuestionType.SINGLE_CHOICE:
    case ExamQuestionType.MULTIPLE_CHOICE:
    case ExamQuestionType.MATCHING:
      return "choice";
  }
}

export function answerSlots(paper: ExamPaper | null | undefined): AnswerSlot[] {
  if (!paper) return [];
  return paper.sections.flatMap((section) =>
    section.parts.flatMap((part) =>
      part.questionSets.flatMap((set) =>
        set.questions.map((question) => ({
          id: question.id,
          kind: answerKindOf(question.questionType),
          options:
            question.questionType === ExamQuestionType.MATCHING
              ? set.setOptions
              : question.options,
        })),
      ),
    ),
  );
}

function isTyped(answer: unknown): answer is { text: string } {
  return (
    typeof answer === "object" &&
    answer !== null &&
    !Array.isArray(answer) &&
    typeof (answer as { text?: unknown }).text === "string"
  );
}

function isRecorded(answer: unknown): answer is { audioUploadId: string } {
  return (
    typeof answer === "object" &&
    answer !== null &&
    !Array.isArray(answer) &&
    typeof (answer as { audioUploadId?: unknown }).audioUploadId === "string"
  );
}

/** Chỉ giữ câu trả lời thuộc đề này, đúng dạng của câu, và không rỗng. */
export function sanitizeExamAnswers(
  questions: readonly AnswerSlot[],
  answers: ExamAnswers,
) {
  const clean: ExamAnswers = {};
  for (const question of questions) {
    const answer = answers[question.id];
    if (question.kind === "text" || question.kind === "essay") {
      if (isTyped(answer) && answer.text.trim())
        clean[question.id] = {
          text: answer.text.slice(
            0,
            question.kind === "text"
              ? MAX_TEXT_ANSWER_LENGTH
              : MAX_ESSAY_LENGTH,
          ),
        };
      continue;
    }
    if (question.kind === "recording") {
      if (isRecorded(answer) && answer.audioUploadId)
        clean[question.id] = { audioUploadId: answer.audioUploadId };
      continue;
    }
    if (answer === undefined || isTyped(answer) || isRecorded(answer)) continue;
    const options = new Set(question.options.map((option) => option.id));
    const selected = [
      ...new Set(
        (Array.isArray(answer) ? answer : [answer]).filter((id) =>
          options.has(id),
        ),
      ),
    ];
    if (selected.length)
      clean[question.id] = Array.isArray(answer) ? selected : selected[0];
  }
  return clean;
}

/** The options chosen for a question, whatever shape its answer has. */
export function chosenOptionIds(answer: ExamAnswer | undefined): string[] {
  if (Array.isArray(answer)) return answer;
  return typeof answer === "string" ? [answer] : [];
}

/** What was typed for a question; empty for a choice question. */
export function typedAnswerText(answer: ExamAnswer | undefined): string {
  return isTyped(answer) ? answer.text : "";
}

/** The recording handed in for a spoken question; null for any other answer. */
export function recordedUploadId(answer: ExamAnswer | undefined) {
  return isRecorded(answer) ? answer.audioUploadId : null;
}

export function isExamAnswerPresent(answer: ExamAnswer | undefined) {
  if (isTyped(answer)) return answer.text.trim().length > 0;
  if (isRecorded(answer)) return answer.audioUploadId.length > 0;
  return Array.isArray(answer)
    ? answer.some((id) => id.length > 0)
    : Boolean(answer);
}

/** Một câu trả lời có hợp dạng lưu trong trình duyệt không. */
export function isStoredExamAnswer(answer: unknown): answer is ExamAnswer {
  return (
    typeof answer === "string" ||
    isTyped(answer) ||
    isRecorded(answer) ||
    (Array.isArray(answer) && answer.every((id) => typeof id === "string"))
  );
}

/** Câu trả lời gửi lên khi lưu nháp và khi nộp bài. */
export function toAnswerInputs(answers: ExamAnswers) {
  return Object.entries(answers).map(([questionId, answer]) =>
    isTyped(answer)
      ? { questionId, selectedOptionIds: [], textAnswer: answer.text }
      : {
          questionId,
          selectedOptionIds: chosenOptionIds(answer),
          ...(isRecorded(answer)
            ? { audioUploadId: answer.audioUploadId }
            : {}),
        },
  );
}

/** Bản nháp server trả về, đưa lại thành câu trả lời trên màn hình. */
export function fromDraftAnswers(
  answers: readonly {
    questionId: string;
    selectedOptionIds: readonly string[];
    textAnswer?: string | null;
    audioUploadId?: string | null;
  }[],
): ExamAnswers {
  const restored: ExamAnswers = {};
  for (const answer of answers) {
    if (answer.audioUploadId)
      restored[answer.questionId] = { audioUploadId: answer.audioUploadId };
    else if (answer.textAnswer)
      restored[answer.questionId] = { text: answer.textAnswer };
    else if (answer.selectedOptionIds.length)
      restored[answer.questionId] = [...answer.selectedOptionIds];
  }
  return restored;
}

/**
 * Câu mà ô trống `{{n}}` trong nội dung nhóm câu trỏ tới: câu thứ n của nhóm,
 * xếp theo `orderNo` (D-IELTS-5). Đếm theo vị trí chứ không dùng thẳng
 * `orderNo`, vì editor đánh `orderNo` liên tục cả đề - nhóm thứ hai bắt đầu từ
 * 11 - còn người soạn luôn viết `{{1}}` cho ô đầu tiên của nhóm.
 */
export function gapTargets<T extends { orderNo: number }>(
  questions: readonly T[],
): Map<number, T> {
  return new Map(
    [...questions]
      .sort((a, b) => a.orderNo - b.orderNo)
      .map((question, index) => [index + 1, question]),
  );
}

/** Số câu như người học thấy: "14", hoặc "21–22" với câu chọn hai đáp án. */
export function questionNumberLabel(question: {
  numberFrom: number;
  numberTo: number;
}) {
  return question.numberTo > question.numberFrom
    ? `${question.numberFrom}–${question.numberTo}`
    : String(question.numberFrom);
}
