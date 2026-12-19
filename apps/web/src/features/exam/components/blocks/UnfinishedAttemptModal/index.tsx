"use client";

import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useLanguage } from "@/shared/hooks/useLanguage";

export interface UnfinishedAttemptModalProps {
  opened: boolean;
  /** A start is in flight: the two ways forward wait for it. */
  loading: boolean;
  onCancel: () => void;
  /** Go on with the attempt that was left open. */
  onResume: () => void;
  /** Submit the open attempt with what it has, and start a new one. */
  onReplace: () => void;
}

/** Asked when the exam already has an attempt open: continue it, or end it and begin again. */
export function UnfinishedAttemptModal({
  opened,
  loading,
  onCancel,
  onResume,
  onReplace,
}: UnfinishedAttemptModalProps) {
  const { isVi } = useLanguage();

  return (
    <Modal
      opened={opened}
      onClose={onCancel}
      title={isVi ? "Bạn đang có bài làm dở" : "You have an unfinished attempt"}
      centered
      radius="lg"
    >
      <Stack gap="md">
        <Text size="sm">
          {isVi
            ? "Đề này còn một lượt làm dở khác. Bạn có thể làm tiếp lượt đó, hoặc nộp nó với các đáp án đã lưu rồi bắt đầu lượt mới."
            : "This exam has another attempt still open. Continue it, or submit it with the answers saved so far and start a new one."}
        </Text>
        <Group justify="flex-end" gap="sm">
          <Button variant="default" onClick={onCancel}>
            {isVi ? "Huỷ" : "Cancel"}
          </Button>
          <Button variant="light" loading={loading} onClick={onResume}>
            {isVi ? "Làm tiếp bài dở" : "Continue that attempt"}
          </Button>
          <Button color="orange" loading={loading} onClick={onReplace}>
            {isVi ? "Nộp bài đó, bắt đầu mới" : "Submit it and start new"}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
