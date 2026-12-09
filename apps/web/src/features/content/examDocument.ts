import type {
  CertificateType,
  ExamMetadataDraft,
  ExamSectionDraft,
} from "@englow3/api";
import { DEFAULT_SUBMISSION_WINDOW_SECONDS } from "./constants/examSubmissionWindow";

/** Writing and Speaking are marked by a grader after they are handed in. */
export const hasProductiveSection = (sections: ExamSectionDraft[]) =>
  sections.some((s) => ["WRITING", "SPEAKING"].includes(s.sectionType));

/**
 * A mock that gains its first Writing or Speaking section starts with the usual
 * 7-day submission window, so the author is not left on a required field they
 * have never seen. A window already chosen is never replaced.
 */
export function withSubmissionWindowDefault(
  metadata: ExamMetadataDraft,
  sections: ExamSectionDraft[],
): ExamMetadataDraft {
  if (
    metadata.submissionWindowSeconds != null ||
    metadata.examType !== "MOCK" ||
    !hasProductiveSection(sections)
  )
    return metadata;
  return {
    ...metadata,
    submissionWindowSeconds: DEFAULT_SUBMISSION_WINDOW_SECONDS,
  };
}

/** DB scores use numeric(8,2): sum integer hundredths to avoid 0.1 + 0.2 drift. */
export const sumExamScores = (scores: number[]) =>
  scores.reduce((n, score) => n + Math.round(score * 100), 0) / 100;

export function normalizeExam(
  sections: ExamSectionDraft[],
  certificateType?: CertificateType | null,
): ExamSectionDraft[] {
  let questionOrder = 1;
  const skills = ["LISTENING", "READING", "WRITING", "SPEAKING"];
  const ordered = ["IELTS", "TOEIC"].includes(certificateType ?? "")
    ? [...sections].sort(
        (a, b) => skills.indexOf(a.sectionType) - skills.indexOf(b.sectionType),
      )
    : sections;
  return ordered.map((s, si) => {
    if (certificateType === "IELTS") questionOrder = 1;
    const parts = s.parts.map((p, pi) => ({
      ...p,
      orderNo:
        pi +
        (certificateType === "TOEIC" && s.sectionType === "READING" ? 5 : 1),
      questionSets: p.questionSets.map((set, qi) => ({
        ...set,
        orderNo: qi + 1,
        questions: set.questions.map((q) => ({
          ...q,
          orderNo: questionOrder++,
          options: q.options.map((o, oi) => ({ ...o, orderNo: oi + 1 })),
        })),
      })),
    }));
    return {
      ...s,
      orderNo: si + 1,
      maxRawScore: sumExamScores(
        parts.flatMap((p) =>
          p.questionSets.flatMap((set) =>
            set.questions.map((q) => q.maxRawScore),
          ),
        ),
      ),
      parts,
    };
  });
}
