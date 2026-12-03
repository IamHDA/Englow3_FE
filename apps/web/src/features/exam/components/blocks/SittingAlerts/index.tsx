"use client";

import { Alert, Button } from "@mantine/core";
import { useLanguage } from "@/shared/hooks/useLanguage";
import type { ExamAutosaveStatus } from "../../../hooks/useExamAutosave";

export interface SittingAlertsProps {
  autosaveStatus: ExamAutosaveStatus;
  /** Try to save the answers again. */
  onRetrySave: () => void;
  /** Replace the answers on screen with the server's draft. */
  onReloadDraft: () => void;
  /** The last submission did not go through. */
  submissionFailed: boolean;
  /** Mã lỗi của backend khi nộp không được, nếu có. */
  submitCode: string | null;
  submitting: boolean;
  onRetrySubmit: () => void;
  /** The deadline has passed and the server is finalizing what it has. */
  expired: boolean;
  onGetResult: () => void;
}

/**
 * What the learner must hear about while sitting: answers that did not reach
 * the server, a submission that failed, and the deadline having passed.
 */
export function SittingAlerts({
  autosaveStatus,
  onRetrySave,
  onReloadDraft,
  submissionFailed,
  submitCode,
  submitting,
  onRetrySubmit,
  expired,
  onGetResult,
}: SittingAlertsProps) {
  const { isVi } = useLanguage();

  return (
    <>
      {/* Saving is silent while it works: the learner only hears about it
          when an answer did not reach the server and something must be done. */}
      {(autosaveStatus === "error" || autosaveStatus === "conflict") && (
        <Alert color="orange" mb="md" role="alert">
          {autosaveStatus === "conflict"
            ? isVi
              ? "Tab khác đã thay đổi nháp. Tải lại để đọc phiên bản mới trước khi tiếp tục."
              : "Another tab changed this draft. Reload the latest version before continuing."
            : isVi
              ? "Chưa lưu được lên máy chủ. Giữ trang mở và thử lưu lại trước hạn."
              : "Could not sync. Keep this page open and retry before the deadline."}
          <Button
            variant="subtle"
            onClick={
              autosaveStatus === "conflict" ? onReloadDraft : onRetrySave
            }
          >
            {isVi ? "Thử lại" : "Retry"}
          </Button>
        </Alert>
      )}
      {submissionFailed && !expired && (
        <Alert color="red" role="alert" mb="md">
          {isVi
            ? "Chưa nộp được bài. Đáp án được giữ lại; kiểm tra kết nối rồi nộp lại."
            : "Submission failed. Your answers are kept; check your connection and submit again."}
          {submitCode && ` (${isVi ? "mã lỗi" : "error code"}: ${submitCode})`}
          <Button variant="subtle" loading={submitting} onClick={onRetrySubmit}>
            {isVi ? "Nộp lại" : "Retry submission"}
          </Button>
        </Alert>
      )}
      {expired && (
        <Alert color="orange" role="alert" mb="md">
          {isVi
            ? "Đã hết giờ. Hệ thống đang hoàn tất phần đáp án đã lưu trước hạn; đáp án chưa đồng bộ không được tính."
            : "Time is up. The server is finalizing answers saved before the deadline; unsynced answers are not counted."}
          <Button variant="subtle" loading={submitting} onClick={onGetResult}>
            {isVi ? "Lấy kết quả" : "Get result"}
          </Button>
        </Alert>
      )}
    </>
  );
}
