import type { SectionSitting, SectionType, SubmittedAnswer } from "./index";
/** One writer per attempt: all sections share a server draft revision. */
export function createSectionDraftWriter(
  initialRevision: number,
  persist: (
    type: SectionType,
    revision: number,
    answers: SubmittedAnswer[],
  ) => Promise<SectionSitting>,
) {
  let revision = initialRevision;
  const pending = new Map<SectionType, SubmittedAnswer[]>();
  let flight: Promise<SectionSitting | undefined> | null = null;
  let last: SectionSitting | undefined;
  return {
    enqueue(type: SectionType, answers: SubmittedAnswer[]) {
      pending.set(type, answers);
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
            if (!pending.has(type)) pending.set(type, answers);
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
export function isSubmittedAnswers(value: unknown): value is SubmittedAnswer[] {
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
