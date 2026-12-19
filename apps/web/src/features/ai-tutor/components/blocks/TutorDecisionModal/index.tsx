"use client";

import { Modal } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { TutorDecisionForm } from "./TutorDecisionForm";

type TutorDecisionModalProps = {
  opened: boolean;
  /** Sending is under way: the window cannot be closed and the button waits. */
  busy: boolean;
  /** Receives the reason as typed. */
  onSubmit: (note: string) => void;
  onClose: () => void;
};

/** The window a reason is written in before a resource is sent back or withdrawn. */
export function TutorDecisionModal({
  opened,
  busy,
  onSubmit,
  onClose,
}: TutorDecisionModalProps) {
  const { isVi } = useLanguage();
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={isVi ? "Ghi lý do quyết định" : "Explain your decision"}
    >
      {/* Mounted only while open, so every decision starts with an empty reason. */}
      <TutorDecisionForm busy={busy} onSubmit={onSubmit} />
    </Modal>
  );
}
