"use client";

import {
  CertificateType,
  ExamAttemptMode,
  ExamSortBy,
  ExamType,
  examMutations,
  examQueries,
  onboardingMutations,
  progressKeys,
  roadmapKeys,
  roadmapMutations,
  type CefrLevel,
  type LearningGoalVariables,
  type LearningSkill,
  type OnboardingState,
  type OnboardingStep,
  type TargetCertificate,
} from "@englow3/api";
import { requestErrorWords } from "@englow3/contracts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

import { useAccountProfile } from "@/features/account";
import { api } from "@/lib/api/client";
import { useOnboarding } from "@/features/onboarding/hooks/useOnboarding";
import {
  ONBOARDING_ERROR_MESSAGES,
  NO_IELTS_PLACEMENT,
  NO_PLACEMENT_EXAM,
  ONBOARDING_GENERIC_ERROR,
} from "@/features/onboarding/constants/onboardingSteps";
import { notifications } from "@mantine/notifications";

import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";

import { LEVEL_CHECK_START_HREF } from "@/shared/constants/levelCheck";
import { pickIeltsMockPaper } from "../ieltsMockPaper";
import type { PurposeSelection } from "@/features/onboarding/purposeSelection";

/**
 * The IELTS mock tests onboarding picks from: published four-section papers
 * (the catalogue lists no other IELTS paper), newest first.
 */
const IELTS_MOCK_PAPERS = {
  examType: ExamType.MOCK,
  certificateType: CertificateType.IELTS,
  sortBy: ExamSortBy.NEWEST,
  page: 0,
  size: 20,
} as const;

