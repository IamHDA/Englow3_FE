import { tutorMutations, tutorQueries } from "@englow3/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";

import { api } from "@/lib/api/client";
import type { Recording } from "@/ui/audio";

const POLL_MS = 2000;
const GIVE_UP_MS = 180_000;

/**
 * Speech to text for the tutor's composer: upload the WAV under a client key,
 * then poll that key until the transcript is ready. The learner edits the text
 * before it is sent, so a misheard word is never sent on its own.
 *
 * Settles to the transcript; refused with the failure's code when the
 * recording could not be written down, or with `TIMEOUT` when it takes longer
 * than three minutes.
 */
export function useTranscribe() {
  const client = useQueryClient();
  const { mutateAsync: upload } = useMutation(
    tutorMutations.uploadRecording(api),
  );
  return useCallback(
    async (
      recording: Recording,
      clientMessageId: string,
      locale: "en-US" | "vi-VN" = "en-US",
    ): Promise<string> => {
      await upload({ clientMessageId, locale, recording: recording.bytes });
      const until = Date.now() + GIVE_UP_MS;
      while (Date.now() < until) {
        await new Promise((resolve) => setTimeout(resolve, POLL_MS));
        const receipt = await client.fetchQuery({
          ...tutorQueries.recording(api, clientMessageId),
          staleTime: 0,
        });
        if (receipt?.status === "READY") return receipt.transcript ?? "";
        if (receipt && ["FAILED", "DELETED"].includes(receipt.status))
          throw new Error(receipt.errorCode ?? "FAILED");
      }
      throw new Error("TIMEOUT");
    },
    [client, upload],
  );
}
