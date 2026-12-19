"use client";

import { Group, Text } from "@mantine/core";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useExamTimer } from "../../../hooks/useExamTimer";

export function AnswerPause({
  expiresAt,
  last,
}: {
  expiresAt: string;
  last: boolean;
}) {
  const { isVi } = useLanguage();
  const { remainingSeconds } = useExamTimer({ expiresAt, isActive: true });
  return (
    <Group gap="xs" wrap="wrap">
      <Text size="sm" c="navy.9" role="status">
        {isVi
          ? last
            ? "Thời gian trả lời nhóm câu cuối."
            : "Nghỉ trả lời trước nhóm câu tiếp theo."
          : last
            ? "Answer time for the final question group."
            : "Answer time before the next question group."}
      </Text>
      <Text size="sm" fw={600} role="timer" aria-live="off">
        {remainingSeconds} {isVi ? "giây" : "seconds"}
      </Text>
    </Group>
  );
}
