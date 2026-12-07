"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useExamAutosave } from "../../../hooks/useExamAutosave";
import { useRouter } from "next/navigation";
import { Alert, Box, Card, Grid, Text } from "@mantine/core";

import { useAccountProfile } from "@/features/account";
import {
  ExamAttemptMode,
  ExamType,
  OpenAttemptChoice,
  examMutations,
  examQueries,
  type StartExamAttemptInput,
} from "@englow3/api";
import { api } from "@/lib/api/client";
import { backendCodeOf } from "@/shared/network/loadError";
import { FocusMode } from "@/shared/components/SiteHeader/FocusMode";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useExamTimer } from "../../../hooks/useExamTimer";
import { useExamAnswers } from "../../../hooks/useExamAnswers";
import { useExamNavigation } from "../../../hooks/useExamNavigation";
import { useLeaveWarning } from "../../../hooks/useLeaveWarning";
import { useServerResultPolling } from "../../../hooks/useServerResultPolling";
import {
  flattenPaper,
  partIndexOf,
  partsOf,
  questionScrollAnchorId,
  type ExamPartEntry,
} from "../../../examParts";
import {
  clearProgress,
  readProgress,
  restoreSitting,
  saveProgress,
} from "../../../examProgress";

import { ExamOverview } from "../../blocks/ExamOverview";
import { ExamOverviewSkeleton } from "../../blocks/ExamOverview/ExamOverviewSkeleton";
import { ExamSittingHeader } from "../../blocks/ExamSittingHeader";
import { PartSheet } from "../../blocks/PartSheet";
import { PartTabs } from "../../blocks/PartTabs";
import { QuestionPalette } from "../../blocks/QuestionPalette";
import { ScoredWithoutPaperNotice } from "../../blocks/ScoredWithoutPaperNotice";
import { SittingAlerts } from "../../blocks/SittingAlerts";
import { SubmitModal } from "../../blocks/SubmitModal";
import { SubmittingOverlay } from "../../blocks/SubmittingOverlay";
import { UnfinishedAttemptModal } from "../../blocks/UnfinishedAttemptModal";
import { useExamPresence } from "../../../hooks/useExamPresence";
import { ExamResultView } from "../../blocks/ExamResultView";

import type { ExamAttemptResult, ExamStartChoice } from "../../../types";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";
import {
  answerSlots,
  fromDraftAnswers,
  sanitizeExamAnswers,
  toAnswerInputs,
} from "../../../examAnswers";

interface ExamSittingViewProps {
  examId: string;
  /** Set when the daily path sent the learner to practise one part. */
  practicePartId?: string | null;
}

