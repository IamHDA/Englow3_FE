import type {
  AuthoringDocument,
  AuthoringKind,
  Entry,
} from "../types/authoring";
import {
  cardFields,
  sentenceFields,
} from "../components/blocks/AuthoringFields";
import { ExamQuestionKind } from "../constants/examQuestionTypes";
import { sumExamScores } from "../examDocument";

export function validateAuthoring(
  kind: AuthoringKind,
  document: AuthoringDocument,
  isVi: boolean,
) {
  const errors: Record<string, string> = {};
  const required = isVi
    ? "Vui lòng nhập trường này."
    : "This field is required.";
  const metadata = document.metadata;
  const invalid = (key: string, vi: string, en: string) =>
    (errors[`metadata.${key}`] = isVi ? vi : en);
  if (kind === "QUIZ") {
    if (
      !Number.isInteger(metadata.timeLimitSeconds) ||
      (metadata.timeLimitSeconds ?? 0) < 1 ||
      (metadata.timeLimitSeconds ?? 0) > 7200
    )
      invalid(
        "timeLimitSeconds",
        "Thời gian phải từ 1 đến 7200 giây.",
        "Time must be between 1 and 7200 seconds.",
      );
    if (
      !Number.isInteger(metadata.passingScorePercent) ||
      (metadata.passingScorePercent ?? 0) < 1 ||
      (metadata.passingScorePercent ?? 0) > 100
    )
      invalid(
        "passingScorePercent",
        "Tỷ lệ đạt phải từ 1 đến 100%.",
        "Passing score must be between 1 and 100%.",
      );
  }
  if (kind === "EXAM") {
    if (
      !Number.isInteger(metadata.durationSeconds) ||
      (metadata.durationSeconds ?? 0) < 1
    )
      invalid(
        "durationSeconds",
        "Nhập thời gian làm bài, tính bằng phút.",
        "Enter the duration in minutes.",
      );
    if ((metadata.title?.length ?? 0) > 100)
      invalid(
        "title",
        "Tiêu đề đề thi tối đa 100 ký tự.",
        "Exam titles can have at most 100 characters.",
      );
    const variants =
      metadata.certificateType === "IELTS"
        ? ["ACADEMIC", "GENERAL"]
        : metadata.certificateType === "TOEIC"
          ? ["LR", "SW"]
          : [];
    if (
      metadata.certificateType &&
      !variants.includes(metadata.certificateVariant ?? "")
    )
      invalid(
        "certificateVariant",
        "Chọn phiên bản chứng chỉ tương ứng.",
        "Choose a matching certificate variant.",
      );
    const total = sumExamScores(
      document.content?.sections?.map((s) => s.maxRawScore) ?? [],
    );
    if (total > 999999.99)
      invalid(
        "maxRawScore",
        "Tổng điểm vượt giới hạn lưu trữ.",
        "Total points exceed the supported scale.",
      );
    if (
      metadata.passScore != null &&
      (!Number.isFinite(metadata.passScore) ||
        metadata.passScore < 0 ||
        metadata.passScore > total ||
        metadata.passScore > 9999.9 ||
        Math.abs(
          metadata.passScore * 10 - Math.round(metadata.passScore * 10),
        ) > 0.000001)
    )
      invalid(
        "passScore",
        "Điểm đạt phải trong thang điểm của đề, tối đa 9.999,9 và một chữ số thập phân.",
        "Passing score must be within the exam score range, up to 9999.9 with one decimal place.",
      );
  }
  for (const key of kind === "FLASHCARD_SET"
    ? ["name", "topic"]
    : kind === "EXAM"
      ? ["title", "description"]
      : kind === "SPEAKING_PROMPT"
        ? ["title", "category", "referenceText"]
        : kind === "QUIZ"
          ? ["title", "category"]
          : ["title", "topic"]) {
    if (!String(metadata[key as keyof typeof metadata] ?? "").trim())
      errors[`metadata.${key}`] = required;
  }
  const entries =
    kind === "FLASHCARD_SET"
      ? document.content?.cards
      : kind === "QUIZ"
        ? document.content?.questions
        : document.sentences;
  entries?.forEach((entry, i) => {
    const prefix =
      kind === "DICTATION_LESSON"
        ? `sentences[${i}]`
        : `content.${kind === "QUIZ" ? "questions" : "cards"}[${i}]`;
    const fields =
      kind === "FLASHCARD_SET"
        ? cardFields
        : kind === "DICTATION_LESSON"
          ? sentenceFields
          : [{ key: "title" }, { key: "prompt" }];
    for (const f of fields)
      if (
        (!("required" in f) || f.required) &&
        !String(entry[f.key as keyof Entry] ?? "").trim()
      )
        errors[`${prefix}.${f.key}`] = required;
    if (
      kind === "DICTATION_LESSON" &&
      (!entry.audioObjectKey || !entry.audioDurationSeconds)
    )
      errors[`${prefix}.audioObjectKey`] = isVi
        ? "Thêm audio hợp lệ cho câu này."
        : "Add valid audio for this sentence.";
    if (kind !== "QUIZ") return;
    const fail = (key: string, vi: string, en: string) =>
      (errors[`${prefix}.${key}`] = isVi ? vi : en);
    if (!entry.points || entry.points < 1 || !Number.isInteger(entry.points))
      fail(
        "points",
        "Điểm phải là số nguyên dương.",
        "Points must be a positive integer.",
      );
    if (
      entry.questionType === "MULTIPLE_CHOICE" &&
      ((entry.options?.length ?? 0) < 2 ||
        !entry.options?.some((o) => o.correct) ||
        entry.options.some((o) => !o.content.trim()))
    )
      fail(
        "options",
        "Nhập ít nhất hai đáp án và chọn ít nhất một đáp án đúng.",
        "Enter at least two options and mark a correct answer.",
      );
    const listKey =
      entry.questionType === "FILL_BLANK"
        ? "acceptedAnswers"
        : entry.questionType === "REWRITE"
          ? "correctWords"
          : entry.questionType === "REORDER"
            ? "correctOrder"
            : null;
    if (
      listKey &&
      (!entry[listKey]?.length || entry[listKey]?.some((w) => !w.trim()))
    )
      fail(
        listKey,
        "Nhập các từ/đáp án hợp lệ, mỗi mục một dòng.",
        "Enter non-empty answer items, one per line.",
      );
    if (
      entry.questionType === "REWRITE" &&
      !String(entry.originalSentence ?? "").trim()
    )
      fail("originalSentence", "Nhập câu gốc.", "Enter the original sentence.");
    if (
      entry.questionType === "REWRITE" &&
      entry.wordBank?.length &&
      !includesWords(entry.wordBank, entry.correctWords ?? [])
    )
      fail(
        "wordBank",
        "Ngân hàng từ phải chứa đủ từ của đáp án, kể cả từ lặp.",
        "The word bank must contain every answer word, including repeated words.",
      );
    if (
      entry.questionType === "REORDER" &&
      entry.scrambledWords?.length &&
      (!includesWords(entry.scrambledWords, entry.correctOrder ?? []) ||
        entry.scrambledWords.length !== entry.correctOrder?.length)
    )
      fail(
        "scrambledWords",
        "Danh sách từ phải khớp với đáp án, kể cả số lần lặp.",
        "Scrambled words must match the answer, including repeated words.",
      );
    if (
      entry.questionType === "MATCHING" &&
      ((entry.pairs?.length ?? 0) < 2 ||
        entry.pairs?.some(
          (p) =>
            !p.leftText.trim() ||
            !p.rightText.trim() ||
            p.leftText.includes("|") ||
            p.rightText.includes("|"),
        ))
    )
      fail(
        "pairs",
        "Nhập ít nhất hai cặp đầy đủ; không dùng ký tự |.",
        "Enter at least two complete pairs without |.",
      );
  });
  if (kind === "EXAM")
    document.content?.sections?.forEach((section, si) =>
      section.parts.forEach((part, pi) => {
        const prefix = `content.sections[${si}].parts[${pi}]`;
        if (!part.title.trim()) errors[`${prefix}.title`] = required;
        part.questionSets.forEach((set, qi) => {
          const setPath = `${prefix}.questionSets[${qi}]`;
          const labels = (set.setOptions ?? []).map((entry) =>
            entry.label.trim(),
          );
          if (
            labels.some((label) => !label) ||
            new Set(labels).size !== labels.length
          )
            errors[`${setPath}.setOptions`] = isVi
              ? "Mỗi mục trong danh sách cần một nhãn riêng, không trùng."
              : "Every list entry needs its own label.";
          set.questions.forEach((q, ji) => {
            const p = `${setPath}.questions[${ji}]`;
            if (!q.content.trim()) errors[`${p}.content`] = required;
            if (
              !Number.isFinite(q.maxRawScore) ||
              q.maxRawScore < 0.01 ||
              q.maxRawScore > 999999.99 ||
              Math.abs(q.maxRawScore * 100 - Math.round(q.maxRawScore * 100)) >
                0.000001
            )
              errors[`${p}.maxRawScore`] = isVi
                ? "Điểm từ 0,01 đến 999.999,99, tối đa hai chữ số thập phân."
                : "Points must be 0.01–999999.99 with at most two decimal places.";
            const productive = [
              ExamQuestionKind.WRITTEN_RESPONSE,
              ExamQuestionKind.SPOKEN_RESPONSE,
            ].includes(
              q.questionType as "WRITTEN_RESPONSE" | "SPOKEN_RESPONSE",
            );
            if (productive) {
              if (
                q.questionType !==
                (section.sectionType === "WRITING"
                  ? ExamQuestionKind.WRITTEN_RESPONSE
                  : section.sectionType === "SPEAKING"
                    ? ExamQuestionKind.SPOKEN_RESPONSE
                    : "")
              )
                errors[`${p}.questionType`] = isVi
                  ? "Dạng câu không phù hợp kỹ năng."
                  : "The answer type must match the section.";
              if (
                q.options.length ||
                q.acceptedAnswers?.length ||
                q.matchingLabels?.length
              )
                errors[`${p}.options`] = isVi
                  ? "Câu tự luận/ghi âm không dùng đáp án chọn hoặc điền từ."
                  : "Written and spoken responses cannot have answer keys.";
              if (
                q.minimumWords != null &&
                (q.questionType !== ExamQuestionKind.WRITTEN_RESPONSE ||
                  !Number.isInteger(q.minimumWords) ||
                  q.minimumWords < 1 ||
                  q.minimumWords > 1000)
              )
                errors[`${p}.minimumWords`] = isVi
                  ? "Số từ tối thiểu của bài viết từ 1–1000."
                  : "Written minimum words must be 1–1000.";
              return;
            }
            if (["WRITING", "SPEAKING"].includes(section.sectionType))
              errors[`${p}.questionType`] = isVi
                ? "Chọn dạng bài viết hoặc ghi âm cho kỹ năng này."
                : "Choose a written or spoken response for this section.";
            if (q.questionType === ExamQuestionKind.TEXT_ENTRY) {
              if (!(q.acceptedAnswers ?? []).some((a) => a.text.trim()))
                errors[`${p}.acceptedAnswers`] = isVi
                  ? "Nhập ít nhất một đáp án được chấp nhận."
                  : "Enter at least one accepted answer.";
              else if ((q.acceptedAnswers ?? []).some((a) => !a.text.trim()))
                errors[`${p}.acceptedAnswers`] = isVi
                  ? "Xóa các dòng đáp án để trống."
                  : "Remove the empty answer rows.";
              return;
            }
            if (q.questionType === ExamQuestionKind.MATCHING) {
              const chosen = q.matchingLabels ?? [];
              if (!chosen.length || chosen.some((l) => !labels.includes(l)))
                errors[`${p}.matchingLabels`] = isVi
                  ? "Chọn đáp án từ danh sách của nhóm câu."
                  : "Pick the answer from the group's list.";
              return;
            }
            const count = q.options.filter((o) => o.correct).length;
            if (
              q.options.length < 2 ||
              q.options.some((o) => !o.content.trim()) ||
              count === 0 ||
              (q.questionType === ExamQuestionKind.SINGLE_CHOICE && count !== 1)
            )
              errors[`${p}.options`] = isVi
                ? "Nhập đáp án và chọn đúng số đáp án đúng."
                : "Enter options and mark the correct answer(s).";
          });
        });
      }),
    );
  return errors;
}

function includesWords(available: string[], required: string[]) {
  const counts = new Map<string, number>();
  available.forEach((w) =>
    counts.set(w.trim(), (counts.get(w.trim()) ?? 0) + 1),
  );
  return (
    required.every((w) => {
      const n = counts.get(w.trim()) ?? 0;
      if (n === 0) return false;
      counts.set(w.trim(), n - 1);
      return true;
    }) && !available.some((w) => !w.trim())
  );
}
