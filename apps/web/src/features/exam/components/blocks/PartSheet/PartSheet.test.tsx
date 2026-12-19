import { MantineProvider } from "@mantine/core";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PartSheet, type PartSheetProps } from "./index";

function question(id: string, number: number, type = "SINGLE_CHOICE") {
  return {
    id,
    questionType: type,
    content: `Question ${number} prompt`,
    orderNo: number,
    numberFrom: number,
    numberTo: number,
    choiceLimit: 1,
    options:
      type === "TEXT_ENTRY"
        ? []
        : [
            { id: `${id}-a`, content: "First" },
            { id: `${id}-b`, content: "Second" },
          ],
  };
}

/** A listening part with its own recording and two sets, the second with a recording of its own. */
function props(overrides: Partial<PartSheetProps> = {}): PartSheetProps {
  return {
    section: { sectionType: "LISTENING" },
    part: {
      id: "p1",
      title: "Part 1",
      instruction: "Listen and answer.",
      audioUrl: "https://example.test/part.mp3",
      questionSets: [
        {
          id: "s1",
          content: "Name: Sarah {{1}}",
          questions: [question("q1", 1, "TEXT_ENTRY"), question("q2", 2)],
        },
        {
          id: "s2",
          audioUrl: "https://example.test/set.mp3",
          questions: [question("q3", 3)],
        },
      ],
    },
    answers: { q1: { text: "Mitchell" } },
    flaggedIds: new Set(),
    currentQuestionId: "q1",
    onSelectOption: vi.fn(),
    onChangeText: vi.fn(),
    onToggleFlag: vi.fn(),
    audioOnceForAttempt: "attempt-1",
    autoPlayFirstClip: false,
    onPrevPart: vi.fn(),
    onNextPart: vi.fn(),
    hasPrevPart: false,
    hasNextPart: true,
    ...overrides,
  } as unknown as PartSheetProps;
}

function renderSheet(overrides: Partial<PartSheetProps> = {}) {
  const given = props(overrides);
  const view = render(
    <MantineProvider>
      <PartSheet {...given} />
    </MantineProvider>,
  );
  return { ...view, props: given };
}

