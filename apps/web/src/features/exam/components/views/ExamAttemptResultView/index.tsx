"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, ExamAttemptStatus, examQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";
import {
  EXAM_HISTORY_PATH,
  attemptResultPath,
  paperPath,
} from "@/shared/constants/examNavigation";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useVisiblePolling } from "@/shared/hooks/useVisiblePolling";
import { SITTING_POLL_INTERVAL_MS } from "../../../constants/sectionSitting";
import { attemptPath } from "../../../examHistory";
import { flattenPaper } from "../../../examParts";
import { markedCount, sittingStillChanging } from "../../../sectionResults";
import { AwaitingMarksReview } from "../../blocks/AwaitingMarksReview";
import { ExamResultView } from "../../blocks/ExamResultView";
import { ExamAttemptResultSkeleton } from "./ExamAttemptResultSkeleton";

/** What the backend answers (409) when the attempt is not scored yet, so it has no review to give. */
const RESULT_NOT_READY_CODE = "ATTEMPT_RESULT_NOT_READY";

function isNotReady(error: unknown): boolean {
  return error instanceof ApiError && error.code === RESULT_NOT_READY_CODE;
}

/**
 * A closed attempt read again, however it was sat: the one place a learner
 * reviews their answers.
 *
 * Once it is scored this is the full review - every question with the learner's
 * answer, the key and the explanation - and, for an attempt handed in section
 * by section, the marks of the Writing and Speaking answers beside it. Until
 * then (the AI or a teacher is still marking) the result does not exist, so the
 * page falls back on the sections: each one's state, and the written and spoken
 * answers with their marks so far. It reads the sections again while anything
 * can still change, and swaps to the full review when the attempt is scored.
 *
 * An attempt that is still open belongs on the page it is sat on and is sent there.
 */
export function ExamAttemptResultView({ attemptId }: { attemptId: string }) {
  const router = useRouter();
  const { isVi } = useLanguage();
  const resultPath = attemptResultPath(attemptId);

  const result = useQuery({
    ...examQueries.result(api, attemptId),
    staleTime: 0,
  });
  const notReady = isNotReady(result.error);
  // The result carries no Writing or Speaking marks, which only the sections read has.
  const sectioned = Boolean(result.data?.deadlineAt);
  // Asked for at once, beside the result and the paper, rather than once the result has said it is needed: the
  // three reads take seconds each, and one after the other they made the page wait for their sum.
  const sections = useQuery({
    ...examQueries.sections(api, attemptId),
    staleTime: 0,
  });
  const needsSitting = notReady || sectioned;
  // Only a read made since this page opened is the sitting as it stands: the sections page and an earlier visit
  // leave theirs in the cache, and an open sitting read from there would send a closed one back to be sat.
  const [openedAt] = useState(() => Date.now());
  const sitting =
    sections.dataUpdatedAt >= openedAt ? sections.data : undefined;

  // Whichever read has answered says whether the attempt is still open.
  const known =
    result.data ??
    (sitting && {
      id: sitting.attemptId,
      examId: sitting.examId,
      status: sitting.status,
      deadlineAt: sitting.deadlineAt,
    });
  const elsewhere =
    known && attemptPath(known) !== resultPath ? attemptPath(known) : null;

  useEffect(() => {
    if (elsewhere) router.replace(elsewhere);
  }, [elsewhere, router]);

  // Read as long as marks can still arrive, and until the result exists once the attempt is scored.
  useVisiblePolling(
    async () => {
      const fresh = (await sections.refetch({ throwOnError: true })).data;
      if (fresh?.status !== ExamAttemptStatus.SCORED) return;
      // Scored since the page was opened, or a late mark moved the score: read the review it has now.
      if (!result.data || markedCount(fresh) > markedCount(sitting))
        await result.refetch();
    },
    sitting !== undefined &&
      (sittingStillChanging(sitting) ||
        (sitting.status === ExamAttemptStatus.SCORED && !result.data)),
    SITTING_POLL_INTERVAL_MS,
  );

  // Not kept after the visit: the links to the paper's audio and images are signed and expire.
  const paper = useQuery({
    ...examQueries.paper(api, attemptId),
    gcTime: 0,
    enabled: !elsewhere,
  });
  const { flatQuestions } = useMemo(
    () => flattenPaper(paper.data),
    [paper.data],
  );

  // A failed read of something already on screen (a poll that missed) leaves the page as it is.
  const failed =
    (!notReady && result.isError && !result.data ? result : null) ??
    (needsSitting && sections.isError && !sitting ? sections : null) ??
    (paper.isError && !paper.data ? paper : null);
  if (failed)
    return (
      <Page>
        <LoadErrorState
          error={failed.error}
          thing={{ vi: "lượt thi", en: "attempt" }}
          back={{
            href: EXAM_HISTORY_PATH,
            label: isVi ? "Về lịch sử làm đề" : "Back to exam history",
          }}
          onRetry={() => void failed.refetch()}
        />
      </Page>
    );

  // One skeleton for every wait, and the one the route's own loading.tsx shows.
  const skeleton = (
    <Page>
      <ExamAttemptResultSkeleton />
    </Page>
  );
  if (
    elsewhere ||
    !paper.data ||
    (!result.data && !notReady) ||
    (sectioned && !sitting)
  )
    return skeleton;

  const attempt = result.data;
  if (attempt)
    return (
      <ExamResultView
        paper={paper.data}
        questions={flatQuestions}
        attempt={attempt}
        productiveAnswers={sitting?.answers}
        onRetake={() => router.push(paperPath(attempt.examId))}
        back={{
          href: EXAM_HISTORY_PATH,
          label: isVi ? "Về lịch sử làm đề" : "Back to exam history",
        }}
      />
    );
  return sitting ? (
    <AwaitingMarksReview sitting={sitting} paper={paper.data} />
  ) : (
    skeleton
  );
}
