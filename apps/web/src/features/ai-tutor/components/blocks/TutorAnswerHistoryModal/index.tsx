"use client";

import { Alert, Button, Card, Modal, Stack, Text } from "@mantine/core";

import { TutorMessageStatus } from "@/lib/graphql/generated/schemaTypes";
import { useLanguage } from "@/shared/hooks/useLanguage";

import type { TutorReplyHistory } from "../../../types";
import { TutorAnswerHistorySkeleton } from "./TutorAnswerHistorySkeleton";

type TutorAnswerHistoryModalProps = {
  opened: boolean;
  /** The versions of the reply. Undefined until they have arrived. */
  history?: TutorReplyHistory;
  loading: boolean;
  failed: boolean;
  /** Why the last pick failed, if it did. */
  error: string | null;
  /** Picking a version is under way: the window cannot be closed and the buttons wait. */
  busy: boolean;
  onRetry: () => void;
  /** Receives the revision to use instead of the current one. */
  onSelect: (revision: number) => void;
  onClose: () => void;
};

/** Every version a reply has had, and - while nothing has followed it - the choice to go back to one. */
export function TutorAnswerHistoryModal({
  opened,
  history,
  loading,
  failed,
  error,
  busy,
  onRetry,
  onSelect,
  onClose,
}: TutorAnswerHistoryModalProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={tr("Lịch sử đáp án", "Answer history")}
      size="lg"
    >
      <Stack>
        {loading && <TutorAnswerHistorySkeleton />}
        {failed && (
          <Alert color="orange">
            {tr(
              "Không tải được lịch sử đáp án.",
              "Could not load answer history.",
            )}
            <Button variant="subtle" onClick={onRetry}>
              {tr("Thử lại", "Retry")}
            </Button>
          </Alert>
        )}
        {error && <Alert color="orange">{error}</Alert>}
        {history?.items.map((version) => (
          <Card key={version.revision} withBorder radius="md">
            <Stack gap="xs">
              <Text fw={600}>
                {tr("Phiên bản", "Version")} {version.revision + 1}
                {version.revision === history.currentRevision
                  ? tr(" · đang dùng", " · selected")
                  : ""}
              </Text>
              <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                {version.content ||
                  tr(
                    "Phiên bản này chưa có câu trả lời hoàn chỉnh.",
                    "This version has no complete answer.",
                  )}
              </Text>
              {version.correction && (
                <Alert
                  color="brand"
                  title={tr("Đính chính đã được duyệt", "Approved correction")}
                >
                  <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                    {version.correction}
                  </Text>
                </Alert>
              )}
              {history.canSelect &&
                version.status === TutorMessageStatus.READY &&
                version.revision !== history.currentRevision && (
                  <Button
                    variant="light"
                    loading={busy}
                    onClick={() => onSelect(version.revision)}
                  >
                    {tr(
                      "Dùng đáp án này · không gọi AI",
                      "Use this answer · no AI request",
                    )}
                  </Button>
                )}
            </Stack>
          </Card>
        ))}
        {history && !history.canSelect && (
          <Text size="sm" c="dimmed">
            {tr(
              "Đáp án đã có lượt tiếp theo chỉ được xem lại để giữ nguyên ngữ cảnh. Có thể sửa câu hỏi để tạo nhánh mới.",
              "Earlier answers are read-only once the conversation continues. Edit a question to create a new branch.",
            )}
          </Text>
        )}
      </Stack>
    </Modal>
  );
}