describe("PartSheet", () => {
  const play = vi.fn().mockResolvedValue(undefined);
  afterEach(() => vi.useRealTimers());

  beforeEach(() => {
    sessionStorage.clear();
    play.mockReset().mockResolvedValue(undefined);
    window.HTMLMediaElement.prototype.play = play;
    window.HTMLMediaElement.prototype.load = vi.fn();
  });

  it("shows every question of the part on one page, each answered for itself", () => {
    const { props: given } = renderSheet();

    expect(screen.getByText("Question 1 prompt")).toBeInTheDocument();
    expect(screen.getByText("Question 2 prompt")).toBeInTheDocument();
    expect(screen.getByText("Question 3 prompt")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("radio")[3]);
    expect(given.onSelectOption).toHaveBeenCalledWith("q3", "q3-b");
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Mitchel" },
    });
    expect(given.onChangeText).toHaveBeenCalledWith("q1", "Mitchel");
  });

  it("shows what was typed in its gap in the passage", () => {
    renderSheet();
    expect(
      screen.getByText(/Mitchell/, { selector: "span" }),
    ).toBeInTheDocument();
  });

  it("says which questions a set's material is for when it is for more than one", () => {
    renderSheet();
    // The notes of the first set are for 1–2; the second set's recording is for
    // question 3 alone, which its question already says.
    expect(screen.getByText("Câu 1–2")).toBeInTheDocument();
    expect(screen.getAllByText("Câu 3")).toHaveLength(1);
  });

  it("goes on to the next part from the bottom of the page", () => {
    const { props: given } = renderSheet();
    fireEvent.click(screen.getByRole("button", { name: /Part tiếp theo/ }));
    expect(given.onNextPart).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /Part trước/ })).toBeDisabled();
  });

  it("starts nothing by itself when the learner jumped to the part", () => {
    renderSheet({ autoPlayFirstClip: false });
    expect(play).not.toHaveBeenCalled();
  });

  it("starts the first clip when the learner went on to the part, then the next once it ends", () => {
    const { container } = renderSheet({ autoPlayFirstClip: true });
    const [partClip, setClip] = Array.from(container.querySelectorAll("audio"));

    expect(play).toHaveBeenCalledTimes(1);
    expect(play.mock.contexts[0]).toBe(partClip);

    fireEvent.playing(partClip);
    fireEvent.ended(partClip);

    expect(play).toHaveBeenCalledTimes(2);
    expect(play.mock.contexts[1]).toBe(setClip);
  });

  it("chains the clips in practice too, with ordinary players", () => {
    const { container } = renderSheet({
      autoPlayFirstClip: true,
      audioOnceForAttempt: undefined,
    });
    const [partClip, setClip] = Array.from(container.querySelectorAll("audio"));
    expect(partClip).toHaveAttribute("controls");

    expect(play.mock.contexts[0]).toBe(partClip);
    fireEvent.ended(partClip);
    expect(play.mock.contexts[1]).toBe(setClip);
  });

  function toeic(partNo: number, count: number): Partial<PartSheetProps> {
    const base = props();
    return {
      certificateType: "TOEIC",
      autoPlayFirstClip: true,
      part: {
        ...base.part,
        orderNo: partNo,
        audioUrl: null,
        questionSets: [0, 1].map((group) => ({
          id: `group-${group}`,
          orderNo: group + 1,
          audioUrl: `https://example.test/group-${group}.mp3`,
          questions: Array.from({ length: count }, (_, i) => ({
            ...question(`q-${group}-${i}`, group * count + i + 1),
            options: ["a", "b", "c", "d"].map((id, orderNo) => ({
              id: `${group}-${i}-${id}`,
              content: id,
              orderNo,
            })),
          })),
        })),
      } as PartSheetProps["part"],
    };
  }

  it.each(["attempt-1", undefined])(
    "waits five seconds after all four options of a Part 1 question (%s)",
    (attempt) => {
      vi.useFakeTimers();
      const { container } = renderSheet({
        ...toeic(1, 1),
        audioOnceForAttempt: attempt,
      });
      const [first, second] = container.querySelectorAll("audio");
      fireEvent.play(first);
      fireEvent.playing(first);
      act(() => vi.advanceTimersByTime(10_000));
      expect(screen.queryByRole("timer")).toBeNull();
      expect(play).toHaveBeenCalledTimes(1);
      fireEvent.ended(first);
      expect(screen.getByRole("timer")).toHaveTextContent("5");
      act(() => vi.advanceTimersByTime(4999));
      expect(play).toHaveBeenCalledTimes(1);
      act(() => vi.advanceTimersByTime(1));
      expect(play.mock.contexts[1]).toBe(second);
    },
  );

  it("gives Part 2 only two seconds between question/response groups", () => {
    vi.useFakeTimers();
    const { container } = renderSheet(toeic(2, 1));
    const [first, second] = container.querySelectorAll("audio");
    fireEvent.ended(first);
    expect(screen.getByRole("timer")).toHaveTextContent("2");
    expect(second).toHaveAttribute("preload", "auto");
    act(() => vi.advanceTimersByTime(1999));
    expect(play).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(1));
    expect(play.mock.contexts[1]).toBe(second);
  });

  it("starts the first TOEIC group immediately after the part directions", () => {
    const given = toeic(1, 1);
    const { container } = renderSheet({
      ...given,
      part: { ...given.part!, audioUrl: "https://example.test/directions.mp3" },
    });
    const [directions, firstGroup] = container.querySelectorAll("audio");
    fireEvent.ended(directions);
    expect(play.mock.contexts[1]).toBe(firstGroup);
    expect(screen.queryByRole("timer")).toBeNull();
  });

  it.each([3, 4])(
    "waits five seconds once for the whole three-question Part %i group",
    (partNo) => {
      vi.useFakeTimers();
      const { container } = renderSheet(toeic(partNo, 3));
      const [first, second] = container.querySelectorAll("audio");
      fireEvent.ended(first);
      act(() => vi.advanceTimersByTime(5000));
      expect(play).toHaveBeenCalledTimes(2);
      expect(play.mock.contexts[1]).toBe(second);
      expect(screen.queryByRole("timer")).toBeNull();
    },
  );

  it("does not add TOEIC gaps to a complete IELTS recording", () => {
    const { container } = renderSheet({
      ...toeic(1, 3),
      certificateType: "IELTS",
    });
    const [first, second] = container.querySelectorAll("audio");
    fireEvent.ended(first);
    expect(play.mock.contexts[1]).toBe(second);
    expect(screen.queryByRole("timer")).toBeNull();
  });

  it("cancels a pending transition when practice playback is started manually", () => {
    vi.useFakeTimers();
    const { container } = renderSheet({
      ...toeic(4, 3),
      audioOnceForAttempt: undefined,
    });
    const [first, second] = container.querySelectorAll("audio");
    fireEvent.ended(first);
    act(() => vi.advanceTimersByTime(2000));
    fireEvent.play(second);
    expect(screen.queryByRole("timer")).toBeNull();
    act(() => vi.advanceTimersByTime(10_000));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("ignores duplicate end events instead of extending the answer break", () => {
    vi.useFakeTimers();
    const { container } = renderSheet(toeic(1, 1));
    const [first, second] = container.querySelectorAll("audio");
    fireEvent.ended(first);
    act(() => vi.advanceTimersByTime(3000));
    fireEvent.ended(first);
    act(() => vi.advanceTimersByTime(2000));
    expect(play.mock.contexts[1]).toBe(second);
  });

  it("cancels queued playback when leaving the part", () => {
    vi.useFakeTimers();
    const { container, unmount } = renderSheet(toeic(4, 3));
    fireEvent.ended(container.querySelector("audio")!);
    unmount();
    act(() => vi.advanceTimersByTime(20_000));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("allows answer time after the final group without replaying it or navigating away", () => {
    vi.useFakeTimers();
    const { container, props: given } = renderSheet(toeic(4, 3));
    const [first, second] = container.querySelectorAll("audio");
    fireEvent.ended(first);
    act(() => vi.advanceTimersByTime(5000));
    fireEvent.play(second);
    fireEvent.ended(second);
    expect(screen.getByRole("timer")).toHaveTextContent("5");
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.queryByRole("timer")).toBeNull();
    expect(play).toHaveBeenCalledTimes(2);
    expect(given.onNextPart).not.toHaveBeenCalled();
  });
});
