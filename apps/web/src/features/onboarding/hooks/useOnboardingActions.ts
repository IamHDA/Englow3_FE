"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

import { useAccountProfile } from "@/features/account";
import { useOnboarding } from "@/features/onboarding/hooks/useOnboarding";
import {
  ONBOARDING_ERROR_MESSAGES,
  NO_IELTS_PLACEMENT,
  ONBOARDING_GENERIC_ERROR,
} from "@/features/onboarding/constants/onboardingSteps";
// Import thẳng từ "hooks" chứ không qua barrel: barrel cố ý không re-export
// hooks để Server Component không kéo theo "@apollo/client/react".
import {
  useCompleteOnboardingMutation,
  useSelectLearningPurposesMutation,
  useSelectTargetSkillsMutation,
  useSetCertificateTargetMutation,
  useSetCurrentLevelMutation,
  useSetLearningGoalMutation,
  usePlacementExamLazyQuery,
  usePlacementIeltsPapersLazyQuery,
  useStartExamAttemptMutation,
  useCreateRoadmapMutation,
} from "@/lib/graphql/generated/hooks";
import { notifications } from "@mantine/notifications";

import { ExamAttemptMode, OnboardingStep } from "@/lib/graphql/generated";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";

import { LEVEL_CHECK_START_HREF } from "@/shared/constants/levelCheck";
import { pickIeltsMockPaper } from "../ieltsMockPaper";
import type {
  CefrLevel,
  LearningGoalInput,
  LearningSkill,
  OnboardingStateFieldsFragment,
  TargetCertificate,
} from "@/lib/graphql/generated";
import type { PurposeSelection } from "@/features/onboarding/purposeSelection";

/**
 * Mã miền BFF gửi kèm ở `extensions.backendCode`. Thông báo gốc của Spring đã
 * bị chặn lại từ BFF nên đây là thứ duy nhất đủ ổn định để bắt lỗi theo trường
 * hợp cụ thể. Trước đây hàm này đọc `error.graphQLErrors` - Apollo Client 4 đã
 * bỏ thuộc tính đó, nên mọi lỗi đều rơi về câu chung chung.
 */
function messageForError(error: unknown, isVi: boolean): string {
  const backendCode = backendCodeOf(error);
  const words =
    backendCode === null
      ? ONBOARDING_GENERIC_ERROR
      : (ONBOARDING_ERROR_MESSAGES[backendCode] ?? ONBOARDING_GENERIC_ERROR);
  return isVi ? words.vi : words.en;
}

/**
 * Sáu hành động ghi của onboarding, gom về một chỗ cho `OnboardingDialog` phát
 * xuống từng bước.
 *
 * Bước kế tiếp do backend quyết định (người luyện chứng chỉ đi qua
 * CERTIFICATE_TARGET, người khác nhảy thẳng tới CURRENT_LEVEL) và nằm ngay
 * trong kết quả mutation. Ghi thẳng kết quả đó vào hồ sơ thay vì đọc lại
 * `CurrentUser`: đọc lại tốn thêm hai lượt tới backend mỗi bước, và đó là lý do
 * chuyển bước từng chậm.
 */
