"use client";

import { Modal } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import type { TutorReportReason } from "../../../constants/tutorReportReasons";
import { TutorReportForm } from "./TutorReportForm";

type TutorReportModalProps = {
  opened: boolean;
  /** Sending is under way: the window cannot be closed and the button waits. */
  busy: boolean;
  onSubmit: (reason: TutorReportReason, note: string) => void;
  onClose: () => void;
};

/** The window a tutor reply is reported from: a reason and, if the learner likes, a note. */
export function TutorReportModal({
  opened,
  busy,
  onSubmit,
  onClose,
}: TutorReportModalProps) {
  const { isVi } = useLanguage();
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={isVi ? "Báo cáo câu trả lời" : "Report answer"}
    >
      {/* Mounted only while open, so every report starts with the first reason and no note. */}
      <TutorReportForm busy={busy} onSubmit={onSubmit} />
    </Modal>
  );
}
