import { ApiError, createQueryClient, dictationKeys } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import type { DictationSubmission, MistakeSentence } from "../../../types";
import { DictationReviewView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  queue: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));

vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { userId: "user-1" } }),
}));

vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: false }),
}));

type Check = (
  sentenceId: string,
  typed: string,
) => Promise<DictationSubmission | null>;

vi.mock("../../blocks/DictationMistakeQueue", () => ({
  DictationMistakeQueue: (props: { mistakes: MistakeSentence[] }) => {
    mocks.queue(props);
    return <div>Queue of {props.mistakes.length}</div>;
  },
}));

/** The pair `api.GET` and `api.POST` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const SUBMISSION = {
  sentenceId: "s1",
  correctText: "The cat sat.",
  translationVi: null,
  response: "the cat",
  accuracyPercent: 100,
  correctWordCount: 3,
  totalWordCount: 3,
  cleared: true,
};

let client = createQueryClient();

async function renderReview() {
  render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme}>
        <DictationReviewView />
      </MantineProvider>
    </QueryClientProvider>,
  );
  await screen.findByText(/Queue of/);
  const props = mocks.queue.mock.lastCall?.[0] as {
    onCheck: Check;
  };
  return props.onCheck;
}

const isInvalidated = (queryKey: readonly unknown[]) =>
  client.getQueryState(queryKey)?.isInvalidated;

beforeEach(() => {
  vi.clearAllMocks();
  client = createQueryClient();
  mocks.get.mockImplementation(async () => answer(200, [{ sentenceId: "s1" }]));
  mocks.post.mockImplementation(async () => answer(200, SUBMISSION));
});

describe("DictationReviewView loading", () => {
  it("reads the learner's mistakes and hands them to the queue", async () => {
    await renderReview();

    expect(mocks.get).toHaveBeenCalledOnce();
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/dictation/mistakes",
      expect.anything(),
    );
    expect(mocks.queue.mock.lastCall?.[0]).toMatchObject({
      mistakes: [{ sentenceId: "s1" }],
    });
  });

  it("says so when the list cannot be loaded", async () => {
    mocks.get.mockImplementation(async () => answer(500));
    render(
      <QueryClientProvider client={client}>
        <MantineProvider theme={theme}>
          <DictationReviewView />
        </MantineProvider>
      </QueryClientProvider>,
    );

    expect(
      await screen.findByText("Could not load your missed sentences"),
    ).toBeInTheDocument();
    expect(mocks.queue).not.toHaveBeenCalled();
  });
});

describe("DictationReviewView checking a sentence", () => {
  it("posts the answer to the sentence and returns the verdict", async () => {
    const onCheck = await renderReview();

    await expect(onCheck("s1", "the cat")).resolves.toEqual(SUBMISSION);

    expect(mocks.post).toHaveBeenCalledWith(
      "/api/dictation/sentences/{id}/attempts",
      {
        params: { path: { id: "s1" } },
        body: { response: "the cat", submissionId: expect.any(String) },
      },
    );
  });

  it("refreshes what a recorded attempt changes: mistakes, stats and open lessons", async () => {
    client.setQueryData(dictationKeys.stats({ periodDays: 30 }), {});
    client.setQueryData(dictationKeys.lesson("l1"), {});
    client.setQueryData(dictationKeys.catalogue(), {});
    const onCheck = await renderReview();

    await onCheck("s1", "the cat");

    // The mistakes list is on screen, so it is asked for again at once.
    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));
    expect(isInvalidated(dictationKeys.stats({ periodDays: 30 }))).toBe(true);
    expect(isInvalidated(dictationKeys.lesson("l1"))).toBe(true);
    // The catalogue was not refetched by the old code either.
    expect(isInvalidated(dictationKeys.catalogue())).toBe(false);
  });

  it("rejects with the failure and refreshes nothing when the attempt was not recorded", async () => {
    client.setQueryData(dictationKeys.stats(), {});
    const onCheck = await renderReview();
    mocks.post.mockImplementation(async () => answer(503));

    await expect(onCheck("s1", "the cat")).rejects.toBeInstanceOf(ApiError);

    expect(mocks.get).toHaveBeenCalledOnce();
    expect(isInvalidated(dictationKeys.stats())).toBe(false);
  });

  it("sends the same submission id for the same answer until it is recorded", async () => {
    const onCheck = await renderReview();
    mocks.post.mockImplementationOnce(async () => answer(503));

    await onCheck("s1", "the cat").catch(() => undefined);
    await onCheck("s1", "the cat");
    await onCheck("s1", "the dog");

    const ids = mocks.post.mock.calls.map(
      ([, init]) =>
        (init as { body: { submissionId: string } }).body.submissionId,
    );
    expect(ids[1]).toBe(ids[0]);
    expect(ids[2]).not.toBe(ids[0]);
  });
});
