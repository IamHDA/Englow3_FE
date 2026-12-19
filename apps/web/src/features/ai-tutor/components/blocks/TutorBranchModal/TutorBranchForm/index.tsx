"use client";

import { Alert, Button, Stack, Text, Textarea } from "@mantine/core";
import { useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { MAX_MESSAGE_LENGTH } from "../../../../constants/tutorChat";

type TutorBranchFormProps = {
  text: string;
  busy: boolean;
  disabled: boolean;
  error: string | null;
  onSubmit: (text: string) => void;
};

/** The question being edited. Asking needs something other than blanks. */
export function TutorBranchForm({
  text,
  busy,
  disabled,
  error,
  onSubmit,
}: TutorBranchFormProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [draft, setDraft] = useState(text);
  return (
    <Stack>
      <Text size="sm">
        {tr(
          "Giữ nguyên cuộc trò chuyện gốc và mang theo tối đa 10 tin nhắn trước câu hỏi này. Một lượt AI mới sẽ được dùng.",
          "Your original conversation is preserved. Up to ten earlier messages are copied into a new conversation. Uses one AI request.",
        )}
      </Text>
      <Textarea
        label={tr("Câu hỏi đã sửa", "Edited question")}
        value={draft}
        maxLength={MAX_MESSAGE_LENGTH}
        onChange={(event) => setDraft(event.currentTarget.value)}
        autosize
        minRows={3}
      />
      {error && <Alert color="orange">{error}</Alert>}
      <Button
        loading={busy}
        disabled={!draft.trim() || disabled}
        onClick={() => onSubmit(draft)}
      >
        {tr("Tạo nhánh và hỏi Tutor", "Create branch and ask Tutor")}
      </Button>
    </Stack>
  );
}
