import type { LearningSkill, TargetCertificate } from "@englow3/api";

import type { Words } from "./words";

export const LEARNING_SKILL_LABELS: Record<LearningSkill, Words> = {
  LISTENING: { vi: "Nghe", en: "Listening" },
  READING: { vi: "Đọc", en: "Reading" },
  WRITING: { vi: "Viết", en: "Writing" },
  SPEAKING: { vi: "Nói", en: "Speaking" },
  GRAMMAR: { vi: "Ngữ pháp", en: "Grammar" },
  VOCABULARY: { vi: "Từ vựng", en: "Vocabulary" },
  PRONUNCIATION: { vi: "Phát âm", en: "Pronunciation" },
};

/** Thang điểm hợp lệ của từng chứng chỉ, để form mục tiêu tự kiểm trước khi gửi. */
export const CERTIFICATE_SCORE_RANGE: Record<
  TargetCertificate,
  { min: number; max: number; step: number }
> = {
  IELTS: { min: 1, max: 9, step: 0.5 },
  TOEIC: { min: 10, max: 990, step: 5 },
};
