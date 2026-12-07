import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import { DictationExercise } from "../DictationExercise";

const mockPost = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: { POST: (...args: unknown[]) => mockPost(...args) },
}));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const SUBMISSION = {
  sentenceId: "s1",
  correctText: "Good morning",
  translationVi: "Chào buổi sáng",
  response: "good morning",
  accuracyPercent: 100,
  correctWordCount: 2,
  totalWordCount: 2,
  cleared: true,
};

const SENTENCE = { id: "s1", audioUrl: "https://example.test/a.mp3" };

let client = createQueryClient();

async function renderExercise(onChecked = jest.fn()) {
  await render(
    <QueryClientProvider client={client}>
      <DictationExercise sentence={SENTENCE} onChecked={onChecked} />
    </QueryClientProvider>,
  );
  return { onChecked };
}

async function typeAndCheck(text: string) {
  await fireEvent.changeText(screen.getByLabelText("Bạn nghe được gì?"), text);
  await fireEvent.press(screen.getByText("Kiểm tra"));
}

beforeEach(() => {
  client = createQueryClient();
  mockPost.mockReset().mockImplementation(async () => answer(200, SUBMISSION));
});

// A finished mutation lingers in the cache on a five-minute timer, which would
// keep Jest from exiting.
afterEach(() => client.clear());

describe("DictationExercise", () => {
  it("sends the answer to the sentence and shows the verdict", async () => {
    const { onChecked } = await renderExercise();

    await typeAndCheck("good morning");

    await waitFor(() => expect(screen.getByText("Đạt!")).toBeTruthy());
    expect(mockPost).toHaveBeenCalledWith(
      "/api/dictation/sentences/{id}/attempts",
      {
        params: { path: { id: "s1" } },
        body: { response: "good morning" },
      },
    );
    expect(screen.getByText("100% · 2/2 từ")).toBeTruthy();
    expect(screen.getByText("Good morning")).toBeTruthy();
    expect(screen.getByText("Chào buổi sáng")).toBeTruthy();
    expect(onChecked).toHaveBeenCalledWith(SUBMISSION);
  });

  it("sends nothing for an empty answer", async () => {
    await renderExercise();

    await fireEvent.press(screen.getByText("Kiểm tra"));

    expect(mockPost).not.toHaveBeenCalled();
  });

  it("says what went wrong when the backend refuses, and shows no verdict", async () => {
    mockPost.mockImplementation(async () =>
      answer(429, { code: "ATTEMPT_LIMIT" }),
    );
    const { onChecked } = await renderExercise();

    await typeAndCheck("good morning");

    await waitFor(() =>
      expect(
        screen.getByText(
          "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.",
        ),
      ).toBeTruthy(),
    );
    expect(screen.queryByText("Đạt!")).toBeNull();
    expect(onChecked).not.toHaveBeenCalled();
  });
});
