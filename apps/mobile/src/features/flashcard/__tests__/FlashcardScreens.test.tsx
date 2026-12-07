import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import FlashcardCatalogueScreen from "@/app/(app)/study/flashcards/index";
import FlashcardStudyScreen from "@/app/(app)/study/flashcards/[setId]/study";

const mockGet = jest.fn(),
  mockPost = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
  },
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { push: jest.fn(), back: jest.fn() },
  useLocalSearchParams: () => ({ setId: "s1" }),
  // The screen comes into view once, when it mounts.
  useFocusEffect: (effect: () => void) => {
    const { useEffect } = jest.requireActual("react");
    useEffect(effect, [effect]);
  },
}));
jest.mock("expo-haptics", () => ({ selectionAsync: jest.fn() }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const set = (id: string, name: string) => ({
  id,
  slug: id,
  name,
  description: "",
  topic: "Travel",
  targetLevel: "A1",
  cardCount: 10,
  dueCount: 3,
  masteredCount: 2,
  lastStudiedAt: null,
  kind: "CATALOGUE",
  visibility: "PUBLIC",
  owner: null,
  canEdit: false,
});

const STATS = {
  periodDays: 7,
  cardsStudied: 21,
  retentionPercent: 88,
  studySeconds: 100,
  streakDays: 4,
  activity: [],
  difficultCards: [],
  history: [],
};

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

const paths = () => mockGet.mock.calls.map(([path]) => path);
const setReads = () =>
  mockGet.mock.calls
    .filter(([path]) => path === "/api/flashcards/sets")
    .map(([, init]) => init.params.query);

let client = createQueryClient();

function renderScreen(element: React.ReactElement) {
  return render(
    <QueryClientProvider client={client}>{element}</QueryClientProvider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
  client = createQueryClient();
});

afterEach(async () => {
  await act(async () => {});
  client.clear();
});

describe("the flashcard shelf", () => {
  beforeEach(() => {
    mockGet.mockImplementation(async (path: string) => {
      switch (path) {
        case "/api/flashcards/sets/catalogue-info":
          return answer(200, { topics: ["IELTS", "Travel"], totalDueCount: 9 });
        case "/api/flashcards/sets":
          return answer(200, {
            items: [set("s1", "Airport words")],
            page: 0,
            size: 12,
            totalItems: 1,
            totalPages: 1,
          });
        case "/api/flashcards/stats":
          return answer(200, STATS);
        default:
          throw new Error(`unexpected request to ${path}`);
      }
    });
  });

  it("shows the sets, the due count and the week's numbers, read together", async () => {
    await renderScreen(<FlashcardCatalogueScreen />);

    expect(await screen.findByText("Airport words")).toBeTruthy();
    expect(await screen.findByText("21")).toBeTruthy();
    expect(screen.getByText("9")).toBeTruthy();
    expect(screen.getByText("88%")).toBeTruthy();
    expect(setReads()).toEqual([
      { scope: "CATALOGUE", sortBy: "due", page: 0, size: 12 },
    ]);
    expect(mockGet).toHaveBeenCalledWith(
      "/api/flashcards/stats",
      expect.objectContaining({ params: { query: { periodDays: 7 } } }),
    );
  });

  it("reads the shelf once when it opens, not once more because it came into view", async () => {
    await renderScreen(<FlashcardCatalogueScreen />);
    await screen.findByText("Airport words");

    expect(
      paths().filter((path) => path === "/api/flashcards/sets"),
    ).toHaveLength(1);
  });

  it("asks for another shelf, with no topic, when the scope changes", async () => {
    await renderScreen(<FlashcardCatalogueScreen />);
    await screen.findByText("Airport words");

    await fireEvent.press(screen.getAllByText("Travel")[0]!);
    await waitFor(() =>
      expect(setReads().at(-1)).toMatchObject({
        scope: "CATALOGUE",
        topic: "Travel",
      }),
    );
    await fireEvent.press(screen.getByText("Của tôi"));

    await waitFor(() =>
      expect(setReads().at(-1)).toMatchObject({ scope: "MINE" }),
    );
    expect(setReads().at(-1)).not.toHaveProperty("topic");
  });

  it("offers a retry when the shelf cannot be read, and shows it once it can", async () => {
    let failing = true;
    mockGet.mockImplementation(async (path: string) => {
      if (path === "/api/flashcards/sets/catalogue-info")
        return answer(200, { topics: [], totalDueCount: 0 });
      if (path === "/api/flashcards/stats") return answer(200, STATS);
      return failing
        ? answer(503, {})
        : answer(200, {
            items: [set("s1", "Airport words")],
            page: 0,
            size: 12,
            totalItems: 1,
            totalPages: 1,
          });
    });
    await renderScreen(<FlashcardCatalogueScreen />);

    const retry = await screen.findByText("Thử lại");
    failing = false;
    await fireEvent.press(retry);

    expect(await screen.findByText("Airport words")).toBeTruthy();
  });
});

describe("studying a set", () => {
  let queue: unknown[];

  beforeEach(() => {
    queue = [card("c1", "airport")];
    mockGet.mockImplementation(async (path: string) => {
      if (path === "/api/flashcards/sets/{id}/study-queue")
        return answer(200, queue);
      if (path === "/api/flashcards/sets/{id}/summary")
        return answer(200, set("s1", "Airport words"));
      throw new Error(`unexpected request to ${path}`);
    });
    mockPost.mockImplementation(async (_path: string, init) =>
      answer(200, {
        flashcardId: init.params.path.id,
        status: "LEARNING",
        repetitions: 1,
        intervalDays: 1,
        dueAt: "2026-11-01T10:00:00Z",
        lapseCount: 0,
        xpAwarded: 2,
      }),
    );
  });

  async function rateTheOnlyCard() {
    await screen.findByText("airport");
    await fireEvent.press(screen.getAllByLabelText("Lật thẻ")[0]!);
    await fireEvent.press(screen.getByLabelText("Nhớ: Nghĩ một chút"));
    return screen.findByText("Hoàn thành phiên học!");
  }

  it("reads the queue, 20 cards at most, and saves each rating against its card", async () => {
    await renderScreen(<FlashcardStudyScreen />);

    await rateTheOnlyCard();

    expect(mockGet).toHaveBeenCalledWith(
      "/api/flashcards/sets/{id}/study-queue",
      expect.objectContaining({
        params: { path: { id: "s1" }, query: { limit: 20 } },
      }),
    );
    expect(mockPost).toHaveBeenCalledWith("/api/flashcards/{id}/reviews", {
      params: { path: { id: "c1" } },
      body: { rating: "GOOD", timeSpentSeconds: expect.any(Number) },
    });
  });

  it("starts a fresh session from the next queue even when it holds the same cards", async () => {
    await renderScreen(<FlashcardStudyScreen />);
    await rateTheOnlyCard();

    queue = [card("c1", "airport")];
    await fireEvent.press(screen.getByText("Ôn tiếp"));

    expect(await screen.findByText("1/1")).toBeTruthy();
    expect(screen.queryByText("Hoàn thành phiên học!")).toBeNull();
  });

  it("keeps the card and says so when the rating cannot be saved", async () => {
    mockPost.mockResolvedValue(answer(503, {}));
    await renderScreen(<FlashcardStudyScreen />);
    await screen.findByText("airport");

    await fireEvent.press(screen.getAllByLabelText("Lật thẻ")[0]!);
    await fireEvent.press(screen.getByLabelText("Nhớ: Nghĩ một chút"));

    expect(await screen.findByText(/Chưa lưu được đánh giá/)).toBeTruthy();
    expect(screen.getByText("airport")).toBeTruthy();
  });

  it("says there is nothing to review when the queue is empty", async () => {
    queue = [];
    await renderScreen(<FlashcardStudyScreen />);

    expect(await screen.findByText("Không còn thẻ nào cần ôn")).toBeTruthy();
  });
});
