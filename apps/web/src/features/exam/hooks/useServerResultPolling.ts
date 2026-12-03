"use client";
import { useEffect, useRef } from "react";
import { useApolloClient } from "@apollo/client/react";
import { ExamAttemptResultDocument } from "@/lib/graphql/generated/documents";
import { RESULT_POLL_INTERVAL_MS } from "../constants/examSitting";
import type { ExamAttemptResult } from "../types";

/**
 * Once the server has closed the attempt - the deadline passed, or the sitting
 * was ended - the only thing left is to read the result it scored. Asks at once
 * and then on every interval until a result arrives, the attempt changes, or
 * the page goes. A failed read is not reported: the retry action stays visible
 * while the server finalizes.
 */
export function useServerResultPolling(
  attemptId: string | null,
  closedByServer: boolean,
  hasResult: boolean,
  onResult: (result: ExamAttemptResult) => void,
) {
  const client = useApolloClient();
  const received = useRef(onResult);
  useEffect(() => {
    received.current = onResult;
  }, [onResult]);

  useEffect(() => {
    if (!closedByServer || !attemptId || hasResult) return;
    let active = true;
    const readResult = async () => {
      try {
        const response = await client.query({
          query: ExamAttemptResultDocument,
          variables: { id: attemptId },
          fetchPolicy: "network-only",
        });
        if (active && response.data)
          received.current(response.data.examAttempt);
      } catch {
        /* Keep the retry action visible while the server finalizes. */
      }
    };
    void readResult();
    const timer = setInterval(() => void readResult(), RESULT_POLL_INTERVAL_MS);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [closedByServer, attemptId, hasResult, client]);
}
