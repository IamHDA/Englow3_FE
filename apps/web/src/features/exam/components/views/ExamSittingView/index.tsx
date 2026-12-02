"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { useApolloClient } from "@apollo/client/react";
import {
  ExamDraftDocument,
  ExamAttemptResultDocument,
  AttemptPaperDocument,
} from "@/lib/graphql/generated/documents";
import { useExamAutosave } from "../../../hooks/useExamAutosave";
import { useRouter } from "next/navigation";
import {
  Alert,
  Button,
  Box,
  Card,
  Grid,
  Group,
  Loader,
  LoadingOverlay,
  Modal,
  Portal,
  Stack,
  Text,
  Title,
} from "@mantine/core";

import {
  useAttemptPaperQuery,
  useExamDetailQuery,
  useExamOutlineQuery,
  useStartExamAttemptMutation,
  useStartFullTestPaperMutation,
  useSubmitExamAttemptMutation,
} from "@/lib/graphql/generated/hooks";
import { useAccountProfile } from "@/features/account";
import {
  ExamAttemptMode,
  ExamType,
  OpenAttemptChoice,
  type StartExamAttemptInput,
} from "@/lib/graphql/generated";
import { backendCodeOf } from "@/shared/network/loadError";
import { FocusMode } from "@/shared/components/SiteHeader/FocusMode";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useExamTimer } from "../../../hooks/useExamTimer";
import {
  EXAM_LOCAL_STORAGE_PREFIX,
  PART_SHEET_ANCHOR_ID,
} from "../../../constants/examSitting";
import {
  partIndexOf,
  partsOf,
  questionScrollAnchorId,
  type ExamPartEntry,
} from "../../../examParts";

import { fullTestSittingPath } from "../../../constants/fullTestLink";
import { fullTestPath } from "@/shared/constants/fullTestNavigation";
import { ExamOverview } from "../../blocks/ExamOverview";
import { ExamOverviewSkeleton } from "../../blocks/ExamOverview/ExamOverviewSkeleton";
import { ExamSittingHeader } from "../../blocks/ExamSittingHeader";
import { PartSheet } from "../../blocks/PartSheet";
import { PartTabs } from "../../blocks/PartTabs";
import {
  QuestionPalette,
  type FlatQuestionItem,
} from "../../blocks/QuestionPalette";
import { SubmitModal } from "../../blocks/SubmitModal";
import { useExamPresence } from "../../../hooks/useExamPresence";
import { ExamResultView } from "../../blocks/ExamResultView";

import type { ExamAttemptResult, ExamStartChoice } from "../../../types";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";
import {
  answerSlots,
  fromDraftAnswers,
  isStoredExamAnswer,
  questionNumberLabel,
  sanitizeExamAnswers,
  toAnswerInputs,
  type ExamAnswers,
} from "../../../examAnswers";
import { ExamQuestionType } from "@/lib/graphql/generated/schemaTypes";

interface ExamSittingViewProps {
  examId: string;
  /** Set when an IELTS full test sitting sent the learner here. */
  fullTestSittingId?: string | null;
  /** Set when a full test's practice tab sent the learner here. */
  fullTestId?: string | null;
  /** Set when the daily path sent the learner to practise one part. */
  practicePartId?: string | null;
}

type StoredProgress = {
  updatedAt?: number;
  answers: ExamAnswers;
  flaggedIds: string[];
  currentIndex: number;
};

/**
 * Bản nháp cục bộ được khoá theo lượt thi chứ không theo đề: mỗi lượt là một
 * phiên riêng, dùng chung khoá thì bài làm của lượt trước sẽ chảy sang lượt sau.
 */
function storageKey(attemptId: string): string {
  return `${EXAM_LOCAL_STORAGE_PREFIX}${attemptId}`;
}

