import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExamQuestionType } from "@/lib/graphql/generated/schemaTypes";
import { useExamAnswers } from "./useExamAnswers";

const questionById = new Map([
  ["single", { questionType: ExamQuestionType.SINGLE_CHOICE, choiceLimit: 1 }],
  ["matching", { questionType: ExamQuestionType.MATCHING, choiceLimit: 1 }],
  ["multi", { questionType: ExamQuestionType.MULTIPLE_CHOICE, choiceLimit: 2 }],
  ["gap", { questionType: ExamQuestionType.TEXT_ENTRY, choiceLimit: 1 }],
]);

function setup(initialLocked = false) {
  const state = { locked: initialLocked };
  const focusQuestion = vi.fn();
  const hook = renderHook(
    (props: { isLocked: () => boolean }) =>
      useExamAnswers({
        questionById,
        isLocked: props.isLocked,
        focusQuestion,
      }),
    { initialProps: { isLocked: () => state.locked } },
  );
  return { hook, state, focusQuestion };
}

describe("choosing an option", () => {
  it("replaces the previous choice of a single-choice question", () => {
    const { hook } = setup();

    act(() => hook.result.current.handleSelectOption("single", "a"));
    act(() => hook.result.current.handleSelectOption("single", "b"));

    expect(hook.result.current.answers).toEqual({ single: "b" });
  });

  it("stores a matching choice as one option, replacing the last", () => {
    const { hook } = setup();

    act(() => hook.result.current.handleSelectOption("matching", "x"));
    act(() => hook.result.current.handleSelectOption("matching", "y"));

    expect(hook.result.current.answers).toEqual({ matching: "y" });
  });

  it("collects ticks on a multiple-choice question and unticks on a second press", () => {
    const { hook } = setup();

    act(() => hook.result.current.handleSelectOption("multi", "a"));
    act(() => hook.result.current.handleSelectOption("multi", "b"));
    expect(hook.result.current.answers).toEqual({ multi: ["a", "b"] });

    act(() => hook.result.current.handleSelectOption("multi", "a"));
    expect(hook.result.current.answers).toEqual({ multi: ["b"] });
  });

  it("refuses a tick beyond the choice limit instead of swapping one out", () => {
    const { hook } = setup();
    act(() => hook.result.current.handleSelectOption("multi", "a"));
    act(() => hook.result.current.handleSelectOption("multi", "b"));
    const before = hook.result.current.answers;

    act(() => hook.result.current.handleSelectOption("multi", "c"));

    expect(hook.result.current.answers).toEqual({ multi: ["a", "b"] });
    expect(hook.result.current.answers).toBe(before);
  });

  it("still lets an option at the limit be unticked, then another ticked", () => {
    const { hook } = setup();
    act(() => hook.result.current.handleSelectOption("multi", "a"));
    act(() => hook.result.current.handleSelectOption("multi", "b"));

    act(() => hook.result.current.handleSelectOption("multi", "b"));
    act(() => hook.result.current.handleSelectOption("multi", "c"));

    expect(hook.result.current.answers).toEqual({ multi: ["a", "c"] });
  });

  it("takes a lone answer restored as a string as the first tick of a multiple-choice question", () => {
    const { hook } = setup();
    act(() => hook.result.current.setAnswers({ multi: "a" }));

    act(() => hook.result.current.handleSelectOption("multi", "b"));

    expect(hook.result.current.answers).toEqual({ multi: ["a", "b"] });
  });

  it("removes the key when the last option is unticked", () => {
    const { hook } = setup();
    act(() => hook.result.current.handleSelectOption("multi", "a"));

    act(() => hook.result.current.handleSelectOption("multi", "a"));

    expect(hook.result.current.answers).toEqual({});
    expect("multi" in hook.result.current.answers).toBe(false);
  });

  it("leaves other questions' answers alone", () => {
    const { hook } = setup();
    act(() => hook.result.current.handleSelectOption("single", "a"));
    act(() => hook.result.current.handleSelectOption("multi", "b"));

    expect(hook.result.current.answers).toEqual({
      single: "a",
      multi: ["b"],
    });
  });

  it("ignores a question the paper does not have, without moving the learner", () => {
    const { hook, focusQuestion } = setup();

    act(() => hook.result.current.handleSelectOption("gone", "a"));

    expect(hook.result.current.answers).toEqual({});
    expect(focusQuestion).not.toHaveBeenCalled();
  });

  it("makes the touched question the current one", () => {
    const { hook, focusQuestion } = setup();

    act(() => hook.result.current.handleSelectOption("single", "a"));

    expect(focusQuestion).toHaveBeenCalledWith("single");
  });
});

