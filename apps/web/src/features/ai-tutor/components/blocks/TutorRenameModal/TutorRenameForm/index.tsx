"use client";

import { Button, Stack, TextInput } from "@mantine/core";
import { useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { MAX_CONVERSATION_TITLE_LENGTH } from "../../../../constants/tutorChat";

type TutorRenameFormProps = {
  title: string;
  busy: boolean;
  onSubmit: (title: string) => void;
};

/** The title being edited. Saving needs something other than blanks. */
export function TutorRenameForm({
  title,
  busy,
  onSubmit,
}: TutorRenameFormProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [draft, setDraft] = useState(title);
  return (
    <Stack>
      <TextInput
        label={tr("Tên cuộc trò chuyện", "Conversation title")}
        maxLength={MAX_CONVERSATION_TITLE_LENGTH}
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
        data-autofocus
      />
      <Button
        loading={busy}
        disabled={!draft.trim()}
        onClick={() => onSubmit(draft.trim())}
      >
        {tr("Lưu tên", "Save title")}
      </Button>
    </Stack>
  );
}
