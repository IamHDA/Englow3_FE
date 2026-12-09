import { ApiError } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import type { DictationSubmission, MistakeSentence } from "../../../types";
import { DictationMistakeQueue } from "./index";

// jsdom has no media pipeline; the player is not what these tests are about.
vi.mock("../../../hooks/useDictationAudio", () => ({
  useDictationAudio: () => ({
    isPlaying: false,
    currentTime: 0,
    duration: 4,
    playbackSpeed: 1,
    replayCount: 0,
    togglePlay: vi.fn(),
    replay: vi.fn(),
    back5: vi.fn(),
    forward5: vi.fn(),
    changeSpeed: vi.fn(),
    stopAudio: vi.fn(),
  }),
}));

const LINE: MistakeSentence = {
  sentenceId: "s1",
  audioUrl: "https://storage.example/a.mp3",
  audioDurationSeconds: 4,
  audioStartMs: null,
  audioEndMs: null,
  lessonId: "l1",
  lessonTitle: "At the airport",
  bestAccuracyPercent: 40,
  attemptCount: 2,
  lastResponse: "the cat",
};

const SECOND_LINE: MistakeSentence = {
  ...LINE,
  sentenceId: "s2",
  lessonTitle: "At the hotel",
  lastResponse: "the dog",
};

function submission(
  overrides: Partial<DictationSubmission>,
): DictationSubmission {
  return {
    sentenceId: "s1",
    correctText: "The cat sat on the mat.",
    translationVi: null,
    response: "",
    accuracyPercent: 100,
    correctWordCount: 6,
    totalWordCount: 6,
    cleared: true,
    ...overrides,
  };
}

function renderQueue(onCheck = vi.fn(), mistakes: MistakeSentence[] = [LINE]) {
  render(
    <MantineProvider theme={theme}>
      <LanguageProvider>
        <DictationMistakeQueue mistakes={mistakes} onCheck={onCheck} />
      </LanguageProvider>
    </MantineProvider>,
  );
  return { onCheck };
}

