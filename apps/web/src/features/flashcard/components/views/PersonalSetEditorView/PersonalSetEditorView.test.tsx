import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { PersonalSetEditorView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  del: vi.fn(),
  push: vi.fn(),
  show: vi.fn(),
}));
vi.mock("@/lib/api/client", () => ({
  api: {
    GET: mocks.get,
    POST: mocks.post,
    PUT: mocks.put,
    DELETE: mocks.del,
  },
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.push }),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const personalCard = (id: string, lemma: string) => ({
  id,
  orderNo: 1,
  lemma,
  definitionVi: `nghĩa của ${lemma}`,
  partOfSpeech: null,
  ipaUs: null,
  definitionEn: null,
  exampleSentence: null,
  exampleTranslationVi: null,
  mnemonicTipVi: null,
});

const savedSet = (overrides: Record<string, unknown> = {}) => ({
  id: "s1",
  name: "Travel",
  description: "",
  topic: "Trips",
  targetLevel: null,
  visibility: "PRIVATE",
  version: 3,
  sharedWith: [],
  cards: [personalCard("c1", "ticket")],
  ...overrides,
});

/** What the fake backend holds; a test changes it to change the next answer. */
const backend = { set: savedSet() as ReturnType<typeof savedSet> };

const client = createQueryClient();

function renderEditor(setId?: string) {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <PersonalSetEditorView setId={setId} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

const setReads = () =>
  mocks.get.mock.calls.filter(
    ([path]) => path === "/api/flashcards/my-sets/{id}",
  );

const type = (name: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(name, { selector: "input" }), {
    target: { value },
  });

beforeEach(() => {
  localStorage.setItem("englow3_lang", "vi");
  backend.set = savedSet();
  mocks.get.mockReset().mockImplementation(async (path: string) => {
    switch (path) {
      case "/api/flashcards/my-sets/{id}":
        return answer(200, backend.set);
      case "/api/flashcards/sets/catalogue-info":
        return answer(200, { topics: ["Travel"], totalDueCount: 0 });
      case "/api/friends":
        return answer(200, {
          items: [],
          page: 0,
          size: 50,
          totalItems: 0,
          totalPages: 0,
        });
      default:
        throw new Error(`unexpected request to ${path}`);
    }
  });
  mocks.post.mockReset();
  mocks.put.mockReset();
  mocks.del.mockReset().mockResolvedValue(answer(204));
  mocks.push.mockReset();
  mocks.show.mockReset();
});

afterEach(() => client.clear());

it("creates a set with its first card and opens it", async () => {
  mocks.post.mockResolvedValue(answer(201, savedSet({ id: "new-set" })));
  renderEditor();
  await screen.findByLabelText(/Tên bộ thẻ/, { selector: "input" });

  type(/Tên bộ thẻ/, "Airport words");
  type(/Chủ đề/, "Travel");
  type(/Từ \/ cụm từ/, "boarding pass");
  type(/Nghĩa tiếng Việt/, "thẻ lên máy bay");
  fireEvent.click(screen.getByRole("button", { name: "Tạo bộ thẻ" }));

  await waitFor(() =>
    expect(mocks.push).toHaveBeenCalledWith("/study/flashcards/new-set"),
  );
  expect(mocks.post).toHaveBeenCalledWith("/api/flashcards/my-sets", {
    body: expect.objectContaining({
      name: "Airport words",
      topic: "Travel",
      visibility: "PRIVATE",
      friendIds: [],
      cards: [
        expect.objectContaining({
          lemma: "boarding pass",
          definitionVi: "thẻ lên máy bay",
        }),
      ],
    }),
  });
  expect(mocks.post.mock.calls[0]?.[1].body.version).toBeUndefined();
});

it("tells the learner when the backend finds the new set too large", async () => {
  mocks.post.mockResolvedValue(answer(413, {}));
  renderEditor();
  await screen.findByLabelText(/Tên bộ thẻ/, { selector: "input" });
  type(/Tên bộ thẻ/, "Airport words");
  type(/Chủ đề/, "Travel");
  type(/Từ \/ cụm từ/, "boarding pass");
  type(/Nghĩa tiếng Việt/, "thẻ lên máy bay");
  fireEvent.click(screen.getByRole("button", { name: "Tạo bộ thẻ" }));

  await waitFor(() =>
    expect(mocks.show).toHaveBeenCalledWith(
      expect.objectContaining({ color: "red" }),
    ),
  );
  expect(mocks.push).not.toHaveBeenCalled();
});

it("reads the set, the library's topics and the friends when an existing set opens", async () => {
  renderEditor("s1");

  expect(await screen.findByDisplayValue("Travel")).toBeInTheDocument();
  expect(screen.getByText("ticket")).toBeInTheDocument();
  expect(mocks.get).toHaveBeenCalledWith(
    "/api/flashcards/my-sets/{id}",
    expect.objectContaining({ params: { path: { id: "s1" } } }),
  );
  expect(mocks.get).toHaveBeenCalledWith(
    "/api/flashcards/sets/catalogue-info",
    expect.anything(),
  );
  expect(mocks.get).toHaveBeenCalledWith(
    "/api/friends",
    expect.objectContaining({ params: { query: { page: 0, size: 50 } } }),
  );
});

it("saves with the version it loaded, and the next save with the version that answered", async () => {
  mocks.put
    .mockResolvedValueOnce(answer(200, savedSet({ name: "Trips", version: 4 })))
    .mockResolvedValueOnce(
      answer(200, savedSet({ name: "Trips 2", version: 5 })),
    );
  renderEditor("s1");
  await screen.findByDisplayValue("Travel");

  type(/Tên bộ thẻ/, "Trips");
  fireEvent.click(screen.getByRole("button", { name: "Lưu thay đổi" }));
  await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(1));
  expect(mocks.put).toHaveBeenNthCalledWith(1, "/api/flashcards/my-sets/{id}", {
    params: { path: { id: "s1" } },
    body: expect.objectContaining({ name: "Trips", version: 3 }),
  });
  await waitFor(() =>
    expect(mocks.show).toHaveBeenCalledWith(
      expect.objectContaining({ color: "teal" }),
    ),
  );
  // The answer replaced the set without another read of it.
  expect(setReads()).toHaveLength(1);

  type(/Tên bộ thẻ/, "Trips 2");
  fireEvent.click(screen.getByRole("button", { name: "Lưu thay đổi" }));
  await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(2));
  expect(mocks.put).toHaveBeenNthCalledWith(2, "/api/flashcards/my-sets/{id}", {
    params: { path: { id: "s1" } },
    body: expect.objectContaining({ name: "Trips 2", version: 4 }),
  });
});

