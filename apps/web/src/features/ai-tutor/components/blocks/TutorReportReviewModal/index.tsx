"use client";

import {
  Alert,
  Badge,
  Button,
  Card,
  Group,
  Modal,
  Select,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  reportRights,
  tutorStatusLabel,
} from "../../../hooks/tutorReviewRules";
import type {
  TutorReport,
  TutorReportDraft,
  TutorReviewer,
} from "../../../types";
import { TutorReportDetailSkeleton } from "./TutorReportDetailSkeleton";

const MAX_REVIEW_NOTE_LENGTH = 2000;
const MAX_CORRECTION_LENGTH = 8000;

type TutorReportReviewModalProps = {
  opened: boolean;
  /** The report being reviewed. Null until it has arrived. */
  report: TutorReport | null;
  loading: boolean;
  /** Why the last attempt failed, if it did. */
  error: string | null;
  /** An answer is being sent: the window cannot be closed and the buttons wait. */
  busy: boolean;
  /** Administrators assign reports and settle them; staff only write proposals. */
  admin: boolean;
  /** The people a report can be assigned to. Undefined until they have arrived. */
  reviewers?: readonly TutorReviewer[];
  reviewersFailed: boolean;
  /** What the reviewer has typed and not yet sent. */
  draft: TutorReportDraft;
  onDraftChange: (change: Partial<TutorReportDraft>) => void;
  onAssign: () => void;
  onPropose: () => void;
  onResolve: () => void;
  onDismiss: () => void;
  onClose: () => void;
};

/** The window a reported answer is read and answered in: the question and answer, the learner's note, and the reviewer's own fields and buttons. */
export function TutorReportReviewModal({
  opened,
  report,
  loading,
  error,
  busy,
  admin,
  reviewers,
  reviewersFailed,
  draft,
  onDraftChange,
  onAssign,
  onPropose,
  onResolve,
  onDismiss,
  onClose,
}: TutorReportReviewModalProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const noteMissing = !draft.reviewNote.trim();
  const { closed, canPropose, canResolve } = reportRights(report?.status);
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={tr("Kiểm tra câu trả lời", "Review answer")}
      size="lg"
    >
      <Stack>
        {error && <Alert color="orange">{error}</Alert>}
        {loading && !report && <TutorReportDetailSkeleton />}
        {report && (
          <>
            <Badge variant="light">
              {tutorStatusLabel(report.status, isVi)}
            </Badge>
            <Card withBorder>
              <Text fw={700} size="sm">
                {tr("Câu hỏi liên quan", "Related question")}
              </Text>
              <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                {report.question}
              </Text>
            </Card>
            <Card withBorder>
              <Text fw={700} size="sm">
                {tr("Câu trả lời được báo cáo", "Reported answer")}
              </Text>
              <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                {report.answer}
              </Text>
            </Card>
            <Text size="sm">
              {tr("Phản ánh của người học: ", "Learner note: ")}
              {report.learnerNote || tr("Không có ghi chú", "No note")}
            </Text>
            {!closed && (
              <>
                {admin && (
                  <Group align="end">
                    <Select
                      label={tr("Người phụ trách", "Assigned reviewer")}
                      value={draft.assignee}
                      onChange={(assignee) => onDraftChange({ assignee })}
                      data={
                        reviewers?.map((user) => ({
                          value: user.id,
                          label: user.displayName,
                        })) ?? []
                      }
                      error={
                        reviewersFailed
                          ? tr(
                              "Chưa tải được danh sách",
                              "Could not load reviewers",
                            )
                          : undefined
                      }
                      searchable
                      style={{ flex: 1 }}
                    />
                    <Button
                      disabled={!draft.assignee || busy}
                      onClick={onAssign}
                    >
                      {tr("Phân công", "Assign")}
                    </Button>
                  </Group>
                )}
                <Textarea
                  label={tr("Nhận xét xử lý", "Review note")}
                  value={draft.reviewNote}
                  onChange={(event) =>
                    onDraftChange({ reviewNote: event.currentTarget.value })
                  }
                  maxLength={MAX_REVIEW_NOTE_LENGTH}
                />
                <Textarea
                  label={tr(
                    "Đề xuất đính chính (nếu cần)",
                    "Proposed correction (optional)",
                  )}
                  value={draft.correction}
                  onChange={(event) =>
                    onDraftChange({ correction: event.currentTarget.value })
                  }
                  minRows={4}
                  maxLength={MAX_CORRECTION_LENGTH}
                />
                <Group>
                  {canPropose && (
                    <Button disabled={noteMissing || busy} onClick={onPropose}>
                      {tr("Lưu đề xuất", "Save proposal")}
                    </Button>
                  )}
                  {admin && (
                    <>
                      <Button
                        disabled={noteMissing || !canResolve || busy}
                        onClick={onResolve}
                      >
                        {tr("Duyệt kết luận", "Approve resolution")}
                      </Button>
                      <Button
                        variant="light"
                        color="orange"
                        disabled={noteMissing || busy}
                        onClick={onDismiss}
                      >
                        {tr("Đóng và ghi lý do", "Dismiss with reason")}
                      </Button>
                    </>
                  )}
                </Group>
              </>
            )}
            {closed && (
              <Alert color="brand">
                <Text size="sm">{report.reviewerNote}</Text>
                {report.correction && (
                  <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                    {report.correction}
                  </Text>
                )}
              </Alert>
            )}
          </>
        )}
      </Stack>
    </Modal>
  );
}