/** Chỉ request không có phản hồi mới bị nói là lỗi kết nối. */
function messageForError(error: unknown, isVi: boolean): string {
  const words = requestErrorWords(
    error,
    ONBOARDING_ERROR_MESSAGES,
    ONBOARDING_GENERIC_ERROR,
  );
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

  const { mutateAsync: selectPurposes, isPending: purposesPending } =
    useMutation(onboardingMutations.selectLearningPurposes(api));
  const { mutateAsync: setCertificate, isPending: certificatePending } =
    useMutation(onboardingMutations.setCertificateTarget(api));
  const { mutateAsync: setLevel, isPending: levelPending } = useMutation(
    onboardingMutations.setCurrentLevel(api),
  );
  const { mutateAsync: setGoal, isPending: goalPending } = useMutation(
    onboardingMutations.setLearningGoal(api),
  );
  const { mutateAsync: selectSkills, isPending: skillsPending } = useMutation(
    onboardingMutations.selectTargetSkills(api),
  );
  const { mutateAsync: complete, isPending: completePending } = useMutation(
    onboardingMutations.complete(api),
  );
  const client = useQueryClient();
  // One of the "take a test instead" reads is on its way. Their reads are made
  // one after the other, so one flag covers the whole of them.
  const [reading, setReading] = useState(false);
  const { mutateAsync: startExamAttempt, isPending: examStarting } =
    useMutation(examMutations.startAttempt(api));
  // The placement paper is kept once it has been read; a refusal is not, so
  // the next try asks again. The IELTS papers are read afresh every time,
  // since which of them the learner has sat changes.
  const readPlacementExam = useCallback(
    () =>
      client.fetchQuery({
        ...examQueries.placement(api),
        staleTime: Infinity,
      }),
    [client],
  );
  const readIeltsPapers = useCallback(
    () =>
      client.fetchQuery({
        ...examQueries.library(api, IELTS_MOCK_PAPERS),
        staleTime: 0,
      }),
    [client],
  );
  const { mutateAsync: createRoadmap } = useMutation({
    ...roadmapMutations.create(api),
    // A new goal replaces the old plan; screens must not keep showing it.
    onSettled: () =>
      Promise.all([
        client.invalidateQueries({ queryKey: roadmapKeys.current() }),
        client.invalidateQueries({ queryKey: progressKeys.dailyPath() }),
      ]),
  });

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
    purposesPending ||
    certificatePending ||
    levelPending ||
    goalPending ||
    skillsPending ||
    completePending ||
    reading ||
    examStarting ||
    navigating;
  /** One of the "take a test instead" buttons is on its way. */
  const startingTest = reading || examStarting || navigating;

  /**
   * Chạy mutation rồi ghi trạng thái mới vào hồ sơ. Lỗi được giữ lại thành lời
   * tiếng Việt chứ không ném tiếp - popup onboarding không có nơi nào bắt được.
   */
  const run = useCallback(
    async (
      mutate: () => Promise<OnboardingState>,
      /** Where an edit of finished goals goes next; null when this was the last step. */
      nextWhenEditing: (state: OnboardingState) => OnboardingStep | null,
    ) => {
      setErrorMessage(null);
      let state: OnboardingState;
      try {
        state = await mutate();
      } catch (error) {
        setErrorMessage(messageForError(error, isVi));
        return;
      }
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
    setReading(true);
    try {
      const placement = await readPlacementExam();
      leaveFor(`/exams/${placement.id}`);
    } catch (error) {
      setErrorMessage(
        backendCodeOf(error) === "NOT_FOUND"
          ? isVi
            ? NO_PLACEMENT_EXAM.vi
            : NO_PLACEMENT_EXAM.en
          : messageForError(error, isVi),
      );
    } finally {
      setReading(false);
    }
  }, [readPlacementExam, leaveFor, isVi]);

  return {
    pending,
    startingTest,
    errorMessage,
    submitLearningPurposes: useCallback(
      (selection: PurposeSelection) =>
        run(
          () => selectPurposes(selection),
          (state) =>
            // The same branch the backend takes for a learner still onboarding.
            state.certificateLearner ? "CERTIFICATE_TARGET" : "CURRENT_LEVEL",
        ),
      [run, selectPurposes],
    ),
    submitCertificateTarget: useCallback(
      (certificateType: TargetCertificate) =>
        run(
          () => setCertificate({ certificateType }),
          () => "CURRENT_LEVEL",
        ),
      [run, setCertificate],
    ),
    submitCurrentLevel: useCallback(
      (level: CefrLevel) =>
        run(
          () => setLevel({ level }),
          () => "LEARNING_GOAL",
        ),
      [run, setLevel],
    ),
    submitLearningGoal: useCallback(
      (input: LearningGoalVariables) =>
        run(
          () => setGoal(input),
          () => "TARGET_SKILLS",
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
      setReading(true);
      try {
        const papers = await readIeltsPapers();
        const chosen = pickIeltsMockPaper(papers.items);
        if (!chosen) {
          // No IELTS paper yet: the general placement test stands in, if there is one.
          try {
            const placement = await readPlacementExam();
            leaveFor(`/exams/${placement.id}`);
          } catch (failure) {
            setErrorMessage(
              backendCodeOf(failure) === "NOT_FOUND"
                ? isVi
                  ? NO_IELTS_PLACEMENT.vi
                  : NO_IELTS_PLACEMENT.en
                : messageForError(failure, isVi),
            );
          }
          return;
        }
        const attempt = await startExamAttempt({
          examId: chosen.id,
          input: { mode: ExamAttemptMode.FULL },
        });
        // A paper with a submission window is sat section by section; the
        // paper's own page is the way in for anything else.
        leaveFor(
          attempt.deadlineAt
            ? `/exams/sections/${attempt.id}`
            : `/exams/${chosen.id}`,
        );
      } catch (error) {
        setErrorMessage(messageForError(error, isVi));
      } finally {
        setReading(false);
      }
    }, [readIeltsPapers, readPlacementExam, startExamAttempt, leaveFor, isVi]),
    submitTargetSkills: useCallback(
      (skills: LearningSkill[]) =>
        run(
          async () => {
            await selectSkills({ skills });
            const state = await complete();
            // The roadmap is made by the system as soon as the goal is known. A
            // refusal here (no content yet, say) is not the learner's problem to
            // solve in onboarding; the roadmap page offers to try again.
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
            return state;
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
