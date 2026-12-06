"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  Alert,
  Button,
  CloseButton,
  Modal,
  Stack,
  Text,
  VisuallyHidden,
} from "@mantine/core";
import type { ReactNode } from "react";

import { useAccountProfile, type AccountProfile } from "@/features/account";
import { CertificateTargetStep } from "@/features/onboarding/components/blocks/CertificateTargetStep";
import { CurrentLevelStep } from "@/features/onboarding/components/blocks/CurrentLevelStep";
import { LearningGoalStep } from "@/features/onboarding/components/blocks/LearningGoalStep";
import { LearningPurposeStep } from "@/features/onboarding/components/blocks/LearningPurposeStep";
import { LearningPurposeStepSkeleton } from "@/features/onboarding/components/blocks/LearningPurposeStep/LearningPurposeStepSkeleton";
import { TargetSkillsStep } from "@/features/onboarding/components/blocks/TargetSkillsStep";
import { useOnboarding } from "@/features/onboarding/hooks/useOnboarding";
import { useOnboardingActions } from "@/features/onboarding/hooks/useOnboardingActions";
import { OnboardingStep, TargetCertificate } from "@/lib/graphql/generated";
// Import thẳng từ "hooks" chứ không qua barrel: barrel cố ý không re-export
// hooks để Server Component không kéo theo "@apollo/client/react".
import { useLearningPurposesQuery } from "@/lib/graphql/generated/hooks";

import classes from "./OnboardingDialog.module.css";
import type { PurposeSelection } from "@/features/onboarding/purposeSelection";

type StepActions = ReturnType<typeof useOnboardingActions>;
type OnboardingState = NonNullable<AccountProfile>["onboardingState"];

/**
 * `targetCertificateType` về từ BFF là String (backend trả enum của miền user,
 * trùng giá trị nhưng không cùng enum GraphQL với chứng chỉ của đề thi). So
 * khớp với enum sinh ra thay vì ép kiểu, để một giá trị lạ thành "chưa chọn"
 * chứ không thành lựa chọn sai.
 */
function toTargetCertificate(value: string | null): TargetCertificate | null {
  return (
    Object.values(TargetCertificate).find((item) => item === value) ?? null
  );
}

/**
 * Bước nào đã có giao diện dựng xong. `OnboardingProvider` đã lọc bằng
 * `hasOnboardingStepUi` trước khi cho `opened` bật, nên tới đây `step` chắc
 * chắn khớp một case có giao diện thật - `switch` vẫn vét cạn để không quên
 * khi thêm bước mới.
 */
function renderOnboardingStep(
  step: OnboardingStep,
  state: OnboardingState,
  actions: StepActions,
): ReactNode | undefined {
  const { pending, errorMessage } = actions;

  switch (step) {
    case OnboardingStep.LEARNING_PURPOSES:
      return (
        <LearningPurposeStepContent
          pending={pending}
          errorMessage={errorMessage}
          onContinue={actions.submitLearningPurposes}
        />
      );
    case OnboardingStep.CERTIFICATE_TARGET:
      return (
        <CertificateTargetStep
          initialCertificate={toTargetCertificate(
            state?.targetCertificateType ?? null,
          )}
          pending={pending}
          errorMessage={errorMessage}
          onContinue={actions.submitCertificateTarget}
        />
      );
    case OnboardingStep.CURRENT_LEVEL:
      return (
        <CurrentLevelStep
          initialLevel={state?.currentLevel ?? null}
          pending={pending}
          errorMessage={errorMessage}
          onContinue={actions.submitCurrentLevel}
          startingTest={actions.startingTest}
          onTakePlacementTest={actions.startPlacementTest}
          certificateLearner={state?.certificateLearner ?? false}
          onTakeLevelCheck={actions.startLevelCheck}
          ieltsLearner={
            toTargetCertificate(state?.targetCertificateType ?? null) ===
            TargetCertificate.IELTS
          }
          onTakeIeltsMock={actions.startIeltsMock}
        />
      );
    case OnboardingStep.LEARNING_GOAL:
      return (
        <LearningGoalStep
          certificateLearner={state?.certificateLearner ?? false}
          initialCertificate={toTargetCertificate(
            state?.targetCertificateType ?? null,
          )}
          initialTargetScore={state?.targetScore ?? null}
          initialTargetDate={state?.targetDate ?? null}
          currentLevel={state?.currentLevel ?? null}
          initialTargetLevel={state?.targetLevel ?? null}
          initialDailyMinutes={state?.dailyStudyMinutes ?? null}
          pending={pending}
          errorMessage={errorMessage}
          onContinue={actions.submitLearningGoal}
        />
      );
    case OnboardingStep.TARGET_SKILLS:
      return (
        <TargetSkillsStep
          initialSkills={state?.targetSkills ?? []}
          pending={pending}
          errorMessage={errorMessage}
          onFinish={actions.submitTargetSkills}
        />
      );
    case OnboardingStep.COMPLETED:
      return undefined;
  }
}

