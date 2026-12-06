"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { Box, SimpleGrid, Stack, Text } from "@mantine/core";
import { useState } from "react";

import { LEARNING_PURPOSE_COPY } from "@/features/onboarding/constants/onboardingSteps";
import {
  purposeSelection,
  type PurposeSelection,
} from "@/features/onboarding/purposeSelection";

import { OnboardingChoiceTile } from "../../parts/OnboardingChoiceTile";
import { OnboardingStepShell } from "../../parts/OnboardingStepShell";
import { OnboardingStepFooter } from "../../parts/OnboardingStepFooter";

import { OnboardingStep } from "@/lib/graphql/generated";
import type { LearningPurposesQuery } from "@/lib/graphql/generated/hooks";

/** Một mục đích học như BFF trả về - lấy thẳng hình dạng codegen sinh. */
type LearningPurpose = LearningPurposesQuery["learningPurposes"][number];

type LearningPurposeStepProps = {
  purposes: LearningPurpose[];
  pending: boolean;
  errorMessage: string | null;
  onContinue: (selection: PurposeSelection) => void;
};

export function LearningPurposeStep({
  purposes,
  pending,
  errorMessage,
  onContinue,
}: LearningPurposeStepProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const copy = isVi ? LEARNING_PURPOSE_COPY.vi : LEARNING_PURPOSE_COPY.en;
  // Backend lưu `learningPurposeIds` là mảng nên chọn được nhiều. State cục bộ
  // của bước này, không đưa lên global.
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [primaryId, setPrimaryId] = useState<number | null>(null);

  const chosen = purposes.filter((purpose) => selectedIds.includes(purpose.id));
  const selection = purposeSelection(selectedIds, primaryId);

  function togglePurpose(id: number) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selected) => selected !== id)
        : [...current, id],
    );
  }

  return (
    <OnboardingStepShell
      step={OnboardingStep.LEARNING_PURPOSES}
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <OnboardingStepFooter
          pending={pending}
          errorMessage={errorMessage}
          disabled={selection === null}
          onContinue={() => selection && onContinue(selection)}
        />
      }
    >
      <Stack gap={28}>
        <Box
          role="group"
          aria-label={tr(
            "Mục đích học tiếng Anh",
            "Why you are learning English",
          )}
        >
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={20}>
            {purposes.map((purpose) => (
              <OnboardingChoiceTile
                key={purpose.id}
                label={purpose.displayName}
                selected={selectedIds.includes(purpose.id)}
                disabled={pending}
                onSelect={() => togglePurpose(purpose.id)}
              />
            ))}
          </SimpleGrid>
        </Box>

        {chosen.length > 1 && (
          <Stack gap={12}>
            <Text fw={600}>
              {tr("Mục đích nào quan trọng nhất?", "Which goal matters most?")}
            </Text>
            <Text size="sm" c="dimmed">
              {tr(
                "Lộ trình và bài kiểm tra trình độ sẽ ưu tiên mục đích này.",
                "Your roadmap and level check put this goal first.",
              )}
            </Text>
            <SimpleGrid
              role="group"
              aria-label={tr("Mục đích chính", "Main goal")}
              cols={{ base: 1, sm: 2 }}
              spacing={12}
            >
              {chosen.map((purpose) => (
                <OnboardingChoiceTile
                  key={purpose.id}
                  label={purpose.displayName}
                  selected={primaryId === purpose.id}
                  disabled={pending}
                  onSelect={() => setPrimaryId(purpose.id)}
                />
              ))}
            </SimpleGrid>
          </Stack>
        )}
      </Stack>
    </OnboardingStepShell>
  );
}
