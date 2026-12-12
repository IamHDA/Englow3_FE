import { createQueryClient, examKeys } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";
import {
  REVIEW_IDS,
  WRITING_PROMPT,
  WRITING_TASK_2_PROMPT,
  listeningAndWritingPaper,
  partedPaper,
  scoredAttempt,
  sectionSitting,
  writingAnswer,
} from "../../../__fixtures__/attemptReview";
import { SITTING_POLL_INTERVAL_MS } from "../../../constants/sectionSitting";
import { ExamAttemptResultView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  router: { replace: vi.fn(), push: vi.fn() },
}));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));
vi.mock("next/navigation", () => ({ useRouter: () => mocks.router }));

const RESULT = "/api/exam-attempts/{id}/result";
const SECTIONS = "/api/exam-attempts/{id}/sections";
const PAPER = "/api/exam-attempts/{id}/paper";

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const notReady = () =>
  answer(409, {
    code: "ATTEMPT_RESULT_NOT_READY",
    message: "This exam attempt has not been scored yet",
  });
/** Answers each read with what `routes` says at that moment; a route can change between reads. */
function serve(routes: Record<string, () => unknown>) {
  mocks.get.mockImplementation(async (path: string) => routes[path]());
}
const reads = (path: string) =>
  mocks.get.mock.calls.filter(([called]) => called === path);

/** The Writing task's row in the full review: its part is shut beside the Listening one, so it is opened first. */
async function openWritingRow() {
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: /^Writing · Writing Task 1/ }));
  return screen.findByRole("button", { name: new RegExp(WRITING_PROMPT) });
}

let client = createQueryClient();
function renderView() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <ExamAttemptResultView attemptId={REVIEW_IDS.attempt} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.get.mockReset();
  mocks.router.replace.mockReset();
  mocks.router.push.mockReset();
});
afterEach(() => {
  client.clear();
  vi.useRealTimers();
});

describe("an attempt that is not scored yet", () => {
  beforeEach(() =>
    serve({
      [RESULT]: notReady,
      [SECTIONS]: () => answer(200, sectionSitting()),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    }),
  );

  it("falls back on the sections: its state, its note and the Writing answer awaiting marks", async () => {
    renderView();

    expect(
      await screen.findByRole("heading", { name: "IELTS Academic mock" }),
    ).toBeVisible();
    expect(screen.getByText("Awaiting grades")).toBeVisible();
    expect(
      screen.getByText(/appear once the whole attempt is marked/),
    ).toBeVisible();
    // The Writing task is read from the paper, with where its answer stands.
    const writing = screen.getByRole("button", {
      name: new RegExp(WRITING_PROMPT),
    });
    expect(within(writing).getByText("Awaiting marks")).toBeVisible();
    // Listening and Reading have no key to show before the whole attempt is scored.
    expect(screen.queryByText("Correct Answers")).not.toBeInTheDocument();
    expect(mocks.router.replace).not.toHaveBeenCalled();
  });

  it("groups the Writing answers by task, the first open and the other shut", async () => {
    serve({
      [RESULT]: notReady,
      [SECTIONS]: () => answer(200, sectionSitting()),
      [PAPER]: () => answer(200, partedPaper()),
    });
    renderView();

    const first = await screen.findByRole("button", {
      name: /^Writing · Writing Task 1/,
    });
    const second = screen.getByRole("button", {
      name: /^Writing · Writing Task 2/,
    });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("button", { name: new RegExp(WRITING_PROMPT) }),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: new RegExp(WRITING_TASK_2_PROMPT) }),
    ).not.toBeInTheDocument();
    // Listening has no answer to show here, so it is no group.
    expect(
      screen.queryByRole("button", { name: /^Listening · / }),
    ).not.toBeInTheDocument();

    await userEvent.setup().click(second);
    expect(
      await screen.findByRole("button", {
        name: new RegExp(WRITING_TASK_2_PROMPT),
      }),
    ).toBeVisible();
  });

  it("names each section with its state and the band it has", async () => {
    renderView();

    await screen.findByRole("heading", { name: "IELTS Academic mock" });
    expect(screen.getByText("Band 5.5")).toBeVisible();
    expect(screen.getAllByText("Submitted")).toHaveLength(2);
  });

  it("shows one skeleton while it reads, the one the route shows", () => {
    mocks.get.mockReturnValue(new Promise(() => {}));
    const { container } = renderView();

    expect(container.querySelectorAll('[aria-busy="true"]')).toHaveLength(1);
  });
});

