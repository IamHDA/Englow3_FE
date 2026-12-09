import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

/** Where the learner is in setting up their goals, and what they have said so far. */
export type OnboardingState =
  Schemas["com.englow3.user.dto.response.OnboardingStateResponse"];
export type OnboardingStep = OnboardingState["step"];
/** A level on the CEFR scale, A1 to C2. */
export type CefrLevel = NonNullable<OnboardingState["currentLevel"]>;
export type TargetCertificate = NonNullable<
  OnboardingState["targetCertificateType"]
>;
export type LearningSkill = OnboardingState["targetSkills"][number];
export type LearningPurpose =
  Schemas["com.englow3.user.dto.response.LearningPurposeResponse"];

type LearningGoalRequest =
  Schemas["com.englow3.user.dto.request.SetLearningGoalRequest"];

/**
 * A learning goal as a form builds it: a field the learner left empty is `null`
 * (or left out), and is not sent. `certificateType` is the one that is always
 * there.
 */
export type LearningGoalVariables = Required<
  Pick<LearningGoalRequest, "certificateType">
> & {
  [Key in Exclude<keyof LearningGoalRequest, "certificateType">]?:
    LearningGoalRequest[Key] | null;
};

export type SelectLearningPurposesVariables = {
  purposeIds: number[];
  /** Required by the backend when more than one purpose is chosen. */
  primaryPurposeId?: number | null;
};

/** Drops what is unset - null and undefined - as the BFF's translation of the goal did; 0 is kept. */
function compact<Body extends object>(
  body: Body,
): { [Key in keyof Body]?: NonNullable<Body[Key]> } {
  return Object.fromEntries(
    Object.entries(body).filter(([, value]) => value != null),
  ) as { [Key in keyof Body]?: NonNullable<Body[Key]> };
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call can drop or refresh the whole module.
 */
export const onboardingKeys = {
  all: ["onboarding"] as const,
  learningPurposes: () => [...onboardingKeys.all, "learning-purposes"] as const,
};

export const onboardingQueries = {
  /**
   * The reasons a learner can give for learning English, for the first step.
   * The same list for everyone and rarely changed, so it is read once and kept,
   * as the GraphQL client's cache-first read did.
   */
  learningPurposes: (api: ApiClient) =>
    queryOptions({
      queryKey: onboardingKeys.learningPurposes(),
      staleTime: Infinity,
      queryFn: ({ signal }) =>
        unwrap(api.GET("/api/onboarding/learning-purposes", { signal })),
    }),
};

/**
 * Every step answers with the state it leaves the learner in, the next step
 * included, so a screen can show it without asking again. None of them
 * invalidates anything.
 */
export const onboardingMutations = {
  selectLearningPurposes: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...onboardingKeys.all, "select-learning-purposes"],
      mutationFn: ({
        purposeIds,
        primaryPurposeId,
      }: SelectLearningPurposesVariables) =>
        unwrap(
          api.PUT("/api/onboarding/learning-purposes", {
            body: { purposeIds, primaryPurposeId: primaryPurposeId ?? null },
          }),
        ),
    }),

  setCertificateTarget: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...onboardingKeys.all, "set-certificate-target"],
      mutationFn: ({
        certificateType,
      }: {
        certificateType: TargetCertificate;
      }) =>
        unwrap(
          api.PUT("/api/onboarding/certificate-target", {
            body: { certificateType },
          }),
        ),
    }),

  setCurrentLevel: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...onboardingKeys.all, "set-current-level"],
      mutationFn: ({ level }: { level: CefrLevel }) =>
        unwrap(api.PUT("/api/onboarding/current-level", { body: { level } })),
    }),

  setLearningGoal: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...onboardingKeys.all, "set-learning-goal"],
      mutationFn: (input: LearningGoalVariables) =>
        unwrap(
          api.PUT("/api/onboarding/learning-goal", {
            body: compact(input) as LearningGoalRequest,
          }),
        ),
    }),

  /**
   * An empty list means "I don't know yet" and is allowed. It does not advance
   * the step: `complete` does.
   */
  selectTargetSkills: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...onboardingKeys.all, "select-target-skills"],
      mutationFn: ({ skills }: { skills: LearningSkill[] }) =>
        unwrap(api.PUT("/api/onboarding/target-skills", { body: { skills } })),
    }),

  /** The final step; refused while an earlier step is missing. */
  complete: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...onboardingKeys.all, "complete"],
      mutationFn: () => unwrap(api.POST("/api/onboarding/complete")),
    }),
};
