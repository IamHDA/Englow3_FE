"use client";
import { Group, NumberInput, Select } from "@mantine/core";
import { useState } from "react";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  SUBMISSION_WINDOW_UNIT_SECONDS,
  unitForWindow,
  type SubmissionWindowUnit,
} from "../../../constants/examSubmissionWindow";

/**
 * How long a learner has, from starting, to hand in every section of a paper
 * with Writing or Speaking. Typed in days or hours, stored in seconds.
 */
export function SubmissionWindowInput({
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
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  // 24 hours and 1 day are the same number of seconds, so the unit the author
  // picked cannot be read back from the value: it is remembered here.
  const [unit, setUnit] = useState<SubmissionWindowUnit>(() =>
    unitForWindow(seconds),
  );
  const perUnit = SUBMISSION_WINDOW_UNIT_SECONDS[unit];
  return (
    <Group align="flex-start" grow preventGrowOverflow={false} wrap="nowrap">
      <NumberInput
        label={t("Thời hạn nộp bài", "Submission window")}
        description={
          required
            ? t(
                "Bắt buộc với đề có Writing/Speaking: thời gian từ lúc bắt đầu để nộp mọi phần. Đề IELTS thi thử thường 7 ngày.",
                "Required for papers with Writing/Speaking: how long a learner has from starting to hand in every section. An IELTS mock is usually 7 days.",
              )
            : t(
                "Tùy chọn. Để trống nếu đề làm trong một lần.",
                "Optional. Leave empty for a single sitting.",
              )
        }
        required={required}
        min={1}
        allowDecimal={false}
        value={seconds ? Math.round(seconds / perUnit) : ""}
        disabled={disabled}
        error={error}
        onChange={(v) => onChange(v === "" ? null : Number(v) * perUnit)}
      />
      <Select
        label={t("Đơn vị", "Unit")}
        data={[
          { value: "days", label: t("ngày", "days") },
          { value: "hours", label: t("giờ", "hours") },
        ]}
        allowDeselect={false}
        value={unit}
        disabled={disabled}
        onChange={(next) => {
          if (!next) return;
          const nextUnit = next as SubmissionWindowUnit;
          setUnit(nextUnit);
          // Keep the same length of time, rounded to the new unit.
          if (seconds)
            onChange(
              Math.max(
                1,
                Math.round(seconds / SUBMISSION_WINDOW_UNIT_SECONDS[nextUnit]),
              ) * SUBMISSION_WINDOW_UNIT_SECONDS[nextUnit],
            );
        }}
      />
    </Group>
  );
}
