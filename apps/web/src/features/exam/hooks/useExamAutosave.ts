"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { examMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { backendCodeOf } from "@/shared/network/loadError";
import { toAnswerInputs, type ExamAnswers } from "../examAnswers";

type Answers = ExamAnswers;
export type ExamAutosaveStatus =
  "idle" | "saving" | "saved" | "error" | "conflict";
type Active = {
  id: string;
  version: number;
  saved: string;
  latest: Answers;
  blocked: boolean;
  flight: Promise<boolean> | null;
};
export function useExamAutosave(id: string | null, answers: Answers) {
  const { mutateAsync: save } = useMutation(examMutations.saveDraft(api));
  const active = useRef<Active | null>(null);
  const [status, setStatus] = useState<ExamAutosaveStatus>("idle");
  // Why the last save failed, so the alert can say what the server answered.
  const [failure, setFailure] = useState<unknown>(null);
  useEffect(
    () => () => {
      active.current = null;
    },
    [],
  );
  const initialize = useCallback(
    (
      attemptId: string,
      version: number,
      serverAnswers: Answers,
      localAnswers: Answers,
    ) => {
      setFailure(null);
      active.current = {
        id: attemptId,
        version,
        saved: JSON.stringify(serverAnswers),
        latest: localAnswers,
        blocked: false,
        flight: null,
      };
      setStatus(
        JSON.stringify(serverAnswers) === JSON.stringify(localAnswers)
          ? "saved"
          : "idle",
      );
    },
    [],
  );
  const flush = useCallback(
    async (currentAnswers?: Answers): Promise<boolean> => {
      const context = active.current;
      if (!context || context.blocked) return false;
      if (currentAnswers) context.latest = currentAnswers;
      if (context.flight) {
        const ok = await context.flight;
        return ok && !context.blocked;
      }
      const run = async () => {
        try {
          while (
            context === active.current &&
            JSON.stringify(context.latest) !== context.saved
          ) {
            const snapshot = JSON.stringify(context.latest);
            setStatus("saving");
            const draft = await save({
              attemptId: context.id,
              version: context.version,
              answers: toAnswerInputs(context.latest),
            });
            context.version = draft.version;
            context.saved = snapshot;
          }
          if (context === active.current) {
            setStatus("saved");
            setFailure(null);
          }
          return context === active.current;
        } catch (error) {
          if (context !== active.current) return false;
          context.blocked = backendCodeOf(error) === "CONTENT_CHANGED";
          setFailure(error);
          setStatus(context.blocked ? "conflict" : "error");
          return false;
        }
      };
      context.flight = run();
      try {
        return await context.flight;
      } finally {
        context.flight = null;
      }
    },
    [save],
  );
  useEffect(() => {
    if (!id || active.current?.id !== id) return;
    active.current.latest = answers;
    if (
      active.current.blocked ||
      JSON.stringify(answers) === active.current.saved
    )
      return;
    const timer = setTimeout(() => void flush(), 600);
    return () => clearTimeout(timer);
  }, [id, answers, flush]);
  return { initialize, flush, status, failure };
}
