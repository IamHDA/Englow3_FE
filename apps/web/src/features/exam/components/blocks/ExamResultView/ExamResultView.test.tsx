import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";
import {
  ESSAY,
  LISTENING_RIGHT_PROMPT,
  LISTENING_SKIPPED_PROMPT,
  LISTENING_WRONG_PROMPT,
  WRITING_PROMPT,
  WRITING_TASK_2_PROMPT,
  listeningAndWritingPaper,
  listeningOnlyPaper,
  partedPaper,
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

type User = ReturnType<typeof userEvent.setup>;

/** A row of the review: its button, the way a learner opens it. */
const row = (prompt: string) =>
  screen.getByRole("button", { name: new RegExp(prompt) });

/**
 * A row in a part that was just opened: the part takes a frame or two to unfold,
 * and its rows are out of reach until it has.
 */
const openedRow = (prompt: string) =>
  screen.findByRole("button", { name: new RegExp(prompt) });

/**
 * The header of a part, which folds and unfolds it. Named by the part's title,
 * which no row inside a part starts with (a row starts with its question number).
 */
const group = (title: string) =>
  screen.getByRole("button", { name: new RegExp(`^${title}`) });

/** The Writing task's row of a paper with Listening and Writing: its part is shut until opened. */
async function openWritingRow(user: User) {
  await user.click(group("Writing · Writing Task 1"));
  return openedRow(WRITING_PROMPT);
}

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

    // On the full list it is there, so its absence from the tabs below means something.
    expect(await openWritingRow(user)).toBeVisible();
    for (const tab of ["Correct (1)", "Incorrect (1)", "Skipped (0)"]) {
      await user.click(screen.getByRole("tab", { name: tab }));
      expect(
        screen.queryByRole("button", { name: new RegExp(WRITING_PROMPT) }),
      ).not.toBeInTheDocument();
      // Nor does its part stay behind as an empty group.
      expect(
        screen.queryByRole("button", { name: /^Writing · Writing Task 1/ }),
      ).not.toBeInTheDocument();
    }
  });

  it("shows the state of its marking in place of a verdict, and its answer with the marks", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [writingAnswer()],
    });

    const writing = await openWritingRow(user);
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

  it("shows the band it earned once it is marked", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), {
      productiveAnswers: [
        writingAnswer({
          gradingStatus: "GRADED",
          report: JSON.stringify({ overall: 6.5 }),
        }),
      ],
    });

    expect(
      within(await openWritingRow(user)).getByText("Band 6.5"),
    ).toBeVisible();
  });

  it("says when nothing was handed in for it", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper(), { productiveAnswers: [] });

    expect(
      within(await openWritingRow(user)).getByText("Not answered"),
    ).toBeVisible();
  });

  it("is still listed, without a verdict, where the caller has no marks to show", async () => {
    const user = userEvent.setup();
    renderReview(listeningAndWritingPaper());

    const writing = await openWritingRow(user);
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

    // Its part was shut among the two skills; on its own it is the first part, so it opens.
    await user.click(screen.getByRole("radio", { name: "Writing" }));
    expect(await openedRow(WRITING_PROMPT)).toBeVisible();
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

describe("the review by part", () => {
  const renderParted = () =>
    renderReview(partedPaper(), { productiveAnswers: [writingAnswer()] });
  const PART_1 = "Listening · Listening Part 1";
  const PART_2 = "Listening · Listening Part 2";
  const TASK_1 = "Writing · Writing Task 1";
  const TASK_2 = "Writing · Writing Task 2";
  const expanded = (title: string) =>
    group(title).getAttribute("aria-expanded");

  it("lists one group per part, in paper order, naming the skill when the paper has several", () => {
    renderParted();

    expect(
      screen
        .getAllByRole("button", { name: /^(Listening|Writing) · / })
        .map((header) => within(header).getByText(/ · /).textContent),
    ).toEqual([PART_1, PART_2, TASK_1, TASK_2]);
  });

  it("names a part by its title alone on a paper of one skill", () => {
    renderReview(listeningOnlyPaper());

    expect(group("Listening Part 1")).toBeVisible();
    expect(
      screen.queryByRole("button", { name: /^Listening · / }),
    ).not.toBeInTheDocument();
  });

  it("puts each question in its own part", async () => {
    const user = userEvent.setup();
    renderParted();

    const first = screen.getByRole("region", {
      name: new RegExp(`^${PART_1}`),
    });
    expect(within(first).getByText(LISTENING_RIGHT_PROMPT)).toBeVisible();
    expect(within(first).getByText(LISTENING_WRONG_PROMPT)).toBeVisible();
    expect(
      within(first).queryByText(LISTENING_SKIPPED_PROMPT),
    ).not.toBeInTheDocument();

    await user.click(group(PART_2));
    const second = await screen.findByRole("region", {
      name: new RegExp(`^${PART_2}`),
    });
    expect(within(second).getByText(LISTENING_SKIPPED_PROMPT)).toBeVisible();
    expect(
      within(second).queryByText(LISTENING_RIGHT_PROMPT),
    ).not.toBeInTheDocument();
  });

  it("tells how many of a part's keyed questions were right, and how many questions a part without a key holds", () => {
    renderParted();

    expect(within(group(PART_1)).getByText("1/2 correct")).toBeVisible();
    // The question left unanswered is keyed all the same, so it counts as one that was not right.
    expect(within(group(PART_2)).getByText("0/1 correct")).toBeVisible();
    // Writing has no key to be right by: it says how many tasks it holds.
    expect(within(group(TASK_1)).getByText("1 question")).toBeVisible();
    expect(within(group(TASK_2)).getByText("1 question")).toBeVisible();
  });

  it("counts a part's questions in the filtered list, not in the whole paper", async () => {
    const user = userEvent.setup();
    renderParted();

    await user.click(screen.getByRole("tab", { name: "Incorrect (1)" }));
    expect(within(group(PART_1)).getByText("0/1 correct")).toBeVisible();
  });

  it("opens the first part and leaves the others shut", async () => {
    renderParted();

    expect(expanded(PART_1)).toBe("true");
    for (const title of [PART_2, TASK_1, TASK_2])
      expect(expanded(title)).toBe("false");
    expect(row(LISTENING_RIGHT_PROMPT)).toBeVisible();
    // A part that is shut keeps its questions out of reach.
    for (const prompt of [
      LISTENING_SKIPPED_PROMPT,
      WRITING_PROMPT,
      WRITING_TASK_2_PROMPT,
    ])
      expect(
        screen.queryByRole("button", { name: new RegExp(prompt) }),
      ).not.toBeInTheDocument();
  });

  it("opens and shuts a part on its own, leaving the others as they are", async () => {
    const user = userEvent.setup();
    renderParted();

    await user.click(group(TASK_2));
    expect(await openedRow(WRITING_TASK_2_PROMPT)).toBeVisible();
    expect(expanded(TASK_2)).toBe("true");
    expect(expanded(PART_1)).toBe("true");

    await user.click(group(PART_1));
    expect(expanded(PART_1)).toBe("false");
    expect(
      screen.queryByRole("button", {
        name: new RegExp(LISTENING_RIGHT_PROMPT),
      }),
    ).not.toBeInTheDocument();
    expect(expanded(TASK_2)).toBe("true");
  });

  it("opens every part, and shuts every part, from the buttons above them", async () => {
    const user = userEvent.setup();
    renderParted();

    await user.click(screen.getByRole("button", { name: "Expand all" }));
    for (const title of [PART_1, PART_2, TASK_1, TASK_2])
      expect(expanded(title)).toBe("true");
    expect(await openedRow(WRITING_TASK_2_PROMPT)).toBeVisible();
    expect(await openedRow(LISTENING_SKIPPED_PROMPT)).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Collapse all" }));
    for (const title of [PART_1, PART_2, TASK_1, TASK_2])
      expect(expanded(title)).toBe("false");
    expect(
      screen.queryByRole("button", {
        name: new RegExp(LISTENING_RIGHT_PROMPT),
      }),
    ).not.toBeInTheDocument();
  });

  it("has no such buttons for a single part: there is nothing to open or shut at once", () => {
    renderReview(listeningOnlyPaper());

    expect(
      screen.getByRole("button", { name: /^Listening Part 1/ }),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Expand all" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Collapse all" }),
    ).not.toBeInTheDocument();
  });

  it("keeps what the learner opened or shut while the filters change", async () => {
    const user = userEvent.setup();
    renderParted();

    await user.click(group(PART_1));
    expect(expanded(PART_1)).toBe("false");
    // Part 1 is the only part left, and would be the one to open had nothing been chosen.
    await user.click(screen.getByRole("tab", { name: "Incorrect (1)" }));
    expect(expanded(PART_1)).toBe("false");

    await user.click(screen.getByRole("tab", { name: "All (5)" }));
    expect(expanded(PART_1)).toBe("false");
    await user.click(group(PART_2));
    await user.click(screen.getByRole("tab", { name: "Skipped (1)" }));
    expect(expanded(PART_2)).toBe("true");
  });

  it("opens the first part of what a filter leaves, while the learner has chosen nothing", async () => {
    const user = userEvent.setup();
    renderParted();

    await user.click(screen.getByRole("radio", { name: "Writing" }));
    expect(await openedRow(WRITING_PROMPT)).toBeVisible();
    expect(expanded(TASK_1)).toBe("true");
    expect(expanded(TASK_2)).toBe("false");
  });

  it("keeps two parts that share a title apart", () => {
    const paper = partedPaper();
    paper.sections[0].parts[1].title = paper.sections[0].parts[0].title;
    renderReview(paper);

    expect(
      screen.getAllByRole("button", { name: new RegExp(`^${PART_1}`) }),
    ).toHaveLength(2);
  });

  it("is in Vietnamese for a learner who reads it", async () => {
    localStorage.setItem("englow3_lang", "vi");
    const user = userEvent.setup();
    renderParted();

    expect(
      within(group("Nghe · Listening Part 1")).getByText("1/2 đúng"),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Mở tất cả" }));
    expect(
      screen.getByRole("button", { name: "Thu gọn tất cả" }),
    ).toBeVisible();
  });
});

describe("the score of an IELTS attempt", () => {
  it("is out of 9, not of the 990 a TOEIC total is out of", () => {
    renderReview(listeningAndWritingPaper());

    expect(screen.getByText("6.5 / 9")).toBeVisible();
  });
});
