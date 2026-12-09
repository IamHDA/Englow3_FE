import { ExamSectionType, examMutations, roadmapMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { useCallback, useState } from "react";

import { api } from "@/lib/api/client";
import { errorMessage } from "@/lib/errors";

import { ROADMAP_ERRORS } from "./roadmap";

/**
 * Starts the learner's level check and opens its first section on the section
 * sitting screen. When they chose not to do Speaking, that section is skipped
 * right after the attempt opens, so the level comes from Reading and Listening
 * as soon as those are scored.
 */
export function useStartLevelCheck() {
  const { mutateAsync: startLevelCheck, isPending: starting } = useMutation(
    roadmapMutations.startLevelCheck(api),
  );
  const { mutateAsync: skipSection } = useMutation(
    examMutations.skipSection(api),
  );
  const [skipping, setSkipping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const begin = useCallback(
    async (includeSpeaking: boolean) => {
      setError(null);
      let attemptId: string;
      let resumed: boolean;
      try {
        const started = await startLevelCheck();
        attemptId = started.examAttemptId;
        resumed = started.resumed;
      } catch (failure) {
        setError(errorMessage(failure, ROADMAP_ERRORS));
        return;
      }
      if (!includeSpeaking) {
        setSkipping(true);
        try {
          await skipSection({ attemptId, section: ExamSectionType.SPEAKING });
        } catch (failure) {
          // An attempt that was already open may be past the point where
          // Speaking can be skipped; carry on with it as it stands.
          if (!resumed) {
            setError(errorMessage(failure, ROADMAP_ERRORS));
            return;
          }
        } finally {
          setSkipping(false);
        }
      }
      router.push({
        pathname: "/exams/sections/[attemptId]",
        params: { attemptId },
      });
    },
    [startLevelCheck, skipSection],
  );

  return { begin, pending: starting || skipping, error };
}
