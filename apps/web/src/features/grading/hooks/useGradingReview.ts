"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  gradingForm,
  reviewPayload,
  type GradingReview,
} from "@englow3/contracts";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useRecoverableForm } from "@/shared/hooks/useRecoverableForm";
import { rest, RestError } from "@/shared/network/rest";
import {
  COMPLETED_STATUS,
  GRADING_REVIEW_COPY,
  REVIEWABLE_STATUS,
} from "../constants/review";
import {
  reviewDraftSchema,
  type GradingReviewDraft,
} from "../schemas/reviewDraft";

export function useGradingReview({
  grading,
  actor,
  admin,
  onChanged,
  onClose,
}: {
  grading: GradingReview;
  actor: string;
  admin: boolean;
  onChanged: (value: GradingReview) => void;
  onClose: () => void;
}) {
  const { isVi } = useLanguage();
  const copy = GRADING_REVIEW_COPY[isVi ? "vi" : "en"];
  const [initial] = useState<GradingReviewDraft>(() => {
    const form = gradingForm(grading);
    return grading.report
      ? form
      : {
          ...form,
          criteria: form.criteria.map((item) => ({ ...item, score: "" })),
        };
  });
  const validateDraft = useCallback(
    (value: unknown) => {
      const parsed = reviewDraftSchema.safeParse(value);
      return (
        parsed.success &&
        parsed.data.criteria.length === initial.criteria.length &&
        parsed.data.criteria.every(
          (item, index) => item.key === initial.criteria[index].key,
        )
      );
    },
    [initial],
  );
  const draft = useRecoverableForm(
    `exam-grading:${grading.id}:${grading.revision}`,
    initial,
    validateDraft,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeCriterion, setActiveCriterion] = useState<string | null>(
    initial.criteria[0].key,
  );
  const [assignmentOpen, setAssignmentOpen] = useState(false);
  const [reviewer, setReviewer] = useState(actor);
  const [reviewerRevision, setReviewerRevision] = useState(0);
  const [reviewerResult, setReviewerResult] = useState<{
    revision: number;
    items?: { id: string; displayName: string }[];
    error?: boolean;
  }>({ revision: -1 });
  const reviewers =
    reviewerResult.revision === reviewerRevision
      ? (reviewerResult.items ?? [])
      : [];
  const reviewersError =
    reviewerResult.revision === reviewerRevision &&
    Boolean(reviewerResult.error);
  const reviewersLoading =
    admin && assignmentOpen && reviewerResult.revision !== reviewerRevision;
  const [assignmentError, setAssignmentError] = useState<string | null>(null);
  const pending = useRef(false);
  const canReview =
    grading.status === REVIEWABLE_STATUS &&
    (admin || grading.assignedTo === actor);
  const correcting = grading.status === COMPLETED_STATUS && admin;
  const canEdit = canReview || correcting;

  useEffect(() => {
    if (!assignmentOpen || !admin) return;
    const abort = new AbortController();
    void rest<{ id: string; displayName: string }[]>(
      "/admin/gradings/reviewers",
      { signal: abort.signal },
    )
      .then((value) => {
        if (!abort.signal.aborted)
          setReviewerResult({ revision: reviewerRevision, items: value });
      })
      .catch(() => {
        if (!abort.signal.aborted)
          setReviewerResult({ revision: reviewerRevision, error: true });
      });
    return () => abort.abort();
  }, [assignmentOpen, admin, reviewerRevision]);

  function close() {
    if (!pending.current) draft.confirmClose(onClose);
  }
  function changeCriterion(
    index: number,
    field: "score" | "feedback",
    value: number | string,
  ) {
    draft.setValue((previous) => ({
      ...previous,
      criteria: previous.criteria.map((item, i) =>
        i === index
          ? field === "score"
            ? { ...item, score: typeof value === "number" ? value : "" }
            : { ...item, feedback: String(value) }
          : item,
      ),
    }));
  }
  function changeText(field: "summary" | "note" | "transcript", value: string) {
    draft.setValue((previous) => ({ ...previous, [field]: value }));
  }
  async function assign() {
    if (
      pending.current ||
      grading.status !== REVIEWABLE_STATUS ||
      (admin &&
        (!reviewers.some((item) => item.id === reviewer) ||
          reviewersLoading ||
          reviewersError))
    )
      return;
    if (draft.dirty && !window.confirm(copy.assignmentDirty)) return;
    pending.current = true;
    setBusy(true);
    setAssignmentError(null);
    try {
      onChanged(
        await rest<GradingReview>(`/admin/gradings/${grading.id}/assign`, {
          method: "POST",
          body: {
            revision: grading.revision,
            expectedAssignee: grading.assignedTo,
            reviewer: admin ? reviewer : actor,
            note: draft.value.note.trim() || copy.assignmentNote,
          },
        }),
      );
      setAssignmentOpen(false);
    } catch (failure) {
      setAssignmentError(
        failure instanceof RestError &&
          [
            "GRADING_ASSIGNMENT_CHANGED",
            "CONCURRENT_UPDATE",
            "GRADE_CHANGED",
          ].includes(failure.code)
          ? copy.assignmentChanged
          : copy.assignmentError,
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function save() {
    if (pending.current || !canEdit) return;
    let payload;
    try {
      const criteria = draft.value.criteria.map((item) => {
        if (typeof item.score !== "number") throw new Error(copy.validation);
        return { ...item, score: item.score };
      });
      payload = reviewPayload({ ...draft.value, criteria }, grading.revision);
    } catch {
      const invalid = draft.value.criteria.find(
        (item) =>
          typeof item.score !== "number" ||
          !Number.isFinite(item.score) ||
          item.score < 0 ||
          item.score > 9 ||
          (item.score * 2) % 1 !== 0 ||
          !item.feedback.trim(),
      );
      if (invalid) setActiveCriterion(invalid.key);
      setError(copy.validation);
      return;
    }
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const result = await rest<GradingReview>(
        `/admin/gradings/${grading.id}/${correcting ? "correct" : "review"}`,
        { method: "POST", body: payload },
      );
      draft.markSaved();
      onChanged(result);
    } catch (failure) {
      setError(
        failure instanceof RestError &&
          [
            "GRADE_CHANGED",
            "GRADING_ASSIGNMENT_CHANGED",
            "CONCURRENT_UPDATE",
          ].includes(failure.code)
          ? copy.conflict
          : copy.saveError,
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  const scored = draft.value.criteria.filter(
    (item) =>
      typeof item.score === "number" &&
      Number.isFinite(item.score) &&
      item.score >= 0 &&
      item.score <= 9 &&
      (item.score * 2) % 1 === 0,
  );
  const average =
    scored.length === draft.value.criteria.length
      ? (
          scored.reduce((total, item) => total + Number(item.score), 0) /
          scored.length
        ).toFixed(1)
      : "—";
  return {
    draft,
    busy,
    error,
    canEdit,
    correcting,
    activeCriterion,
    setActiveCriterion,
    changeCriterion,
    changeText,
    save,
    close,
    assignmentOpen,
    openAssignment: () => {
      setAssignmentError(null);
      setReviewerRevision((value) => value + 1);
      setAssignmentOpen(true);
    },
    closeAssignment: () => {
      if (!pending.current) setAssignmentOpen(false);
    },
    assignmentError,
    reviewer,
    setReviewer,
    reviewers,
    reviewersError,
    reviewersLoading,
    retryReviewers: () => setReviewerRevision((value) => value + 1),
    assign,
    scoredCount: scored.length,
    scoredKeys: scored.map((item) => item.key),
    average,
  };
}
export type GradingReviewEditorModel = ReturnType<typeof useGradingReview>;
