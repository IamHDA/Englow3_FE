import { ExamAttemptMode, examMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

import { api } from "@/lib/api/client";
import { backendCodeOf } from "@/lib/errors";

import { toSubmitInput, type ExamAnswers, type Paper } from "./answers";

const AUTOSAVE_MS = 600;
const PRESENCE_INTERVAL_MS = 30_000;

/**
 * Keeps an attempt's answers on the server as the learner works: a save 600 ms
 * after the last change (as on the web), carrying the draft version so another
 * device's newer save is never overwritten. If the server reports the draft
 * changed elsewhere, saving stops and the screen says so.
 */
export function useExamAutosave(
  attemptId: string,
  paper: Paper | undefined,
  initialVersion: number | null,
) {
  const { mutateAsync: save } = useMutation(examMutations.saveDraft(api));
  const active = useRef({
    id: attemptId,
    version: initialVersion,
    latest: null as ExamAnswers | null,
    flight: null as Promise<boolean> | null,
    blocked: false,
  });
  const [blocked, setBlocked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  // The last save failure, so the screen can word it by its code.
  const [saveFailure, setSaveFailure] = useState<unknown>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (active.current.id !== attemptId) {
      active.current = {
        id: attemptId,
        version: initialVersion,
        latest: null,
        flight: null,
        blocked: false,
      };
      setBlocked(false);
      setSaving(false);
      setSaveError(false);
      setLastSavedAt(null);
    } else if (active.current.version === null && initialVersion !== null) {
      active.current.version = initialVersion;
    }
  }, [attemptId, initialVersion]);

  const flush = useCallback(
    async (answers?: ExamAnswers): Promise<boolean> => {
      const context = active.current;
      if (!paper || context.id !== attemptId || context.blocked) return false;
      if (answers) context.latest = answers;
      if (timer.current) clearTimeout(timer.current);
      if (context.flight) return context.flight;
      const run = async () => {
        setSaving(true);
        setSaveError(false);
        try {
          while (context === active.current && context.latest) {
            const snapshot = context.latest;
            context.latest = null;
            try {
              const saved = await save({
                attemptId: context.id,
                version: context.version ?? 0,
                answers: toSubmitInput(paper, snapshot),
              });
              context.version = saved.version;
              if (context === active.current) setLastSavedAt(saved.savedAt);
            } catch (failure) {
              context.latest ??= snapshot;
              context.blocked = backendCodeOf(failure) === "CONTENT_CHANGED";
              if (context === active.current) {
                setBlocked(context.blocked);
                setSaveError(true);
                setSaveFailure(failure);
              }
              return false;
            }
          }
          return context === active.current;
        } finally {
          if (context === active.current) setSaving(false);
        }
      };
      context.flight = run();
      try {
        return await context.flight;
      } finally {
        context.flight = null;
      }
    },
    [attemptId, paper, save],
  );

  const schedule = useCallback(
    (answers: ExamAnswers) => {
      active.current.latest = answers;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void flush(), AUTOSAVE_MS);
    },
    [flush],
  );

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      // An old response cannot update the next screen or start another save.
      active.current = { ...active.current, latest: null, flight: null };
    },
    [],
  );

  return {
    schedule,
    flush,
    blocked,
    saving,
    saveError,
    saveFailure,
    lastSavedAt,
  };
}

/**
 * A full sitting tells the server every 30 seconds that the learner is still
 * there; one nobody reports on is ended by the backend. `closed` turns true if
 * the server says the sitting is over.
 */
export function useExamPresence(
  attemptId: string,
  mode: ExamAttemptMode | undefined,
  active: boolean,
) {
  const { mutateAsync: heartbeat } = useMutation(examMutations.heartbeat(api));
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (mode !== ExamAttemptMode.FULL || !active) return;
    let stopped = false;
    const beat = async () => {
      try {
        const open = await heartbeat({ attemptId });
        if (!stopped && open === false) setClosed(true);
      } catch {
        // A missed beat is retried on the next tick.
      }
    };
    void beat();
    const timer = setInterval(() => void beat(), PRESENCE_INTERVAL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [attemptId, mode, active, heartbeat]);

  return closed;
}
