"use client";

import { Alert, Button } from "@mantine/core";
import {
  reachedServer,
  requestErrorWords,
  type Words,
} from "@englow3/contracts";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";
import type { ExamAutosaveStatus } from "../../../hooks/useExamAutosave";

/** A save the server refuses for good: saving again cannot help. */
const SAVE_REFUSED = [
  "ATTEMPT_EXPIRED",
  "ATTEMPT_NOT_IN_PROGRESS",
  "DRAFT_SAVED_PER_SECTION",
];

/** No answer from the server, so the connection may be why. */
const SUBMIT_OFFLINE: Words = {
  vi: "Chưa nộp được bài. Đáp án được giữ lại; kiểm tra kết nối rồi nộp lại.",
  en: "Submission failed. Your answers are kept; check your connection and submit again.",
};

function submitFailureWords(failure: unknown): Words {
  if (!reachedServer(failure)) return SUBMIT_OFFLINE;
  const why = requestErrorWords(failure);
  return {
    vi: `Chưa nộp được bài. ${why.vi}`,
    en: `Submission failed. ${why.en}`,
  };
}

export interface SittingAlertsProps {
  autosaveStatus: ExamAutosaveStatus;
  /** Why the last save failed, if it did. */
  autosaveFailure: unknown;
  /** Try to save the answers again. */
  onRetrySave: () => void;
  /** Replace the answers on screen with the server's draft. */
  onReloadDraft: () => void;
  /** The last submission did not go through. */
  submissionFailed: boolean;
  /** Why the last submission failed (an `ApiError` when the server answered). */
  submitFailure: unknown;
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
  autosaveFailure,
  onRetrySave,
  onReloadDraft,
  submissionFailed,
  submitFailure,
  submitting,
  onRetrySubmit,
  expired,
  onGetResult,
}: SittingAlertsProps) {
  const { isVi } = useLanguage();
  const saveCode = backendCodeOf(autosaveFailure);
  const saveRefused = saveCode !== null && SAVE_REFUSED.includes(saveCode);
  const submitWords = submitFailureWords(submitFailure);
  const submitCode = backendCodeOf(submitFailure);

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
            : saveRefused
              ? requestErrorWords(autosaveFailure)[isVi ? "vi" : "en"]
              : isVi
                ? "Chưa lưu được lên máy chủ. Giữ trang mở và thử lưu lại trước hạn."
                : "Could not sync. Keep this page open and retry before the deadline."}
          {!saveRefused && (
            <Button
              variant="subtle"
              onClick={
                autosaveStatus === "conflict" ? onReloadDraft : onRetrySave
              }
            >
              {isVi ? "Thử lại" : "Retry"}
            </Button>
          )}
        </Alert>
      )}
      {submissionFailed && !expired && (
        <Alert color="red" role="alert" mb="md">
          {isVi ? submitWords.vi : submitWords.en}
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
