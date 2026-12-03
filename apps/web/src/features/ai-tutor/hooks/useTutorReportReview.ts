"use client";

import { useState } from "react";

import {
  useReviewTutorReportMutation,
  useTutorReportLazyQuery,
} from "@/lib/graphql/generated/hooks";
import type { TutorReviewInput } from "@/lib/graphql/generated/schemaTypes";
import { useLanguage } from "@/shared/hooks/useLanguage";

import { TutorReportAction } from "../constants/tutorReview";
import type { TutorReportDraft } from "../types";
import { reportDraftOf } from "./tutorReviewRules";

type TutorReportReviewOptions = {
  /** Runs one task at a time and reports whether it finished. */
  run: (task: () => Promise<unknown>) => Promise<boolean>;
  /** Reports the banner message to show - or null to clear it. */
  onError: (message: string | null) => void;
  /** Reloads the queue of reports on screen. */
  refetchReports: () => Promise<unknown>;
};

/**
 * Reading one report and answering it: assign it, write a proposal, settle it
 * or close it with a reason.
 *
 * The report is always fetched fresh, and the reviewer's fields start from
 * what it says once it has arrived (blank until then, and blank if it never
 * does). After every answer the report is opened again, so the fields show
 * what the backend now holds, and the queue is reloaded.
 */
export function useTutorReportReview({
  run,
  onError,
  refetchReports,
}: TutorReportReviewOptions) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  /** The id of the report in the window; null while it is closed. */
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState<TutorReportDraft>(reportDraftOf());
  const [getReport, detail] = useTutorReportLazyQuery({
    fetchPolicy: "network-only",
  });
  const [reviewReport] = useReviewTutorReportMutation();
  /** The fetched report, once it is the one that was asked for. */
  const report =
    detail.data?.tutorReport.id === selected ? detail.data.tutorReport : null;

  async function open(id: string) {
    setSelected(id);
    onError(null);
    setDraft(reportDraftOf());
    try {
      const result = await getReport({ variables: { id } });
      setDraft(reportDraftOf(result.data?.tutorReport));
    } catch {
      onError(
        tr(
          "Không mở được báo cáo. Báo cáo có thể đã được phân công lại.",
          "Could not open this report. Its assignment may have changed.",
        ),
      );
    }
  }

  const close = () => setSelected(null);

  const changeDraft = (change: Partial<TutorReportDraft>) =>
    setDraft((current) => ({ ...current, ...change }));

  async function answer(input: TutorReviewInput) {
    if (!selected) return false;
    return run(async () => {
      await reviewReport({ variables: { id: selected, input } });
      await open(selected);
      await refetchReports();
    });
  }

  const assign = () =>
    answer({ action: TutorReportAction.ASSIGN, assignedTo: draft.assignee });

  const propose = () =>
    answer({
      action: TutorReportAction.PROPOSE,
      note: draft.reviewNote,
      correction: draft.correction,
    });

  const resolve = () =>
    answer({ action: TutorReportAction.RESOLVE, note: draft.reviewNote });

  const dismiss = () =>
    answer({ action: TutorReportAction.DISMISS, note: draft.reviewNote });

  return {
    selected,
    report,
    loading: detail.loading,
    draft,
    open,
    close,
    changeDraft,
    assign,
    propose,
    resolve,
    dismiss,
  };
}
