import {
  isDictationDocument,
  isExamDocument,
  isFlashcardDocument,
  type AuthoringDocument,
  type ExamAuthoringDocument,
} from "@englow3/api";
import {
  cardFields,
  sentenceFields,
  type Field,
} from "../components/blocks/AuthoringFields";
import {
  ExamQuestionKind,
  ResponseTaskType,
  taskTypeFits,
} from "../constants/examQuestionTypes";
import {
  IELTS_SPEAKING_MAX_SECONDS,
  IELTS_SPEAKING_MIN_SECONDS,
  IELTS_WRITING_SECONDS,
  MAX_SUBMISSION_WINDOW_SECONDS,
  MIN_SUBMISSION_WINDOW_SECONDS,
} from "../constants/examSubmissionWindow";
import { sumExamScores } from "../examDocument";

/** What stops a document of any kind from being saved, by the field it is on. */
export function validateAuthoring(document: AuthoringDocument, isVi: boolean) {
  const errors: Record<string, string> = {};
  const required = isVi
    ? "Vui lòng nhập trường này."
    : "This field is required.";
  const invalid = (key: string, vi: string, en: string) =>
    (errors[`metadata.${key}`] = isVi ? vi : en);
  /** A text the author has to write. */
  const requireText = (key: string, value: unknown) => {
    if (!String(value ?? "").trim()) errors[`metadata.${key}`] = required;
  };
  const requireFields = <Entry extends object>(
    entry: Entry,
    fields: Field<Entry>[],
    prefix: string,
  ) => {
    for (const f of fields)
      if (
        (!("required" in f) || f.required) &&
        !String(entry[f.key] ?? "").trim()
      )
        errors[`${prefix}.${f.key}`] = required;
  };
  if (isExamDocument(document)) {
    const metadata = document.metadata;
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
          ? ["LR"]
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
      document.content.sections.map((s) => s.maxRawScore),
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
    validateProductiveSections(document, errors, isVi);
    requireText("title", metadata.title);
    requireText("description", metadata.description);
    validateExamTree(document, errors, isVi, required);
  } else if (isFlashcardDocument(document)) {
    requireText("name", document.metadata.name);
    requireText("topic", document.metadata.topic);
    document.content.cards.forEach((card, i) =>
      requireFields(card, cardFields, `content.cards[${i}]`),
    );
  } else if (isDictationDocument(document)) {
    requireText("title", document.metadata.title);
    requireText("topic", document.metadata.topic);
    document.sentences.forEach((sentence, i) => {
      const prefix = `sentences[${i}]`;
      requireFields(sentence, sentenceFields, prefix);
      if (!sentence.audioObjectKey || !sentence.audioDurationSeconds)
        errors[`${prefix}.audioObjectKey`] = isVi
          ? "Thêm audio hợp lệ cho câu này."
          : "Add valid audio for this sentence.";
    });
  }
  return errors;
}