async function typeAndCheck(text: string) {
  await userEvent.type(screen.getByRole("textbox"), text);
  await userEvent.click(
    screen.getByRole("button", { name: /kiểm tra kết quả|check/i }),
  );
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("DictationMistakeQueue", () => {
  // The answer is not in the list any more. It arrives in the result of a
  // submission, so there is nothing to read before the learner has typed.
  it("shows no answer before the learner has checked", () => {
    renderQueue();

    expect(screen.queryByText(/The cat sat on the mat/)).toBeNull();
  });

  // Review used to grade in the browser and tell the server nothing, so a
  // cleared line came back on the next visit. It submits now, like practice.
  it("sends the answer to the server to be marked", async () => {
    const { onCheck } = renderQueue(vi.fn().mockResolvedValue(submission({})));

    await typeAndCheck("The cat sat on the mat");

    expect(onCheck).toHaveBeenCalledWith("s1", "The cat sat on the mat");
  });

  it("shows the answer once the server has returned it", async () => {
    renderQueue(vi.fn().mockResolvedValue(submission({})));

    await typeAndCheck("The cat sat on the mat");

    expect(await screen.findByText(/The cat sat on the mat\./)).toBeTruthy();
  });

  // Five words of six. The server calls that cleared; this screen used to
  // demand 100% and call it wrong.
  it("takes the server's word for whether the line is cleared", async () => {
    renderQueue(
      vi
        .fn()
        .mockResolvedValue(
          submission({ accuracyPercent: 83.33, cleared: true }),
        ),
    );

    await typeAndCheck("The cat sat on the");

    expect(await screen.findByText(/Chính xác|Correct!/)).toBeTruthy();
  });

  it("says a line is not yet cleared when the server says so", async () => {
    renderQueue(
      vi
        .fn()
        .mockResolvedValue(
          submission({ accuracyPercent: 33.33, cleared: false }),
        ),
    );

    await typeAndCheck("The dog");

    expect(
      await screen.findByText(/Chưa hoàn toàn chính xác|Not quite right/),
    ).toBeTruthy();
  });

  // No result means no result - not a guess made in the browser.
  it("says it could not check rather than inventing an outcome", async () => {
    renderQueue(vi.fn().mockResolvedValue(null));

    await typeAndCheck("anything");

    await waitFor(() =>
      expect(screen.getByText(/Chưa chấm được|Could not check/)).toBeTruthy(),
    );
    expect(screen.queryByText(/Chính xác|Correct!/)).toBeNull();
  });

  it("allows retry after the server check rejects", async () => {
    const onCheck = vi
      .fn()
      .mockRejectedValueOnce(new Error("network failure"))
      .mockResolvedValueOnce(submission({}));
    renderQueue(onCheck);

    await typeAndCheck("The cat sat on the mat");
    expect(
      await screen.findByText(/Chưa chấm được|Could not check/),
    ).toBeTruthy();

    await userEvent.click(
      screen.getByRole("button", { name: /kiểm tra kết quả|check/i }),
    );

    expect(await screen.findByText(/Chính xác|Correct!/)).toBeTruthy();
    expect(onCheck).toHaveBeenCalledTimes(2);
  });

  it("says what the server refused with instead of blaming the connection", async () => {
    renderQueue(
      vi
        .fn()
        .mockRejectedValue(
          new ApiError({ status: 409, code: "DICTATION_SUBMISSION_ID_REUSED" }),
        ),
    );

    await typeAndCheck("anything");

    expect(
      await screen.findByText(
        /đã được gửi với nội dung khác|already sent with different content/,
      ),
    ).toBeTruthy();
    expect(
      screen.queryByText(/Kiểm tra kết nối|Check your connection/),
    ).toBeNull();
  });

  it("keeps the current sentence selected while a check is pending", async () => {
    let resolveCheck!: (value: DictationSubmission) => void;
    const onCheck = vi.fn(
      () =>
        new Promise<DictationSubmission>((resolve) => {
          resolveCheck = resolve;
        }),
    );
    renderQueue(onCheck, [LINE, SECOND_LINE]);

    await typeAndCheck("The cat sat on the mat");
    const otherSentence = screen.getByRole("button", { name: "At the hotel" });

    expect(otherSentence).toBeDisabled();
    await userEvent.click(otherSentence);
    expect(screen.getByRole("textbox")).toHaveValue("The cat sat on the mat");

    resolveCheck(submission({}));
    expect(await screen.findByText(/The cat sat on the mat\./)).toBeTruthy();
  });

  it("resets result and failure feedback when switching queue items", async () => {
    const onCheck = vi
      .fn()
      .mockResolvedValueOnce(
        submission({ cleared: false, accuracyPercent: 50 }),
      )
      .mockResolvedValueOnce(null);
    renderQueue(onCheck, [LINE, SECOND_LINE]);

    await typeAndCheck("The cat");
    expect(
      await screen.findByText(/Not quite right|Chưa hoàn toàn chính xác/),
    ).toBeTruthy();
    expect(screen.getByText(/The cat sat on the mat\./)).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "At the hotel" }));
    expect(screen.getByRole("textbox")).toHaveValue("");
    expect(
      screen.queryByText(/Not quite right|Chưa hoàn toàn chính xác/),
    ).toBeNull();
    expect(screen.queryByText(/The cat sat on the mat\./)).toBeNull();

    await typeAndCheck("The dog");
    expect(
      await screen.findByText(/Chưa chấm được|Could not check/),
    ).toBeTruthy();

    await userEvent.click(
      screen.getByRole("button", { name: "At the airport" }),
    );
    expect(screen.getByRole("textbox")).toHaveValue("");
    expect(screen.queryByText(/Chưa chấm được|Could not check/)).toBeNull();
  });
});
