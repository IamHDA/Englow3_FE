"use client";

import type { AwaitingAnswer } from "@englow3/contracts";
import { Alert, Badge, Group, List, Paper, Stack, Text } from "@mantine/core";
import { Hourglass } from "lucide-react";

import { useLanguage } from "@/shared/hooks/useLanguage";
import { awaitingLabel } from "../../../sectionResults";

type SittingResultSummaryProps = {
  overallBand: number | null;
  /** True while the overall is not final yet. */
  estimated: boolean;
  gradingDeadlineAt: string | null;
  awaiting: AwaitingAnswer[];
};

/**
 * What the learner is waiting for, or has earned, across the whole sitting: the
 * overall band once the server has one, and the Writing/Speaking answers still being
 * marked with the time marking is due.
 */
export function SittingResultSummary({
  overallBand,
  estimated,
  gradingDeadlineAt,
  awaiting,
}: SittingResultSummaryProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Stack gap="md">
      {overallBand != null ? (
        <Paper withBorder radius="lg" p="lg">
          <Group gap="md" align="baseline">
            <Text fw={600}>{tr("Band tổng", "Overall band")}</Text>
            <Text fz={32} fw={700} lh={1} aria-label={`Band ${overallBand}`}>
              {overallBand.toFixed(1)}
            </Text>
            {estimated ? (
              <Badge variant="light" color="yellow">
                {tr("Tạm thời", "Provisional")}
              </Badge>
            ) : null}
          </Group>
        </Paper>
      ) : null}
      {awaiting.length > 0 ? (
        <Alert
          color="blue"
          icon={<Hourglass size={18} aria-hidden="true" />}
          title={tr("Đang chấm bài", "Marking in progress")}
        >
          <Stack gap="xs">
            <Text size="sm">
              {tr(
                "Các bài sau đang chờ AI hoặc giáo viên chấm. Bạn có thể rời trang và quay lại xem kết quả.",
                "These answers are with the AI or a teacher. You can leave and return for the results.",
              )}
            </Text>
            <List
              size="sm"
              aria-label={tr("Bài đang chấm", "Answers in marking")}
            >
              {awaiting.map((answer) => (
                <List.Item key={answer.questionId}>
                  {awaitingLabel(answer, isVi)}
                </List.Item>
              ))}
            </List>
            {gradingDeadlineAt ? (
              <Text size="sm" fw={500}>
                {tr("Chấm xong chậm nhất", "Marking due by")}:{" "}
                {new Date(gradingDeadlineAt).toLocaleString(
                  isVi ? "vi-VN" : "en-US",
                )}
              </Text>
            ) : null}
          </Stack>
        </Alert>
      ) : null}
    </Stack>
  );
}
