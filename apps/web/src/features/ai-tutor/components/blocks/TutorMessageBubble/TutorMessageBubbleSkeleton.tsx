"use client";

import { Group, Skeleton, Stack, VisuallyHidden } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

/** A question and the answer to it, on their way while a conversation opens. */
export function TutorMessageBubbleSkeleton() {
  const { isVi } = useLanguage();
  return (
    <Stack gap="xl" py="xl" role="status" aria-busy="true">
      <VisuallyHidden>
        {isVi ? "Đang mở cuộc trò chuyện…" : "Opening conversation…"}
      </VisuallyHidden>
      <Group justify="flex-end" aria-hidden="true">
        <Skeleton height={46} width="45%" radius={20} />
      </Group>
      <Group align="flex-start" wrap="nowrap" gap="md" aria-hidden="true">
        <Skeleton height={32} width={32} circle />
        <Stack gap={10} style={{ flex: 1 }}>
          <Skeleton height={12} width={110} radius="sm" />
          <Skeleton height={14} radius="sm" />
          <Skeleton height={14} radius="sm" />
          <Skeleton height={14} width="70%" radius="sm" />
        </Stack>
      </Group>
    </Stack>
  );
}
