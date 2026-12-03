"use client";

import {
  criterionLabel,
  type GradingReportView,
  type WritingTask,
} from "@englow3/contracts";
import { Badge, Group, List, Stack, Text, Title } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

type GradingReportProps = {
  report: GradingReportView;
  /** The Writing task, which names the first criterion; null for Speaking. */
  task: WritingTask | null;
};

/** The marker's report: each criterion with its score and feedback, the summary, strengths and next steps. */
export function GradingReport({ report, task }: GradingReportProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const language = isVi ? "vi" : "en";
  return (
    <Stack gap="md">
      {report.criteria.length > 0 ? (
        <Stack gap="sm">
          {report.criteria.map((criterion) => (
            <Stack key={criterion.key} gap={2}>
              <Group gap="xs" justify="space-between" wrap="nowrap">
                <Text fw={600} size="sm">
                  {criterionLabel(criterion.key, language, task)}
                </Text>
                {criterion.score !== null ? (
                  <Badge variant="light" aria-label={`${criterion.score}`}>
                    {criterion.score.toFixed(1)}
                  </Badge>
                ) : null}
              </Group>
              {criterion.feedback ? (
                <Text size="sm">{criterion.feedback}</Text>
              ) : null}
            </Stack>
          ))}
        </Stack>
      ) : null}
      {report.summary ? (
        <Stack gap={4}>
          <Title order={5}>{tr("Nhận xét chung", "Summary")}</Title>
          <Text size="sm">{report.summary}</Text>
        </Stack>
      ) : null}
      {report.strengths.length > 0 ? (
        <Stack gap={4}>
          <Title order={5}>{tr("Điểm mạnh", "Strengths")}</Title>
          <List size="sm">
            {report.strengths.map((item) => (
              <List.Item key={item}>{item}</List.Item>
            ))}
          </List>
        </Stack>
      ) : null}
      {report.improvements.length > 0 ? (
        <Stack gap={4}>
          <Title order={5}>{tr("Cần cải thiện", "To improve")}</Title>
          <List size="sm">
            {report.improvements.map((item) => (
              <List.Item key={item}>{item}</List.Item>
            ))}
          </List>
        </Stack>
      ) : null}
    </Stack>
  );
}
