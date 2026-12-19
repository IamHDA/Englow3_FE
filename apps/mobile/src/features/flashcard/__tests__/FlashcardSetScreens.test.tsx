import { createQueryClient, flashcardKeys } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import EditPersonalSet from "@/app/(app)/study/flashcards/[setId]/edit";
import FlashcardSetScreen from "@/app/(app)/study/flashcards/[setId]/index";

const mockGet = jest.fn(),
  mockPush = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: { GET: (...args: unknown[]) => mockGet(...args) },
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { push: (...args: unknown[]) => mockPush(...args) },
  useLocalSearchParams: () => ({ setId: "s1" }),
  // The screen comes into view once, when it mounts.
  useFocusEffect: (effect: () => void) => {
    const { useEffect } = jest.requireActual("react");
    useEffect(effect, [effect]);
  },
}));
jest.mock("@/ui/audio", () => ({
  useAudio: () => ({ play: jest.fn() }),
  PlayButton: () => null,
}));
// The editor has its own tests; here it only says what it was given.
jest.mock("@/features/flashcard/PersonalSetEditor", () => {
  const { Text, Pressable } = jest.requireActual("react-native");
  return {
    PersonalSetEditor: ({
      set,
      refresh,
    }: {
      set: { name: string };
      refresh: () => Promise<unknown>;
    }) => (
      <Pressable onPress={() => void refresh()}>
        <Text>{`editing ${set.name}`}</Text>
      </Pressable>
    ),
  };
});

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const card = (id: string, lemma: string) => ({
  id,
  orderNo: 1,
  lemma,
  partOfSpeech: "noun",
  senseLabel: null,
  ipaUs: "/ˈeə.pɔːt/",
  ipaUk: null,
  audioUsUrl: null,
  audioUkUrl: null,
  definitionEn: null,
  definitionVi: `nghĩa của ${lemma}`,
  exampleSentence: null,
  exampleTranslationVi: null,
  mnemonicTipVi: null,
  cefrLevel: "A1",
  status: "LEARNING",
  dueAt: null,
  lapseCount: 0,
});

const detail = (canEdit: boolean, dueCount = 3) => ({
  set: {
    id: "s1",
    name: "Airport words",
    description: "For travel",
    cardCount: 10,
    dueCount,
    masteredCount: 2,
    canEdit,
  },
  cards: [card("c1", "luggage")],
  page: 0,
  size: 20,
  totalItems: 1,
  totalPages: 1,
});

const paths = () => mockGet.mock.calls.map(([path]) => path);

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

describe("a flashcard set", () => {
  it("reads one page of 20 cards and shows the set with them", async () => {
    mockGet.mockResolvedValue(answer(200, detail(false)));
    await renderScreen(<FlashcardSetScreen />);

    expect(await screen.findByText("Airport words")).toBeTruthy();
    expect(screen.getByText("Ôn 3 thẻ đến hạn")).toBeTruthy();
    expect(screen.getByText("nghĩa của luggage")).toBeTruthy();
    expect(screen.getByText("Đang học")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledWith(
      "/api/flashcards/sets/{id}",
      expect.objectContaining({
        params: { path: { id: "s1" }, query: { page: 0, size: 20 } },
      }),
    );
  });

  it("reads the set once when it opens, not once more because it came into view", async () => {
    mockGet.mockResolvedValue(answer(200, detail(false)));
    await renderScreen(<FlashcardSetScreen />);
    await screen.findByText("Airport words");

    expect(paths()).toEqual(["/api/flashcards/sets/{id}"]);
  });

  it("offers editing only to whoever may edit it, and opens the study screen", async () => {
    mockGet.mockResolvedValue(answer(200, detail(true, 0)));
    await renderScreen(<FlashcardSetScreen />);

    await fireEvent.press(await screen.findByText("Học bộ thẻ này"));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: "/study/flashcards/[setId]/study",
      params: { setId: "s1" },
    });
    await fireEvent.press(screen.getByText("Sửa bộ thẻ"));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: "/study/flashcards/[setId]/edit",
      params: { setId: "s1" },
    });
  });

  it("has no edit button for a set the viewer may not edit", async () => {
    mockGet.mockResolvedValue(answer(200, detail(false)));
    await renderScreen(<FlashcardSetScreen />);
    await screen.findByText("Airport words");

    expect(screen.queryByText("Sửa bộ thẻ")).toBeNull();
  });

  it("offers a retry when the set cannot be read, and shows it once it can", async () => {
    mockGet.mockResolvedValue(answer(503, {}));
    await renderScreen(<FlashcardSetScreen />);

    const retry = await screen.findByText("Thử lại");
    mockGet.mockResolvedValue(answer(200, detail(false)));
    await fireEvent.press(retry);

    expect(await screen.findByText("Airport words")).toBeTruthy();
  });
});

describe("editing one of the viewer's own sets", () => {
  const mine = { id: "s1", name: "My words", cards: [] };

  it("reads the set for the editor and hands it over", async () => {
    mockGet.mockResolvedValue(answer(200, mine));
    await renderScreen(<EditPersonalSet />);

    expect(await screen.findByText("editing My words")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledWith(
      "/api/flashcards/my-sets/{id}",
      expect.objectContaining({ params: { path: { id: "s1" } } }),
    );
  });

  it("keeps nothing of the set once the screen is left, so the next visit reads it afresh", async () => {
    mockGet.mockResolvedValue(answer(200, mine));
    const visit = await renderScreen(<EditPersonalSet />);
    await screen.findByText("editing My words");
    expect(client.getQueryData(flashcardKeys.mySet("s1"))).toBeDefined();

    await visit.unmount();

    // Dropped as the last screen reading it goes, rather than kept for a visit
    // that would show it before the server has been asked.
    await waitFor(() =>
      expect(client.getQueryData(flashcardKeys.mySet("s1"))).toBeUndefined(),
    );
  });

  it("gives the editor a refresh that reads the set again", async () => {
    mockGet.mockResolvedValue(answer(200, mine));
    await renderScreen(<EditPersonalSet />);

    mockGet.mockResolvedValue(answer(200, { ...mine, name: "Newer" }));
    await fireEvent.press(await screen.findByText("editing My words"));

    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(2));
    expect(await screen.findByText("editing Newer")).toBeTruthy();
  });

  it("offers a retry when the set cannot be read, and opens the editor once it can", async () => {
    mockGet.mockResolvedValue(answer(503, {}));
    await renderScreen(<EditPersonalSet />);

    const retry = await screen.findByText("Thử lại");
    mockGet.mockResolvedValue(answer(200, mine));
    await fireEvent.press(retry);

    expect(await screen.findByText("editing My words")).toBeTruthy();
  });
});
