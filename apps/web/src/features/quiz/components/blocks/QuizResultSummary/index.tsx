"use client";

import {
  Accordion,
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Group,
  Pagination,
  RingProgress,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { QuizSessionResult } from "../../../types";
import {
  QUIZ_QUESTION_TYPE_LABELS,
  QUIZ_FILTER_SHORT_LABELS,
  QUIZ_REVIEW_PAGE_SIZE,
  QUIZ_RESULT_COPY,
  QUIZ_REVIEW_FILTERS,
  type QuizReviewFilter,
} from "../../../constants/quizResults";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { paginationControlProps } from "@/shared/a11y/paginationControls";
import classes from "./QuizResultSummary.module.css";

interface QuizResultSummaryProps {
  result: QuizSessionResult;
  onRestart: () => void;
  attemptId?: string;
}

export function QuizResultSummary({
  result,
  onRestart,
  attemptId,
}: QuizResultSummaryProps) {
  const { t, isVi } = useLanguage();
  const copy = QUIZ_RESULT_COPY[isVi ? "vi" : "en"];
  const [filter, setFilter] = useState<QuizReviewFilter>("all");
  const [reviewPage, setReviewPage] = useState(1);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const correctCount = result.reviews.filter(
    (review) => review.isCorrect,
  ).length;
  const incorrectCount = result.reviews.length - correctCount;
  const counts = {
    all: result.reviews.length,
    correct: correctCount,
    incorrect: incorrectCount,
    unanswered: result.reviews.filter((review) =>
      review.userAnswerText.split("|").every((part) => !part.trim()),
    ).length,
  };
  // Number before filtering so a learner's original question number stays stable.
  const reviews = result.reviews
    .map((review, index) => ({
      review,
      number: index + 1,
      unanswered: review.userAnswerText
        .split("|")
        .every((part) => !part.trim()),
    }))
    .filter(
      ({ review, unanswered }) =>
        filter === "all" ||
        (filter === "unanswered"
          ? unanswered
          : filter === "correct"
            ? review.isCorrect
            : !review.isCorrect),
    );
  const reviewPageCount = Math.ceil(reviews.length / QUIZ_REVIEW_PAGE_SIZE);
  const visibleReviews = reviews.slice(
    (reviewPage - 1) * QUIZ_REVIEW_PAGE_SIZE,
    reviewPage * QUIZ_REVIEW_PAGE_SIZE,
  );

  function changeFilter(value: QuizReviewFilter) {
    setFilter(value);
    setReviewPage(1);
  }
  const duration = t.quiz.durationFormat
    .replace("{m}", String(Math.floor(result.timeSpentSeconds / 60)))
    .replace("{s}", String(result.timeSpentSeconds % 60));

  function reviewMistakes() {
    changeFilter("incorrect");
    reviewHeading.current?.scrollIntoView({ block: "start" });
    reviewHeading.current?.focus({ preventScroll: true });
  }

  return (
    <Stack gap="xl">
      <Card p={{ base: "lg", sm: "xl" }}>
        <Stack gap="lg">
          <Flex
            direction={{ base: "column", xs: "row" }}
            align={{ base: "flex-start", xs: "center" }}
            gap="lg"
          >
            <RingProgress
              size={104}
              thickness={9}
              roundCaps
              sections={[
                {
                  value: result.scorePercent,
                  color: result.isPassed ? "green" : "orange",
                },
              ]}
              aria-label={`${t.quiz.scoreLabel} ${result.scorePercent}%`}
              label={
                <Text ta="center" fw={700} size="xl">
                  {result.scorePercent}%
                </Text>
              }
            />
            <Stack gap="xs" flex={1} miw={0}>
              <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                {copy.result}
              </Text>
              <Title order={1} size="h2" className={classes.title}>
                {result.quizTitle}
              </Title>
              <Group gap="xs">
                <Badge
                  color={result.isPassed ? "green" : "orange"}
                  variant="light"
                >
                  {result.isPassed
                    ? t.quiz.passedBadge
                    : t.quiz.needsRetakeBadge}
                </Badge>
                <Text size="sm" fw={600}>
                  {result.score} / {result.totalPoints} {t.quiz.pointsUnit}
                </Text>
              </Group>
              <Text size="sm" c="dimmed">
                {result.isPassed ? copy.passed : copy.failed}
              </Text>
            </Stack>
          </Flex>
          <SimpleGrid cols={3} spacing={0} className={classes.metrics}>
            <Stack gap={4} className={classes.metric}>
              <Text
                size="xl"
                fw={700}
                c="green.9"
                className={classes.metricValue}
              >
                {result.reviews.length > 0 ? correctCount : "—"}
              </Text>
              <Text size="xs" c="dimmed">
                {copy.correct}
              </Text>
            </Stack>
            <Stack gap={4} className={classes.metric}>
              <Text
                size="xl"
                fw={700}
                c="warn.8"
                className={classes.metricValue}
              >
                {result.reviews.length > 0 ? incorrectCount : "—"}
              </Text>
              <Text size="xs" c="dimmed">
                {copy.incorrect}
              </Text>
            </Stack>
            <Stack gap={4} className={classes.metric}>
              <Text
                size="sm"
                fw={700}
                c="navy.9"
                className={classes.metricValue}
              >
                {duration}
              </Text>
              <Text size="xs" c="dimmed">
                {t.quiz.timeSpentLabel}
              </Text>
            </Stack>
          </SimpleGrid>
          <Flex direction={{ base: "column", sm: "row" }} gap="sm" wrap="wrap">
            {incorrectCount > 0 && (
              <Button
                color="orange"
                onClick={reviewMistakes}
                rightSection={<ArrowRight size={16} aria-hidden="true" />}
                className={classes.summaryAction}
              >
                {copy.viewMistakes.replace("{count}", String(incorrectCount))}
              </Button>
            )}
            <Button
              variant="light"
              color="brand"
              onClick={onRestart}
              leftSection={<RotateCcw size={16} aria-hidden="true" />}
              className={classes.summaryAction}
            >
              {t.quiz.retakeQuiz}
            </Button>
            <Button
              component={Link}
              href="/study/daily-path"
              variant="default"
              leftSection={<ArrowLeft size={16} aria-hidden="true" />}
              className={classes.summaryAction}
            >
              {t.quiz.backToRoadmap}
            </Button>
          </Flex>
        </Stack>
      </Card>

      <Stack gap="md">
        <Stack gap={4}>
          <Title
            order={2}
            size="h3"
            ref={reviewHeading}
            tabIndex={-1}
            className={classes.reviewHeading}
          >
            {copy.review}
          </Title>
          <Text size="sm" c="dimmed">
            {copy.reviewHint}
          </Text>
        </Stack>
        {result.reviews.length > 0 && (
          <SegmentedControl
            fullWidth
            value={filter}
            onChange={(value) => changeFilter(value as QuizReviewFilter)}
            aria-label={copy.review}
            data={QUIZ_REVIEW_FILTERS.map((value) => ({
              value,
              label: (
                <Flex
                  direction={{ base: "column", xs: "row" }}
                  align="center"
                  justify="center"
                  gap={4}
                >
                  <Text component="span" size="sm" visibleFrom="xs">
                    {copy[value]}
                  </Text>
                  <Text component="span" size="xs" hiddenFrom="xs">
                    {QUIZ_FILTER_SHORT_LABELS[isVi ? "vi" : "en"][value]}
                  </Text>
                  <Badge variant="light" size="xs" color="brand">
                    {counts[value]}
                  </Badge>
                </Flex>
              ),
            }))}
          />
        )}
        <Text size="xs" c="dimmed" role="status" aria-live="polite">
          {copy.showing
            .replace("{shown}", String(visibleReviews.length))
            .replace("{total}", String(result.reviews.length))}
        </Text>
        {reviews.length === 0 ? (
          <Card>
            <Stack gap="sm" align="flex-start">
              <Text size="sm" c="dimmed">
                {result.reviews.length === 0
                  ? copy.noReviews
                  : filter === "incorrect"
                    ? copy.noIncorrect
                    : filter === "unanswered"
                      ? copy.noUnanswered
                      : copy.noCorrect}
              </Text>
              {result.reviews.length > 0 && (
                <Button variant="light" onClick={() => changeFilter("all")}>
                  {copy.showAll}
                </Button>
              )}
            </Stack>
          </Card>
        ) : (
          <Accordion
            multiple
            variant="separated"
            radius="md"
            classNames={{
              item: classes.questionItem,
              control: classes.questionControl,
              content: classes.questionContent,
              label: classes.questionLabel,
            }}
          >
            {visibleReviews.map(({ review, number, unanswered }) => (
              <Accordion.Item key={review.questionId} value={review.questionId}>
                <Accordion.Control>
                  <Group gap="sm" wrap="nowrap" align="flex-start">
                    <ThemeIcon
                      variant="light"
                      color={review.isCorrect ? "green" : "warn"}
                      size={32}
                      radius="md"
                      flex="none"
                    >
                      {review.isCorrect ? (
                        <Check size={18} aria-hidden="true" />
                      ) : (
                        <X size={18} aria-hidden="true" />
                      )}
                    </ThemeIcon>
                    <Stack gap={6} miw={0} flex={1}>
                      <Group gap="xs">
                        <Text size="sm" fw={700}>
                          {t.quiz.questionPrefix.replace("{n}", String(number))}
                        </Text>
                        <Badge
                          size="xs"
                          color={
                            unanswered
                              ? "gray"
                              : review.isCorrect
                                ? "green"
                                : "warn"
                          }
                        >
                          {unanswered
                            ? copy.unanswered
                            : review.isCorrect
                              ? t.quiz.correctLabel
                              : t.quiz.incorrectLabel}
                        </Badge>
                        <Text size="xs" c="dimmed">
                          {review.pointsEarned}/{review.pointsPossible}{" "}
                          {t.quiz.pointsAbbrev}
                        </Text>
                      </Group>
                      <Text
                        size="sm"
                        lineClamp={2}
                        className={classes.multiline}
                      >
                        {review.prompt}
                      </Text>
                    </Stack>
                  </Group>
                </Accordion.Control>
                <Accordion.Panel className={classes.questionPanel}>
                  <Stack gap="md">
                    <Text size="xs" c="dimmed">
                      {isVi
                        ? QUIZ_QUESTION_TYPE_LABELS[review.type].vi
                        : QUIZ_QUESTION_TYPE_LABELS[review.type].en}
                    </Text>
                    <Text size="sm" fw={600} className={classes.multiline}>
                      {review.prompt}
                    </Text>
                    <SimpleGrid
                      cols={{ base: 1, sm: review.isCorrect ? 1 : 2 }}
                      spacing="sm"
                    >
                      <Box className={classes.answer}>
                        <Text size="xs" c="dimmed" fw={600}>
                          {t.quiz.yourAnswerLabel}
                        </Text>
                        <Text
                          size="sm"
                          mt={6}
                          c={review.isCorrect ? "green.9" : "warn.8"}
                          className={classes.multiline}
                        >
                          {unanswered ? copy.unanswered : review.userAnswerText}
                        </Text>
                      </Box>
                      {!review.isCorrect && (
                        <Box
                          className={`${classes.answer} ${classes.correctAnswer}`}
                        >
                          <Text size="xs" c="green.9" fw={600}>
                            {t.quiz.correctAnswerLabel}
                          </Text>
                          <Text
                            size="sm"
                            mt={6}
                            c="green.9"
                            className={classes.multiline}
                          >
                            {review.correctAnswerText}
                          </Text>
                        </Box>
                      )}
                    </SimpleGrid>
                    {review.explanation.trim() && (
                      <Box className={classes.explanation}>
                        <Text size="xs" c="navy.9" fw={700}>
                          {t.quiz.explanationNoteLabel}
                        </Text>
                        <Text size="sm" mt="xs" className={classes.multiline}>
                          {review.explanation}
                        </Text>
                      </Box>
                    )}
                    {attemptId && (
                      <Button
                        component={Link}
                        href={`/ai-tutor?${new URLSearchParams({ quizAttempt: attemptId, quizQuestion: review.questionId })}`}
                        variant="light"
                        color="brand"
                        rightSection={
                          <ArrowRight size={16} aria-hidden="true" />
                        }
                        className={classes.summaryAction}
                      >
                        {copy.tutor}
                      </Button>
                    )}
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        )}
        {reviewPageCount > 1 && (
          <Pagination
            getControlProps={paginationControlProps(isVi)}
            value={reviewPage}
            onChange={setReviewPage}
            total={reviewPageCount}
          />
        )}
      </Stack>
    </Stack>
  );
}
