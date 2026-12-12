import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";
import {
  ESSAY,
  LISTENING_RIGHT_PROMPT,
  LISTENING_WRONG_PROMPT,
  WRITING_PROMPT,
  listeningAndWritingPaper,
  listeningOnlyPaper,
  scoredAttempt,
  writingAnswer,
} from "../../../__fixtures__/attemptReview";
import { flattenPaper } from "../../../examParts";
import type { ExamPaper } from "../../../types";
import { ExamResultView, type ExamResultViewProps } from "./index";

function renderReview(
  paper: ExamPaper,
  props: Partial<ExamResultViewProps> = {},
) {
  return render(
    <MantineProvider env="test">
      <LanguageProvider>
        <ExamResultView
          paper={paper}
          questions={flattenPaper(paper).flatQuestions}
          attempt={scoredAttempt()}
          onRetake={vi.fn()}
          {...props}
        />
      </LanguageProvider>
    </MantineProvider>,
  );
}

/** A row of the review: its button, the way a learner opens it. */
const row = (prompt: string) =>
  screen.getByRole("button", { name: new RegExp(prompt) });

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
});

describe("a Writing question in the review", () => {
  it("is neither right, wrong nor skipped, and is left out of those counts", () => {
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    // One right, one wrong; the Writing task is counted by none of them although the attempt's own count includes it.
    expect(screen.getByRole("tab", { name: "All (3)" })).toBeVisible();
    expect(screen.getByRole("tab", { name: "Correct (1)" })).toBeVisible();
    expect(screen.getByRole("tab", { name: "Incorrect (1)" })).toBeVisible();
    expect(screen.getByRole("tab", { name: "Skipped (0)" })).toBeVisible();
    expect(screen.getByText("Out of 2 questions")).toBeVisible();
    expect(screen.getByText("Skipped: 0 questions")).toBeVisible();
  });

  it("keeps out of the right, wrong and skipped tabs", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    for (const tab of ["Correct (1)", "Incorrect (1)", "Skipped (0)"]) {
      await user.click(screen.getByRole("tab", { name: tab }));
      expect(
        screen.queryByRole("button", { name: new RegExp(WRITING_PROMPT) }),
      ).not.toBeInTheDocument();
    }
  });

  it("shows the state of its marking in place of a verdict, and its answer with the marks", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    const writing = row(WRITING_PROMPT);
    expect(within(writing).getByText("Awaiting marks")).toBeVisible();
    for (const verdict of ["Correct", "Incorrect", "Skipped"])
      expect(within(writing).queryByText(verdict)).not.toBeInTheDocument();

    await user.click(writing);
    const panel = await screen.findByRole("region", {
      name: new RegExp(WRITING_PROMPT),
    });
    await waitFor(() =>
      expect(within(panel).getByText("Your response")).toBeVisible(),
    );
    expect(within(panel).getByText(ESSAY)).toBeVisible();
    // The prompt in full, not the line the row clamps it to; no options to choose between and no Tutor to ask about a key.
    expect(within(panel).getByText(WRITING_PROMPT)).toBeVisible();
    expect(
      within(panel).queryByText("Ask Tutor to explain this question"),
    ).toBeNull();
  });

  it("shows the band it earned once it is marked", () => {
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [
        writingAnswer({
          gradingStatus: "GRADED",
          report: JSON.stringify({ overall: 6.5 }),
        }),
      ],
    });

    expect(within(row(WRITING_PROMPT)).getByText("Band 6.5")).toBeVisible();
  });

  it("says when nothing was handed in for it", () => {
    renderReview(listeningAndWritingPaper(), { productiveAnswers: [] });

    expect(within(row(WRITING_PROMPT)).getByText("Not answered")).toBeVisible();
  });

  it("is still listed, without a verdict, where the caller has no marks to show", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper());

    const writing = row(WRITING_PROMPT);
    expect(within(writing).queryByText("Awaiting marks")).toBeNull();
    expect(within(writing).queryByText("Not answered")).toBeNull();
    await user.click(writing);
    await waitFor(() =>
      expect(
        screen.getByText(/Marks and feedback for written and spoken/),
      ).toBeVisible(),
    );
  });
});

describe("a paper of one skill", () => {
  it("reviews its questions as it always did, with no skill filter", () => {
    renderReview(listeningOnlyPaper());

    expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "All (2)" })).toBeVisible();
    expect(screen.getByRole("tab", { name: "Correct (1)" })).toBeVisible();
    expect(screen.getByRole("tab", { name: "Incorrect (1)" })).toBeVisible();
    expect(screen.getByText("Out of 2 questions")).toBeVisible();
  });
});

describe("the skill filter", () => {
  it("offers each skill the paper holds, and nothing else", () => {
    renderReview(listeningAndWritingPaper());

    const filter = screen.getByRole("radiogroup", { name: "Filter by skill" });
    expect(
      within(filter)
        .getAllByRole("radio")
        .map((radio) => radio.getAttribute("value")),
    ).toEqual(["all", "LISTENING", "WRITING"]);
  });

  it("narrows the list to one skill, and the tabs count what is left", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    await user.click(screen.getByRole("radio", { name: "Writing" }));
    expect(row(WRITING_PROMPT)).toBeVisible();
    expect(
      screen.queryByRole("button", {
        name: new RegExp(LISTENING_RIGHT_PROMPT),
      }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "All (1)" })).toBeVisible();
    expect(screen.getByRole("tab", { name: "Correct (0)" })).toBeVisible();

    await user.click(screen.getByRole("radio", { name: "Listening" }));
    expect(row(LISTENING_RIGHT_PROMPT)).toBeVisible();
    expect(
      screen.queryByRole("button", { name: new RegExp(WRITING_PROMPT) }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "All (2)" })).toBeVisible();
  });

  it("combines with the right, wrong and skipped tabs", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    await user.click(screen.getByRole("radio", { name: "Listening" }));
    await user.click(screen.getByRole("tab", { name: "Incorrect (1)" }));
    expect(row(LISTENING_WRONG_PROMPT)).toBeVisible();
    expect(
      screen.queryByRole("button", {
        name: new RegExp(LISTENING_RIGHT_PROMPT),
      }),
    ).not.toBeInTheDocument();

    // Back to every skill: the same tab, over the whole paper.
    await user.click(screen.getByRole("radio", { name: "All" }));
    expect(row(LISTENING_WRONG_PROMPT)).toBeVisible();
    expect(
      screen.queryByRole("button", { name: new RegExp(WRITING_PROMPT) }),
    ).not.toBeInTheDocument();
  });

  it("says so when the combination leaves nothing", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    await user.click(screen.getByRole("radio", { name: "Writing" }));
    await user.click(screen.getByRole("tab", { name: "Correct (0)" }));
    expect(screen.getByText("No questions here.")).toBeVisible();
  });
});

describe("the score of an IELTS attempt", () => {
  it("is out of 9, not of the 990 a TOEIC total is out of", () => {
    renderReview(listeningAndWritingPaper());

    expect(screen.getByText("6.5 / 9")).toBeVisible();
  });
});
