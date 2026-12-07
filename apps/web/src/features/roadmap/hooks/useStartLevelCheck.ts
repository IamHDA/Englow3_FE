"use client";

import { examMutations, ExamSectionType, roadmapMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";

import {
  GENERIC_ROADMAP_ERROR,
  ROADMAP_ERROR_MESSAGES,
} from "../constants/roadmap";

/** Where the attempt is sat, section by section. */
const sectionSittingHref = (attemptId: string) =>
  `/exams/sections/${attemptId}`;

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
  const { mutateAsync: startLevelCheck, isPending: starting } = useMutation(
    roadmapMutations.startLevelCheck(api),
  );
  const { mutateAsync: skipSection } = useMutation(
    examMutations.skipSection(api),
  );
  const [skipping, setSkipping] = useState(false);
  const [navigating, startNavigation] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const begin = useCallback(
    async (includeSpeaking: boolean) => {
      setErrorMessage(null);
      const explain = (failure: unknown) => {
        const code = backendCodeOf(failure);
        const words =
          (code && ROADMAP_ERROR_MESSAGES[code]) || GENERIC_ROADMAP_ERROR;
        setErrorMessage(isVi ? words.vi : words.en);
      };

      let attemptId: string;
      let resumed: boolean;
      try {
        const started = await startLevelCheck();
        attemptId = started.examAttemptId;
        resumed = started.resumed;
      } catch (failure) {
        explain(failure);
        return;
      }

      if (!includeSpeaking) {
        setSkipping(true);
        try {
          await skipSection({
            attemptId,
            section: ExamSectionType.SPEAKING,
          });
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
    [startLevelCheck, skipSection, router, isVi],
  );

  return {
    begin,
    pending: starting || skipping || navigating,
    errorMessage,
  };
}
