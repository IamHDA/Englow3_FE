import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ExamOutlineSection } from "../../../types";
import { ExamPracticePicker } from "./index";

const sections = [
  {
    id: "listening",
    sectionType: "LISTENING",
    orderNo: 1,
    parts: [
      { id: "p1", orderNo: 1, title: "Part 1: Photographs", questionCount: 6 },
      {
        id: "p2",
        orderNo: 2,
        title: "Part 2: Question-Response",
        questionCount: 25,
      },
      {
        id: "empty",
        orderNo: 3,
        title: "Part 3: Conversations",
        questionCount: 0,
      },
    ],
  },
  {
    id: "reading",
    sectionType: "READING",
    orderNo: 2,
    parts: [
      {
        id: "p5",
        orderNo: 1,
        title: "Part 5: Incomplete Sentences",
        questionCount: 30,
      },
    ],
  },
] as ExamOutlineSection[];

function renderPicker(onStart = vi.fn(), initialPartId: string | null = null) {
  render(
    <MantineProvider>
      <ExamPracticePicker
        sections={sections}
        initialPartId={initialPartId}
        loading={false}
        failed={false}
        starting={false}
        onRetry={vi.fn()}
        onStart={onStart}
      />
    </MantineProvider>,
  );
  return onStart;
}

const startButton = () =>
  screen.getByRole("button", { name: /Làm bài mới|Start a new practice/i });

describe("ExamPracticePicker", () => {
  it("can preview an unfinished practice before selecting parts for a new attempt", () => {
    const onResume = vi.fn();
    const onStart = vi.fn();
    render(
      <MantineProvider>
        <ExamPracticePicker
          sections={sections}
          loading={false}
          failed={false}
          starting={false}
          onRetry={vi.fn()}
          onStart={onStart}
          hasActiveAttempt
          onResume={onResume}
        />
      </MantineProvider>,
    );
    expect(startButton()).toBeDisabled();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Làm tiếp bài dở|Continue unfinished practice/i,
      }),
    );
    expect(onResume).toHaveBeenCalledOnce();
    expect(onStart).not.toHaveBeenCalled();
  });
  // Picking other parts for a practice that is still open changed nothing about it, so the setup stayed
  // looking editable while the old practice came back unchanged.
  it("locks the setup while a practice is unfinished, until it is set aside", () => {
    const onStart = vi.fn();
    render(
      <MantineProvider>
        <ExamPracticePicker
          sections={sections}
          loading={false}
          failed={false}
          starting={false}
          onRetry={vi.fn()}
          onStart={onStart}
          hasActiveAttempt
          onResume={vi.fn()}
        />
      </MantineProvider>,
    );
    expect(screen.getByLabelText("Part 1: Photographs")).toBeDisabled();

    fireEvent.click(
      screen.getByRole("button", {
        name: /Bỏ bài dở, thiết lập bài mới|Set it aside and start fresh/i,
      }),
    );

    expect(screen.getByLabelText("Part 1: Photographs")).toBeEnabled();
    fireEvent.click(screen.getByLabelText("Part 1: Photographs"));
    expect(startButton()).toBeEnabled();
  });

  // The daily path opens a Writing or Speaking node as one part of its paper.
  it("arrives with the part from the daily path already ticked", () => {
    const onStart = renderPicker(vi.fn(), "p5");

    expect(
      screen.getByRole("checkbox", { name: "Part 5: Incomplete Sentences" }),
    ).toBeChecked();
    expect(
      screen.getByRole("checkbox", { name: "Part 1: Photographs" }),
    ).not.toBeChecked();
    fireEvent.click(startButton());
    expect(onStart).toHaveBeenCalledWith(["p5"], null);
  });

  it("ignores an arriving part that is unknown or holds no questions", () => {
    renderPicker(vi.fn(), "empty");
    expect(
      screen.getByRole("checkbox", { name: "Part 3: Conversations" }),
    ).not.toBeChecked();
    expect(startButton()).toBeDisabled();
  });

  it("cannot start until a part is chosen", () => {
    renderPicker();
    expect(startButton()).toBeDisabled();
  });

  it("locks a part that holds no questions", () => {
    renderPicker();
    expect(
      screen.getByRole("checkbox", { name: "Part 3: Conversations" }),
    ).toBeDisabled();
  });

  it("starts an untimed practice of exactly the parts ticked", () => {
    const onStart = renderPicker();

    fireEvent.click(
      screen.getByRole("checkbox", { name: "Part 1: Photographs" }),
    );
    fireEvent.click(
      screen.getByRole("checkbox", { name: "Part 5: Incomplete Sentences" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(/2 part.*36/);

    fireEvent.click(startButton());
    expect(onStart).toHaveBeenCalledWith(["p1", "p5"], null);
  });

  it("ticks every usable part of a skill at once, skipping empty ones", () => {
    const onStart = renderPicker();

    fireEvent.click(screen.getByRole("checkbox", { name: /Nghe|Listening/ }));
    fireEvent.click(startButton());

    expect(onStart).toHaveBeenCalledWith(["p1", "p2"], null);
  });
});
