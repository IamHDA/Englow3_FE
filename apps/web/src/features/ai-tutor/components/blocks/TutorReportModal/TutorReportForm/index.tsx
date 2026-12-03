"use client";

import { Button, Select, Stack, Text, Textarea } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  TUTOR_REPORT_REASONS,
  TutorReportReason,
} from "../../../../constants/tutorReportReasons";

const MAX_NOTE_LENGTH = 800;

type TutorReportFormProps = {
  busy: boolean;
  onSubmit: (reason: TutorReportReason, note: string) => void;
};

/** A reason (always one chosen) and an optional note. */
export function TutorReportForm({ busy, onSubmit }: TutorReportFormProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [reason, setReason] = useState<TutorReportReason>(
    TutorReportReason.INCORRECT,
  );
  const [note, setNote] = useState("");
  return (
    <Stack>
      <Select
        label={tr("Lý do", "Reason")}
        allowDeselect={false}
        value={reason}
        onChange={(value) => {
          const chosen = TUTOR_REPORT_REASONS.find(
            (option) => option.value === value,
          );
          if (chosen) setReason(chosen.value);
        }}
        data={TUTOR_REPORT_REASONS.map((option) => ({
          value: option.value,
          label: tr(option.label.vi, option.label.en),
        }))}
      />
      <Textarea
        label={tr("Ghi chú (không bắt buộc)", "Note (optional)")}
        maxLength={MAX_NOTE_LENGTH}
        value={note}
        onChange={(event) => setNote(event.currentTarget.value)}
      />
      <Text size="xs" c="dimmed">
        {tr(
          "Người phụ trách sẽ xem câu trả lời và phần ngữ cảnh cần thiết để xử lý báo cáo.",
          "A reviewer will see this reply and the context needed to investigate.",
        )}
      </Text>
      <Button
        loading={busy}
        leftSection={<IconCheck size={16} />}
        onClick={() => onSubmit(reason, note)}
      >
        {tr("Gửi báo cáo", "Send report")}
      </Button>
    </Stack>
  );
}
