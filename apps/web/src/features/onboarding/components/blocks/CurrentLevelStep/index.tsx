"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { Alert, Box, Button, SimpleGrid, Text } from "@mantine/core";
import { useState } from "react";

import {
  CEFR_LEVEL_CHOICES,
  CURRENT_LEVEL_COPY,
} from "@/features/onboarding/constants/onboardingSteps";

import { OnboardingChoiceTile } from "../../parts/OnboardingChoiceTile";
import { OnboardingStepFooter } from "../../parts/OnboardingStepFooter";
import { OnboardingStepShell } from "../../parts/OnboardingStepShell";

import { OnboardingStep } from "@/lib/graphql/generated";
import type { CefrLevel } from "@/lib/graphql/generated";

type CurrentLevelStepProps = {
  initialLevel: CefrLevel | null;
  pending: boolean;
  /** A placement test, level check or IELTS mock test is being opened. */
  startingTest?: boolean;
  errorMessage: string | null;
  onContinue: (level: CefrLevel) => void;
  /** Mở bài kiểm tra xếp trình độ thay vì tự khai. */
  onTakePlacementTest: () => void;
  /**
   * Người không thi chứng chỉ đo bằng bài đo trình độ ba phần (từ vựng và ngữ
   * pháp, nghe, nói) thay cho bài xếp lớp của chứng chỉ.
   */
  certificateLearner?: boolean;
  onTakeLevelCheck?: () => void;
  /**
   * Người học IELTS xếp trình độ bằng một đề thi thử IELTS bốn kỹ năng: band
   * tạm từ Listening và Reading đủ để đi tiếp onboarding, Writing và Speaking
   * chấm sau.
   */
  ieltsLearner?: boolean;
  onTakeIeltsMock?: () => void;
};

/**
 * "Tôi chưa biết" không gửi mức null lên backend - backend từ chối mức null.
 * Nó mở bài kiểm tra xếp trình độ, và chính điểm của bài đó ghi mức cho người
 * học rồi đẩy onboarding sang bước kế.
 */
export function CurrentLevelStep({
  initialLevel,
  pending,
  startingTest = false,
  errorMessage,
  onContinue,
  onTakePlacementTest,
  certificateLearner = true,
  onTakeLevelCheck,
  ieltsLearner = false,
  onTakeIeltsMock,
}: CurrentLevelStepProps) {
  const ieltsMock =
    certificateLearner && ieltsLearner && onTakeIeltsMock != null;
  const levelCheck = !certificateLearner && onTakeLevelCheck != null;
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const copy = isVi ? CURRENT_LEVEL_COPY.vi : CURRENT_LEVEL_COPY.en;
  const [selected, setSelected] = useState<CefrLevel | null>(initialLevel);

  return (
    <OnboardingStepShell
      step={OnboardingStep.CURRENT_LEVEL}
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <OnboardingStepFooter
          pending={pending && !startingTest}
          errorMessage={errorMessage}
          disabled={selected === null || startingTest}
          onContinue={() => selected && onContinue(selected)}
        />
      }
    >
      <Alert
        color="teal"
        radius="md"
        mb="lg"
        title={tr("Chưa rõ trình độ của mình?", "Not sure of your level?")}
      >
        <Text size="sm" mb="sm">
          {ieltsMock
            ? tr(
                "Làm đề thi thử IELTS: 4 kỹ năng Listening, Reading, Writing và Speaking, làm từng phần qua nhiều lượt trong thời hạn nộp bài. Xong Listening và Reading là có band tạm và bạn đi tiếp được; Writing và Speaking chấm xong sẽ có band chính thức. Bạn cũng có thể tự chọn mức bên dưới.",
                "Take an IELTS mock test: four skills (Listening, Reading, Writing and Speaking), sat one section at a time over several sittings within the submission window. Listening and Reading give a provisional band and let you carry on; the final band follows once Writing and Speaking are marked. Or choose a level below yourself.",
              )
            : levelCheck
              ? tr(
                  "Làm bài đo trình độ gồm từ vựng và ngữ pháp, nghe, và phần nói (bạn chọn có làm hay không trước khi bắt đầu). Hệ thống ghép các phần thành trình độ của bạn. Bạn cũng có thể tự chọn mức bên dưới.",
                  "Take the level test: vocabulary and grammar, listening, and a speaking part you choose to do or skip before you start. The parts combine into your level. Or choose a level below yourself.",
                )
              : tr(
                  "Làm bài kiểm tra đầu vào để hệ thống ghi nhận trình độ từ kết quả. Bạn cũng có thể tự chọn mức bên dưới.",
                  "Take the placement test to set your level from the result, or choose a level below yourself.",
                )}
        </Text>
        <Button
          color="teal"
          onClick={
            ieltsMock
              ? onTakeIeltsMock
              : levelCheck
                ? onTakeLevelCheck
                : onTakePlacementTest
          }
          loading={startingTest}
          disabled={pending}
        >
          {ieltsMock
            ? tr("Làm đề thi thử IELTS", "Take an IELTS mock test")
            : levelCheck
              ? tr("Làm bài đo trình độ", "Take the level test")
              : tr("Làm bài kiểm tra đầu vào", "Take the placement test")}
        </Button>
      </Alert>
      <Box
        role="group"
        aria-label={tr("Trình độ tiếng Anh hiện tại", "Current English level")}
      >
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={20}>
          {CEFR_LEVEL_CHOICES.map((choice) => (
            <OnboardingChoiceTile
              key={choice.level}
              label={isVi ? choice.label.vi : choice.label.en}
              description={isVi ? choice.description.vi : choice.description.en}
              selected={selected === choice.level}
              disabled={pending}
              onSelect={() => setSelected(choice.level)}
            />
          ))}
        </SimpleGrid>
      </Box>
    </OnboardingStepShell>
  );
}
