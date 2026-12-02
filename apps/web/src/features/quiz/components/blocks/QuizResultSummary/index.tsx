"use client";

import {
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Group,
  Pagination,
  RingProgress,
  SegmentedControl,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconCheck,
  IconClock,
  IconFlame,
  IconHelpCircle,
  IconRotateClockwise,
  IconTrophy,
} from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import type { QuizSessionResult } from "../../../types";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { paginationControlProps } from "@/shared/a11y/paginationControls";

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
  const [reviewFilter, setReviewFilter] = useState<
    "all" | "incorrect" | "unanswered"
  >("all");
  const [reviewPage, setReviewPage] = useState(1);
  const isPassed = result.isPassed;
  const statusColor = isPassed ? "teal" : "orange";

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return t.quiz.durationFormat
      .replace("{m}", String(m))
      .replace("{s}", String(s));
  };

  const reviews = result.reviews
    .map((review, index) => ({
      review,
      index,
      unanswered: review.userAnswerText
        .split("|")
        .every((part) => part.trim().length === 0),
    }))
    .filter(({ review, unanswered }) => {
      if (reviewFilter === "incorrect") return !review.isCorrect && !unanswered;
      if (reviewFilter === "unanswered") return unanswered;
      return true;
    });
  const reviewPageCount = Math.ceil(reviews.length / 20);
  const visibleReviews = reviews.slice((reviewPage - 1) * 20, reviewPage * 20);

  return (
    <Stack gap="xl">
      {/* Header Result Card */}
      <Card withBorder padding="xl" radius="lg" shadow="sm">
        <Stack align="center" gap="md">
          <ThemeIcon size={68} radius="xl" color={statusColor} variant="light">
            {isPassed ? <IconTrophy size={40} /> : <IconFlame size={40} />}
          </ThemeIcon>

          <Stack align="center" gap={4}>
            <Badge size="lg" variant="filled" color={statusColor}>
              {isPassed ? t.quiz.passedBadge : t.quiz.needsRetakeBadge}
            </Badge>
            <Text fz="xl" fw={700} ta="center">
              {result.quizTitle}
            </Text>
            <Text fz="sm" c="dimmed" ta="center">
              {isPassed ? t.quiz.passedMessage : t.quiz.failedMessage}
            </Text>
          </Stack>

          <Group justify="center" gap="xl" my="sm">
            <RingProgress
              size={130}
              thickness={12}
              roundCaps
              sections={[{ value: result.scorePercent, color: statusColor }]}
              label={
                <Text ta="center" fw={700} fz="xl">
                  {result.scorePercent}%
                </Text>
              }
            />

            <Stack gap="xs">
              <Group gap="xs">
                <IconCheck size={18} color="var(--mantine-color-teal-6)" />
                <Text fz="sm">
                  {t.quiz.scoreLabel}{" "}
                  <b>
                    {result.score} / {result.totalPoints} {t.quiz.pointsUnit}
                  </b>
                </Text>
              </Group>

              <Group gap="xs">
                <IconClock size={18} color="var(--mantine-color-blue-6)" />
                <Text fz="sm">
                  {t.quiz.timeSpentLabel}{" "}
                  <b>{formatTime(result.timeSpentSeconds)}</b>
                </Text>
              </Group>
            </Stack>
          </Group>

          <Group justify="space-between" w="100%" mt="md">
            <Button
              component={Link}
              href="/study/daily-path"
              variant="default"
              leftSection={<IconArrowLeft size={18} />}
            >
              {t.quiz.backToRoadmap}
            </Button>
            <Button
              variant="filled"
              color="indigo"
              onClick={onRestart}
              leftSection={<IconRotateClockwise size={18} />}
            >
              {t.quiz.retakeQuiz}
            </Button>
          </Group>
        </Stack>
      </Card>

      {/* Question by Question Detailed Review */}
      <Stack gap="md">
        <Text fw={700} fz="lg" c="dark.9">
          {t.quiz.detailedReviewTitle.replace(
            "{count}",
            String(reviews.length),
          )}
        </Text>

        <SegmentedControl
          value={reviewFilter}
          onChange={(value) => {
            setReviewFilter(value as "all" | "incorrect" | "unanswered");
            setReviewPage(1);
          }}
          data={[
            {
              value: "all",
              label: isVi
                ? `Tất cả (${result.reviews.length})`
                : `All (${result.reviews.length})`,
            },
            {
              value: "incorrect",
              label: isVi ? "Câu sai" : "Incorrect",
            },
            {
              value: "unanswered",
              label: isVi ? "Chưa trả lời" : "Unanswered",
            },
          ]}
          fullWidth
        />

        {visibleReviews.map(({ review: rev, index, unanswered }) => (
          <Card key={rev.questionId} withBorder padding="lg" radius="md">
            <Stack gap="sm">
              <Group justify="space-between" align="flex-start">
                <Group gap="xs">
                  <Badge
                    variant="filled"
                    color={unanswered ? "gray" : rev.isCorrect ? "teal" : "red"}
                    size="md"
                  >
                    {t.quiz.questionPrefix.replace("{n}", String(index + 1))}{" "}
                    {unanswered
                      ? isVi
                        ? "Chưa trả lời"
                        : "Unanswered"
                      : rev.isCorrect
                        ? t.quiz.correctLabel
                        : t.quiz.incorrectLabel}{" "}
                    (+{rev.pointsEarned}/{rev.pointsPossible}{" "}
                    {t.quiz.pointsAbbrev})
                  </Badge>
                  <Badge variant="outline" color="gray" size="xs">
                    {rev.type}
                  </Badge>
                </Group>
              </Group>

              <Text
                fw={600}
                fz="sm"
                c="dark.9"
                style={{ whiteSpace: "pre-line" }}
              >
                {rev.prompt}
              </Text>

              <Divider my={4} />

              <Group gap="xl" wrap="wrap">
                <Box>
                  <Text fz="xs" c="dimmed" fw={700}>
                    {t.quiz.yourAnswerLabel}
                  </Text>
                  <Text
                    fz="sm"
                    fw={600}
                    c={
                      unanswered ? "dimmed" : rev.isCorrect ? "teal.8" : "red.8"
                    }
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {unanswered
                      ? isVi
                        ? "Chưa trả lời"
                        : "Not answered"
                      : rev.userAnswerText}
                  </Text>
                </Box>

                {!rev.isCorrect && (
                  <Box>
                    <Text fz="xs" c="dimmed" fw={700}>
                      {t.quiz.correctAnswerLabel}
                    </Text>
                    <Text
                      fz="sm"
                      fw={600}
                      c="teal.8"
                      style={{ whiteSpace: "pre-line" }}
                    >
                      {rev.correctAnswerText}
                    </Text>
                  </Box>
                )}
              </Group>

              {attemptId && (
                <Button
                  component={Link}
                  href={`/ai-tutor?${new URLSearchParams({ quizAttempt: attemptId, quizQuestion: rev.questionId })}`}
                  variant="light"
                  color="brand"
                  mih={44}
                >
                  {isVi
                    ? "Nhờ Tutor giải thích câu này"
                    : "Ask Tutor to explain this question"}
                </Button>
              )}
              {/* Explanation note */}
              <Card
                withBorder
                padding="xs"
                radius="sm"
                bg="var(--mantine-color-indigo-0)"
                style={{
                  borderLeft: "4px solid var(--mantine-color-indigo-6)",
                }}
              >
                <Group gap="xs" align="flex-start" wrap="nowrap">
                  <ThemeIcon
                    variant="light"
                    color="indigo"
                    size="xs"
                    radius="xl"
                    mt={2}
                  >
                    <IconHelpCircle size={14} />
                  </ThemeIcon>
                  <Box>
                    <Text fz="xs" fw={700} c="indigo.9">
                      {t.quiz.explanationNoteLabel}
                    </Text>
                    <Text fz="xs" c="dark.8" style={{ whiteSpace: "pre-line" }}>
                      {rev.explanation}
                    </Text>
                  </Box>
                </Group>
              </Card>
            </Stack>
          </Card>
        ))}
        {reviews.length === 0 && (
          <Text fz="sm" c="dimmed" ta="center" py="md">
            {isVi
              ? "Không có câu nào trong bộ lọc này."
              : "No questions match this filter."}
          </Text>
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
