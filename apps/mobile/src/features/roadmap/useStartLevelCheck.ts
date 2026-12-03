import { router } from "expo-router";
import { useCallback, useState } from "react";

import { errorMessage } from "@/lib/errors";
import { useStartLevelCheckMutation } from "@/lib/graphql/generated";
import { rest, RestError } from "@/lib/rest";

import { ROADMAP_ERRORS } from "./roadmap";

const skipSpeakingPath = (attemptId: string) =>
  `/exam-attempts/${attemptId}/sections/SPEAKING/skip`;

/**
 * Starts the learner's level check and opens its first section on the section
 * sitting screen. When they chose not to do Speaking, that section is skipped
 * right after the attempt opens, so the level comes from Reading and Listening
 * as soon as those are scored.
 */
export function useStartLevelCheck() {
  const [startLevelCheck, startState] = useStartLevelCheckMutation();
  const [skipping, setSkipping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const begin = useCallback(
    async (includeSpeaking: boolean) => {
      setError(null);
      let attemptId: string;
      let resumed: boolean;
      try {
        const { data } = await startLevelCheck();
        if (!data) return;
        attemptId = data.startLevelCheck.examAttemptId;
        resumed = data.startLevelCheck.resumed;
      } catch (failure) {
        setError(errorMessage(failure, ROADMAP_ERRORS));
        return;
      }
      if (!includeSpeaking) {
        setSkipping(true);
        try {
          await rest(skipSpeakingPath(attemptId), { method: "POST" });
        } catch (failure) {
          // An attempt that was already open may be past the point where
          // Speaking can be skipped; carry on with it as it stands.
          if (!resumed) {
            setError(
              ROADMAP_ERRORS[
                failure instanceof RestError ? failure.code : ""
              ] ?? errorMessage(failure, ROADMAP_ERRORS),
            );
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
    [startLevelCheck],
  );

  return { begin, pending: startState.loading || skipping, error };
}
