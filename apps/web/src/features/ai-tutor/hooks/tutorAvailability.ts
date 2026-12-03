import type { TutorUsageQuery } from "@/lib/graphql/generated/documents";

import { TUTOR_MODES, type TutorMode } from "../constants/tutorModes";
import type { TutorConversationSummary } from "../types";
import type { TutorStudyContext } from "./tutorStudyContext";

/** The backend's names for the two kinds of study context a conversation can carry. */
const CONTEXT_KIND = { EXAM: "EXAM", QUIZ: "QUIZ" } as const;

type Quota = Pick<
  TutorUsageQuery["tutorUsage"],
  "enabled" | "remaining" | "allowedModes" | "supportedContexts"
>;

type TutorAvailabilityInput = {
  /** The open conversation, if there is one. */
  conversation: Pick<
    TutorConversationSummary,
    "topic" | "quizAttemptId" | "examAttemptId"
  > | null;
  /** The study context the link carried; only used before a conversation exists. */
  selectedContext?: TutorStudyContext;
  /** The mode picked for a new conversation. */
  newMode: TutorMode;
  /** The allowance and what the tutor supports. Undefined until it has loaded. */
  quota?: Quota;
  sending: boolean;
  waiting: boolean;
  loading: boolean;
  unconfirmed: boolean;
};

function isTutorMode(value: string | null): value is TutorMode {
  return TUTOR_MODES.some((option) => option.value === value);
}

/** True when the backend has paused this mode. Nothing is paused until the allowance has loaded. */
export function isModePaused(
  quota: Pick<Quota, "allowedModes"> | undefined,
  mode: TutorMode,
) {
  return quota != null && !quota.allowedModes.includes(mode);
}

/**
 * Whether the learner may ask right now, and the facts that decide it.
 *
 * One rule locks every way of asking - the starters, "Explain this question",
 * the text box and the voice input - so none of them can be left open while
 * another is shut.
 */
export function tutorAvailability({
  conversation,
  selectedContext,
  newMode,
  quota,
  sending,
  waiting,
  loading,
  unconfirmed,
}: TutorAvailabilityInput) {
  // An open conversation keeps the mode it was started with.
  const mode =
    conversation && isTutorMode(conversation.topic)
      ? conversation.topic
      : newMode;
  const examContext = conversation
    ? !!conversation.examAttemptId
    : !!selectedContext?.examAttemptId;
  const hasStudyContext = conversation
    ? !!(conversation.quizAttemptId || conversation.examAttemptId)
    : !!selectedContext;
  const contextKind = examContext ? CONTEXT_KIND.EXAM : CONTEXT_KIND.QUIZ;
  const contextUnsupported =
    hasStudyContext &&
    (!quota || !quota.supportedContexts.includes(contextKind));
  const modeUnavailable = isModePaused(quota, mode);
  const askBlocked =
    sending ||
    waiting ||
    loading ||
    unconfirmed ||
    contextUnsupported ||
    modeUnavailable ||
    quota?.enabled === false ||
    quota?.remaining === 0;

  return {
    mode,
    examContext,
    hasStudyContext,
    contextUnsupported,
    modeUnavailable,
    askBlocked,
  };
}
