"use client";

import { Modal } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { TutorBranchForm } from "./TutorBranchForm";

type TutorBranchModalProps = {
  opened: boolean;
  /** The question the input starts from each time the window opens. */
  text: string;
  /** The new question is being sent: the window cannot be closed and the button waits. */
  busy: boolean;
  /** Asking is not possible right now, for a reason shown elsewhere on the page. */
  disabled: boolean;
  /** Why the last attempt failed, if it did. */
  error: string | null;
  /** Receives the edited question as typed; it is trimmed where it is sent. */
  onSubmit: (text: string) => void;
  onClose: () => void;
};

/** The window a question is edited in before it is asked again in a new conversation. */
export function TutorBranchModal({
  opened,
  text,
  busy,
  disabled,
  error,
  onSubmit,
  onClose,
}: TutorBranchModalProps) {
  const { isVi } = useLanguage();
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={
        isVi
          ? "Sửa câu hỏi trong cuộc trò chuyện mới"
          : "Edit question in a new conversation"
      }
    >
      {/* Mounted only while open, so every branch starts from the question it branches from. */}
      <TutorBranchForm
        text={text}
        busy={busy}
        disabled={disabled}
        error={error}
        onSubmit={onSubmit}
      />
    </Modal>
  );
}
