import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AuthContext } from "@/features/auth/context";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import {
  REVIEW_IDS,
  listeningAndWritingPaper,
  sectionSitting,
} from "../../../__fixtures__/attemptReview";
import { SITTING_POLL_INTERVAL_MS } from "../../../constants/sectionSitting";
import { SectionSittingView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  router: { replace: vi.fn(), push: vi.fn() },
}));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));
vi.mock("next/navigation", () => ({ useRouter: () => mocks.router }));

const PAPER = "/api/exam-attempts/{id}/paper";
const RESULT_PATH = "/exams/result/a1";

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const reads = (path: string) =>
  mocks.get.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();
function renderView() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <AuthContext.Provider
            value={{
              session: { userId: "u1", email: null, role: "LEARNER" },
              isSigningOut: false,
              signOut: async () => {},
            }}
          >
            <SectionSittingView attemptId={REVIEW_IDS.attempt} />
          </AuthContext.Provider>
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
  mocks.get.mockImplementation(async (path: string) =>
    path === PAPER
      ? answer(200, listeningAndWritingPaper())
      : answer(200, sectionSitting({ status: "IN_PROGRESS" })),
  );
});
afterEach(() => {
  client.clear();
  vi.useRealTimers();
});

describe("a sitting that is open", () => {
  it("shows the sections to hand in, and stays on the page", async () => {
    renderView();

    expect(
      await screen.findByRole("heading", { name: "IELTS Academic mock" }),
    ).toBeVisible();
    expect(screen.getByText("In progress")).toBeVisible();
    expect(mocks.router.replace).not.toHaveBeenCalled();
  });

  it("goes to the result page once the sitting closes under the learner", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let closed = false;
    mocks.get.mockImplementation(async (path: string) =>
      path === PAPER
        ? answer(200, listeningAndWritingPaper())
        : answer(
            200,
            sectionSitting({
              status: closed ? "AWAITING_GRADES" : "IN_PROGRESS",
            }),
          ),
    );
    renderView();
    await screen.findByRole("heading", { name: "IELTS Academic mock" });

    closed = true;
    await act(() => vi.advanceTimersByTimeAsync(SITTING_POLL_INTERVAL_MS));

    await waitFor(() =>
      expect(mocks.router.replace).toHaveBeenCalledWith(RESULT_PATH),
    );
    // The hub reads only the draft; it is not shown for a closed sitting.
    expect(
      screen.queryByRole("heading", { name: "IELTS Academic mock" }),
    ).not.toBeInTheDocument();
  });
});

describe("a sitting that has closed", () => {
  it.each(["AWAITING_GRADES", "SCORED", "EXPIRED"] as const)(
    "is sent straight to the result page when it is %s, with a skeleton meanwhile",
    async (status) => {
      mocks.get.mockImplementation(async () =>
        answer(200, sectionSitting({ status })),
      );
      const { container } = renderView();

      await waitFor(() =>
        expect(mocks.router.replace).toHaveBeenCalledWith(RESULT_PATH),
      );
      expect(container.querySelectorAll('[aria-busy="true"]')).toHaveLength(1);
      expect(
        screen.queryByRole("heading", { name: "IELTS Academic mock" }),
      ).not.toBeInTheDocument();
      // Nothing of the exam-taking workspace is loaded for it.
      expect(reads(PAPER)).toHaveLength(0);
    },
  );
});
