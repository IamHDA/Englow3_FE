"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

import { useStartLevelCheckMutation } from "@/lib/graphql/generated/hooks";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";
import { rest, RestError } from "@/shared/network/rest";

import {
  GENERIC_ROADMAP_ERROR,
  ROADMAP_ERROR_MESSAGES,
} from "../constants/roadmap";

/** Where the attempt is sat, section by section. */
const sectionSittingHref = (attemptId: string) =>
  `/exams/sections/${attemptId}`;
const skipSpeakingPath = (attemptId: string) =>
  `/exam-attempts/${attemptId}/sections/SPEAKING/skip`;

function codeOf(failure: unknown): string | null {
  return failure instanceof RestError ? failure.code : backendCodeOf(failure);
}

/**
 * Starts the learner's level check and takes them to its first section.
 *
 * The learner chooses before starting whether to do the Speaking part. When
 * they do not, the Speaking section is skipped right after the attempt opens
 * (the backend allows that until Speaking is opened), so the level is worked
 * out from Reading and Listening as soon as those are scored.
 */
export function useStartLevelCheck() {
  const router = useRouter();
  const { isVi } = useLanguage();
  const [startLevelCheck, startState] = useStartLevelCheckMutation();
  const [skipping, setSkipping] = useState(false);
  const [navigating, startNavigation] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const begin = useCallback(
    async (includeSpeaking: boolean) => {
      setErrorMessage(null);
      const explain = (failure: unknown) => {
        const code = codeOf(failure);
        const words =
          (code && ROADMAP_ERROR_MESSAGES[code]) || GENERIC_ROADMAP_ERROR;
        setErrorMessage(isVi ? words.vi : words.en);
      };

      let attemptId: string;
      let resumed: boolean;
      try {
        const { data } = await startLevelCheck();
        if (!data) return;
        attemptId = data.startLevelCheck.examAttemptId;
        resumed = data.startLevelCheck.resumed;
      } catch (failure) {
        explain(failure);
        return;
      }

      if (!includeSpeaking) {
        setSkipping(true);
        try {
          await rest(skipSpeakingPath(attemptId), { method: "POST" });
        } catch (failure) {
          // An attempt that was already open may be past the point where
          // Speaking can be skipped; carry on with it as it stands. A fresh
          // one that cannot be skipped stays here so the choice is kept.
          if (!resumed) {
            explain(failure);
            return;
          }
        } finally {
          setSkipping(false);
        }
      }
      startNavigation(() => router.push(sectionSittingHref(attemptId)));
    },
    [startLevelCheck, router, isVi],
  );

  return {
    begin,
    pending: startState.loading || skipping || navigating,
    errorMessage,
  };
}
