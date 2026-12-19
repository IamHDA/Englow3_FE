import type {
  ExamAnswerInput,
  ExamSectionType,
  SectionSitting,
} from "@englow3/api";
/** One writer per attempt: all sections share a server draft revision. */
export function createSectionDraftWriter(
  initialRevision: number,
  persist: (
    type: ExamSectionType,
    revision: number,
    answers: ExamAnswerInput[],
  ) => Promise<SectionSitting>,
) {
  let revision = initialRevision;
  const pending = new Map<ExamSectionType, ExamAnswerInput[]>();
  // Handed in: the hand-in carried their answers, and a later save would only be refused.
  const closed = new Set<ExamSectionType>();
  let flight: Promise<SectionSitting | undefined> | null = null;
  let last: SectionSitting | undefined;
  return {
    enqueue(type: ExamSectionType, answers: ExamAnswerInput[]) {
      if (!closed.has(type)) pending.set(type, answers);
    },
    /** The section is handed in: drop its unsaved draft so it never blocks another section's saves. */
    close(type: ExamSectionType) {
      closed.add(type);
      pending.delete(type);
    },
    get revision() {
      return revision;
    },
    get dirty() {
      return pending.size > 0 || flight !== null;
    },
    async flush(): Promise<SectionSitting | undefined> {
      if (flight) return flight;
      const run = async () => {
        while (pending.size) {
          const [type, answers] = pending.entries().next().value!;
          pending.delete(type);
          try {
            last = await persist(type, revision, answers);
            revision = last.draftVersion;
          } catch (failure) {
            if (!pending.has(type) && !closed.has(type))
              pending.set(type, answers);
            throw failure;
          }
        }
        return last;
      };
      flight = run();
      try {
        return await flight;
      } finally {
        flight = null;
      }
    },
  };
}
export function isSubmittedAnswers(value: unknown): value is ExamAnswerInput[] {
  return (
    Array.isArray(value) &&
    value.length <= 500 &&
    value.every(
      (v) =>
        v &&
        typeof v.questionId === "string" &&
        Array.isArray(v.selectedOptionIds) &&
        v.selectedOptionIds.length <= 20 &&
        v.selectedOptionIds.every((id: unknown) => typeof id === "string") &&
        (v.textAnswer == null ||
          (typeof v.textAnswer === "string" && v.textAnswer.length <= 30000)) &&
        (v.audioUploadId == null || typeof v.audioUploadId === "string"),
    )
  );
}
