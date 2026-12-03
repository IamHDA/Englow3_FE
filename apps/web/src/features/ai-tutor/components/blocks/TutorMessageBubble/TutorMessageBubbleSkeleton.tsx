"use client";

import { Group, Paper, Skeleton, Stack, VisuallyHidden } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

/** A question and the answer to it, on their way while a conversation opens. */
export function TutorMessageBubbleSkeleton() {
  const { isVi } = useLanguage();
  return (
    <Stack gap="lg" py="xl" role="status" aria-busy="true">
      <VisuallyHidden>
        {isVi ? "Đang mở cuộc trò chuyện…" : "Opening conversation…"}
      </VisuallyHidden>
      <Group justify="flex-end" aria-hidden="true">
        <Skeleton height={54} width="45%" radius="lg" />
      </Group>
      <Paper withBorder p="md" radius="lg" maw="90%" aria-hidden="true">
        <Stack gap="sm">
          <Skeleton height={12} width={110} radius="sm" />
          <Stack gap={8}>
            <Skeleton height={14} radius="sm" />
            <Skeleton height={14} radius="sm" />
            <Skeleton height={14} width="70%" radius="sm" />
          </Stack>
        </Stack>
      </Paper>
    </Stack>
  );
}
