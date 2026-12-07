"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { Button, Stack, Text } from "@mantine/core";
import { ArrowRight } from "lucide-react";

type OnboardingStepFooterProps = {
  /** Đang gọi backend - khoá nút và đổi nhãn, không phải trường hợp dùng skeleton. */
  pending: boolean;
  errorMessage: string | null;
  /** Chưa chọn đủ để đi tiếp. Tách khỏi `pending` để hai lý do không lẫn nhau. */
  disabled?: boolean;
  label?: string;
  onContinue: () => void;
};

/** Hàng nút cuối mỗi bước onboarding: lỗi lần gửi trước, rồi nút đi tiếp. */
export function OnboardingStepFooter({
  pending,
  errorMessage,
  disabled,
  label,
  onContinue,
}: OnboardingStepFooterProps) {
  const { isVi } = useLanguage();
  return (
    <Stack gap={8} align="flex-end">
      {errorMessage && (
        <Text size="sm" c="warn.6" ta="right" role="alert">
          {errorMessage}
        </Text>
      )}
      <Button
        type="button"
        color="orange"
        radius={20}
        h={60}
        px={28}
        fz={18}
        fw={700}
        loading={pending}
        disabled={disabled}
        onClick={onContinue}
        rightSection={<ArrowRight aria-hidden="true" size={22} />}
      >
        {label ?? (isVi ? "Tiếp tục" : "Continue")}
      </Button>
    </Stack>
  );
}
