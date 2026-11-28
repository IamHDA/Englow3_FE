import React from "react";
import { Group, Progress, Stack, Text } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";
import type { PartProgress } from "../../../../examParts";

export interface ResumeProgressProps {
  parts: readonly PartProgress[];
}

/** Share of a part done, as a whole percent; an empty part counts as none. */
function percent(answered: number, total: number): number {
  return total === 0 ? 0 : Math.round((answered / total) * 100);
}

/**
 * How far the unfinished practice got: the questions answered overall, then a
 * bar for each part, so the learner sees where they left off before going on.
 */
export function ResumeProgress({ parts }: ResumeProgressProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const answered = parts.reduce((sum, part) => sum + part.answered, 0);
  const total = parts.reduce((sum, part) => sum + part.total, 0);
  const overallLabel = tr("Tiến độ chung", "Overall progress");

  return (
    <Stack gap="md">
      <Stack gap={6}>
        <Group justify="space-between" align="baseline">
          <Text fw={600} c="navy.9">
            {overallLabel}
          </Text>
          <Text size="sm" c="ink.6">
            {tr(
              `Đã làm ${answered}/${total} câu`,
              `${answered} of ${total} answered`,
            )}{" "}
            ·{" "}
            <Text span fw={700} c="navy.8">
              {percent(answered, total)}%
            </Text>
          </Text>
        </Group>
        <Progress
          aria-label={overallLabel}
          value={percent(answered, total)}
          color="navy"
          size="lg"
          radius="xl"
        />
      </Stack>

      <Stack gap="sm">
        {parts.map((part) => {
          const done = part.answered === part.total;
          return (
            <Stack key={part.id} gap={4}>
              <Group justify="space-between" wrap="nowrap" gap="sm">
                <Text size="sm" fw={500} c="ink.8" truncate>
                  {part.label}
                </Text>
                <Text size="xs" c={done ? "teal.8" : "ink.6"} fw={600}>
                  {part.answered}/{part.total}
                </Text>
              </Group>
              <Progress
                aria-label={part.label}
                value={percent(part.answered, part.total)}
                color={done ? "teal" : "navy"}
                size="sm"
                radius="xl"
              />
            </Stack>
          );
        })}
      </Stack>
    </Stack>
  );
}
