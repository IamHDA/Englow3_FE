"use client";

import { ExamAttemptMode, examMutations } from "@englow3/api";
import { requestErrorWords } from "@englow3/contracts";
import { notifications } from "@mantine/notifications";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";

import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";

import { ROADMAP_ERROR_MESSAGES } from "../constants/roadmap";

/** Another attempt at the paper is open: the paper's page offers to resume it. */
const ATTEMPT_IN_PROGRESS = "ATTEMPT_IN_PROGRESS";
const paperHref = (examId: string) => `/exams/${examId}`;
/** A sectioned attempt (Writing/Speaking) is sat on this screen. */
const sectionSittingHref = (attemptId: string) =>
  `/exams/sections/${attemptId}`;

/**
 * Starts a practice of one part of an exam paper - the roadmap's Writing and
 * Speaking items - the way the paper's page does when that part alone is
 * ticked, with no time limit of its own.
 */
export function useStartExamPartPractice() {
  const router = useRouter();
  const { isVi } = useLanguage();
  const { mutateAsync: startAttempt, isPending: starting } = useMutation(
    examMutations.startAttempt(api),
  );
  const [navigating, startNavigation] = useTransition();

  const start = useCallback(
    async (examId: string, partId: string) => {
      try {
        const attempt = await startAttempt({
          examId,
          input: {
            mode: ExamAttemptMode.PRACTICE,
            partIds: [partId],
            timeLimitMinutes: null,
          },
        });
        startNavigation(() =>
          router.push(
            attempt.deadlineAt
              ? sectionSittingHref(attempt.id)
              : paperHref(examId),
          ),
        );
      } catch (failure) {
        const code = backendCodeOf(failure);
        if (code === ATTEMPT_IN_PROGRESS) {
          startNavigation(() => router.push(paperHref(examId)));
          return;
        }
        const words = requestErrorWords(failure, ROADMAP_ERROR_MESSAGES);
        notifications.show({
          color: "orange",
          message: isVi ? words.vi : words.en,
        });
      }
    },
    [startAttempt, router, isVi],
  );

  return { start, pending: starting || navigating };
}
