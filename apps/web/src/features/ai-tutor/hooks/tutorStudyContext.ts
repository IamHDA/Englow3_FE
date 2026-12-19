import { isWellFormedId } from "@/shared/network/loadError";

/** A scored exam question the conversation is about. Both ids or neither. */
export type TutorStudyContext = {
  examAttemptId?: string;
  examQuestionId?: string;
};
export const tutorContextParams = ["examAttempt", "examQuestion"];

export function parseTutorStudyContext(params: URLSearchParams): {
  context?: TutorStudyContext;
  invalid: boolean;
} {
  const values = tutorContextParams.map((key) => params.get(key));
  if (values.every((value) => value == null)) return { invalid: false };
  if (
    values.some(
      (value, index) =>
        value != null &&
        (!isWellFormedId(value) ||
          params.getAll(tutorContextParams[index]).length !== 1),
    )
  )
    return { invalid: true };
  const [examAttemptId, examQuestionId] = values;
  if (!examAttemptId || !examQuestionId) return { invalid: true };
  return { invalid: false, context: { examAttemptId, examQuestionId } };
}
