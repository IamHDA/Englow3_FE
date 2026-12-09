"use client";

import { Button, Stack, Textarea } from "@mantine/core";
import { useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

const MAX_REASON_LENGTH = 2000;

type TutorDecisionFormProps = {
  busy: boolean;
  onSubmit: (note: string) => void;
};

/** The reason being written. Confirming needs something other than blanks. */
export function TutorDecisionForm({ busy, onSubmit }: TutorDecisionFormProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [note, setNote] = useState("");
  return (
    <Stack>
      <Textarea
        label={tr("Lý do", "Reason")}
        value={note}
        onChange={(event) => setNote(event.currentTarget.value)}
        maxLength={MAX_REASON_LENGTH}
      />
      <Button
        loading={busy}
        disabled={!note.trim()}
        onClick={() => onSubmit(note)}
      >
        {tr("Xác nhận", "Confirm")}
      </Button>
    </Stack>
  );
}
