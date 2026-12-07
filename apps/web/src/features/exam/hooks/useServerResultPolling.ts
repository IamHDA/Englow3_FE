"use client";
import { useEffect, useRef } from "react";
import { examQueries } from "@englow3/api";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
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
  const client = useQueryClient();
  const received = useRef(onResult);
  useEffect(() => {
    received.current = onResult;
  }, [onResult]);

  useEffect(() => {
    if (!closedByServer || !attemptId || hasResult) return;
    let active = true;
    const readResult = async () => {
      try {
        // Every read goes to the server: a result read before the attempt
        // closed would be the unscored one.
        const result = await client.fetchQuery({
          ...examQueries.result(api, attemptId),
          staleTime: 0,
        });
        if (active) received.current(result);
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
