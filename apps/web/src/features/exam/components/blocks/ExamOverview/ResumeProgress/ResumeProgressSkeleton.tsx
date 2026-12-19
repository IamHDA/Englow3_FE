import React from "react";
import { Group, Skeleton, Stack } from "@mantine/core";

/** Rows a paper usually has; the real count is only known once it loads. */
const PLACEHOLDER_PARTS = 4;

/** Stands in for `ResumeProgress`: the overall bar, then a bar per part. */
export function ResumeProgressSkeleton() {
  return (
    <Stack gap="md" aria-hidden>
      <Stack gap={6}>
        <Group justify="space-between">
          <Skeleton height={16} width={110} />
          <Skeleton height={14} width={130} />
        </Group>
        <Skeleton height={12} radius="xl" />
      </Stack>
      <Stack gap="sm">
        {Array.from({ length: PLACEHOLDER_PARTS }, (_, index) => (
          <Stack key={index} gap={4}>
            <Group justify="space-between">
              <Skeleton height={14} width="45%" />
              <Skeleton height={12} width={32} />
            </Group>
            <Skeleton height={8} radius="xl" />
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}
