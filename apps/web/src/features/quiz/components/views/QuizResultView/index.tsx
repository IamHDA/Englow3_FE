"use client";

import { Alert, Button, Stack } from "@mantine/core";
import { useRouter } from "next/navigation";

import { useQuizAttemptResultQuery } from "@/lib/graphql/generated/hooks";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";
import { isWellFormedId } from "@/shared/network/loadError";
import { useLanguage } from "@/shared/hooks/useLanguage";

import { QuizResultSummary } from "../../blocks/QuizResultSummary";
import { QuizSittingSkeleton } from "../../blocks/QuizSittingSkeleton";
import type { QuizSessionResult } from "../../../types";

interface QuizResultViewProps {
  attemptId: string;
}

export function QuizResultView({ attemptId }: QuizResultViewProps) {
  const { isVi, t } = useLanguage();
  const router = useRouter();
  const validAttemptId = isWellFormedId(attemptId);
  const { data, loading, error, refetch } = useQuizAttemptResultQuery({
    variables: { id: attemptId },
    skip: !validAttemptId,
    fetchPolicy: "network-only",
  });

  if (loading && !data) return <QuizSittingSkeleton />;
  if (error || !data) {
    return (
      <Page width="focus">
        <LoadErrorState
          error={error}
          kind={!error || !validAttemptId ? "not-found" : undefined}
          thing={{ vi: "kết quả", en: "quiz result" }}
          back={{
            href: "/study/daily-path?tab=quizzes",
            label: t.quiz.backToQuizzesButton,
          }}
          onRetry={() => void refetch().catch(() => undefined)}
        />
      </Page>
    );
  }

  const attempt = data.quizAttempt;
  if (attempt.status !== "SCORED") {
    return (
      <Page width="focus">
        <Stack gap="md" align="center">
          <Alert color="orange" role="alert">
            {isVi
              ? "Lượt này chưa có kết quả đã chấm."
              : "This attempt does not have a scored result yet."}
          </Alert>
          <Button onClick={() => router.push(`/study/quiz/${attempt.quizId}`)}>
            {isVi ? "Mở bài kiểm tra" : "Open quiz"}
          </Button>
        </Stack>
      </Page>
    );
  }

  const result: QuizSessionResult = {
    quizId: attempt.quizId,
    quizTitle: attempt.quizTitle,
    score: attempt.score ?? 0,
    totalPoints: attempt.maxScore,
    scorePercent: Math.round(attempt.scorePercentage ?? 0),
    isPassed: attempt.passed ?? false,
    timeSpentSeconds: attempt.submittedAt
      ? Math.max(
          0,
          Math.round(
            (Date.parse(attempt.submittedAt) - Date.parse(attempt.startedAt)) /
              1000,
          ),
        )
      : 0,
    reviews: attempt.reviews.map((review) => ({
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
  };

  return (
    <Page width="focus">
      <QuizResultSummary
        attemptId={attempt.id}
        result={result}
        onRestart={() => router.push(`/study/quiz/${attempt.quizId}`)}
      />
    </Page>
  );
}