it("says the set was changed elsewhere when the backend refuses the version", async () => {
  mocks.put.mockResolvedValue(answer(409, { code: "CONTENT_CHANGED" }));
  renderEditor("s1");
  await screen.findByDisplayValue("Travel");

  fireEvent.click(screen.getByRole("button", { name: "Lưu thay đổi" }));

  await waitFor(() =>
    expect(mocks.show).toHaveBeenCalledWith(
      expect.objectContaining({
        color: "red",
        message: expect.stringContaining("vừa được sửa ở nơi khác"),
      }),
    ),
  );
});

it("adds a card and then reads the set again", async () => {
  const user = userEvent.setup();
  mocks.post.mockImplementation(async () => {
    backend.set = savedSet({
      cards: [personalCard("c1", "ticket"), personalCard("c2", "gate")],
    });
    return answer(200, personalCard("c2", "gate"));
  });
  renderEditor("s1");
  await screen.findByDisplayValue("Travel");

  await user.click(screen.getByRole("button", { name: "Thêm thẻ" }));
  const dialog = await screen.findByRole("dialog");
  fireEvent.change(
    screen.getByLabelText(/Từ \/ cụm từ/, { selector: "input" }),
    { target: { value: "gate" } },
  );
  fireEvent.change(
    screen.getByLabelText(/Nghĩa tiếng Việt/, { selector: "textarea, input" }),
    { target: { value: "cổng" } },
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Lưu thẻ", hidden: false }),
  );

  expect(await screen.findByText("gate")).toBeInTheDocument();
  expect(mocks.post).toHaveBeenCalledWith(
    "/api/flashcards/my-sets/{id}/cards",
    {
      params: { path: { id: "s1" } },
      body: expect.objectContaining({ lemma: "gate", definitionVi: "cổng" }),
    },
  );
  expect(setReads()).toHaveLength(2);
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
});

