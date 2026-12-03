import { describe, expect, it } from "vitest";

import { TutorMode } from "../constants/tutorModes";
import { isModePaused, tutorAvailability } from "./tutorAvailability";

const attempt = "326c37a0-df28-4ef8-9b83-1835f8399cb0";
const question = "e005dc4d-d66e-4d48-a12d-940f6d1d7024";

const quota = {
  enabled: true,
  remaining: 5,
  allowedModes: Object.values(TutorMode),
  supportedContexts: ["QUIZ", "EXAM"],
};
const idle = {
  sending: false,
  waiting: false,
  loading: false,
  unconfirmed: false,
};
const open = { topic: null, quizAttemptId: null, examAttemptId: null };

function check(input: Partial<Parameters<typeof tutorAvailability>[0]> = {}) {
  return tutorAvailability({
    conversation: null,
    newMode: TutorMode.GENERAL,
    quota,
    ...idle,
    ...input,
  });
}

describe("mode", () => {
  it("is the one picked for a new conversation", () => {
    expect(check({ newMode: TutorMode.CORRECTION }).mode).toBe(
      TutorMode.CORRECTION,
    );
  });

  it("is the one an open conversation was started with", () => {
    const result = check({
      conversation: { ...open, topic: TutorMode.PRACTICE },
      newMode: TutorMode.CORRECTION,
    });
    expect(result.mode).toBe(TutorMode.PRACTICE);
  });

  it("falls back to the picked mode when the conversation's topic is not a mode", () => {
    for (const topic of [null, "", "VOCABULARY"])
      expect(
        check({
          conversation: { ...open, topic },
          newMode: TutorMode.CONVERSATION,
        }).mode,
      ).toBe(TutorMode.CONVERSATION);
  });
});

describe("study context", () => {
  it("comes from the link before a conversation exists", () => {
    expect(
      check({
        selectedContext: { examAttemptId: attempt, examQuestionId: question },
      }),
    ).toMatchObject({ hasStudyContext: true, examContext: true });
    expect(
      check({
        selectedContext: { quizAttemptId: attempt, quizQuestionId: question },
      }),
    ).toMatchObject({ hasStudyContext: true, examContext: false });
    expect(check()).toMatchObject({
      hasStudyContext: false,
      examContext: false,
    });
  });

  it("comes from the conversation once one is open, ignoring the link", () => {
    expect(
      check({
        conversation: { ...open, quizAttemptId: attempt },
        selectedContext: { examAttemptId: attempt, examQuestionId: question },
      }),
    ).toMatchObject({ hasStudyContext: true, examContext: false });
    expect(
      check({
        conversation: open,
        selectedContext: { examAttemptId: attempt, examQuestionId: question },
      }),
    ).toMatchObject({ hasStudyContext: false });
  });

  it("is unsupported until the allowance says the tutor supports its kind", () => {
    const exam = {
      selectedContext: { examAttemptId: attempt, examQuestionId: question },
    };
    expect(check({ ...exam, quota: undefined }).contextUnsupported).toBe(true);
    expect(
      check({ ...exam, quota: { ...quota, supportedContexts: ["QUIZ"] } })
        .contextUnsupported,
    ).toBe(true);
    expect(check(exam).contextUnsupported).toBe(false);
  });

  it("is never unsupported when there is no study context", () => {
    expect(check({ quota: undefined }).contextUnsupported).toBe(false);
    expect(
      check({ quota: { ...quota, supportedContexts: [] } }).contextUnsupported,
    ).toBe(false);
  });
});

describe("paused modes", () => {
  it("pauses nothing until the allowance has loaded", () => {
    expect(isModePaused(undefined, TutorMode.PRACTICE)).toBe(false);
    expect(check({ quota: undefined }).modeUnavailable).toBe(false);
  });

  it("pauses a mode the backend does not list", () => {
    const limited = { ...quota, allowedModes: [TutorMode.GENERAL] };
    expect(isModePaused(limited, TutorMode.GENERAL)).toBe(false);
    expect(isModePaused(limited, TutorMode.PRACTICE)).toBe(true);
    expect(
      check({ quota: limited, newMode: TutorMode.PRACTICE }).modeUnavailable,
    ).toBe(true);
    expect(
      check({ quota: limited, newMode: TutorMode.GENERAL }).modeUnavailable,
    ).toBe(false);
  });
});

describe("asking", () => {
  it("is open when nothing stands in the way, even before the allowance loads", () => {
    expect(check().askBlocked).toBe(false);
    expect(check({ quota: undefined }).askBlocked).toBe(false);
  });

  it.each([
    ["a message is being sent", { sending: true }],
    ["a reply is still being written", { waiting: true }],
    ["a conversation is loading", { loading: true }],
    ["a delivery is unconfirmed", { unconfirmed: true }],
    ["the tutor is paused", { quota: { ...quota, enabled: false } }],
    ["today's allowance is used up", { quota: { ...quota, remaining: 0 } }],
    [
      "the mode is paused",
      { quota: { ...quota, allowedModes: [TutorMode.CORRECTION] } },
    ],
    [
      "the study context is unsupported",
      {
        selectedContext: { examAttemptId: attempt, examQuestionId: question },
        quota: { ...quota, supportedContexts: [] },
      },
    ],
  ])("is blocked when %s", (_reason, input) => {
    expect(check(input).askBlocked).toBe(true);
  });
});
