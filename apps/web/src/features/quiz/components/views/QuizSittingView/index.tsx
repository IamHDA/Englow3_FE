"use client";

import {
  Badge,
  Alert,
  Box,
  Button,
  Card,
  Divider,
  Grid,
  Group,
  Pagination,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useApolloClient } from "@apollo/client/react";
import {
  IconArrowLeft,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuizEngine } from "../../../hooks/useQuizEngine";
import { QuizItem } from "../../../types";
import { encodeAnswer, toQuizQuestion } from "./answerEncoding";
// Import thẳng từ "hooks" chứ không qua barrel: barrel cố ý không re-export
// hooks để Server Component không kéo theo "@apollo/client/react".
import {
  useQuizAttemptHistoryQuery,
  useQuizPaperQuery,
  useQuizSummaryQuery,
  useStartQuizAttemptMutation,
  useSubmitQuizAttemptMutation,
} from "@/lib/graphql/generated/hooks";
import {
  DailyPathDocument,
  LearnerRoadmapDocument,
  QuizAttemptHistoryDocument,
  QuizSummaryDocument,
  QuizzesDocument,
} from "@/lib/graphql/generated/documents";
import type { SubmitQuizAttemptMutation } from "@/lib/graphql/generated/documents";
import { QuizSittingSkeleton } from "../../blocks/QuizSittingSkeleton";
import { FillBlankQuestion } from "../../blocks/FillBlankQuestion";
import { MatchingQuestion } from "../../blocks/MatchingQuestion";
import { MultipleChoiceQuestion } from "../../blocks/MultipleChoiceQuestion";
import { QuizResultSummary } from "../../blocks/QuizResultSummary";
import { QuizTimerPalette } from "../../blocks/QuizTimerPalette";
import { ReorderQuestion } from "../../blocks/ReorderQuestion";
import { RewriteQuestion } from "../../blocks/RewriteQuestion";

import { useLanguage } from "@/shared/hooks/useLanguage";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";
import { isWellFormedId } from "@/shared/network/loadError";
import { categoryLabel } from "@/shared/constants/contentCategories";
import { paginationControlProps } from "@/shared/a11y/paginationControls";

interface QuizSittingViewProps {
  quizId: string;
}

type ScoredAttempt = SubmitQuizAttemptMutation["submitQuizAttempt"];
const QUIZ_PROGRESS_QUERY_NAMES = [
  "Quizzes",
  "QuizSummary",
  "QuizAttemptHistory",
  "DailyPath",
  "LearnerRoadmap",
] as const;

type StoredQuizProgress = {
  answers: Record<string, unknown>;
  flaggedIds: string[];
  currentIndex: number;
};

function progressKey(attemptId: string): string {
  return `englow3:quiz-progress:${attemptId}`;
}

function readProgress(attemptId: string): StoredQuizProgress | null {
  try {
    const value = sessionStorage.getItem(progressKey(attemptId));
    if (value === null) return null;
    const parsed = JSON.parse(value) as Partial<StoredQuizProgress>;
    if (
      typeof parsed.answers !== "object" ||
      parsed.answers === null ||
      !Array.isArray(parsed.flaggedIds) ||
      typeof parsed.currentIndex !== "number"
    ) {
      return null;
    }
    return {
      answers: parsed.answers,
      flaggedIds: parsed.flaggedIds,
      currentIndex: parsed.currentIndex,
    };
  } catch {
    return null;
  }
}

