import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import type { FlashcardSet } from "../../../types";
import { FlashcardSetList } from "../../blocks/FlashcardSetList";
import { FlashcardSetDetailView } from "./index";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const set: FlashcardSet = {
  id: "travel",
  slug: "travel",
  name: "Travel vocabulary",
  description: "Useful words for travel.",
  topic: "Travel",
  targetLevel: "A1",
  cardCount: 10,
  dueCount: 0,
  masteredCount: 0,
  lastStudiedAt: null,
  kind: "CATALOGUE",
  visibility: "PUBLIC",
  canEdit: false,
  owner: null,
};

const client = createQueryClient();

async function renderSet(overrides: Partial<FlashcardSet>, withList = false) {
  const current = { ...set, ...overrides };
  mocks.get.mockResolvedValue(
    answer(200, {
      set: current,
      cards: [],
      page: 0,
      size: 30,
      totalItems: 0,
      totalPages: 1,
    }),
  );
  render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <FlashcardSetDetailView setId={set.id} />
          {withList && <FlashcardSetList sets={[current]} />}
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
  await screen.findByRole("status");
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "vi");
  mocks.get.mockReset();
});

afterEach(() => client.clear());

it.each([
  { dueCount: 0, lastStudiedAt: null, label: "Chưa học" },
  {
    dueCount: 0,
    lastStudiedAt: "2026-10-16T10:00:00Z",
    label: "Hôm nay chưa có thẻ nào đến hạn ôn.",
  },
  {
    dueCount: 2,
    lastStudiedAt: "2026-10-16T10:00:00Z",
    label: "2 từ cần ôn tập hôm nay",
  },
])("shows the actual review state: $label", async ({ label, ...overrides }) => {
  await renderSet(overrides);
  expect(
    screen.queryByText("Đã hoàn thành mục tiêu hôm nay"),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent(label);
});

it("hides generated import metadata in both detail and list views", async () => {
  const description =
    "Generated vocabulary at A1, imported for review on 2026-09-24T15:23:10.919208400Z.";
  await renderSet({ description }, true);
  expect(screen.queryAllByText(description)).toHaveLength(0);
});

it("keeps descriptions authored for learners in both views", async () => {
  await renderSet({}, true);
  expect(screen.getAllByText(set.description)).toHaveLength(2);
});

it("asks for the first page of 30 cards of the set in the address", async () => {
  await renderSet({});
  expect(mocks.get).toHaveBeenCalledWith(
    "/api/flashcards/sets/{id}",
    expect.objectContaining({
      params: { path: { id: "travel" }, query: { page: 0, size: 30 } },
    }),
  );
});

it("says the set was not found, with a way back, when the backend has none", async () => {
  mocks.get.mockResolvedValue(answer(404, { code: "FLASHCARD_SET_NOT_FOUND" }));
  render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <FlashcardSetDetailView setId="missing" />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );

  await waitFor(() =>
    expect(screen.getByRole("link", { name: /bộ thẻ/i })).toHaveAttribute(
      "href",
      "/study/flashcards",
    ),
  );
  expect(screen.queryByRole("button", { name: "Thử lại" })).toBeNull();
});
