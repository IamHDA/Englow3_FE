import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { FlashcardStudyView } from "./index";

const mocks = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const card = (id: string, lemma: string) => ({
  id,
  orderNo: 1,
  lemma,
  partOfSpeech: "noun",
  senseLabel: null,
  ipaUs: null,
  ipaUk: null,
  audioUsUrl: null,
  audioUkUrl: null,
  definitionEn: null,
  definitionVi: `nghĩa của ${lemma}`,
  exampleSentence: null,
  exampleTranslationVi: null,
  mnemonicTipVi: null,
  cefrLevel: "A1",
  status: "NEW",
  dueAt: null,
  lapseCount: 0,
});

const SET = { id: "s1", name: "Travel vocabulary" };
const review = (flashcardId: string) => ({
  flashcardId,
  status: "LEARNING",
  repetitions: 1,
  intervalDays: 1,
  dueAt: "2026-11-01T10:00:00Z",
  lapseCount: 0,
  xpAwarded: 2,
});

/** What the fake backend answers; a test changes it to change the next round. */
const backend = { queue: [] as unknown[], queueFails: false };

const client = createQueryClient();

function renderStudy() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <FlashcardStudyView setId="s1" />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

/** The card in front of the learner, however many faces of it are on the page. */
const cardOf = (lemma: string) => screen.findByRole("group", { name: lemma });

const queueReads = () =>
  mocks.get.mock.calls.filter(([path]) => path.endsWith("/study-queue"));

beforeEach(() => {
  localStorage.setItem("englow3_lang", "vi");
  backend.queue = [card("c1", "airport")];
  backend.queueFails = false;
  mocks.get.mockReset().mockImplementation(async (path: string) => {
    if (path === "/api/flashcards/sets/{id}/study-queue")
      return backend.queueFails
        ? answer(500, { code: "INTERNAL" })
        : answer(200, backend.queue);
    if (path === "/api/flashcards/sets/{id}/summary") return answer(200, SET);
    throw new Error(`unexpected request to ${path}`);
  });
  mocks.post
    .mockReset()
    .mockImplementation(async (_path, init) =>
      answer(200, review(init.params.path.id)),
    );
});

afterEach(() => client.clear());

it("reads the queue and the set's name side by side, 20 cards at most", async () => {
  renderStudy();

  expect(await cardOf("airport")).toBeInTheDocument();
  expect(await screen.findByText("Travel vocabulary")).toBeInTheDocument();
  expect(mocks.get).toHaveBeenCalledWith(
    "/api/flashcards/sets/{id}/study-queue",
    expect.objectContaining({
      params: { path: { id: "s1" }, query: { limit: 20 } },
    }),
  );
  expect(mocks.get).toHaveBeenCalledWith(
    "/api/flashcards/sets/{id}/summary",
    expect.objectContaining({ params: { path: { id: "s1" } } }),
  );
});

it("saves a rating against the card and finishes the session after the last card", async () => {
  const user = userEvent.setup();
  renderStudy();
  await cardOf("airport");

  await user.click(screen.getByRole("button", { name: /Lật thẻ xem đáp án/ }));
  await user.click(screen.getByRole("button", { name: /Nhớ được/ }));

  await waitFor(() =>
    expect(mocks.post).toHaveBeenCalledWith("/api/flashcards/{id}/reviews", {
      params: { path: { id: "c1" } },
      body: { rating: "GOOD", timeSpentSeconds: expect.any(Number) },
    }),
  );
  expect(
    await screen.findByRole("button", { name: "Bắt đầu ôn tập" }),
  ).toBeInTheDocument();
});

it("keeps the card and says so when the rating cannot be saved", async () => {
  const user = userEvent.setup();
  mocks.post.mockRejectedValue(new TypeError("Failed to fetch"));
  renderStudy();
  await cardOf("airport");

  await user.click(screen.getByRole("button", { name: /Lật thẻ xem đáp án/ }));
  await user.click(screen.getByRole("button", { name: /Nhớ được/ }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Chưa lưu được đánh giá",
  );
  expect(screen.getByRole("group", { name: "airport" })).toBeInTheDocument();
});

it("tells what went wrong, not to check the connection, when the server answered", async () => {
  const user = userEvent.setup();
  mocks.post.mockResolvedValue(answer(500, { code: "INTERNAL" }));
  renderStudy();
  await cardOf("airport");

  await user.click(screen.getByRole("button", { name: /Lật thẻ xem đáp án/ }));
  await user.click(screen.getByRole("button", { name: /Nhớ được/ }));

  const alert = await screen.findByRole("alert");
  expect(alert).toHaveTextContent("Máy chủ gặp lỗi khi xử lý");
  expect(alert).not.toHaveTextContent("kết nối");
  expect(screen.getByRole("group", { name: "airport" })).toBeInTheDocument();
});

it("does not read the queue again during the session, only when the next one is asked for", async () => {
  const user = userEvent.setup();
  renderStudy();
  await cardOf("airport");
  await user.click(screen.getByRole("button", { name: /Lật thẻ xem đáp án/ }));
  await user.click(screen.getByRole("button", { name: /Nhớ được/ }));
  await screen.findByRole("button", { name: "Bắt đầu ôn tập" });
  expect(queueReads()).toHaveLength(1);

  backend.queue = [card("c2", "baggage")];
  await user.click(screen.getByRole("button", { name: "Bắt đầu ôn tập" }));

  expect(await cardOf("baggage")).toBeInTheDocument();
  expect(queueReads()).toHaveLength(2);
});

it("stays on the summary, with the reason, when the next queue cannot be read", async () => {
  const user = userEvent.setup();
  renderStudy();
  await cardOf("airport");
  await user.click(screen.getByRole("button", { name: /Lật thẻ xem đáp án/ }));
  await user.click(screen.getByRole("button", { name: /Nhớ được/ }));
  await screen.findByRole("button", { name: "Bắt đầu ôn tập" });

  backend.queueFails = true;
  await user.click(screen.getByRole("button", { name: "Bắt đầu ôn tập" }));

  expect(await screen.findByRole("alert")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Bắt đầu ôn tập" }),
  ).toBeInTheDocument();
});

it("says there is nothing to review when the queue is empty", async () => {
  backend.queue = [];
  renderStudy();

  expect(await screen.findByText("Chưa có thẻ nào cần ôn")).toBeInTheDocument();
});

it("offers a retry when the queue cannot be read, and studies once it can", async () => {
  const user = userEvent.setup();
  backend.queueFails = true;
  renderStudy();

  await screen.findByRole("button", { name: "Thử lại" });
  backend.queueFails = false;
  await user.click(screen.getByRole("button", { name: "Thử lại" }));

  expect(await cardOf("airport")).toBeInTheDocument();
});