function validateExamTree(
  document: ExamAuthoringDocument,
  errors: Record<string, string>,
  isVi: boolean,
  required: string,
) {
  document.content.sections.forEach((section, si) =>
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
          const productive =
            q.questionType === ExamQuestionKind.WRITTEN_RESPONSE ||
            q.questionType === ExamQuestionKind.SPOKEN_RESPONSE;
          if (productive) {
            if (!taskTypeFits(q.questionType, q.taskType))
              errors[`${p}.taskType`] = isVi
                ? q.questionType === ExamQuestionKind.WRITTEN_RESPONSE
                  ? "Chọn Task 1 hoặc Task 2 cho bài viết."
                  : "Chọn Part 1, 2 hoặc 3 cho câu nói."
                : q.questionType === ExamQuestionKind.WRITTEN_RESPONSE
                  ? "Choose Task 1 or Task 2 for the written response."
                  : "Choose Part 1, 2 or 3 for the spoken response.";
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
          if (q.taskType)
            errors[`${p}.taskType`] = isVi
              ? "Chỉ câu viết hoặc ghi âm mới có loại bài (Task/Part)."
              : "Only a written or spoken response has a task type.";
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
}

/**
 * What the backend refuses at review for a paper with a Writing or Speaking
 * section, so the author hears it before submitting: the window
 * (EXAM_PRODUCTIVE_NEEDS_WINDOW / EXAM_SUBMISSION_WINDOW_INVALID), a clock of
 * the section's own (EXAM_SECTION_TIME_REQUIRED), no such section on a TOEIC
 * paper (EXAM_TOEIC_LISTENING_READING_ONLY) and the IELTS mock blueprint
 * (EXAM_BLUEPRINT_INVALID: Writing 60 minutes with one Task 1 and one Task 2,
 * Speaking 11-14 minutes with every part). Listening and Reading blueprint
 * checks stay with the backend.
 */
function validateProductiveSections(
  document: ExamAuthoringDocument,
  errors: Record<string, string>,
  isVi: boolean,
) {
  const metadata = document.metadata;
  const sections = document.content.sections;
  const productive = sections.filter((s) =>
    ["WRITING", "SPEAKING"].includes(s.sectionType),
  );
  const window = metadata.submissionWindowSeconds;
  if (window == null) {
    if (productive.length)
      errors["metadata.submissionWindowSeconds"] = isVi
        ? "Đề có phần Writing/Speaking cần thời hạn nộp bài (bài được chấm sau khi nộp)."
        : "A paper with a Writing or Speaking section needs a submission window.";
  } else if (
    !Number.isInteger(window) ||
    window < MIN_SUBMISSION_WINDOW_SECONDS ||
    window > MAX_SUBMISSION_WINDOW_SECONDS
  )
    errors["metadata.submissionWindowSeconds"] = isVi
      ? "Thời hạn nộp bài từ 1 giờ đến 30 ngày."
      : "The submission window is between 1 hour and 30 days.";
  const ielts =
    metadata.examType === "MOCK" && metadata.certificateType === "IELTS";
  sections.forEach((section, si) => {
    if (!["WRITING", "SPEAKING"].includes(section.sectionType)) return;
    const at = `content.sections[${si}]`;
    if (metadata.certificateType === "TOEIC")
      errors[`${at}.sectionType`] = isVi
        ? "Đề TOEIC chỉ có Listening và Reading, không thêm Writing hoặc Speaking."
        : "A TOEIC paper has Listening and Reading only; remove this Writing or Speaking section.";
    const clock = section.timeLimitSeconds;
    const hasClock = clock != null && Number.isInteger(clock) && clock >= 1;
    if (!hasClock)
      errors[`${at}.timeLimitSeconds`] = isVi
        ? "Phần Writing/Speaking cần thời gian riêng (giây)."
        : "A Writing or Speaking section needs a time limit of its own (seconds).";
    if (!ielts) return;
    const tasks = section.parts.flatMap((part) =>
      part.questionSets.flatMap((set) => set.questions.map((q) => q.taskType)),
    );
    const count = (task: string) => tasks.filter((t) => t === task).length;
    if (section.sectionType === "WRITING") {
      if (hasClock && clock !== IELTS_WRITING_SECONDS)
        errors[`${at}.timeLimitSeconds`] = isVi
          ? "Writing của đề IELTS thi thử đúng 60 phút (3600 giây)."
          : "An IELTS mock Writing section runs exactly 60 minutes (3600 seconds).";
      if (
        count(ResponseTaskType.TASK_1) !== 1 ||
        count(ResponseTaskType.TASK_2) !== 1
      )
        errors[`${at}.taskTypes`] = isVi
          ? "Writing của đề IELTS thi thử cần đúng một câu Task 1 và một câu Task 2."
          : "An IELTS mock Writing section needs exactly one Task 1 and one Task 2 question.";
    } else {
      if (
        hasClock &&
        (clock < IELTS_SPEAKING_MIN_SECONDS ||
          clock > IELTS_SPEAKING_MAX_SECONDS)
      )
        errors[`${at}.timeLimitSeconds`] = isVi
          ? "Speaking của đề IELTS thi thử từ 11 đến 14 phút (660-840 giây)."
          : "An IELTS mock Speaking section runs 11 to 14 minutes (660-840 seconds).";
      if (
        [
          ResponseTaskType.PART_1,
          ResponseTaskType.PART_2,
          ResponseTaskType.PART_3,
        ].some((part) => count(part) === 0)
      )
        errors[`${at}.taskTypes`] = isVi
          ? "Speaking của đề IELTS thi thử cần ít nhất một câu mỗi Part 1, Part 2 và Part 3."
          : "An IELTS mock Speaking section needs at least one Part 1, one Part 2 and one Part 3 question.";
    }
  });
}
