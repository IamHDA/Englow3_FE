"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { examQueries } from "@englow3/api";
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
import { attemptPath } from "../../../examHistory";
import { flattenPaper } from "../../../examParts";
import { ExamResultView } from "../../blocks/ExamResultView";
import { ExamAttemptResultSkeleton } from "./ExamAttemptResultSkeleton";

/**
 * A closed attempt of a paper sat in one go, read again from the history: the
 * same review the learner saw on handing it in. An attempt that belongs on
 * another page (a sectioned one, or one still open) is sent there.
 */
export function ExamAttemptResultView({ attemptId }: { attemptId: string }) {
  const router = useRouter();
  const { isVi } = useLanguage();
  const resultPath = attemptResultPath(attemptId);

  const result = useQuery({
    ...examQueries.result(api, attemptId),
    staleTime: 0,
  });
  const elsewhere =
    result.data && attemptPath(result.data) !== resultPath
      ? attemptPath(result.data)
      : null;

  useEffect(() => {
    if (elsewhere) router.replace(elsewhere);
  }, [elsewhere, router]);

  // Not kept after the visit: the links to the paper's audio and images are signed and expire.
  const paper = useQuery({
    ...examQueries.paper(api, attemptId),
    gcTime: 0,
    enabled: Boolean(result.data) && !elsewhere,
  });
  const { flatQuestions } = useMemo(
    () => flattenPaper(paper.data),
    [paper.data],
  );

  const error = result.error ?? paper.error;
  if (error)
    return (
      <Page>
        <LoadErrorState
          error={error}
          thing={{ vi: "lượt thi", en: "attempt" }}
          back={{
            href: EXAM_HISTORY_PATH,
            label: isVi ? "Về lịch sử làm đề" : "Back to exam history",
          }}
          onRetry={() =>
            void (result.error ? result.refetch() : paper.refetch())
          }
        />
      </Page>
    );

  if (!result.data || !paper.data || elsewhere)
    return (
      <Page>
        <ExamAttemptResultSkeleton />
      </Page>
    );

  const attempt = result.data;
  return (
    <ExamResultView
      paper={paper.data}
      questions={flatQuestions}
      attempt={attempt}
      onRetake={() => router.push(paperPath(attempt.examId))}
    />
  );
}
