import { writingTaskOf, type AwaitingAnswer } from "@englow3/contracts";

const WRITING = "WRITING";

/**
 * How an answer waiting for marks is named to the learner: "Writing Task 1",
 * "Speaking question 2". Before the paper has loaded there is only "Answer".
 */
export function awaitingLabel(answer: AwaitingAnswer, isVi: boolean): string {
  const { place } = answer;
  if (!place) return isVi ? "Bài làm" : "Answer";
  if (place.sectionType === WRITING)
    return writingTaskOf(place.numberFrom) === "TASK_1"
      ? "Writing Task 1"
      : "Writing Task 2";
  return isVi
    ? `Speaking câu ${place.numberFrom}`
    : `Speaking question ${place.numberFrom}`;
}
