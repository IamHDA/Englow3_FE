"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gradingForm, reviewPayload } from "@englow3/contracts";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useRecoverableForm } from "@/shared/hooks/useRecoverableForm";
import {
  ApiError,
  gradingMutations,
  gradingQueries,
  type AiDraft,
  type Grading,
} from "@englow3/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import {
  COMPLETED_STATUS,
  GRADING_REVIEW_COPY,
  REVIEWABLE_STATUS,
} from "../constants/review";
import {
  reviewDraftSchema,
  type GradingReviewDraft,
} from "../schemas/reviewDraft";

/** How long a teacher waits for the AI's draft before the screen says it did not come. */
const AI_DRAFT_WAIT_MS = 120_000;
const AI_DRAFT_POLL_MS = 3_000;

export function useGradingReview({
  grading,
  actor,
  admin,
  onChanged,
  onClose,
}: {
  grading: Grading;
  actor: string;
  admin: boolean;
  onChanged: (value: Grading) => void;
  onClose: () => void;
}) {
  const { isVi } = useLanguage();
  const copy = GRADING_REVIEW_COPY[isVi ? "vi" : "en"];
  const [initial] = useState<GradingReviewDraft>(() => {
    const form = gradingForm(grading);
    return grading.report || grading.aiDraft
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
  // The reviewers are asked for each time the assignment is opened, and never
  // taken from an earlier time: who may be assigned changes.
  const reviewersQuery = useQuery({
    ...gradingQueries.reviewers(api),
    enabled: assignmentOpen && admin,
    gcTime: 0,
  });
  const reviewers =
    admin && assignmentOpen && !reviewersQuery.isFetching
      ? (reviewersQuery.data ?? [])
      : [];
  const reviewersError =
    admin &&
    assignmentOpen &&
    !reviewersQuery.isFetching &&
    reviewersQuery.isError;
  const reviewersLoading = admin && assignmentOpen && reviewersQuery.isFetching;
  const { mutateAsync: assignGrading } = useMutation(
    gradingMutations.assign(api),
  );
  const { mutateAsync: reviewGrading } = useMutation(
    gradingMutations.review(api),
  );
  const { mutateAsync: correctGrading } = useMutation(
    gradingMutations.correct(api),
  );
  const [assignmentError, setAssignmentError] = useState<string | null>(null);
  // Asking the AI for a draft: the request is queued, then the detail is read again until `aiDraft` shows up.
  const { mutateAsync: requestDraft } = useMutation(
    gradingMutations.requestAiDraft(api),
  );
  const [aiRequested, setAiRequested] = useState(false);
  const [aiTimedOut, setAiTimedOut] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const draftQuery = useQuery({
    ...gradingQueries.detail(api, grading.id),
    enabled: aiRequested && !aiTimedOut,
    refetchInterval: AI_DRAFT_POLL_MS,
    gcTime: 0,
  });
  const arrivedDraft: AiDraft | null = aiRequested
    ? (draftQuery.data?.aiDraft ?? null)
    : null;
  const aiWaiting = aiRequested && !arrivedDraft && !aiTimedOut;
  // The draft is put into the form as soon as it arrives, unless the teacher has already started typing: then it waits
  // for "Use the AI draft".
  const autoFilled = useRef(false);
  const { setValue, dirty } = draft;
  useEffect(() => {
    if (!arrivedDraft || autoFilled.current) return;
    autoFilled.current = true;
    if (dirty) return;
    const filled = gradingForm({
      ...grading,
      report: null,
      transcript: null,
      aiDraft: arrivedDraft,
    });
    setValue((previous) => ({ ...filled, note: previous.note }));
  }, [arrivedDraft, dirty, grading, setValue]);
  useEffect(() => {
    if (!aiWaiting) return;
    const timer = window.setTimeout(
      () => setAiTimedOut(true),
      AI_DRAFT_WAIT_MS,
    );
    return () => window.clearTimeout(timer);
  }, [aiWaiting]);
  const pending = useRef(false);
  const canReview =
    grading.status === REVIEWABLE_STATUS &&
    (admin || grading.assignedTo === actor);
  const correcting = grading.status === COMPLETED_STATUS && admin;
  const canEdit = canReview || correcting;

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
  async function askAi() {
    if (pending.current || !canReview) return;
    pending.current = true;
    setBusy(true);
    setAiError(null);
    setAiTimedOut(false);
    try {
      await requestDraft({ id: grading.id, revision: grading.revision });
      setAiRequested(true);
    } catch (failure) {
      const code = failure instanceof ApiError ? failure.code : null;
      if (code === "AI_DRAFT_IN_PROGRESS" || code === "AI_DRAFT_EXISTS") {
        setAiRequested(true);
      } else {
        setAiError(
          code === "AI_UNAVAILABLE"
            ? copy.aiUnavailable
            : code === "AI_DAILY_LIMIT_REACHED"
              ? copy.aiLimit
              : code === "CONTENT_CHANGED"
                ? copy.conflict
                : copy.aiFailed,
        );
      }
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  /** Fills the criteria, summary and transcript from the AI's draft; the reason stays the teacher's own. */
  function applyAiDraft() {
    const source = arrivedDraft ?? grading.aiDraft;
    if (!source) return;
    const filled = gradingForm({
      ...grading,
      report: null,
      transcript: null,
      aiDraft: source,
    });
    draft.setValue((previous) => ({ ...filled, note: previous.note }));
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
        await assignGrading({
          id: grading.id,
          revision: grading.revision,
          expectedAssignee: grading.assignedTo,
          reviewer: admin ? reviewer : actor,
          note: draft.value.note.trim() || copy.assignmentNote,
        }),
      );
      setAssignmentOpen(false);
    } catch (failure) {
      setAssignmentError(
        failure instanceof ApiError && failure.code === "CONTENT_CHANGED"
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
      const result = await (correcting ? correctGrading : reviewGrading)({
        id: grading.id,
        ...payload,
      });
      draft.markSaved();
      onChanged(result);
    } catch (failure) {
      setError(
        failure instanceof ApiError && failure.code === "CONTENT_CHANGED"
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
    retryReviewers: () => void reviewersQuery.refetch(),
    assign,
    askAi,
    applyAiDraft,
    arrivedDraft,
    aiWaiting,
    aiTimedOut,
    aiError,
    scoredCount: scored.length,
    scoredKeys: scored.map((item) => item.key),
    average,
  };
}
export type GradingReviewEditorModel = ReturnType<typeof useGradingReview>;
