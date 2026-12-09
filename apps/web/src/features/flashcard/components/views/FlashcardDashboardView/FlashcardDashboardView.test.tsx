import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { FlashcardDashboardView } from "./index";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const INFO = { topics: ["TOEIC", "IELTS", "Travel"], totalDueCount: 0 };
const EMPTY_PAGE = {
  items: [],
  page: 0,
  size: 20,
  totalItems: 0,
  totalPages: 1,
};
const STATS = {
  periodDays: 7,
  cardsStudied: 12,
  retentionPercent: 80,
  studySeconds: 3600,
  streakDays: 3,
  activity: [],
  difficultCards: [],
  history: [],
};

const client = createQueryClient();

function renderDashboard(initialTab: "decks" | "stats" = "decks") {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <FlashcardDashboardView initialTab={initialTab} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

/** The queries the sets endpoint was asked, oldest first. */
function setsAsked() {
  return mocks.get.mock.calls
    .filter(([path]) => path === "/api/flashcards/sets")
    .map(([, init]) => init.params.query);
}

beforeEach(() => {
  mocks.get.mockReset().mockImplementation(async (path: string) => {
    switch (path) {
      case "/api/flashcards/sets/catalogue-info":
        return answer(200, INFO);
      case "/api/flashcards/sets":
        return answer(200, EMPTY_PAGE);
      case "/api/flashcards/stats":
        return answer(200, STATS);
      default:
        throw new Error(`unexpected request to ${path}`);
    }
  });
  localStorage.setItem("englow3_lang", "vi");
  window.history.replaceState(null, "", "/study/flashcards?filter=IELTS#sets");
});

afterEach(() => client.clear());

it("queries the backend when a topic is chosen and keeps it in the URL", async () => {
  const user = userEvent.setup();
  renderDashboard();
  await user.click(await screen.findByText("TOEIC"));
  await waitFor(() =>
    expect(setsAsked().at(-1)).toMatchObject({
      scope: "CATALOGUE",
      topic: "TOEIC",
      page: 0,
      sortBy: "due",
      size: 20,
    }),
  );
  expect(new URLSearchParams(window.location.search).get("topic")).toBe(
    "TOEIC",
  );
  expect(window.location.hash).toBe("#sets");
});

it("sends sort changes to the backend and stores them in the URL", async () => {
  const user = userEvent.setup();
  renderDashboard();
  await screen.findByText("TOEIC");
  await user.click(screen.getByRole("combobox", { name: "Sắp xếp" }));
  await user.click(
    screen.getByRole("option", { name: "Tiến độ học cao nhất" }),
  );
  await waitFor(() =>
    expect(setsAsked().at(-1)).toMatchObject({ sortBy: "progress", page: 0 }),
  );
  expect(new URLSearchParams(window.location.search).get("sort")).toBe(
    "progress",
  );
});

it("restores query conditions when browser history changes", async () => {
  renderDashboard();
  await screen.findByText("TOEIC");
  act(() => {
    window.history.pushState(
      null,
      "",
      "/study/flashcards?topic=Travel&sort=cards&page=2",
    );
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  await waitFor(() =>
    expect(setsAsked().at(-1)).toMatchObject({
      topic: "Travel",
      sortBy: "cards",
      page: 1,
    }),
  );
});

it("reads the library's info and the first page of sets together when the page opens", async () => {
  renderDashboard();
  await screen.findByText("TOEIC");
  const paths = mocks.get.mock.calls.map(([path]) => path).sort();
  expect(paths).toEqual([
    "/api/flashcards/sets",
    "/api/flashcards/sets/catalogue-info",
  ]);
});

it("does not read the statistics until their tab is opened", async () => {
  const user = userEvent.setup();
  renderDashboard();
  await screen.findByText("TOEIC");
  expect(mocks.get).not.toHaveBeenCalledWith(
    "/api/flashcards/stats",
    expect.anything(),
  );

  await user.click(screen.getByText("Thống kê học tập"));
  await waitFor(() =>
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/flashcards/stats",
      expect.objectContaining({ params: { query: { periodDays: 7 } } }),
    ),
  );
});

it("does not read the deck shelf while the statistics tab is the one open", async () => {
  renderDashboard("stats");
  await waitFor(() =>
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/flashcards/stats",
      expect.anything(),
    ),
  );
  expect(setsAsked()).toEqual([]);
});

it("keeps the library's topics on screen while the next filter loads", async () => {
  const user = userEvent.setup();
  renderDashboard();
  await user.click(await screen.findByText("TOEIC"));
  await waitFor(() => expect(setsAsked()).toHaveLength(2));
  expect(screen.getByText("IELTS")).toBeInTheDocument();
});

it("offers a retry when the shelf cannot be read, and shows the shelf once it can", async () => {
  const user = userEvent.setup();
  let failing = true;
  mocks.get.mockImplementation(async (path: string) => {
    if (path === "/api/flashcards/sets/catalogue-info")
      return answer(200, INFO);
    return failing
      ? answer(500, { code: "INTERNAL" })
      : answer(200, EMPTY_PAGE);
  });
  renderDashboard();

  await screen.findByRole("button", { name: "Thử lại" });
  failing = false;
  await user.click(screen.getByRole("button", { name: "Thử lại" }));

  await waitFor(() =>
    expect(
      screen.queryByRole("button", { name: "Thử lại" }),
    ).not.toBeInTheDocument(),
  );
});

it("keeps tabs visible while statistics load independently of the deck list", () => {
  mocks.get.mockImplementation(() => new Promise(() => undefined));
  renderDashboard("stats");
  expect(screen.getByRole("radio", { name: "Thống kê học tập" })).toBeChecked();
  expect(document.querySelector('[aria-busy="true"]')).not.toBeNull();
});

it("keeps the selected tab on reload without losing other URL state", async () => {
  const user = userEvent.setup();
  const view = renderDashboard();
  await user.click(screen.getByText("Thống kê học tập"));
  expect(new URLSearchParams(window.location.search).get("tab")).toBe("stats");
  expect(new URLSearchParams(window.location.search).get("filter")).toBe(
    "IELTS",
  );
  expect(window.location.hash).toBe("#sets");

  view.unmount();
  const tab = new URLSearchParams(window.location.search).get("tab");
  renderDashboard(tab === "stats" ? "stats" : "decks");
  expect(screen.getByRole("radio", { name: "Thống kê học tập" })).toBeChecked();
  await user.click(screen.getByRole("radio", { name: "Bộ từ vựng" }));
  expect(new URLSearchParams(window.location.search).get("tab")).toBe("decks");
});
