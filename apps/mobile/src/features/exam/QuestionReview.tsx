import {
  ExamQuestionType,
  type ExamAttemptQuestionReview,
  type SectionSitting,
} from "@englow3/api";
import { writingTaskOf } from "@englow3/contracts";
import { View } from "react-native";

import { AppText, Badge, Card, Row } from "@/ui/components";
import { colors, spacing } from "@/ui/theme";

import {
  choicesOf,
  flattenPaper,
  questionNumberLabel,
  type PaperQuestion,
  type PaperSet,
} from "./answers";
import { ProductiveAnswerResult } from "./ProductiveAnswerResult";
import { awaitingLabel } from "./sectionLabels";

/** One question of the paper with the part and set it sits in, as `flattenPaper` lists them. */
export type PaperEntry = ReturnType<typeof flattenPaper>[number];

/**
 * The learner's Writing and Speaking answers: the sitting's own list once it is
 * read, or why there is none yet. A card cannot tell "not read yet" from "handed
 * in nothing" without it, and the second must not be claimed while the first holds.
 */
export type ProductiveAnswers =
  SectionSitting["answers"] | "loading" | "failed";

/** Writing and Speaking are marked by a band and a report, never right or wrong. */
export function isProductive(question: PaperQuestion): boolean {
  return (
    question.questionType === ExamQuestionType.WRITTEN_RESPONSE ||
    question.questionType === ExamQuestionType.SPOKEN_RESPONSE
  );
}

/** One question of a finished attempt: Đúng / Sai with the key for a choice or a gap, the answer and its mark for Writing and Speaking. */
export function QuestionReviewCard({
  entry,
  review,
  answers,
}: {
  entry: PaperEntry;
  /** The review the result carries for this question; none when the result is not there (yet). */
  review: ExamAttemptQuestionReview | undefined;
  answers: ProductiveAnswers;
}) {
  return isProductive(entry.question) ? (
    <ProductiveReview entry={entry} answers={answers} />
  ) : (
    <ObjectiveReview
      question={entry.question}
      set={entry.set}
      review={review}
    />
  );
}

function ObjectiveReview({
  question,
  set,
  review,
}: {
  question: PaperQuestion;
  set: PaperSet;
  review: ExamAttemptQuestionReview | undefined;
}) {
  const choices = choicesOf(question, set);
  /** "B. There" for each of the ids that is one of the question's answers, in the order they are shown. */
  const named = (ids: readonly string[]) =>
    choices
      .filter((choice) => ids.includes(choice.id))
      .map((choice) => `${choice.letter}. ${choice.content}`);
  const typed = question.questionType === ExamQuestionType.TEXT_ENTRY;
  const picked = typed
    ? review?.textAnswer?.trim()
      ? [review.textAnswer.trim()]
      : []
    : named(review?.selectedOptionIds ?? []);
  const key = typed
    ? (review?.acceptedAnswers ?? [])
    : named(review?.correctOptionIds ?? []);
  const blank = picked.length === 0;
  const correct = !blank && review?.correct === true;
  // Why an option is right or wrong is worth reading only for the ones the learner met: the one picked and the key.
  const optionNotes = (review?.options ?? []).flatMap((option) => {
    const choice = choices.find((c) => c.id === option.optionId);
    return choice &&
      option.explanation &&
      (option.correct || review?.selectedOptionIds.includes(option.optionId))
      ? [`${choice.letter}. ${option.explanation}`]
      : [];
  });
  const notes = [review?.explanation, ...optionNotes].filter(Boolean);
  return (
    <Card
      style={{
        marginBottom: spacing.sm,
        borderLeftWidth: 4,
        borderLeftColor: blank
          ? colors.border
          : correct
            ? colors.success
            : colors.danger,
      }}
    >
      <Row style={{ justifyContent: "space-between" }}>
        <AppText variant="label">Câu {questionNumberLabel(question)}</AppText>
        <Badge
          label={blank ? "Bỏ trống" : correct ? "Đúng" : "Sai"}
          tone={blank ? "neutral" : correct ? "success" : "danger"}
        />
      </Row>
      <AppText>{question.content}</AppText>
      {blank ? (
        <AppText tone="muted">Bạn chưa trả lời câu này.</AppText>
      ) : (
        <AppText tone={correct ? "success" : "danger"}>
          {typed ? "Bạn điền" : "Bạn chọn"}: {picked.join("; ")}
        </AppText>
      )}
      {key.length > 0 ? (
        <AppText tone="success">
          Đáp án đúng: {key.join(typed ? " / " : "; ")}
        </AppText>
      ) : null}
      {notes.map((note, index) => (
        <AppText key={index} variant="caption" tone="muted">
          {note}
        </AppText>
      ))}
    </Card>
  );
}

function ProductiveReview({
  entry,
  answers,
}: {
  entry: PaperEntry;
  answers: ProductiveAnswers;
}) {
  const { section, question } = entry;
  const written = question.questionType === ExamQuestionType.WRITTEN_RESPONSE;
  return (
    <Card style={{ marginBottom: spacing.sm }}>
      <AppText variant="label">
        {awaitingLabel({
          questionId: question.id,
          place: {
            sectionType: section.sectionType,
            numberFrom: question.numberFrom,
            taskType: question.taskType ?? null,
          },
        })}
      </AppText>
      <AppText>{question.content}</AppText>
      {answers === "loading" ? (
        <AppText tone="muted">Đang tải bài làm của bạn…</AppText>
      ) : answers === "failed" ? (
        <AppText tone="muted">Chưa tải được bài làm của bạn.</AppText>
      ) : (
        <View style={{ marginTop: spacing.sm }}>
          <ProductiveAnswerResult
            kind={written ? "WRITING" : "SPEAKING"}
            task={written ? writingTaskOf(question) : null}
            result={answers.find((a) => a.questionId === question.id)}
            maxRawScore={question.maxRawScore}
          />
        </View>
      )}
    </Card>
  );
}
