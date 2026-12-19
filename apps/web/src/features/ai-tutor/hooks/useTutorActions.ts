"use client";

import { useRef, useState } from "react";

import { ApiError, tutorMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";

import type { TutorReportReason } from "../constants/tutorReportReasons";

type TutorActionsOptions = {
  /** The open conversation, if there is one. */
  conversationId?: string;
  open: (id: string) => Promise<void>;
  refetchHistory: () => Promise<unknown>;
  /** Reports the banner message to show - the failure text, or null to clear it. */
  onError: (message: string | null) => void;
};

/**
 * The things a learner does to a conversation or one of its replies: archive,
 * restore, rename, delete for good, report, and pick an earlier version of an
 * answer.
 *
 * They share one guard, so a second click while one is running does nothing,
 * and one outcome: the history list is refreshed, or the learner is told it
 * did not finish. Each operation returns whether it finished. The callback an
 * operation takes runs the moment the change is saved, before the
 * conversation is reopened, so the window it came from can close.
 */
export function useTutorActions({
  conversationId,
  open,
  refetchHistory,
  onError,
}: TutorActionsOptions) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [busy, setBusy] = useState(false);
  const guard = useRef(false);
  /** One request id per (message, version shown, version picked), so a retry of a pick is the same pick to the backend. */
  const selectionKeys = useRef(new Map<string, string>());
  const { mutateAsync: archiveConversation } = useMutation(
    tutorMutations.archive(api),
  );
  const { mutateAsync: deleteConversation } = useMutation(
    tutorMutations.deleteConversation(api),
  );
  const { mutateAsync: restoreConversation } = useMutation(
    tutorMutations.restore(api),
  );
  const { mutateAsync: renameConversation } = useMutation(
    tutorMutations.rename(api),
  );
  const { mutateAsync: reportMessage } = useMutation(
    tutorMutations.report(api),
  );
  const { mutateAsync: selectAnswer } = useMutation(tutorMutations.select(api));

  async function run(task: () => Promise<unknown>) {
    if (guard.current) return false;
    guard.current = true;
    setBusy(true);
    onError(null);
    try {
      await task();
      await refetchHistory();
      return true;
    } catch {
      onError(
        tr(
          "Chưa hoàn tất thao tác. Vui lòng thử lại.",
          "Could not finish this action. Please try again.",
        ),
      );
      return false;
    } finally {
      guard.current = false;
      setBusy(false);
    }
  }

  const archive = (id: string, onArchived: () => void) =>
    run(async () => {
      await archiveConversation(id);
      onArchived();
    });

  /** Deletes a conversation for good. One that is already gone counts as deleted. */
  const remove = (id: string, onRemoved: () => void) =>
    run(async () => {
      try {
        await deleteConversation(id);
      } catch (failure) {
        if (!(failure instanceof ApiError && failure.status === 404))
          throw failure;
      }
      onRemoved();
    });

  const restore = (id: string) =>
    run(async () => {
      await restoreConversation(id);
      await open(id);
    });

  const rename = (id: string, title: string, onRenamed: () => void) =>
    run(async () => {
      await renameConversation({ id, title });
      onRenamed();
      if (conversationId === id) await open(id);
    });

  const report = async (
    messageId: string,
    reason: TutorReportReason,
    note: string,
    onReported: () => void,
  ) => {
    if (!conversationId) return false;
    return run(async () => {
      await reportMessage({
        conversationId,
        messageId,
        note: `${reason}: ${note}`,
      });
      onReported();
      await open(conversationId);
    });
  };

  const selectReply = (
    messageId: string,
    currentRevision: number,
    revision: number,
    onSelected: () => void,
  ) =>
    run(async () => {
      if (!conversationId || !messageId) return;
      const key = `${messageId}:${currentRevision}:${revision}`;
      if (!selectionKeys.current.has(key))
        selectionKeys.current.set(key, crypto.randomUUID());
      await selectAnswer({
        conversationId,
        messageId,
        revision,
        clientMessageId: selectionKeys.current.get(key)!,
      });
      await open(conversationId);
      onSelected();
    });

  return { busy, archive, remove, restore, rename, report, selectReply };
}