export function QuizSittingView({ quizId }: QuizSittingViewProps) {
  const { isVi, t } = useLanguage();
  const router = useRouter();
  const client = useApolloClient();
  const [historyPageState, setHistoryPageState] = useState({
    quizId,
    page: 1,
  });
  // A page belongs to its quiz. A route change must request the new quiz's first page.
  const historyPage =
    historyPageState.quizId === quizId ? historyPageState.page : 1;

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [attemptExpiresAt, setAttemptExpiresAt] = useState<string | null>(null);
  const [resumedAttempt, setResumedAttempt] = useState(false);
  const [restoredAttemptId, setRestoredAttemptId] = useState<string | null>(
    null,
  );
  const [scored, setScored] = useState<ScoredAttempt | null>(null);
  const [sendFailed, setSendFailed] = useState(false);
  const pending = useRef(false);

  const [startAttempt, { loading: starting, error: startError }] =
    useStartQuizAttemptMutation();
  const [
    submitAttempt,
    { loading: submitting, error: submitError, reset: resetSubmit },
  ] = useSubmitQuizAttemptMutation();

  const validQuizId = isWellFormedId(quizId);
  const summaryQuery = useQuizSummaryQuery({
    variables: { id: quizId },
    skip: !validQuizId || attemptId !== null,
    fetchPolicy: "cache-and-network",
  });
  const summary = summaryQuery.data?.quizSummary;
  const historyQuery = useQuizAttemptHistoryQuery({
    variables: { quizId, page: historyPage - 1, size: 10 },
    skip: !summary || attemptId !== null,
    fetchPolicy: "cache-and-network",
  });
  const history = historyQuery.data?.quizAttemptHistory;
  const historyPageLoading =
    historyQuery.loading && (!history || history.page !== historyPage - 1);
  const historyItems = history?.page === historyPage - 1 ? history.items : [];

  const {
    data: paperData,
    loading: paperLoading,
    error: paperError,
    refetch: refetchPaper,
  } = useQuizPaperQuery({
    variables: { attemptId: attemptId ?? "" },
    skip: attemptId === null,
    fetchPolicy: "network-only",
  });

  const paper =
    paperData?.quizPaper?.attemptId === attemptId
      ? paperData.quizPaper
      : undefined;

  /**
   * The shape the question blocks were written against, built from the paper.
   * Its answer-key fields stay empty - the server marks now, and the paper
   * carries nothing to fill them with.
   */
  const quiz = useMemo<QuizItem>(
    () => ({
      id: paper?.quizId ?? quizId,
      title: paper?.title ?? "",
      category: "",
      level: "Intermediate",
      description: paper?.description ?? "",
      timeLimitMinutes: Math.ceil((paper?.timeLimitSeconds ?? 0) / 60),
      passingScorePercent: 0,
      questions: (paper?.questions ?? []).map(toQuizQuestion),
    }),
    [paper, quizId],
  );

  const {
    currentIndex,
    totalQuestions,
    currentQuestion,
    answers,
    flaggedIds,
    isSubmitted,
    timeRemainingFormatted,
    timeRemainingSeconds,
    setAnswer,
    restoreProgress,
    toggleFlag,
    nextQuestion,
    prevQuestion,
    jumpToQuestion,
    markSubmitted,
    restartQuiz,
  } = useQuizEngine({
    quiz,
    isActive:
      attemptId !== null &&
      paper !== undefined &&
      restoredAttemptId === attemptId,
    expiresAt: paper?.expiresAt ?? attemptExpiresAt,
    // Hết giờ thì bài tự nộp: quiz không có bản nháp trên máy chủ, nên không
    // nộp là mất hết đáp án. Máy chủ còn nhận trong ít giây sau giờ kết thúc.
    onExpire: () => void submitAnswers(true),
  });

  // Restore only after the server paper has loaded. Until then the question
  // list is empty and the saved position would be clamped to zero.
  useEffect(() => {
    if (
      attemptId === null ||
      paper === undefined ||
      restoredAttemptId === attemptId
    ) {
      return;
    }
    restoreProgress(
      readProgress(attemptId) ?? {
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
      },
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore is gated on the server paper, which defines valid question bounds.
    setRestoredAttemptId(attemptId);
  }, [attemptId, paper, restoreProgress, restoredAttemptId]);

  useEffect(() => {
    if (
      attemptId === null ||
      paper === undefined ||
      restoredAttemptId !== attemptId ||
      isSubmitted
    )
      return;
    try {
      sessionStorage.setItem(
        progressKey(attemptId),
        JSON.stringify({ answers, flaggedIds, currentIndex }),
      );
    } catch {
      // Session storage can be unavailable in restricted browser contexts.
    }
  }, [
    attemptId,
    paper,
    restoredAttemptId,
    isSubmitted,
    answers,
    flaggedIds,
    currentIndex,
  ]);

  const expired =
    attemptId !== null &&
    restoredAttemptId === attemptId &&
    (paper?.expiresAt ?? attemptExpiresAt) !== null &&
    timeRemainingSeconds === 0 &&
    scored === null;

  /**
   * Sends every question, including the ones left alone - a missing answer is
   * wrong, not absent. `atDeadline` is the clock sending the paper, or the
   * learner retrying that send: past the deadline nothing else may submit.
   */
  async function submitAnswers(atDeadline: boolean) {
    if (
      attemptId === null ||
      paper === undefined ||
      pending.current ||
      scored ||
      (expired && !atDeadline)
    )
      return;
    pending.current = true;
    setSendFailed(false);

    const payload = paper.questions.map((question) => ({
      questionId: question.id,
      response: encodeAnswer(question, answers[question.id]),
    }));

    const response = await submitAttempt({
      variables: { attemptId, answers: payload },
    }).catch(() => null);

    if (response?.data) {
      resetSubmit();
      setScored(response.data.submitQuizAttempt);
      markSubmitted();
      try {
        sessionStorage.removeItem(progressKey(attemptId));
      } catch {
        // Ignore unavailable session storage.
      }
      void refreshQuizProgress();
      router.replace(
        `/study/quiz/results/${response.data.submitQuizAttempt.id}`,
      );
    } else {
      setSendFailed(true);
    }
    pending.current = false;
  }

  async function refreshQuizProgress() {
    // Submit is already committed by this point. Refresh failures belong to
    // the affected views and must never make the learner think it was lost.
    try {
      const activeQueryNames = new Set(
        Array.from(client.getObservableQueries("active").values()).map(
          (query) => query.queryName,
        ),
      );
      const activeRefresh = client.refetchQueries({
        include: [...QUIZ_PROGRESS_QUERY_NAMES],
        onQueryUpdated: (query) =>
          QUIZ_PROGRESS_QUERY_NAMES.includes(
            query.queryName as (typeof QUIZ_PROGRESS_QUERY_NAMES)[number],
          ),
      });
      const inactiveRefreshes = [];
      if (!activeQueryNames.has("Quizzes")) {
        inactiveRefreshes.push(
          client.query({
            query: QuizzesDocument,
            variables: { page: 0, size: 12 },
            fetchPolicy: "network-only",
          }),
        );
      }
      if (!activeQueryNames.has("QuizSummary")) {
        inactiveRefreshes.push(
          client.query({
            query: QuizSummaryDocument,
            variables: { id: quizId },
            fetchPolicy: "network-only",
          }),
        );
      }
      if (!activeQueryNames.has("QuizAttemptHistory")) {
        inactiveRefreshes.push(
          client.query({
            query: QuizAttemptHistoryDocument,
            variables: { quizId, page: 0, size: 10 },
            fetchPolicy: "network-only",
          }),
        );
      }
      if (!activeQueryNames.has("DailyPath")) {
        inactiveRefreshes.push(
          client.query({
            query: DailyPathDocument,
            fetchPolicy: "network-only",
          }),
        );
      }
      if (!activeQueryNames.has("LearnerRoadmap")) {
        inactiveRefreshes.push(
          client.query({
            query: LearnerRoadmapDocument,
            fetchPolicy: "network-only",
          }),
        );
      }
      await Promise.allSettled([activeRefresh, ...inactiveRefreshes]);
    } catch {
      // A synchronous cache/client failure is still only a refresh failure.
    }
  }

  const handleSubmit = () => void submitAnswers(false);

  async function handleStart() {
    if (pending.current) return;
    pending.current = true;
    const response = await startAttempt({ variables: { quizId } }).catch(
      () => null,
    );
    if (response?.data) {
      const attempt = response.data.startQuizAttempt;
      setAttemptExpiresAt(attempt.expiresAt);
      setResumedAttempt(attempt.resumed);
      setAttemptId(attempt.id);
    }
    pending.current = false;
  }

  async function handleRetake() {
    if (pending.current) return;
    if (attemptId !== null) {
      try {
        sessionStorage.removeItem(progressKey(attemptId));
      } catch {
        // Ignore unavailable session storage.
      }
    }
    setAttemptId(null);
    setAttemptExpiresAt(null);
    setResumedAttempt(false);
    setRestoredAttemptId(null);
    setScored(null);
    setSendFailed(false);
    resetSubmit();
    restartQuiz();
    await handleStart();
  }

  const error =
    startError ??
    (attemptId !== null && paper === undefined ? paperError : undefined);

  // Read the safe summary before Start; starting an attempt remains explicit.
  const malformedId = !validQuizId;

  if (error || malformedId) {
    return (
      <Page width="focus">
        <LoadErrorState
          error={error}
          kind={malformedId ? "not-found" : undefined}
          thing={{ vi: "bài kiểm tra", en: "quiz" }}
          back={{
            href: "/study/daily-path?tab=quizzes",
            label: t.quiz.backToQuizzesButton,
          }}
          onRetry={
            attemptId === null
              ? handleStart
              : () => void refetchPaper().catch(() => undefined)
          }
        />
      </Page>
    );
  }

  // Bắt đầu bằng một thao tác rõ ràng chứ không tự chạy khi mở trang: mở lượt
  // là lúc backend bắt đầu tính giờ, nên người học phải là người bấm.
  if (attemptId === null) {
    if (summaryQuery.loading && !summary) return <QuizSittingSkeleton />;
    if (summaryQuery.error || !summary) {
      return (
        <Page width="focus">
          <LoadErrorState
            error={summaryQuery.error}
            kind={!summaryQuery.error ? "not-found" : undefined}
            thing={{ vi: "bài kiểm tra", en: "quiz" }}
            back={{
              href: "/study/daily-path?tab=quizzes",
              label: t.quiz.backToQuizzesButton,
            }}
            onRetry={() => void summaryQuery.refetch().catch(() => undefined)}
          />
        </Page>
      );
    }
    return (
      <Page width="focus">
        <Card withBorder padding="xl" radius="md">
          <Stack gap="md" align="center">
            <Title order={2} fz="h3" ta="center">
              {summary.title}
            </Title>
            <Badge variant="light" color="indigo">
              {categoryLabel(summary.category, isVi)}
              {summary.targetLevel ? ` · ${summary.targetLevel}` : ""}
            </Badge>
            <Text fz="sm" c="dimmed" ta="center" maw={600}>
              {summary.description || t.quiz.startExplanation}
            </Text>
            <Group justify="center" gap="lg">
              <Text fz="sm">
                {summary.questionCount} {isVi ? "câu hỏi" : "questions"}
              </Text>
              <Text fz="sm">
                {Math.ceil(summary.timeLimitSeconds / 60)}{" "}
                {isVi ? "phút" : "minutes"}
              </Text>
              <Text fz="sm">
                {isVi ? "Đạt từ" : "Pass from"} {summary.passingScorePercent}%
              </Text>
            </Group>
            <Button onClick={handleStart} loading={starting} size="md">
              {t.common.start}
            </Button>
            <Divider w="100%" />
            <Stack gap="xs" w="100%">
              <Text fw={600} fz="sm">
                {isVi ? "Lịch sử đã nộp" : "Submitted attempts"}
              </Text>
              {historyPageLoading && (
                <Text fz="sm" c="dimmed">
                  {isVi ? "Đang tải lịch sử…" : "Loading history…"}
                </Text>
              )}
              {historyQuery.error && (
                <Text fz="sm" c="dimmed">
                  {isVi
                    ? "Không tải được lịch sử. Bạn vẫn có thể bắt đầu bài."
                    : "History could not be loaded. You can still start the quiz."}
                </Text>
              )}
              {historyItems.map((item) => (
                <Button
                  key={item.id}
                  component={Link}
                  href={`/study/quiz/results/${item.id}`}
                  variant="subtle"
                  px="xs"
                >
                  {new Date(item.submittedAt).toLocaleString(
                    isVi ? "vi-VN" : "en-US",
                  )}{" "}
                  · {Math.round(item.scorePercentage)}% ·{" "}
                  {item.correctAnswerCount}/{item.questionCount}
                </Button>
              ))}
              {history && history.totalItems === 0 && (
                <Text fz="sm" c="dimmed">
                  {isVi
                    ? "Chưa có lượt nào được chấm."
                    : "No scored attempts yet."}
                </Text>
              )}
              {history && history.totalPages > 1 && (
                <Pagination
                  getControlProps={paginationControlProps(isVi)}
                  value={historyPage}
                  onChange={(page) => setHistoryPageState({ quizId, page })}
                  total={history.totalPages}
                />
              )}
            </Stack>
          </Stack>
        </Card>
      </Page>
    );
  }

  if (
    (paperLoading && paper === undefined) ||
    (paper !== undefined && restoredAttemptId !== attemptId)
  ) {
    return <QuizSittingSkeleton />;
  }

  // Điểm, đáp án đúng và lời giải đều lấy từ lượt đã chấm trên server - trình
  // duyệt không còn giữ đáp án để tự tính nữa.
  if (isSubmitted && scored) {
    return (
      <Page width="focus">
        <QuizResultSummary
          attemptId={scored.id}
          result={{
            quizId: scored.quizId,
            quizTitle: scored.quizTitle,
            score: scored.score ?? 0,
            totalPoints: scored.maxScore,
            scorePercent: Math.round(scored.scorePercentage ?? 0),
            isPassed: scored.passed ?? false,
            timeSpentSeconds: scored.submittedAt
              ? Math.max(
                  0,
                  Math.round(
                    (Date.parse(scored.submittedAt) -
                      Date.parse(scored.startedAt)) /
                      1000,
                  ),
                )
              : 0,
            reviews: scored.reviews.map((review) => ({
              questionId: review.questionId,
              type: review.questionType,
              prompt: review.prompt,
              userAnswerText: review.userAnswerText,
              correctAnswerText: review.correctAnswerText,
              isCorrect: review.correct,
              pointsEarned: review.pointsEarned,
              pointsPossible: review.pointsPossible,
              explanation: review.explanation,
            })),
          }}
          onRestart={() => void handleRetake()}
        />
      </Page>
    );
  }

  if (!currentQuestion) {
    return (
      <Page width="focus">
        <Alert color="blue">
          {isVi
            ? "Bài kiểm tra chưa có câu hỏi."
            : "This quiz has no questions."}
          <Button
            component={Link}
            href="/study/daily-path?tab=quizzes"
            variant="subtle"
          >
            {isVi ? "Về danh sách" : "Back to quizzes"}
          </Button>
        </Alert>
      </Page>
    );
  }

  return (
    <Page>
      <Stack gap="lg">
        {resumedAttempt && (
          <Alert color="blue" role="status">
            {t.quiz.resumedAttemptNote}
          </Alert>
        )}
        {(sendFailed || submitError) && !expired && (
          <Alert color="red" role="alert">
            {isVi
              ? "Chưa nộp được bài. Đáp án vẫn được giữ trên trang; kiểm tra kết nối rồi bấm nộp lại."
              : "Submission failed. Your answers are kept on this page; check your connection and submit again."}
          </Alert>
        )}
        {expired && submitting && (
          <Alert color="blue" role="status">
            {isVi
              ? "Hết giờ - đang nộp bài của bạn…"
              : "Time is up - submitting your answers…"}
          </Alert>
        )}
        {expired && !submitting && (
          <Alert color="orange" role="alert">
            {sendFailed
              ? isVi
                ? "Hết giờ nhưng chưa nộp được bài. Đáp án vẫn được giữ trên trang; kiểm tra kết nối rồi gửi lại ngay - máy chủ chỉ nhận thêm trong ít giây sau giờ kết thúc."
                : "Time is up but your answers could not be sent. They are kept on this page; check your connection and send them again right away - the server only accepts them for a few seconds after the deadline."
              : isVi
                ? "Lượt làm bài đã hết hạn. Bạn có thể bắt đầu lượt mới."
                : "This attempt has expired. You can start a new attempt."}
            <Group gap="xs" mt="xs">
              {sendFailed && (
                <Button onClick={() => void submitAnswers(true)}>
                  {isVi ? "Gửi lại" : "Send again"}
                </Button>
              )}
              <Button variant="subtle" onClick={() => void handleRetake()}>
                {isVi ? "Bắt đầu lượt mới" : "Start a new attempt"}
              </Button>
            </Group>
          </Alert>
        )}
        {/* Top Header */}
        <Group justify="space-between" align="center">
          <Button
            component={Link}
            href="/study/daily-path"
            variant="subtle"
            color="gray"
            size="sm"
            leftSection={<IconArrowLeft size={16} />}
          >
            {t.quiz.exitQuizButton}
          </Button>

          <Stack gap={2} align="center">
            <Text fw={700} fz="sm" c="dark.9">
              {quiz.title}
            </Text>
            <Badge variant="light" color="indigo" size="xs">
              {categoryLabel(quiz.category, isVi)}
            </Badge>
          </Stack>

          <Box style={{ width: 120 }} />
        </Group>

        <Grid gap="md">
          {/* Main Question Area (8 cols) */}
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Card withBorder padding="xl" radius="md">
              <Stack gap="lg">
                {/* Question Info Header */}
                <Group justify="space-between" align="center">
                  <Badge variant="filled" color="indigo" size="lg">
                    {t.quiz.questionPositionLabel
                      .replace("{current}", String(currentIndex + 1))
                      .replace("{total}", String(totalQuestions))}
                  </Badge>

                  <Group gap="xs">
                    <Badge variant="outline" color="gray" size="sm">
                      {currentQuestion.type}
                    </Badge>
                    <Badge variant="dot" color="teal" size="sm">
                      {currentQuestion.points} {t.quiz.pointsUnit}
                    </Badge>
                  </Group>
                </Group>

                <Title order={4} fw={700} c="dark.9">
                  {currentQuestion.title}
                </Title>

                {/* Question Renderer by Type */}
                <Box
                  component="fieldset"
                  disabled={submitting || expired}
                  style={{ border: 0, margin: 0, minWidth: 0 }}
                  py="xs"
                >
                  {currentQuestion.type === "MULTIPLE_CHOICE" && (
                    <MultipleChoiceQuestion
                      question={currentQuestion}
                      selectedOptionId={
                        answers[currentQuestion.id] as string | undefined
                      }
                      onSelectOption={(val) =>
                        setAnswer(currentQuestion.id, val)
                      }
                    />
                  )}

                  {currentQuestion.type === "FILL_BLANK" && (
                    <FillBlankQuestion
                      question={currentQuestion}
                      value={answers[currentQuestion.id] as string | undefined}
                      onChange={(val) => setAnswer(currentQuestion.id, val)}
                    />
                  )}

                  {currentQuestion.type === "REWRITE" && (
                    <RewriteQuestion
                      question={currentQuestion}
                      selectedWords={
                        answers[currentQuestion.id] as string[] | undefined
                      }
                      onChange={(words) => setAnswer(currentQuestion.id, words)}
                    />
                  )}

                  {currentQuestion.type === "REORDER" && (
                    <ReorderQuestion
                      question={currentQuestion}
                      orderedWords={
                        answers[currentQuestion.id] as string[] | undefined
                      }
                      onChange={(words) => setAnswer(currentQuestion.id, words)}
                    />
                  )}

                  {currentQuestion.type === "MATCHING" && (
                    <MatchingQuestion
                      question={currentQuestion}
                      userPairs={
                        answers[currentQuestion.id] as
                          Record<string, string> | undefined
                      }
                      onChange={(pairs) => setAnswer(currentQuestion.id, pairs)}
                    />
                  )}
                </Box>

                {/* Prev / Next Navigation */}
                <Group justify="space-between" mt="md">
                  <Button
                    variant="default"
                    size="sm"
                    disabled={currentIndex === 0}
                    onClick={prevQuestion}
                    leftSection={<IconChevronLeft size={16} />}
                  >
                    {t.quiz.prevQuestion}
                  </Button>

                  <Button
                    variant="filled"
                    color="indigo"
                    size="sm"
                    disabled={currentIndex === totalQuestions - 1}
                    onClick={nextQuestion}
                    rightSection={<IconChevronRight size={16} />}
                  >
                    {t.quiz.nextQuestion}
                  </Button>
                </Group>
              </Stack>
            </Card>
          </Grid.Col>

          {/* Palette & Timer Sidebar (4 cols) */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <QuizTimerPalette
              questions={quiz.questions}
              currentIndex={currentIndex}
              answers={answers}
              flaggedIds={flaggedIds}
              timeRemainingFormatted={timeRemainingFormatted}
              timeRemainingSeconds={timeRemainingSeconds}
              onSelectQuestion={jumpToQuestion}
              onToggleFlag={toggleFlag}
              onSubmit={handleSubmit}
              submitting={submitting || expired}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </Page>
  );
}