function readProgress(attemptId: string): StoredProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(storageKey(attemptId));
    if (!saved) return null;
    const value = JSON.parse(saved);
    if (
      !value ||
      !value.answers ||
      typeof value.answers !== "object" ||
      Array.isArray(value.answers) ||
      !Object.values(value.answers).every(isStoredExamAnswer) ||
      !Array.isArray(value.flaggedIds) ||
      !value.flaggedIds.every((id: unknown) => typeof id === "string") ||
      !Number.isInteger(value.currentIndex) ||
      value.currentIndex < 0
    )
      return null;
    return value as StoredProgress;
  } catch {
    return null;
  }
}

export function ExamSittingView({
  examId,
  fullTestSittingId = null,
  fullTestId = null,
  practicePartId = null,
}: ExamSittingViewProps) {
  const router = useRouter();
  const client = useApolloClient();
  const [openingDraft, setOpeningDraft] = useState(false);
  const [draftLoadFailed, setDraftLoadFailed] = useState(false);
  const { t, isVi } = useLanguage();
  const { refresh: refreshProfile } = useAccountProfile();
  const fullTestBack = fullTestSittingId
    ? {
        href: fullTestSittingPath(fullTestSittingId),
        label: isVi ? "Về lượt full test" : "Back to the full test",
      }
    : null;
  const fullTestHome =
    !fullTestSittingId && fullTestId
      ? {
          href: fullTestPath(fullTestId),
          label: isVi ? "Về đề full test" : "Back to the full test",
        }
      : null;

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
  const {
    data: detailData,
    loading: detailLoading,
    error: detailError,
    refetch: refetchDetail,
  } = useExamDetailQuery({ variables: { id: examId } });

  const [
    startAttempt,
    { loading: startingNormal, error: startErrorNormal, reset: resetStart },
  ] = useStartExamAttemptMutation();
  const [startFullTestPaper, fullStart] = useStartFullTestPaperMutation();
  const starting = startingNormal || fullStart.loading;
  const startError = startErrorNormal ?? fullStart.error;
  const {
    data: outlineData,
    loading: outlineLoading,
    error: outlineError,
    refetch: refetchOutline,
  } = useExamOutlineQuery({ variables: { examId } });
  const [
    submitAttempt,
    { loading: submitting, error: submitError, reset: resetSubmit },
  ] = useSubmitExamAttemptMutation();

  const {
    data,
    loading: paperLoading,
    error: paperError,
    refetch: refetchPaper,
  } = useAttemptPaperQuery({
    variables: { attemptId: attemptId ?? "" },
    skip: attemptId === null,
    fetchPolicy: "cache-first",
  });

  const paper = data?.attemptPaper;
  const paperQuestions = useMemo(() => answerSlots(paper), [paper]);
  const isPlacement = detailData?.exam?.examType === ExamType.PLACEMENT;

  const [currentIndex, setCurrentIndex] = useState(0);
  /**
   * How the learner reached the part on screen: going on to it (Next part, or
   * opening the attempt) starts its first clip; jumping to it with a tab or the
   * palette does not, so a look ahead does not use up a clip heard once.
   */
  const [arrival, setArrival] = useState<"advance" | "jump">("advance");
  /** Where to scroll once the page shows it: a question, or the part's top. */
  const [scrollTarget, setScrollTarget] = useState<{
    anchorId: string;
    nonce: number;
  } | null>(null);
  const [answers, setAnswers] = useState<ExamAnswers>({});
  const validAnswers = useMemo(
    () => sanitizeExamAnswers(paperQuestions, answers),
    [paperQuestions, answers],
  );
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  // Flatten questions list for sequential navigation
  const flatQuestions = useMemo<FlatQuestionItem[]>(() => {
    if (!paper) return [];
    const list: FlatQuestionItem[] = [];
    let globalIdx = 0;

    paper.sections.forEach((sec, sIdx) => {
      sec.parts.forEach((part, pIdx) => {
        part.questionSets.forEach((qs, qsIdx) => {
          qs.questions.forEach((q) => {
            list.push({
              globalIndex: globalIdx++,
              sectionIndex: sIdx,
              partIndex: pIdx,
              questionSetIndex: qsIdx,
              questionId: q.id,
              sectionType: sec.sectionType,
              partTitle: part.title,
              label: questionNumberLabel(q),
            });
          });
        });
      });
    });
    return list;
  }, [paper]);

  const parts = useMemo(() => partsOf(flatQuestions), [flatQuestions]);
  const indexByQuestionId = useMemo(
    () =>
      new Map(flatQuestions.map((item) => [item.questionId, item.globalIndex])),
    [flatQuestions],
  );
  const questionById = useMemo(
    () =>
      new Map(
        (paper?.sections ?? []).flatMap((section) =>
          section.parts.flatMap((part) =>
            part.questionSets.flatMap((set) =>
              set.questions.map((question) => [question.id, question] as const),
            ),
          ),
        ),
      ),
    [paper],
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
      const response = await submitAttempt({
        variables: { attemptId, answers: payload },
      }).catch((error: unknown) => {
        failure = error;
        return null;
      });

      if (!response?.data) {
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

      setResult(response.data.submitExamAttempt);
      try {
        sessionStorage.removeItem(storageKey(attemptId));
      } catch {
        // ignore storage errors
      }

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

  useEffect(() => {
    if (!closedByServer || !attemptId || result) return;
    let active = true;
    const readResult = async () => {
      try {
        const response = await client.query({
          query: ExamAttemptResultDocument,
          variables: { id: attemptId },
          fetchPolicy: "network-only",
        });
        if (active && response.data) setResult(response.data.examAttempt);
      } catch {
        /* Keep the retry action visible while the server finalizes. */
      }
    };
    void readResult();
    const timer = setInterval(() => void readResult(), 3000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [closedByServer, attemptId, result, client]);

  // Rời trang giữa bài thi thật (đóng tab, tải lại, gõ địa chỉ khác) hoặc giữa lúc
  // đang nộp thì trình duyệt hỏi lại trước đã.
  useEffect(() => {
    if (!fullSitting && !savingAndSubmitting) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [fullSitting, savingAndSubmitting]);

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
      const response = await client.query({
        query: ExamDraftDocument,
        variables: { attemptId },
        fetchPolicy: "network-only",
      });
      if (!response.data) return;
      const draft = response.data.examDraft;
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
      const attempt = await (
        fullTestSittingId
          ? startFullTestPaper({
              variables: { sittingId: fullTestSittingId, onOpen },
            }).then((r) => r.data?.startFullTestPaper)
          : startAttempt({ variables: { examId, input } }).then(
              (r) => r.data?.startExamAttempt,
            )
      ).catch((failure: unknown) => {
        // Đề đang có một lượt khác còn dở: hỏi người học thay vì báo lỗi cả trang.
        if (backendCodeOf(failure) === "ATTEMPT_IN_PROGRESS") {
          resetStart();
          fullStart.reset();
          setBlockedChoice(choice);
        }
        return null;
      });

      if (!attempt) {
        pending.current = false;
        return;
      }
      if (fullTestSittingId && attempt.status === "SCORED") {
        pending.current = false;
        router.push(fullTestSittingPath(fullTestSittingId));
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
        const [response, paperResponse] = await Promise.all([
          client.query({
            query: ExamDraftDocument,
            variables: { attemptId: attempt.id },
            fetchPolicy: "network-only",
          }),
          client.query({
            query: AttemptPaperDocument,
            variables: { attemptId: attempt.id },
            fetchPolicy: "network-only",
          }),
        ]);
        if (!response.data || !paperResponse.data)
          throw new Error("Missing draft or paper");
        const questions = answerSlots(paperResponse.data.attemptPaper);
        const draft = response.data.examDraft;
        const serverAnswers = fromDraftAnswers(draft.answers);
        const restored = readProgress(attempt.id);
        const useLocal =
          restored && (restored.updatedAt ?? 0) > Date.parse(draft.savedAt);
        const cleanServerAnswers = sanitizeExamAnswers(
          questions,
          serverAnswers,
        );
        const currentAnswers = sanitizeExamAnswers(
          questions,
          useLocal ? restored.answers : serverAnswers,
        );
        autosave.initialize(
          attempt.id,
          draft.version,
          cleanServerAnswers,
          currentAnswers,
        );
        setAnswers(currentAnswers);
        const questionIds = new Set(questions.map((question) => question.id));
        setFlaggedIds(
          new Set(
            (restored?.flaggedIds ?? []).filter((id) => questionIds.has(id)),
          ),
        );
        setCurrentIndex(
          Math.min(
            restored?.currentIndex ?? 0,
            Math.max(0, questions.length - 1),
          ),
        );
        setArrival("advance");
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
      fullTestSittingId,
      startFullTestPaper,
      fullStart,
      router,
    ],
  );

  // Giữ bản nháp cục bộ để tải lại trang hay mất mạng không mất bài đang làm.
  useEffect(() => {
    if (attemptId === null || result !== null) return;
    try {
      sessionStorage.setItem(
        storageKey(attemptId),
        JSON.stringify({
          answers,
          updatedAt: Date.now(),
          flaggedIds: Array.from(flaggedIds),
          currentIndex,
        }),
      );
    } catch {
      // ignore
    }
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

  /** Moves to a question, the way the learner asked for it, and scrolls to it. */
  const navigate = (
    index: number,
    how: "advance" | "jump",
    anchorId: string,
  ) => {
    setArrival(how);
    setCurrentIndex(index);
    setScrollTarget((previous) => ({
      anchorId,
      nonce: (previous?.nonce ?? 0) + 1,
    }));
  };
  const openPart = (part: ExamPartEntry, how: "advance" | "jump") =>
    navigate(part.firstIndex, how, PART_SHEET_ANCHOR_ID);

  // Scrolling is the browser's: once the page shows what was asked for, bring it
  // into view under the sticky exam header (scroll-margin-top in the CSS).
  useEffect(() => {
    if (!scrollTarget) return;
    document
      .getElementById(scrollTarget.anchorId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [scrollTarget]);

  // The answer handlers keep their identity across renders: every question of a
  // part is memoised, and a new handler would render all of them on each key.
  /** Touching a question makes it the current one, without scrolling. */
  const focusQuestion = useCallback(
    (questionId: string) => {
      const index = indexByQuestionId.get(questionId);
      if (index !== undefined) setCurrentIndex(index);
    },
    [indexByQuestionId],
  );

  const handleSelectOption = useCallback(
    (questionId: string, optionId: string) => {
      if (pending.current || expired) return;
      const question = questionById.get(questionId);
      if (!question) return;
      focusQuestion(questionId);
      setAnswers((prev) => {
        if (question.questionType !== ExamQuestionType.MULTIPLE_CHOICE)
          return { ...prev, [questionId]: optionId };
        const old = prev[questionId];
        const chosen = Array.isArray(old)
          ? old
          : typeof old === "string"
            ? [old]
            : [];
        // "Choose TWO": a third tick is refused rather than quietly swapping one,
        // which the backend would also refuse (TOO_MANY_SELECTED_OPTIONS).
        if (!chosen.includes(optionId) && chosen.length >= question.choiceLimit)
          return prev;
        const selected = chosen.includes(optionId)
          ? chosen.filter((id) => id !== optionId)
          : [...chosen, optionId];
        const next = { ...prev };
        if (selected.length) next[questionId] = selected;
        else delete next[questionId];
        return next;
      });
    },
    [expired, questionById, focusQuestion],
  );

  const handleChangeText = useCallback(
    (questionId: string, text: string) => {
      if (pending.current || expired) return;
      focusQuestion(questionId);
      setAnswers((prev) => {
        const next = { ...prev };
        if (text.length) next[questionId] = { text };
        else delete next[questionId];
        return next;
      });
    },
    [expired, focusQuestion],
  );

  const handleToggleFlag = useCallback(
    (questionId: string) => {
      focusQuestion(questionId);
      setFlaggedIds((prev) => {
        const next = new Set(prev);
        if (next.has(questionId)) {
          next.delete(questionId);
        } else {
          next.add(questionId);
        }
        return next;
      });
    },
    [focusQuestion],
  );

  // Làm lại là mở một lượt mới - backend cấp id và hạn nộp mới, không tái dùng
  // lượt đã chấm.
  const handleRetake = () => {
    if (pending.current) return;
    resetSubmit();
    setSendFailed(false);
    setResult(null);
    setAttemptId(null);
    setExpiresAt(null);
    setUntimed(false);
    setPractice(false);
    setAnswers({});
    setFlaggedIds(new Set());
    setCurrentIndex(0);
    setArrival("advance");
  };

  const error =
    (!detailData ? detailError : undefined) ??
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
            void (
              attemptId
                ? refetchPaper()
                : startError
                  ? handleStart()
                  : refetchDetail()
            ).catch(() => undefined);
          }}
        />
      </Page>
    );
  }

  if (result && !paper)
    return (
      <Page width="focus">
        <Stack>
          <Title order={1}>{isVi ? "Kết quả bài thi" : "Exam result"}</Title>
          <Card withBorder>
            <Text fw={700} size="xl">
              {result.rawScore ?? 0} / {result.maxRawScore}
            </Text>
            <Text>
              {result.correctAnswerCount ?? 0} / {result.questionCount}{" "}
              {isVi ? "câu đúng" : "correct answers"}
            </Text>
          </Card>
          <Alert color="blue">
            {isVi
              ? "Lượt thi đã được chấm trên máy chủ. Không tải được nội dung đề để hiển thị chi tiết câu hỏi."
              : "The server has scored your attempt. The paper is unavailable for the detailed question review."}
          </Alert>
          <Button onClick={handleRetake}>
            {isVi ? "Về màn bắt đầu" : "Return to exam briefing"}
          </Button>
          <Button variant="light" onClick={() => router.push("/exams")}>
            {t.exam.returnToLibrary}
          </Button>
        </Stack>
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
    const exam = detailData?.exam;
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
          outline={outlineData?.examOutline.sections ?? null}
          outlineLoading={outlineLoading && !outlineData}
          outlineFailed={!!outlineError && !outlineData}
          onRetryOutline={() => void refetchOutline().catch(() => undefined)}
          practicePartId={practicePartId}
          starting={starting || openingDraft}
          onStart={(choice, onOpen) => void handleStart(choice, onOpen)}
          fullTestBack={fullTestBack}
          fullTestHome={fullTestHome}
        />
        <Modal
          opened={blockedChoice !== null}
          onClose={() => setBlockedChoice(null)}
          title={
            isVi ? "Bạn đang có bài làm dở" : "You have an unfinished attempt"
          }
          centered
          radius="lg"
        >
          <Stack gap="md">
            <Text size="sm">
              {isVi
                ? "Đề này còn một lượt làm dở khác. Bạn có thể làm tiếp lượt đó, hoặc nộp nó với các đáp án đã lưu rồi bắt đầu lượt mới."
                : "This exam has another attempt still open. Continue it, or submit it with the answers saved so far and start a new one."}
            </Text>
            <Group justify="flex-end" gap="sm">
              <Button variant="default" onClick={() => setBlockedChoice(null)}>
                {isVi ? "Huỷ" : "Cancel"}
              </Button>
              <Button
                variant="light"
                disabled={!!fullTestSittingId}
                loading={starting || openingDraft}
                onClick={() =>
                  blockedChoice &&
                  void handleStart(blockedChoice, OpenAttemptChoice.RESUME)
                }
              >
                {isVi ? "Làm tiếp bài dở" : "Continue that attempt"}
              </Button>
              <Button
                color="orange"
                loading={starting || openingDraft}
                onClick={() =>
                  blockedChoice &&
                  void handleStart(blockedChoice, OpenAttemptChoice.REPLACE)
                }
              >
                {isVi ? "Nộp bài đó, bắt đầu mới" : "Submit it and start new"}
              </Button>
            </Group>
          </Stack>
        </Modal>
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
        fullTestBack={fullTestBack}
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
                  : "Leaving a full test submits your answers now and ends the attempt. You will not be able to continue. Are you sure?",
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
        {/* Saving is silent while it works: the learner only hears about it
            when an answer did not reach the server and something must be done. */}
        {(autosave.status === "error" || autosave.status === "conflict") && (
          <Alert color="orange" mb="md" role="alert">
            {autosave.status === "conflict"
              ? isVi
                ? "Tab khác đã thay đổi nháp. Tải lại để đọc phiên bản mới trước khi tiếp tục."
                : "Another tab changed this draft. Reload the latest version before continuing."
              : isVi
                ? "Chưa lưu được lên máy chủ. Giữ trang mở và thử lưu lại trước hạn."
                : "Could not sync. Keep this page open and retry before the deadline."}
            <Button
              variant="subtle"
              onClick={() =>
                autosave.status === "conflict"
                  ? void reloadServerDraft()
                  : void autosave.flush()
              }
            >
              {isVi ? "Thử lại" : "Retry"}
            </Button>
          </Alert>
        )}
        {(sendFailed || submitError) && !expired && !result && (
          <Alert color="red" role="alert" mb="md">
            {isVi
              ? "Chưa nộp được bài. Đáp án được giữ lại; kiểm tra kết nối rồi nộp lại."
              : "Submission failed. Your answers are kept; check your connection and submit again."}
            {submitCode &&
              ` (${isVi ? "mã lỗi" : "error code"}: ${submitCode})`}
            <Button
              variant="subtle"
              loading={submitting}
              onClick={handleFinalSubmit}
            >
              {isVi ? "Nộp lại" : "Retry submission"}
            </Button>
          </Alert>
        )}
        {expired && (
          <Alert color="orange" role="alert" mb="md">
            {isVi
              ? "Đã hết giờ. Hệ thống đang hoàn tất phần đáp án đã lưu trước hạn; đáp án chưa đồng bộ không được tính."
              : "Time is up. The server is finalizing answers saved before the deadline; unsynced answers are not counted."}
            <Button
              variant="subtle"
              loading={submitting}
              onClick={() => void handleFinalSubmit()}
            >
              {isVi ? "Lấy kết quả" : "Get result"}
            </Button>
          </Alert>
        )}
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
      {/* Đang nộp, hoặc phiên thi đã bị kết thúc: che toàn màn hình và chặn mọi thao
          tác cho tới khi có kết quả, để không ai bỏ sang trang khác giữa chừng. */}
      {(savingAndSubmitting || (ended && !result)) && (
        <Portal>
          <LoadingOverlay
            visible
            zIndex={4000}
            overlayProps={{ blur: 2, backgroundOpacity: 0.8 }}
            style={{ position: "fixed", inset: 0 }}
            loaderProps={{
              children: (
                <Stack align="center" gap="sm" role="status">
                  <Loader />
                  <Text fw={600}>
                    {ended && !savingAndSubmitting
                      ? isVi
                        ? "Phiên thi đã kết thúc. Đang lấy kết quả…"
                        : "The sitting has ended. Fetching your result…"
                      : isVi
                        ? "Đang nộp bài, vui lòng không rời trang…"
                        : "Submitting - please do not leave this page…"}
                  </Text>
                </Stack>
              ),
            }}
          />
        </Portal>
      )}
    </Box>
  );
}