describe("an attempt that is scored", () => {
  it("shows the full review with the Writing marks read from the sections", async () => {
    serve({
      [RESULT]: () => answer(200, scoredAttempt()),
      [SECTIONS]: () =>
        answer(
          200,
          sectionSitting({
            status: "SCORED",
            overallBand: 6.5,
            estimated: false,
            answers: [
              writingAnswer({
                gradingStatus: "GRADED",
                report: JSON.stringify({ overall: 7 }),
              }),
            ],
          }),
        ),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    });
    renderView();

    expect(await screen.findByText("Correct Answers")).toBeVisible();
    const writing = await openWritingRow();
    expect(within(writing).getByText("Band 7.0")).toBeVisible();
    expect(screen.getByRole("tab", { name: "Incorrect (1)" })).toBeVisible();
  });

  // The sections are read beside the result to save a round trip, but an attempt sat in one go never needs them.
  it("shows an attempt sat in one go even when its sections cannot be read", async () => {
    serve({
      [RESULT]: () => answer(200, scoredAttempt({ deadlineAt: null })),
      [SECTIONS]: () => answer(500),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    });
    renderView();

    expect(await screen.findByText("Correct Answers")).toBeVisible();
  });
});

describe("an attempt that is still open", () => {
  it("is sent to the page it is sat on", async () => {
    serve({
      [RESULT]: notReady,
      [SECTIONS]: () => answer(200, sectionSitting({ status: "IN_PROGRESS" })),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    });
    renderView();

    await waitFor(() =>
      expect(mocks.router.replace).toHaveBeenCalledWith("/exams/sections/a1"),
    );
    expect(screen.queryByText("Awaiting grades")).not.toBeInTheDocument();
  });
});

describe("a sitting an earlier visit left in the cache", () => {
  it("is not taken for the sitting as it stands: a closed attempt is not sent back to be sat", async () => {
    serve({
      [RESULT]: notReady,
      [SECTIONS]: () => answer(200, sectionSitting()),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    });
    // The sections page read it while it was open, a minute before this page opened.
    client.setQueryData(
      examKeys.sections(REVIEW_IDS.attempt),
      sectionSitting({ status: "IN_PROGRESS" }),
      { updatedAt: Date.now() - 60_000 },
    );
    renderView();

    expect(await screen.findByText("Awaiting grades")).toBeVisible();
    expect(mocks.router.replace).not.toHaveBeenCalled();
  });
});

describe("an attempt that cannot be read", () => {
  it("says so and offers the way back, even though the sections answered", async () => {
    serve({
      [RESULT]: () => answer(404, { code: "EXAM_ATTEMPT_NOT_FOUND" }),
      [SECTIONS]: () => answer(200, sectionSitting()),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    });
    renderView();

    expect(
      await screen.findByRole("link", { name: "Back to exam history" }),
    ).toHaveAttribute("href", "/exams/history");
  });
});

describe("while marking is going on", () => {
  it("reads the sections again, and shows the full review once the attempt is scored", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let scored = false;
    serve({
      [RESULT]: () => (scored ? answer(200, scoredAttempt()) : notReady()),
      [SECTIONS]: () =>
        answer(
          200,
          scored
            ? sectionSitting({
                status: "SCORED",
                answers: [
                  writingAnswer({
                    gradingStatus: "GRADED",
                    report: JSON.stringify({ overall: 6 }),
                  }),
                ],
              })
            : sectionSitting(),
        ),
      [PAPER]: () => answer(200, listeningAndWritingPaper()),
    });
    renderView();

    expect(await screen.findByText("Awaiting grades")).toBeVisible();
    expect(reads(RESULT)).toHaveLength(1);

    scored = true;
    await act(() => vi.advanceTimersByTimeAsync(SITTING_POLL_INTERVAL_MS));

    expect(await screen.findByText("Correct Answers")).toBeVisible();
    expect(reads(RESULT)).toHaveLength(2);
    const writing = await openWritingRow();
    expect(within(writing).getByText("Band 6.0")).toBeVisible();
  });
});
