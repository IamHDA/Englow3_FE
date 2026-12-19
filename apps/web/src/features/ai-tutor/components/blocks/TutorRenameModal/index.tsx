"use client";

import { Modal } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { TutorRenameForm } from "./TutorRenameForm";

type TutorRenameModalProps = {
  opened: boolean;
  /** The title the input starts from each time the window opens. */
  title: string;
  /** Saving is under way: the window cannot be closed and the button waits. */
  busy: boolean;
  /** Receives the new title, already trimmed. */
  onSubmit: (title: string) => void;
  onClose: () => void;
};

/** The window a conversation is renamed in. */
export function TutorRenameModal({
  opened,
  title,
  busy,
  onSubmit,
  onClose,
}: TutorRenameModalProps) {
  const { isVi } = useLanguage();
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={isVi ? "Đổi tên cuộc trò chuyện" : "Rename conversation"}
    >
      {/* Mounted only while open, so every rename starts from the conversation's own title. */}
      <TutorRenameForm title={title} busy={busy} onSubmit={onSubmit} />
    </Modal>
  );
}
