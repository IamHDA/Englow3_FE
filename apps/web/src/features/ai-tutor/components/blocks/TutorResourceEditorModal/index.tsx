"use client";

import { Modal } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { NEW_RESOURCE, type NewResource } from "../../../constants/tutorReview";
import type { TutorResource, TutorViewer } from "../../../types";
import { TutorResourceEditorForm } from "./TutorResourceEditorForm";

type TutorResourceEditorModalProps = {
  opened: boolean;
  /** What the window holds: a resource to read or edit, or a new one. Null while it is closed. */
  resource: TutorResource | NewResource | null;
  viewer: TutorViewer;
  /** Saving is under way: the window cannot be closed and the button waits. */
  busy: boolean;
  /** Why the last attempt failed, if it did. */
  error: string | null;
  /** Receives the title and body as typed. */
  onSubmit: (title: string, body: string) => void;
  onClose: () => void;
};

/** The window a resource is written, edited or read in. */
export function TutorResourceEditorModal({
  opened,
  resource,
  viewer,
  busy,
  error,
  onSubmit,
  onClose,
}: TutorResourceEditorModalProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={
        resource === NEW_RESOURCE
          ? tr("Soạn học liệu", "New resource")
          : tr("Học liệu", "Resource")
      }
      size="lg"
    >
      {/* Mounted only while open, so every edit starts from the resource's own title and body. */}
      <TutorResourceEditorForm
        resource={resource}
        viewer={viewer}
        busy={busy}
        error={error}
        onSubmit={onSubmit}
      />
    </Modal>
  );
}
