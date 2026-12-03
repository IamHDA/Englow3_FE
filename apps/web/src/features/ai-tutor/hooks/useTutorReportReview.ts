"use client";

import { useRef, useState } from "react";

import {
  useReviewTutorReportMutation,
  useTutorReportLazyQuery,
} from "@/lib/graphql/generated/hooks";
import type { TutorReviewInput } from "@/lib/graphql/generated/schemaTypes";
import { useLanguage } from "@/shared/hooks/useLanguage";

import { TutorReportAction } from "../constants/tutorReview";
import type { TutorReport, TutorReportDraft } from "../types";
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
 *
 * `report` is only ever what the latest `open` fetched: reopening a report,
 * also after an answer, shows nothing until the new fetch is back, never the
 * previous one with blank fields. An open that was replaced or closed before
 * its fetch came back is ignored, so a slow answer cannot overwrite the report
 * or the fields of the one opened after it.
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
  /**
   * What the latest `open` fetched; null until that fetch is back. Kept here
   * rather than read from the query, which cannot say which open its data
   * belongs to and still holds the last fetch while the next is on its way.
   */
  const [report, setReport] = useState<TutorReport | null>(null);
  /** How many times the window has been opened or closed; an open is current only while it is the last. */
  const latestOpen = useRef(0);
  const [getReport, detail] = useTutorReportLazyQuery({
    fetchPolicy: "network-only",
  });
  const [reviewReport] = useReviewTutorReportMutation();

  async function open(id: string) {
    const thisOpen = ++latestOpen.current;
    setSelected(id);
    setReport(null);
    onError(null);
    setDraft(reportDraftOf());
    try {
      const result = await getReport({ variables: { id } });
      if (thisOpen !== latestOpen.current) return;
      setReport(result.data?.tutorReport ?? null);
      setDraft(reportDraftOf(result.data?.tutorReport));
    } catch {
      if (thisOpen !== latestOpen.current) return;
      onError(
        tr(
          "Không mở được báo cáo. Báo cáo có thể đã được phân công lại.",
          "Could not open this report. Its assignment may have changed.",
        ),
      );
    }
  }

  function close() {
    latestOpen.current += 1;
    setSelected(null);
    setReport(null);
  }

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