export function ExamSittingView({
  examId,
  practicePartId = null,
}: ExamSittingViewProps) {
  const router = useRouter();
  const client = useQueryClient();
  const [openingDraft, setOpeningDraft] = useState(false);
  const [draftLoadFailed, setDraftLoadFailed] = useState(false);
  const { t, isVi } = useLanguage();
  const { refresh: refreshProfile } = useAccountProfile();

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  // Không giới hạn giờ chỉ có ở bài luyện tập; khi đó không đếm ngược.
  const [untimed, setUntimed] = useState(false);
  const [practice, setPractice] = useState(false);
  // Lần bắt đầu bị chặn vì đề đang có một lượt khác còn dở - chờ người học chọn.
  const [blockedChoice, setBlockedChoice] = useState<ExamStartChoice | null>(
    null,
  );
  const lastChoice = useRef<ExamStartChoice>({ mode: "FULL" });
  const [result, setResult] = useState<ExamAttemptResult | null>(null);
  const pending = useRef(false);
  const [sendFailed, setSendFailed] = useState(false);
  // Mã lỗi của backend khi nộp không được - hiện ra để biết nộp hỏng vì sao, thay
  // vì một câu chung cho mọi nguyên nhân.
  const [submitCode, setSubmitCode] = useState<string | null>(null);
  // Máy chủ đã kết thúc lượt thi (bỏ dở quá thời gian ân hạn, hoặc đã chốt): chỉ còn lấy kết quả.
  const [ended, setEnded] = useState(false);
  const [savingAndSubmitting, setSavingAndSubmitting] = useState(false);

  // Bản tóm tắt đề cho màn giới thiệu - đọc được trước khi đồng hồ chạy.
  // Read once and kept for the visit, as the page has always read them: the
  // summary, the outline, and - once an attempt is open - its paper, which the
  // start below has already fetched and put in the cache.
  const {
    data: exam,
    isPending: detailLoading,
    error: detailError,
    refetch: refetchDetail,
  } = useQuery({
    ...examQueries.detail(api, examId),
    staleTime: Infinity,
  });

  const {
    mutateAsync: startAttempt,
    isPending: starting,
    error: startError,
    reset: resetStart,
  } = useMutation(examMutations.startAttempt(api));
  const {
    data: outline,
    isPending: outlineLoading,
    error: outlineError,
    refetch: refetchOutline,
  } = useQuery({
    ...examQueries.outline(api, examId),
    staleTime: Infinity,
  });
  const {
    mutateAsync: submitAttempt,
    isPending: submitting,
    error: submitError,
    reset: resetSubmit,
  } = useMutation(examMutations.submitAttempt(api));

  const {
    data: paper,
    isPending: paperLoading,
    error: paperError,
    refetch: refetchPaper,
  } = useQuery({
    ...examQueries.paper(api, attemptId ?? ""),
    enabled: attemptId !== null,
    staleTime: Infinity,
  });

  const paperQuestions = useMemo(() => answerSlots(paper), [paper]);
  const isPlacement = exam?.examType === ExamType.PLACEMENT;

  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  // Flatten questions list for sequential navigation
  const { flatQuestions, questionById, indexByQuestionId } = useMemo(
    () => flattenPaper(paper),
    [paper],
  );
  const parts = useMemo(() => partsOf(flatQuestions), [flatQuestions]);

  const {
    currentIndex,
    arrival,
    navigate,
    openPart,
    resetPosition,
    focusQuestion,
  } = useExamNavigation(indexByQuestionId);
  const {
    answers,
    flaggedIds,
    setAnswers,
    setFlaggedIds,
    handleSelectOption,
    handleChangeText,
    handleToggleFlag,
  } = useExamAnswers({
    questionById,
    // `expired` is known only once the timer below has run, so it is read when
    // the edit arrives.
    isLocked: () => pending.current || expired,
    focusQuestion,
  });
  const validAnswers = useMemo(
    () => sanitizeExamAnswers(paperQuestions, answers),
    [paperQuestions, answers],
  );

  const autosave = useExamAutosave(result ? null : attemptId, answers);

  /**
   * Nộp bài. Backend chấm ngay và trả kết quả, kể cả khi mảng đáp án rỗng - hết
   * giờ thì nộp những gì đang có chứ không vứt đi, rồi để server phán quyết.
   */
  const handleFinalSubmit = useCallback(async () => {
    if (
      attemptId === null ||
      pending.current ||
      result !== null ||
      autosave.status === "conflict"
    )
      return;
    pending.current = true;
    setSavingAndSubmitting(true);
    setSendFailed(false);

    setSubmitModalOpen(true);

    try {
      if (!expiresAt || Date.now() < Date.parse(expiresAt)) {
        if (!(await autosave.flush(validAnswers))) {
          setSendFailed(true);
          return;
        }
      }
      const payload = toAnswerInputs(validAnswers);

      let failure: unknown = null;
      const submitted = await submitAttempt({
        attemptId,
        answers: payload,
      }).catch((error: unknown) => {
        failure = error;
        return null;
      });

      if (!submitted) {
        const code = failure ? backendCodeOf(failure) : null;
        // Lượt thi đã được chốt ở máy chủ (hết giờ, hoặc đã bị kết thúc vì bỏ dở):
        // không có gì để nộp nữa, lấy kết quả đã chấm thay vì báo lỗi.
        if (
          code === "ATTEMPT_ALREADY_FINALIZED" ||
          code === "ATTEMPT_EXPIRED"
        ) {
          setSubmitModalOpen(false);
          setEnded(true);
          return;
        }
        setSubmitCode(code);
        setSendFailed(true);
        return;
      }
      setSubmitCode(null);

      setResult(submitted);
      clearProgress(attemptId);

      // Chấm xong một đề xếp trình độ là backend vừa ghi trình độ và đẩy bước
      // onboarding. Đọc lại hồ sơ ngay, nếu không thì header và popup vẫn hiện
      // trạng thái cũ cho tới lần tải trang kế tiếp.
      if (isPlacement) {
        await refreshProfile().catch(() => undefined);
      }
      setSubmitModalOpen(false);
    } catch {
      setSendFailed(true);
    } finally {
      pending.current = false;
      setSavingAndSubmitting(false);
    }
  }, [
    attemptId,
    validAnswers,
    submitAttempt,
    isPlacement,
    refreshProfile,
    result,
    expiresAt,
    autosave,
  ]);

  const { formattedTime, isWarning, isCritical, remainingSeconds } =
    useExamTimer({
      expiresAt,
      isActive: attemptId !== null && result === null,
      onExpire: () => void handleFinalSubmit(),
    });
  const expired =
    expiresAt !== null && remainingSeconds === 0 && result === null;

  // Thi thật: lượt thi bị bỏ dở thì kết thúc. Trình duyệt báo "tôi còn ở đây" đều
  // đặn; hết thời gian ân hạn không có tín hiệu nào thì backend chấm phần đã lưu.
  // Bài luyện tập không như vậy - nó cho thoát ra rồi làm tiếp.
  const fullSitting = attemptId !== null && !practice && result === null;
  useExamPresence(attemptId, fullSitting, () => setEnded(true));
  const closedByServer = expired || ended;

  useServerResultPolling(attemptId, closedByServer, result !== null, setResult);

  // Rời trang giữa bài thi thật (đóng tab, tải lại, gõ địa chỉ khác) hoặc giữa lúc
  // đang nộp thì trình duyệt hỏi lại trước đã.
  useLeaveWarning(fullSitting || savingAndSubmitting);

  async function reloadServerDraft() {
    if (
      !attemptId ||
      !window.confirm(
        isVi
          ? "Thay đáp án trên màn hình bằng bản mới nhất trên máy chủ?"
          : "Replace the displayed answers with the latest server draft?",
      )
    )
      return;
    try {
      const draft = await client.fetchQuery({
        ...examQueries.draft(api, attemptId),
        staleTime: 0,
      });
      const restored = fromDraftAnswers(draft.answers);
      autosave.initialize(attemptId, draft.version, restored, restored);
      setAnswers(restored);
    } catch {
      setSendFailed(true);
    }
  }

  /**
   * Mở lượt thi. Backend luôn trả về một lượt đang mở: lượt cũ còn hạn thì trả
   * lại với `resumed: true`, hết hạn thì nó đóng lại rồi tạo lượt mới. Nên bấm
   * "Bắt đầu" lần nữa không bao giờ tạo ra hai lượt song song.
   */
  const handleStart = useCallback(
    async (
      choice: ExamStartChoice = lastChoice.current,
      onOpen?: OpenAttemptChoice,
    ) => {
      if (pending.current) return;
      pending.current = true;
      lastChoice.current = choice;
      const input: StartExamAttemptInput =
        choice.mode === "FULL"
          ? { mode: ExamAttemptMode.FULL, onOpen }
          : {
              mode: ExamAttemptMode.PRACTICE,
              partIds: choice.partIds,
              timeLimitMinutes: choice.timeLimitMinutes,
              onOpen,
            };
      const attempt = await startAttempt({ examId, input }).catch(
        (failure: unknown) => {
          // Đề đang có một lượt khác còn dở: hỏi người học thay vì báo lỗi cả trang.
          if (backendCodeOf(failure) === "ATTEMPT_IN_PROGRESS") {
            resetStart();
            setBlockedChoice(choice);
          }
          return null;
        },
      );

      if (!attempt) {
        pending.current = false;
        return;
      }
      if (attempt.deadlineAt) {
        pending.current = false;
        router.push(`/exams/sections/${attempt.id}`);
        return;
      }
      setBlockedChoice(null);
      setUntimed(attempt.timeLimitSeconds == null);
      setPractice(attempt.mode === ExamAttemptMode.PRACTICE);

      // Lượt được nối lại có thể đã làm dở ở lần trước - khôi phục bản nháp cục
      // bộ của đúng lượt đó, kể cả vị trí câu đang đứng.
      setOpeningDraft(true);
      setDraftLoadFailed(false);
      try {
        // Both are read afresh, whatever an earlier visit left: a resumed
        // attempt may have been saved to since. The paper stays in the cache
        // for the sitting's own read below.
        const [draft, openedPaper] = await Promise.all([
          client.fetchQuery({
            ...examQueries.draft(api, attempt.id),
            staleTime: 0,
          }),
          client.fetchQuery({
            ...examQueries.paper(api, attempt.id),
            staleTime: 0,
          }),
        ]);
        const questions = answerSlots(openedPaper);
        const restored = restoreSitting(
          questions,
          draft,
          readProgress(attempt.id),
        );
        autosave.initialize(
          attempt.id,
          draft.version,
          restored.serverAnswers,
          restored.currentAnswers,
        );
        setAnswers(restored.currentAnswers);
        setFlaggedIds(restored.flaggedIds);
        resetPosition(restored.currentIndex);
        setAttemptId(attempt.id);
        setExpiresAt(attempt.expiresAt);
      } catch {
        setDraftLoadFailed(true);
      } finally {
        pending.current = false;
        setOpeningDraft(false);
      }
    },
    [
      examId,
      startAttempt,
      resetStart,
      client,
      autosave,
      router,
      setAnswers,
      setFlaggedIds,
      resetPosition,
    ],
  );

  // Giữ bản nháp cục bộ để tải lại trang hay mất mạng không mất bài đang làm.
  useEffect(() => {
    if (attemptId === null || result !== null) return;
    saveProgress(attemptId, {
      answers,
      updatedAt: Date.now(),
      flaggedIds: Array.from(flaggedIds),
      currentIndex,
    });
  }, [attemptId, result, answers, flaggedIds, currentIndex]);

  // Current question references: the question the learner is on, and its part.
  const currentItem =
    flatQuestions[
      Math.min(currentIndex, Math.max(0, flatQuestions.length - 1))
    ];
  const currentSection = currentItem
    ? paper?.sections[currentItem.sectionIndex]
    : null;
  const currentPart =
    currentItem && currentSection
      ? currentSection.parts[currentItem.partIndex]
      : null;
  const currentPartPosition = currentItem
    ? partIndexOf(parts, currentItem.globalIndex)
    : -1;
  const currentPartEntry: ExamPartEntry | undefined =
    parts[currentPartPosition];

  // Làm lại là mở một lượt mới - backend cấp id và hạn nộp mới, không tái dùng
  // lượt đã chấm.
  const handleRetake = () => {
    if (pending.current) return;
    resetSubmit();
    setSendFailed(false);
    setSubmitCode(null);
    // Lượt trước có thể đã bị máy chủ kết thúc; lượt mới không được thừa hưởng
    // trạng thái đó, nếu không nó mở ra đã thấy lớp phủ "đã kết thúc" và hỏi kết quả ngay.
    setEnded(false);
    setResult(null);
    setAttemptId(null);
    setExpiresAt(null);
    setUntimed(false);
    setPractice(false);
    setAnswers({});
    setFlaggedIds(new Set());
    resetPosition();
  };

  const error =
    (!exam ? detailError : undefined) ??
    startError ??
    (!paper ? paperError : undefined);

  if (error && !result && !expired) {
    return (
      <Page width="focus">
        <LoadErrorState
          error={error}
          thing={{ vi: "đề thi", en: "exam" }}
          back={{ href: "/exams", label: t.exam.returnToLibrary }}
          onRetry={() => {
            void (attemptId
              ? refetchPaper()
              : startError
                ? handleStart()
                : refetchDetail());
          }}
        />
      </Page>
    );
  }

  if (result && !paper)
    return (
      <Page width="focus">
        <ScoredWithoutPaperNotice
          result={result}
          onRetake={handleRetake}
          onReturnToLibrary={() => router.push("/exams")}
        />
      </Page>
    );
  if (expired && !paper)
    return (
      <Page width="focus">
        <Alert color="blue">
          {isVi
            ? "Đã hết hạn. Máy chủ đang hoàn tất lượt thi từ các đáp án đã đồng bộ đúng hạn; trang sẽ tự lấy kết quả khi kết nối trở lại."
            : "The deadline has passed. The server finalizes answers received on time; this page retrieves the result when the connection returns."}
        </Alert>
      </Page>
    );
  // 1. Overview Mode (Briefing) - chưa mở lượt thi nào
  if (attemptId === null || !paper) {
    if (detailLoading || !exam || (attemptId !== null && paperLoading)) {
      return <ExamOverviewSkeleton />;
    }
    return (
      <Box>
        {draftLoadFailed && (
          <Alert color="orange">
            {isVi
              ? "Chưa tải được nháp đã lưu. Thử mở lại lượt thi; hệ thống sẽ tiếp tục lượt còn hạn."
              : "Could not load your saved answers. Retry opening the attempt."}
          </Alert>
        )}
        <ExamOverview
          exam={exam}
          outline={outline?.sections ?? null}
          outlineLoading={outlineLoading}
          outlineFailed={!!outlineError && !outline}
          onRetryOutline={() => void refetchOutline()}
          practicePartId={practicePartId}
          starting={starting || openingDraft}
          onStart={(choice, onOpen) => void handleStart(choice, onOpen)}
        />
        <UnfinishedAttemptModal
          opened={blockedChoice !== null}
          loading={starting || openingDraft}
          onCancel={() => setBlockedChoice(null)}
          onResume={() =>
            blockedChoice &&
            void handleStart(blockedChoice, OpenAttemptChoice.RESUME)
          }
          onReplace={() =>
            blockedChoice &&
            void handleStart(blockedChoice, OpenAttemptChoice.REPLACE)
          }
        />
      </Box>
    );
  }

  // 3. Result Mode (Post-submission)
  if (result) {
    return (
      <ExamResultView
        paper={paper}
        questions={flatQuestions}
        attempt={result}
        onRetake={handleRetake}
      />
    );
  }

  // 2. Active Sitting Mode - focus mode: the exam header is the only header.
  return (
    <Box bg="ink.0" mih="100vh" pb={60}>
      <FocusMode />
      <ExamSittingHeader
        submitDisabled={expired || submitting || autosave.status === "conflict"}
        title={paper.title}
        sectionTitle={
          (practice ? (isVi ? "Luyện tập · " : "Practice · ") : "") +
          (currentSection
            ? `${currentSection.sectionType} · ${currentPart?.title || ""}`
            : "")
        }
        formattedTime={
          untimed ? (isVi ? "Không giới hạn" : "No time limit") : formattedTime
        }
        isWarning={!untimed && isWarning}
        isCritical={!untimed && isCritical}
        answeredCount={Object.keys(validAnswers).length}
        totalQuestions={flatQuestions.length}
        onSubmitClick={() => setSubmitModalOpen(true)}
        onExitClick={() => {
          if (!practice) {
            // Thi thật: thoát là kết thúc lượt thi, không có "làm tiếp" như bài luyện tập.
            if (
              window.confirm(
                isVi
                  ? "Thoát khỏi bài thi thật sẽ nộp bài ngay với các đáp án hiện có và kết thúc lượt thi. Bạn sẽ không thể làm tiếp. Bạn có chắc không?"
                  : "Leaving a real exam submits your answers now and ends the attempt. You will not be able to continue. Are you sure?",
              )
            ) {
              void handleFinalSubmit();
            }
            return;
          }
          if (window.confirm(t.exam.exitConfirm)) {
            router.push("/exams");
          }
        }}
      />

      <Page width="sitting">
        <SittingAlerts
          autosaveStatus={autosave.status}
          onRetrySave={() => void autosave.flush()}
          onReloadDraft={() => void reloadServerDraft()}
          submissionFailed={sendFailed || Boolean(submitError)}
          submitCode={submitCode}
          submitting={submitting}
          onRetrySubmit={() => void handleFinalSubmit()}
          expired={expired}
          onGetResult={() => void handleFinalSubmit()}
        />
        {parts.length > 1 && (
          <Box mb="md">
            <PartTabs
              parts={parts}
              currentKey={currentPartEntry?.key ?? null}
              answers={answers}
              onSelectPart={(part) => openPart(part, "jump")}
            />
          </Box>
        )}
        <Grid gap="lg">
          <Grid.Col span={{ base: 12, md: 8, lg: 9 }}>
            {currentSection && currentPart && currentPartEntry ? (
              <Box
                component="fieldset"
                disabled={expired || submitting}
                style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}
              >
                {/* One sheet per part: a new part is a new sheet, so its clips
                    start over and "went on to it" is read afresh. */}
                <PartSheet
                  key={currentPartEntry.key}
                  section={currentSection}
                  certificateType={paper.certificateType}
                  part={currentPart}
                  answers={answers}
                  flaggedIds={flaggedIds}
                  currentQuestionId={currentItem?.questionId ?? null}
                  onSelectOption={handleSelectOption}
                  onChangeText={handleChangeText}
                  onToggleFlag={handleToggleFlag}
                  audioOnceForAttempt={!practice ? attemptId : undefined}
                  autoPlayFirstClip={arrival === "advance"}
                  onPrevPart={() =>
                    openPart(parts[currentPartPosition - 1], "jump")
                  }
                  onNextPart={() =>
                    openPart(parts[currentPartPosition + 1], "advance")
                  }
                  hasPrevPart={currentPartPosition > 0}
                  hasNextPart={currentPartPosition < parts.length - 1}
                />
              </Box>
            ) : (
              <Card p="xl" radius="lg">
                <Text c="ink.5" ta="center">
                  {t.exam.notFoundQuestion}
                </Text>
              </Card>
            )}
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4, lg: 3 }}>
            <QuestionPalette
              questions={flatQuestions}
              parts={parts}
              currentIndex={currentIndex}
              answers={answers}
              flaggedQuestionIds={flaggedIds}
              onSelectQuestion={(index) => {
                const item = flatQuestions[index];
                const questionSet =
                  paper.sections[item.sectionIndex].parts[item.partIndex]
                    .questionSets[item.questionSetIndex];
                navigate(
                  index,
                  "jump",
                  questionScrollAnchorId(questionSet, item.questionId),
                );
              }}
            />
          </Grid.Col>
        </Grid>
      </Page>

      <SubmitModal
        opened={submitModalOpen}
        totalQuestions={flatQuestions.length}
        answeredCount={Object.keys(validAnswers).length}
        flaggedCount={flaggedIds.size}
        submitting={submitting || savingAndSubmitting}
        error={sendFailed}
        onClose={() => {
          if (!savingAndSubmitting) setSubmitModalOpen(false);
        }}
        onConfirmSubmit={handleFinalSubmit}
      />
      <SubmittingOverlay submitting={savingAndSubmitting} ended={ended} />
    </Box>
  );
}
