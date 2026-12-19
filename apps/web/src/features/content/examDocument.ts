import type { CertificateType, ExamSectionDraft } from "@englow3/api";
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