describe("typing", () => {
  it("keeps what is typed, replacing it on every change", () => {
    const { hook, focusQuestion } = setup();

    act(() => hook.result.current.handleChangeText("gap", "mus"));
    act(() => hook.result.current.handleChangeText("gap", "museum"));

    expect(hook.result.current.answers).toEqual({ gap: { text: "museum" } });
    expect(focusQuestion).toHaveBeenCalledWith("gap");
  });

  it("removes the key when the field is emptied", () => {
    const { hook } = setup();
    act(() => hook.result.current.handleChangeText("gap", "a"));

    act(() => hook.result.current.handleChangeText("gap", ""));

    expect(hook.result.current.answers).toEqual({});
    expect("gap" in hook.result.current.answers).toBe(false);
  });

  it("keeps a text that is only spaces, as typed", () => {
    const { hook } = setup();

    act(() => hook.result.current.handleChangeText("gap", " "));

    expect(hook.result.current.answers).toEqual({ gap: { text: " " } });
  });
});

describe("while answers are locked", () => {
  it("ignores choices and typing, and does not move the learner", () => {
    const { hook, focusQuestion } = setup(true);

    act(() => hook.result.current.handleSelectOption("single", "a"));
    act(() => hook.result.current.handleSelectOption("multi", "a"));
    act(() => hook.result.current.handleChangeText("gap", "museum"));

    expect(hook.result.current.answers).toEqual({});
    expect(focusQuestion).not.toHaveBeenCalled();
  });

  it("takes edits again the moment the lock lifts, with the same handlers", () => {
    const { hook, state } = setup(true);
    const { handleSelectOption, handleChangeText } = hook.result.current;
    act(() => handleSelectOption("single", "a"));
    expect(hook.result.current.answers).toEqual({});

    state.locked = false;
    act(() => handleSelectOption("single", "a"));
    act(() => handleChangeText("gap", "museum"));

    expect(hook.result.current.answers).toEqual({
      single: "a",
      gap: { text: "museum" },
    });
  });

  it("locks the moment a lock is raised, again with the same handlers", () => {
    const { hook, state } = setup(false);
    const { handleSelectOption } = hook.result.current;
    act(() => handleSelectOption("single", "a"));

    state.locked = true;
    act(() => handleSelectOption("single", "b"));

    expect(hook.result.current.answers).toEqual({ single: "a" });
  });

  it("follows the latest lock a render passed, not the first", () => {
    const { hook } = setup(false);
    const { handleSelectOption } = hook.result.current;

    hook.rerender({ isLocked: () => true });
    act(() => handleSelectOption("single", "a"));

    expect(hook.result.current.answers).toEqual({});
  });

  it("still toggles flags", () => {
    const { hook, focusQuestion } = setup(true);

    act(() => hook.result.current.handleToggleFlag("single"));

    expect(hook.result.current.flaggedIds).toEqual(new Set(["single"]));
    expect(focusQuestion).toHaveBeenCalledWith("single");
  });
});

describe("flags", () => {
  it("flags a question and unflags it on a second press", () => {
    const { hook } = setup();

    act(() => hook.result.current.handleToggleFlag("multi"));
    act(() => hook.result.current.handleToggleFlag("single"));
    expect(hook.result.current.flaggedIds).toEqual(
      new Set(["multi", "single"]),
    );

    act(() => hook.result.current.handleToggleFlag("multi"));
    expect(hook.result.current.flaggedIds).toEqual(new Set(["single"]));
  });

  it("makes the flagged question the current one", () => {
    const { hook, focusQuestion } = setup();

    act(() => hook.result.current.handleToggleFlag("gap"));

    expect(focusQuestion).toHaveBeenCalledWith("gap");
  });
});

describe("restoring", () => {
  it("lets a restore replace the answers and the flags", () => {
    const { hook } = setup();
    act(() => hook.result.current.handleSelectOption("single", "a"));
    act(() => hook.result.current.handleToggleFlag("single"));

    act(() => {
      hook.result.current.setAnswers({ gap: { text: "restored" } });
      hook.result.current.setFlaggedIds(new Set(["gap"]));
    });

    expect(hook.result.current.answers).toEqual({ gap: { text: "restored" } });
    expect(hook.result.current.flaggedIds).toEqual(new Set(["gap"]));
  });
});

describe("handler identity", () => {
  it("keeps the handlers across renders, so memoised questions do not all render on a keystroke", () => {
    const { hook } = setup();
    const first = hook.result.current;

    act(() => first.handleChangeText("gap", "m"));
    hook.rerender({ isLocked: () => false });

    expect(hook.result.current.handleSelectOption).toBe(
      first.handleSelectOption,
    );
    expect(hook.result.current.handleChangeText).toBe(first.handleChangeText);
    expect(hook.result.current.handleToggleFlag).toBe(first.handleToggleFlag);
  });
});