it("replaces an edited card with the one that answered, without reading the set again", async () => {
  const user = userEvent.setup();
  mocks.put.mockResolvedValue(answer(200, personalCard("c1", "ticket office")));
  renderEditor("s1");
  await screen.findByDisplayValue("Travel");

  await user.click(screen.getByRole("button", { name: "Sửa thẻ ticket" }));
  await screen.findByRole("dialog");
  fireEvent.change(
    screen.getByLabelText(/Từ \/ cụm từ/, { selector: "input" }),
    { target: { value: "ticket office" } },
  );
  fireEvent.click(screen.getByRole("button", { name: "Lưu thẻ" }));

  expect(await screen.findByText("ticket office")).toBeInTheDocument();
  expect(mocks.put).toHaveBeenCalledWith(
    "/api/flashcards/my-sets/{id}/cards/{cardId}",
    {
      params: { path: { id: "s1", cardId: "c1" } },
      body: expect.objectContaining({ lemma: "ticket office" }),
    },
  );
  expect(setReads()).toHaveLength(1);
});

it("deletes a card and then reads the set again", async () => {
  const user = userEvent.setup();
  mocks.del.mockImplementation(async () => {
    backend.set = savedSet({ cards: [] });
    return answer(204);
  });
  renderEditor("s1");
  await screen.findByDisplayValue("Travel");

  await user.click(screen.getByRole("button", { name: "Xóa thẻ ticket" }));
  const dialog = await screen.findByRole("dialog");
  await user.click(within(dialog).getByRole("button", { name: "Xóa thẻ" }));

  await waitFor(() =>
    expect(screen.queryByText("ticket")).not.toBeInTheDocument(),
  );
  expect(mocks.del).toHaveBeenCalledWith(
    "/api/flashcards/my-sets/{id}/cards/{cardId}",
    { params: { path: { id: "s1", cardId: "c1" } } },
  );
  expect(setReads()).toHaveLength(2);
});

it("deletes the set and goes back to the learner's own sets", async () => {
  const user = userEvent.setup();
  renderEditor("s1");
  await screen.findByDisplayValue("Travel");

  await user.click(screen.getByRole("button", { name: "Xóa bộ thẻ" }));
  const dialog = await screen.findByRole("dialog");
  await user.click(within(dialog).getByRole("button", { name: "Xóa bộ thẻ" }));

  await waitFor(() =>
    expect(mocks.push).toHaveBeenCalledWith("/study/flashcards?scope=MINE"),
  );
  expect(mocks.del).toHaveBeenCalledWith("/api/flashcards/my-sets/{id}", {
    params: { path: { id: "s1" } },
  });
});

it("says the set was not found, with a way back, when it is not the learner's", async () => {
  mocks.get.mockImplementation(async (path: string) =>
    path === "/api/flashcards/my-sets/{id}"
      ? answer(404, { code: "FLASHCARD_SET_NOT_FOUND" })
      : answer(200, { topics: [], items: [], totalDueCount: 0 }),
  );
  renderEditor("s1");

  expect(
    await screen.findByRole("link", { name: /Về bộ thẻ của tôi/ }),
  ).toHaveAttribute("href", "/study/flashcards?scope=MINE");
  expect(screen.queryByRole("button", { name: "Thử lại" })).toBeNull();
});
