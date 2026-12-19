"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { isWellFormedId } from "@/shared/network/loadError";

import {
  parseTutorStudyContext,
  tutorContextParams,
  type TutorStudyContext,
} from "./tutorStudyContext";

const CONVERSATION_PARAM = "conversation";

const INVALID_CONTEXT_LINK =
  "Liên kết ngữ cảnh không hợp lệ / Invalid study context link";

/** What the address bar currently asks for: a conversation to open and a study context to ask about. */
function readLocation() {
  const params = new URL(window.location.href).searchParams;
  return {
    conversationId: params.get(CONVERSATION_PARAM),
    ...parseTutorStudyContext(params),
  };
}

type TutorUrlStateOptions = {
  /** The signed-in account. Nothing is read from the address until there is one. */
  userId?: string;
  /** The open conversation, mirrored into the address. */
  conversationId?: string;
  open: (id: string) => Promise<void>;
  reset: () => void;
  /** Reports the banner message to show - the invalid-link text, or null to clear it. */
  onError: (message: string | null) => void;
};

/**
 * Keeps the tutor page and its address in step: opens the conversation the
 * link names, restores the study context it carries, follows back/forward, and
 * writes the open conversation into the address.
 */
export function useTutorUrlState({
  userId,
  conversationId,
  open,
  reset,
  onError,
}: TutorUrlStateOptions) {
  const [selectedContext, setSelectedContext] = useState<
    TutorStudyContext | undefined
  >();
  const initialized = useRef<string | null>(null);

  useEffect(() => {
    if (!userId || initialized.current === userId) return;
    initialized.current = userId;
    const { conversationId: id, context, invalid } = readLocation();
    const user = userId;
    queueMicrotask(() => {
      if (initialized.current === user) {
        setSelectedContext(context);
        onError(invalid ? INVALID_CONTEXT_LINK : null);
      }
    });
    if (id && isWellFormedId(id)) void open(id);
  }, [userId, open, onError]);

  useEffect(() => {
    const listener = () => {
      const { conversationId: id, context, invalid } = readLocation();
      setSelectedContext(context);
      onError(invalid ? INVALID_CONTEXT_LINK : null);
      if (id && isWellFormedId(id)) void open(id);
      else reset();
    };
    window.addEventListener("popstate", listener);
    return () => window.removeEventListener("popstate", listener);
  }, [open, reset, onError]);

  useEffect(() => {
    if (!conversationId) return;
    const url = new URL(window.location.href);
    url.searchParams.set(CONVERSATION_PARAM, conversationId);
    window.history.replaceState(null, "", url);
  }, [conversationId]);

  /** Opens a conversation from the list, dropping the study context of the link. */
  const choose = useCallback(
    (id: string) => {
      setSelectedContext(undefined);
      onError(null);
      const url = new URL(window.location.href);
      url.searchParams.set(CONVERSATION_PARAM, id);
      for (const key of tutorContextParams) url.searchParams.delete(key);
      window.history.pushState(null, "", url);
      void open(id);
    },
    [open, onError],
  );

  /** Leaves the open conversation for an empty one, dropping the study context of the link. */
  const startNew = useCallback(() => {
    reset();
    onError(null);
    const url = new URL(window.location.href);
    url.searchParams.delete(CONVERSATION_PARAM);
    for (const key of tutorContextParams) url.searchParams.delete(key);
    setSelectedContext(undefined);
    window.history.pushState(null, "", url);
  }, [reset, onError]);

  return { selectedContext, choose, startNew };
}