export function useOnboardingActions() {
  const { applyOnboardingState } = useAccountProfile();
  const { close, editing, advanceEdit } = useOnboarding();
  const router = useRouter();
  const { isVi } = useLanguage();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [selectPurposes, purposesState] = useSelectLearningPurposesMutation();
  const [setCertificate, certificateState] = useSetCertificateTargetMutation();
  const [setLevel, levelState] = useSetCurrentLevelMutation();
  const [setGoal, goalState] = useSetLearningGoalMutation();
  const [selectSkills, skillsState] = useSelectTargetSkillsMutation();
  const [complete, completeState] = useCompleteOnboardingMutation();
  const [loadPlacementExam, placementState] = usePlacementExamLazyQuery();
  const [loadIeltsPapers, ieltsPapersState] = usePlacementIeltsPapersLazyQuery({
    fetchPolicy: "network-only",
  });
  const [startExamAttempt, examStartState] = useStartExamAttemptMutation();
  const [createRoadmap] = useCreateRoadmapMutation();

  /**
   * Leaving onboarding for a test page. The popup stays open, its button
   * spinning, until the next page is ready - closing it first left the learner
   * looking at the old page with nothing happening while the route loaded.
   * Closing inside the same transition commits it together with the new page.
   */
  const [navigating, startNavigation] = useTransition();
  const leaveFor = useCallback(
    (href: string) =>
      startNavigation(() => {
        router.push(href);
        close();
      }),
    [router, close],
  );

  const pending =
    purposesState.loading ||
    certificateState.loading ||
    levelState.loading ||
    goalState.loading ||
    skillsState.loading ||
    completeState.loading ||
    placementState.loading ||
    ieltsPapersState.loading ||
    examStartState.loading ||
    navigating;
  /** One of the "take a test instead" buttons is on its way. */
  const startingTest =
    placementState.loading ||
    ieltsPapersState.loading ||
    examStartState.loading ||
    navigating;

  /**
   * Chạy mutation rồi ghi trạng thái mới vào hồ sơ. Lỗi được giữ lại thành lời
   * tiếng Việt chứ không ném tiếp - popup onboarding không có nơi nào bắt được.
   */
  const run = useCallback(
    async (
      mutate: () => Promise<OnboardingStateFieldsFragment | null | undefined>,
      /** Where an edit of finished goals goes next; null when this was the last step. */
      nextWhenEditing: (
        state: OnboardingStateFieldsFragment,
      ) => OnboardingStep | null,
    ) => {
      setErrorMessage(null);
      let state: OnboardingStateFieldsFragment | null | undefined;
      try {
        state = await mutate();
      } catch (error) {
        setErrorMessage(messageForError(error, isVi));
        return;
      }
      if (!state) return;
      applyOnboardingState(state);
      if (editing) {
        const next = nextWhenEditing(state);
        advanceEdit(next);
        if (next === null)
          notifications.show({
            color: "teal",
            message: isVi
              ? "Đã cập nhật mục tiêu học."
              : "Your learning goals are updated.",
          });
      }
    },
    [applyOnboardingState, isVi, editing, advanceEdit],
  );

  const startPlacementTest = useCallback(async () => {
    setErrorMessage(null);
    try {
      const { data, error } = await loadPlacementExam();

      if (error || !data) {
        setErrorMessage(messageForError(error, isVi));
        return;
      }

      leaveFor(`/exams/${data.placementExam.id}`);
    } catch (error) {
      setErrorMessage(messageForError(error, isVi));
    }
  }, [loadPlacementExam, leaveFor, isVi]);

  return {
    pending,
    startingTest,
    errorMessage,
    submitLearningPurposes: useCallback(
      (selection: PurposeSelection) =>
        run(
          async () => {
            const { data } = await selectPurposes({
              variables: selection,
            });
            return data?.selectLearningPurposes;
          },
          (state) =>
            // The same branch the backend takes for a learner still onboarding.
            state.certificateLearner
              ? OnboardingStep.CERTIFICATE_TARGET
              : OnboardingStep.CURRENT_LEVEL,
        ),
      [run, selectPurposes],
    ),
    submitCertificateTarget: useCallback(
      (certificateType: TargetCertificate) =>
        run(
          async () => {
            const { data } = await setCertificate({
              variables: { certificateType },
            });
            return data?.setCertificateTarget;
          },
          () => OnboardingStep.CURRENT_LEVEL,
        ),
      [run, setCertificate],
    ),
    submitCurrentLevel: useCallback(
      (level: CefrLevel) =>
        run(
          async () => {
            const { data } = await setLevel({ variables: { level } });
            return data?.setCurrentLevel;
          },
          () => OnboardingStep.LEARNING_GOAL,
        ),
      [run, setLevel],
    ),
    submitLearningGoal: useCallback(
      (input: LearningGoalInput) =>
        run(
          async () => {
            const { data } = await setGoal({ variables: { input } });
            return data?.setLearningGoal;
          },
          () => OnboardingStep.TARGET_SKILLS,
        ),
      [run, setGoal],
    ),
    /**
     * Bước cuối gọi hai endpoint: backend ghi kỹ năng nhưng cố ý không đẩy
     * bước, `complete` mới là thứ chuyển sang COMPLETED.
     */
    /**
     * Bài kiểm tra đầu xếp trình độ chạy trên đúng luồng thi bình thường, nên ở
     * đây chỉ cần hỏi backend đề nào rồi điều hướng tới đó. Điểm chấm xong sẽ tự
     * ghi trình độ và đẩy onboarding sang bước kế - không cần quay lại popup.
     */
    startPlacementTest,
    /**
     * An IELTS learner's level comes from an IELTS mock test (D-EXAM-1): one
     * four-section paper sat section by section. Once Listening and Reading
     * are scored the provisional band is recorded and the backend moves
     * onboarding on; Writing and Speaking follow within the submission window.
     * The paper is one the learner has not sat, else the newest, and a FULL
     * attempt opens on the section sitting screen. With no IELTS paper
     * published yet, the general placement test stands in, so the step never
     * leads nowhere.
     */
    startIeltsMock: useCallback(async () => {
      setErrorMessage(null);
      try {
        const { data, error } = await loadIeltsPapers();
        if (error) {
          setErrorMessage(messageForError(error, isVi));
          return;
        }
        const chosen = pickIeltsMockPaper(data?.exams.items ?? []);
        if (!chosen) {
          // No IELTS paper yet: the general placement test stands in, if there is one.
          const placement = await loadPlacementExam();
          if (placement.data) {
            leaveFor(`/exams/${placement.data.placementExam.id}`);
            return;
          }
          setErrorMessage(
            backendCodeOf(placement.error) === "PLACEMENT_EXAM_NOT_FOUND"
              ? isVi
                ? NO_IELTS_PLACEMENT.vi
                : NO_IELTS_PLACEMENT.en
              : messageForError(placement.error, isVi),
          );
          return;
        }
        const { data: started } = await startExamAttempt({
          variables: {
            examId: chosen.id,
            input: { mode: ExamAttemptMode.FULL },
          },
        });
        const attempt = started?.startExamAttempt;
        if (!attempt) return;
        // A paper with a submission window is sat section by section; the
        // paper's own page is the way in for anything else.
        leaveFor(
          attempt.deadlineAt
            ? `/exams/sections/${attempt.id}`
            : `/exams/${chosen.id}`,
        );
      } catch (error) {
        setErrorMessage(messageForError(error, isVi));
      }
    }, [loadIeltsPapers, loadPlacementExam, startExamAttempt, leaveFor, isVi]),
    submitTargetSkills: useCallback(
      (skills: LearningSkill[]) =>
        run(
          async () => {
            await selectSkills({ variables: { skills } });
            const { data } = await complete();
            // The roadmap is made by the system as soon as the goal is known. A
            // refusal here (no content yet, say) is not the learner's problem to
            // solve in onboarding; the roadmap page offers to try again.
            if (data?.completeOnboarding) {
              const state = data.completeOnboarding;
              const hasGoal = state.certificateLearner
                ? state.targetScore != null
                : state.targetLevel != null;
              if (hasGoal)
                void createRoadmap().catch(() => {
                  notifications.show({
                    color: "orange",
                    autoClose: false,
                    title: isVi
                      ? "Đã lưu mục tiêu, chưa tạo được lộ trình"
                      : "Goals saved; roadmap is not ready",
                    message: isVi
                      ? "Mở Học tập → Lộ trình để kiểm tra và thử lại. Bạn vẫn có thể tự luyện trong thư viện."
                      : "Open Study → Roadmap to check and retry. You can keep practising in the library.",
                  });
                });
            }
            return data?.completeOnboarding;
          },
          () => null,
        ),
      [run, selectSkills, complete, createRoadmap, isVi],
    ),
    /**
     * Người học không thi chứng chỉ đo trình độ bằng bài ba phần (từ vựng và
     * ngữ pháp, nghe, nói). Trang bài đo hỏi họ có làm phần Nói không rồi mở
     * lượt thi; khi chấm xong, backend ghi trình độ và đẩy onboarding sang
     * bước mục tiêu.
     */
    startLevelCheck: useCallback(
      () => leaveFor(LEVEL_CHECK_START_HREF),
      [leaveFor],
    ),
  };
}