type LearningPurposeStepContentProps = {
  pending: boolean;
  errorMessage: string | null;
  onContinue: (selection: PurposeSelection) => void;
};

function LearningPurposeStepContent({
  pending,
  errorMessage,
  onContinue,
}: LearningPurposeStepContentProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const { data, loading, error, refetch } = useLearningPurposesQuery();

  if (loading) {
    return <LearningPurposeStepSkeleton />;
  }

  if (error) {
    return (
      <Stack gap={16}>
        <Alert
          color="warn"
          title={tr(
            "Không tải được mục đích học",
            "Could not load the learning goals",
          )}
        >
          <Text size="sm">
            {tr(
              "Kiểm tra lại kết nối rồi thử lần nữa. Bạn có thể để sau và thiết lập lại từ đầu.",
              "Check the connection and try again. You can also come back to this later.",
            )}
          </Text>
        </Alert>
        <Button variant="default" onClick={() => refetch()}>
          {tr("Thử lại", "Try again")}
        </Button>
      </Stack>
    );
  }

  const purposes = data?.learningPurposes ?? [];

  if (purposes.length === 0) {
    return (
      <Alert
        color="ink"
        title={tr("Chưa có mục đích học nào", "No learning goals yet")}
      >
        <Text size="sm">
          {tr(
            "Danh sách đang trống. Vui lòng quay lại sau ít phút.",
            "The list is empty. Please come back in a few minutes.",
          )}
        </Text>
      </Alert>
    );
  }

  return (
    <LearningPurposeStep
      purposes={purposes}
      pending={pending}
      errorMessage={errorMessage}
      onContinue={onContinue}
    />
  );
}

/**
 * Popup onboarding. Điều kiện mở/đóng do `OnboardingProvider` quyết định -
 * dialog chỉ đọc và dựng đúng bước hiện tại. Chỉ được tải khi mở lần đầu, qua
 * `OnboardingGate`.
 *
 * Dialog là nơi duy nhất gọi mutation của onboarding: các bước là block, nhận
 * props và gọi callback chứ không tự đi lấy hay ghi dữ liệu.
 */
export function OnboardingDialog() {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const { profile } = useAccountProfile();
  const { opened, close, step } = useOnboarding();
  const actions = useOnboardingActions();

  const stepContent =
    opened && profile != null && step != null
      ? renderOnboardingStep(step, profile.onboardingState, actions)
      : undefined;

  return (
    <Modal
      opened={opened}
      onClose={close}
      size={720}
      radius={20}
      centered
      padding={40}
      withCloseButton={false}
      overlayProps={{ color: "#0F172A", backgroundOpacity: 0.5 }}
      title={
        <VisuallyHidden>
          {tr("Thiết lập lộ trình học", "Set up your learning path")}
        </VisuallyHidden>
      }
      classNames={{ header: classes.header, content: classes.content }}
    >
      <CloseButton
        onClick={close}
        aria-label={tr("Đóng", "Close")}
        radius={10}
        size={36}
        className={classes.closeButton}
      />
      {stepContent}
    </Modal>
  );
}
