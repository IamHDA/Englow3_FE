"use client";

import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

type TutorDeleteConversationModalProps = {
  opened: boolean;
  /** The title of the conversation about to go, so the learner sees which one. */
  title: string;
  /** Deleting is under way: the window cannot be closed and the button waits. */
  busy: boolean;
  /** Why the last attempt did not finish, if it did not. */
  error: string | null;
  onConfirm: () => void;
  onClose: () => void;
};

/** Asks before one conversation is deleted for good, and points to archiving for one that should only be hidden. */
export function TutorDeleteConversationModal({
  opened,
  title,
  busy,
  error,
  onConfirm,
  onClose,
}: TutorDeleteConversationModalProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={tr("Xóa cuộc trò chuyện này?", "Delete this conversation?")}
    >
      <Stack>
        <Text fw={600} lineClamp={2}>
          {title}
        </Text>
        <Text size="sm">
          {tr(
            "Câu hỏi, đáp án, phiên bản cũ, báo cáo và ghi nhớ của cuộc trò chuyện này sẽ bị xóa vĩnh viễn và không thể khôi phục. Các cuộc trò chuyện khác vẫn được giữ nguyên.",
            "Its questions, answers, old revisions, reports and memory are deleted for good and cannot be restored. Your other conversations stay as they are.",
          )}
        </Text>
        <Text size="sm" c="dimmed">
          {tr(
            "Chỉ muốn ẩn đi? Hãy lưu trữ, bạn có thể khôi phục sau. Số lượt AI đã dùng vẫn được tính.",
            "Only want it out of the way? Archive it and restore it later. AI requests already used still count.",
          )}
        </Text>
        {error && (
          <Alert color="orange" role="alert">
            {error}
          </Alert>
        )}
        <Group justify="flex-end" gap="sm">
          <Button variant="default" mih={44} disabled={busy} onClick={onClose}>
            {tr("Hủy", "Cancel")}
          </Button>
          <Button color="red" mih={44} loading={busy} onClick={onConfirm}>
            {tr("Xóa vĩnh viễn", "Delete for good")}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
