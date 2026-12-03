import { useState } from "react";

import { AppText, Chip, ChipRow, TextField } from "@/ui/components";

import {
  SUBMISSION_WINDOW_UNIT_SECONDS,
  unitForWindow,
  type SubmissionWindowUnit,
} from "./examSubmissionWindow";

const UNITS: [SubmissionWindowUnit, string][] = [
  ["days", "Ngày"],
  ["hours", "Giờ"],
];

/**
 * How long a learner has, from starting, to hand in every section of a paper
 * with Writing or Speaking. Typed in days or hours, stored in seconds. As the
 * web's SubmissionWindowInput.
 */
export function SubmissionWindowField({
  seconds,
  required,
  disabled,
  error,
  onChange,
}: {
  seconds: number | null | undefined;
  /** The paper has a Writing or Speaking section. */
  required: boolean;
  disabled?: boolean;
  error?: string;
  onChange: (seconds: number | null) => void;
}) {
  // 24 hours and 1 day are the same number of seconds, so the unit the author
  // picked cannot be read back from the value: it is remembered here.
  const [unit, setUnit] = useState<SubmissionWindowUnit>(() =>
    unitForWindow(seconds),
  );
  const perUnit = SUBMISSION_WINDOW_UNIT_SECONDS[unit];
  return (
    <>
      <TextField
        label={required ? "Thời hạn nộp bài *" : "Thời hạn nộp bài (tùy chọn)"}
        hint={
          required
            ? "Bắt buộc với đề có Writing/Speaking: thời gian từ lúc bắt đầu để nộp mọi phần. Đề IELTS thi thử thường 7 ngày."
            : "Để trống nếu đề làm trong một lần."
        }
        value={seconds ? String(Math.round(seconds / perUnit)) : ""}
        keyboardType="number-pad"
        editable={!disabled}
        error={error}
        onChangeText={(text) => {
          const digits = text.replace(/\D/g, "");
          onChange(digits ? Number(digits) * perUnit : null);
        }}
      />
      <AppText variant="label">Đơn vị</AppText>
      <ChipRow>
        {UNITS.map(([value, label]) => (
          <Chip
            key={value}
            label={label}
            selected={unit === value}
            onPress={() => {
              if (disabled || unit === value) return;
              setUnit(value);
              // Keep the same length of time, rounded to the new unit.
              if (seconds) {
                const each = SUBMISSION_WINDOW_UNIT_SECONDS[value];
                onChange(Math.max(1, Math.round(seconds / each)) * each);
              }
            }}
          />
        ))}
      </ChipRow>
    </>
  );
}
