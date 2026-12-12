"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Badge,
  Button,
  Card,
  Center,
  Group,
  Pagination,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import { ChevronRight, ClipboardList } from "lucide-react";
import { examQueries, type ExamAttempt } from "@englow3/api";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { paginationControlProps } from "@/shared/a11y/paginationControls";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  ATTEMPT_MODE_LABELS,
  ATTEMPT_STATUS_COLORS,
  ATTEMPT_STATUS_LABELS,
  HISTORY_PAGE_SIZE,
} from "../../../constants/examHistory";
import { attemptPath, attemptScoreLabel } from "../../../examHistory";
import { ExamHistorySkeleton } from "./ExamHistorySkeleton";

/** The learner's own attempts, newest first, each leading back to where it can be read or resumed. */
export function ExamHistoryView() {
  const { t, isVi } = useLanguage();
  const [page, setPage] = useState(0);
  // Read afresh on every visit: an attempt may have been marked since.
  const history = useQuery({
    ...examQueries.attemptList(api, { page, size: HISTORY_PAGE_SIZE }),
    staleTime: 0,
    // Turning a page keeps the one on screen until the next arrives.
    placeholderData: keepPreviousData,
  });

  if (history.isPending)
    return (
      <Page>
        <ExamHistorySkeleton />
      </Page>
    );

  return (
    <Page>
      <Stack gap="xl">
        <PageHeader
          title={t.nav.examHistory}
          description={
            isVi
              ? "Xem lại điểm, đáp án và nhận xét của các lượt thi đã làm."
              : "Revisit the scores, answers and feedback of your attempts."
          }
        />

        {history.error ? (
          <Center py={64}>
            <Stack align="center" gap="sm">
              <Text c="red.6" fw={600}>
                {isVi
                  ? "Không tải được lịch sử làm đề."
                  : "Could not load your exam history."}
              </Text>
              <Button
                variant="filled"
                color="navy.9"
                radius="xl"
                size="sm"
                onClick={() => void history.refetch()}
              >
                {t.common.retry}
              </Button>
            </Stack>
          </Center>
        ) : history.data.items.length === 0 ? (
          <Center py={64}>
            <Stack align="center" gap="sm">
              <ThemeIcon size={56} radius="xl" variant="light" color="navy">
                <ClipboardList aria-hidden="true" size={28} />
              </ThemeIcon>
              <Text fw={600}>
                {isVi ? "Bạn chưa làm đề nào" : "You have not sat any exam yet"}
              </Text>
              <Button
                component={Link}
                href="/exams"
                variant="filled"
                color="navy.9"
                radius="xl"
                size="sm"
              >
                {t.exam.backToLibrary}
              </Button>
            </Stack>
          </Center>
        ) : (
          <Stack gap="lg">
            <Stack gap="sm">
              {history.data.items.map((attempt) => (
                <AttemptCard key={attempt.id} attempt={attempt} isVi={isVi} />
              ))}
            </Stack>
            {history.data.totalPages > 1 ? (
              <Group justify="flex-end">
                <Pagination
                  getControlProps={paginationControlProps(isVi)}
                  total={history.data.totalPages}
                  value={page + 1}
                  onChange={(next) => setPage(next - 1)}
                  radius="xl"
                  size="sm"
                  color="navy.9"
                />
              </Group>
            ) : null}
          </Stack>
        )}
      </Stack>
    </Page>
  );
}

function AttemptCard({
  attempt,
  isVi,
}: {
  attempt: ExamAttempt;
  isVi: boolean;
}) {
  const lang = isVi ? "vi" : "en";
  const score = attemptScoreLabel(attempt);
  const when = new Date(
    attempt.submittedAt ?? attempt.startedAt,
  ).toLocaleString(isVi ? "vi-VN" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const title = attempt.examTitle ?? (isVi ? "Đề thi" : "Exam");

  return (
    <Card
      component={Link}
      href={attemptPath(attempt)}
      withBorder
      radius="lg"
      p="md"
      aria-label={`${title} · ${ATTEMPT_STATUS_LABELS[attempt.status][lang]}${score ? ` · ${score}` : ""}`}
    >
      <Group justify="space-between" wrap="nowrap" gap="md">
        <Stack gap={6} miw={0}>
          <Text fw={700} truncate>
            {title}
          </Text>
          <Group gap="xs">
            <Badge variant="light" color="navy" radius="sm">
              {ATTEMPT_MODE_LABELS[attempt.mode][lang]}
            </Badge>
            <Text size="sm" c="dimmed">
              {when}
            </Text>
          </Group>
        </Stack>
        <Group gap="sm" wrap="nowrap">
          <Stack gap={4} align="flex-end">
            {score ? (
              <Text fw={800} size="lg">
                {score}
              </Text>
            ) : null}
            <Badge
              variant="light"
              radius="xl"
              color={ATTEMPT_STATUS_COLORS[attempt.status]}
            >
              {ATTEMPT_STATUS_LABELS[attempt.status][lang]}
            </Badge>
          </Stack>
          <ChevronRight aria-hidden="true" size={18} />
        </Group>
      </Group>
    </Card>
  );
}
