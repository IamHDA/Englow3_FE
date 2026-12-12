"use client";

import type { SectionSitting } from "@englow3/api";
import { writingTaskOf } from "@englow3/contracts";
import { Accordion, Badge, Group, Stack, Text, ThemeIcon } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  productiveState,
  type ProductiveKind,
  type ProductiveState,
} from "../../../sectionResults";
import type {
  ExamPaperPart,
  ExamPaperQuestion,
  ExamPaperQuestionSet,
} from "../../../types";
import { ProductiveAnswerResult } from "../../blocks/ProductiveAnswerResult";
import { QuestionContext } from "../QuestionContext";

type ProductiveReviewItemProps = {
  question: ExamPaperQuestion;
  kind: ProductiveKind;
  /** The number the learner saw on the question. */
  label: string;
  /** Where the question sat: the part, with the skill when the review mixes several. */
  place: string;
  /** The material the question is about (a chart, a cue card, a recording). */
  part?: ExamPaperPart;
  questionSet?: ExamPaperQuestionSet;
  /**
   * The sitting's answers, which carry the marks. Left out by a caller that has
   * no sections read, and the row then points to the result page instead.
   */
  answers?: SectionSitting["answers"];
};

/**
 * What a row's badge says, from where the answer stands. Nothing when the
 * caller supplied no marks to read it from.
 */
function stateBadge(
  state: ProductiveState | null,
  isVi: boolean,
): { label: string; color: string } | null {
  if (!state) return null;
  switch (state.status) {
    case "UNANSWERED":
      return { label: isVi ? "Chưa trả lời" : "Not answered", color: "gray" };
    case "WAITING":
      return {
        label: isVi ? "Đang chờ chấm" : "Awaiting marks",
        color: "yellow",
      };
    case "MARKED":
      return state.band === null
        ? { label: isVi ? "Đã chấm" : "Marked", color: "gray" }
        : { label: `Band ${state.band.toFixed(1)}`, color: "blue" };
  }
}

/**
 * One Writing or Speaking question of a review, as a row of its accordion: the
 * prompt, and under it what the learner wrote or said and how it was marked. It
 * is none of right, wrong or skipped, so its badge is the state of the marking.
 * Must sit inside an `Accordion`.
 */
export function ProductiveReviewItem({
  question,
  kind,
  label,
  place,
  part,
  questionSet,
  answers,
}: ProductiveReviewItemProps) {
  const { isVi } = useLanguage();
  const result = answers?.find((answer) => answer.questionId === question.id);
  const badge = stateBadge(
    answers ? productiveState(result, question.maxRawScore) : null,
    isVi,
  );
  return (
    <Accordion.Item value={question.id}>
      <Accordion.Control>
        <Group justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <ThemeIcon size={26} radius="xl" color="navy.1" c="navy.9">
              <Text size="xs" fw={700}>
                {label}
              </Text>
            </ThemeIcon>
            <Stack gap={1}>
              <Text size="sm" fw={600} c="navy.9" lineClamp={1}>
                {question.content}
              </Text>
              <Text size="xs" c="ink.5">
                {place}
              </Text>
            </Stack>
          </Group>
          {badge && (
            <Badge color={badge.color} variant="light" size="sm" radius="xl">
              {badge.label}
            </Badge>
          )}
        </Group>
      </Accordion.Control>
      <Accordion.Panel>
        <Stack gap="sm" pt="xs">
          {part && questionSet && (
            <QuestionContext
              part={part}
              questionSet={questionSet}
              questionId={question.id}
              typedAnswers={{}}
            />
          )}
          {/* The whole prompt: the row above shows one line of it. */}
          <Text size="sm" c="ink.8" style={{ whiteSpace: "pre-wrap" }}>
            {question.content}
          </Text>
          {answers ? (
            <ProductiveAnswerResult
              kind={kind}
              task={kind === "WRITING" ? writingTaskOf(question) : null}
              result={result}
              maxRawScore={question.maxRawScore}
            />
          ) : (
            <Text size="sm" c="dimmed">
              {isVi
                ? "Điểm và nhận xét của bài Viết/Nói xem ở trang kết quả của lượt thi."
                : "Marks and feedback for written and spoken answers are on the attempt's result page."}
            </Text>
          )}
        </Stack>
      </Accordion.Panel>
    </Accordion.Item>
  );
}
