import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient, type ApiClient } from "./client";
import {
  onboardingKeys,
  onboardingMutations,
  onboardingQueries,
} from "./onboarding";

function setup(respond: () => Response = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(async () =>
    respond(),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  return { api, client, sent };
}

const STATE = { step: "CURRENT_LEVEL", certificateLearner: true };

/** Runs a mutation the way `useMutation` would, without React. */
async function run<Data, Variables>(
  pick: (api: ApiClient) => MutationOptions<Data, Error, Variables>,
  variables: Variables,
  respond: () => Response = () => Response.json(STATE),
) {
  const context = setup(respond);
  const result = context.client
    .getMutationCache()
    .build(context.client, pick(context.api))
    .execute(variables);
  return { ...context, result };
}

describe("onboardingQueries.learningPurposes", () => {
  it("lists the purposes a learner can pick", async () => {
    const { api, client, sent } = setup(() =>
      Response.json([{ id: 1, purposeCode: "WORK", displayName: "Work" }]),
    );

    await expect(
      client.fetchQuery(onboardingQueries.learningPurposes(api)),
    ).resolves.toEqual([{ id: 1, purposeCode: "WORK", displayName: "Work" }]);

    expect(sent().method).toBe("GET");
    expect(sent().url).toBe("http://api.test/api/onboarding/learning-purposes");
  });
});

describe("onboardingMutations", () => {
  it("saves the purposes, with `null` for no primary one", async () => {
    const { result, sent } = await run(
      onboardingMutations.selectLearningPurposes,
      { purposeIds: [1] },
    );

    await expect(result).resolves.toEqual(STATE);
    expect(sent().method).toBe("PUT");
    expect(sent().url).toBe("http://api.test/api/onboarding/learning-purposes");
    await expect(sent().json()).resolves.toEqual({
      purposeIds: [1],
      primaryPurposeId: null,
    });
  });

  it("sends the primary purpose when there is one", async () => {
    const { sent } = await run(onboardingMutations.selectLearningPurposes, {
      purposeIds: [1, 2],
      primaryPurposeId: 2,
    });

    await expect(sent().json()).resolves.toEqual({
      purposeIds: [1, 2],
      primaryPurposeId: 2,
    });
  });

  it("saves the certificate target", async () => {
    const { sent } = await run(onboardingMutations.setCertificateTarget, {
      certificateType: "IELTS",
    });

    expect(sent().method).toBe("PUT");
    expect(sent().url).toBe(
      "http://api.test/api/onboarding/certificate-target",
    );
    await expect(sent().json()).resolves.toEqual({ certificateType: "IELTS" });
  });

  it("saves the current level", async () => {
    const { sent } = await run(onboardingMutations.setCurrentLevel, {
      level: "B1",
    });

    expect(sent().url).toBe("http://api.test/api/onboarding/current-level");
    await expect(sent().json()).resolves.toEqual({ level: "B1" });
  });

  it("leaves out the goal fields a learner left empty, as the BFF did", async () => {
    const { sent } = await run(onboardingMutations.setLearningGoal, {
      certificateType: "IELTS",
      targetScore: 6.5,
      targetDate: null,
      targetLevel: null,
      dailyStudyMinutes: 0,
    });

    expect(sent().method).toBe("PUT");
    expect(sent().url).toBe("http://api.test/api/onboarding/learning-goal");
    await expect(sent().json()).resolves.toEqual({
      certificateType: "IELTS",
      targetScore: 6.5,
      dailyStudyMinutes: 0,
    });
  });

  it("saves the target skills, which may be none", async () => {
    const { sent } = await run(onboardingMutations.selectTargetSkills, {
      skills: [],
    });

    expect(sent().url).toBe("http://api.test/api/onboarding/target-skills");
    await expect(sent().json()).resolves.toEqual({ skills: [] });
  });

  it("completes onboarding with a POST and no body", async () => {
    const { result, sent } = await run(onboardingMutations.complete, undefined);

    await expect(result).resolves.toEqual(STATE);
    expect(sent().method).toBe("POST");
    expect(sent().url).toBe("http://api.test/api/onboarding/complete");
  });

  it("refuses with the backend's code when an earlier step is missing", async () => {
    const { result } = await run(onboardingMutations.complete, undefined, () =>
      Response.json({ code: "ONBOARDING_LEVEL_REQUIRED" }, { status: 409 }),
    );

    await expect(result).rejects.toMatchObject({
      status: 409,
      kind: "CONFLICT",
      code: "ONBOARDING_LEVEL_REQUIRED",
    });
  });
});

describe("onboardingKeys", () => {
  it("puts every key under `all`", () => {
    expect(onboardingKeys.learningPurposes().slice(0, 1)).toEqual(
      onboardingKeys.all,
    );
  });
});
