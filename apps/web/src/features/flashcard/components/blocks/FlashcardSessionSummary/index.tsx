"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Grid,
  Group,
  RingProgress,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconCheck,
  IconClock,
  IconFlame,
  IconRotateClockwise,
  IconTrophy,
} from "@tabler/icons-react";
import Link from "next/link";
import React from "react";
import { FlashcardSessionSummaryData } from "../../../types";

interface FlashcardSessionSummaryProps {
  summary: FlashcardSessionSummaryData;
  onRestart: () => void;
  isRestarting?: boolean;
  restartError?: boolean;
}

export function FlashcardSessionSummary({
  summary,
  onRestart,
  isRestarting = false,
  restartError = false,
}: FlashcardSessionSummaryProps) {
  const { isVi, t } = useLanguage();
  const lastReviewedScheduleMessage = summary.lastSavedSchedule
    ? t.flashcard.lastReviewedScheduleLabel
        .replace("{word}", summary.lastSavedSchedule.cardLemma)
        .replace(
          "{date}",
          new Date(summary.lastSavedSchedule.dueAt).toLocaleString(
            isVi ? "vi-VN" : "en-GB",
            { dateStyle: "medium", timeStyle: "short" },
          ),
        )
    : null;

  return (
    <Card
      withBorder
      padding="xl"
      radius="lg"
      style={{ maxWidth: 640, margin: "0 auto" }}
    >
      <Stack align="center" gap="md">
        <ThemeIcon size={64} radius="xl" color="yellow" variant="light">
          <IconTrophy size={36} />
        </ThemeIcon>

        <Stack align="center" gap={4}>
          <Badge size="lg" variant="dot" color="brand">
            {t.flashcard.studySessionComplete}
          </Badge>
          <Text fz="xl" fw={700} ta="center">
            {summary.setName}
          </Text>
          <Text fz="sm" c="dimmed" ta="center">
            {t.flashcard.sessionRecallNote}
          </Text>
        </Stack>

        <Group justify="center" gap="xl" my="md">
          <RingProgress
            size={120}
            thickness={10}
            roundCaps
            sections={[
              { value: summary.selfAssessedRecallPercent, color: "brand" },
            ]}
            label={
              <Text ta="center" fw={700} fz="lg">
                {summary.selfAssessedRecallPercent}%
              </Text>
            }
          />
          <Stack gap="xs">
            <Group gap="xs">
              <IconCheck size={18} color="var(--mantine-color-teal-6)" />
              <Text fz="sm">
                {t.flashcard.cardsReviewedLabel}:{" "}
                <b>
                  {summary.totalReviewed} {t.flashcard.cardsUnit}
                </b>
              </Text>
            </Group>
            <Group gap="xs">
              <IconClock size={18} color="var(--mantine-color-blue-6)" />
              <Text fz="sm">
                {isVi ? "Thời gian học" : "Study time"}:{" "}
                <b>{summary.studyDurationFormatted}</b>
              </Text>
            </Group>
            <Group gap="xs">
              <IconFlame size={18} color="var(--mantine-color-orange-6)" />
              <Text fz="sm">
                {t.flashcard.sessionExperienceLabel}:{" "}
                <b>+{summary.totalXpAwarded} XP</b>
              </Text>
            </Group>
          </Stack>
        </Group>

        {lastReviewedScheduleMessage && (
          <Text fz="xs" c="dimmed" ta="center" role="status">
            {lastReviewedScheduleMessage}
          </Text>
        )}

        {restartError && (
          <Alert color="red" role="alert" w="100%">
            {t.flashcard.restartSessionError}
          </Alert>
        )}

        {/* Breakdown Breakdown */}
        <Box w="100%">
          <Text fz="xs" fw={700} c="dimmed" mb="xs">
            {isVi ? "CHI TIẾT ĐÁNH GIÁ:" : "RATING BREAKDOWN:"}
          </Text>
          <Grid gap="xs">
            <Grid.Col span={3}>
              <Card withBorder padding="xs" radius="sm" ta="center" bg="red.0">
                <Text fz="xs" c="red.9" fw={600}>
                  {t.flashcard.ratingAgainHint}
                </Text>
                <Text fz="lg" fw={700} c="red.8">
                  {summary.breakdown.again}
                </Text>
              </Card>
            </Grid.Col>
            <Grid.Col span={3}>
              <Card
                withBorder
                padding="xs"
                radius="sm"
                ta="center"
                bg="orange.0"
              >
                <Text fz="xs" c="orange.9" fw={600}>
                  {t.flashcard.ratingHardHint}
                </Text>
                <Text fz="lg" fw={700} c="orange.8">
                  {summary.breakdown.hard}
                </Text>
              </Card>
            </Grid.Col>
            <Grid.Col span={3}>
              <Card withBorder padding="xs" radius="sm" ta="center" bg="blue.0">
                <Text fz="xs" c="blue.9" fw={600}>
                  {t.flashcard.ratingGoodHint}
                </Text>
                <Text fz="lg" fw={700} c="blue.8">
                  {summary.breakdown.good}
                </Text>
              </Card>
            </Grid.Col>
            <Grid.Col span={3}>
              <Card withBorder padding="xs" radius="sm" ta="center" bg="teal.0">
                <Text fz="xs" c="teal.9" fw={600}>
                  {t.flashcard.ratingEasyHint}
                </Text>
                <Text fz="lg" fw={700} c="teal.8">
                  {summary.breakdown.easy}
                </Text>
              </Card>
            </Grid.Col>
          </Grid>
        </Box>

        {/* Actions */}
        <Group mt="lg" w="100%" justify="space-between">
          <Button
            component={Link}
            href="/study/flashcards"
            variant="default"
            leftSection={<IconArrowLeft size={18} />}
          >
            {t.flashcard.backToDecksButton}
          </Button>
          <Button
            variant="filled"
            color="indigo"
            onClick={onRestart}
            loading={isRestarting}
            disabled={isRestarting}
            leftSection={<IconRotateClockwise size={18} />}
          >
            {t.flashcard.startReview}
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}
