import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen } from "@testing-library/react-native";

import HomeScreen from "@/app/(app)/(tabs)";

const mockGet = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: { GET: (...args: unknown[]) => mockGet(...args) },
}));
jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
  // The screen being focused as it mounts, as it is when it opens.
  useFocusEffect: (callback: () => void) =>
    jest.requireActual("react").useEffect(callback, []),
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({
    me: { displayName: "An", onboardingStep: "COMPLETED", role: "LEARNER" },
  }),
  isBackOfficeRole: () => false,
}));
jest.mock("@/features/tour/StartCard", () => ({ StartCard: () => null }));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const PATH = {
  streakDays: 4,
  totalXp: 120,
  level: 2,
  xpIntoLevel: 20,
  levelCostXp: 100,
  tasks: [
    {
      kind: "DICTATION",
      status: "CURRENT",
      targetId: "d1",
      partId: null,
      title: "Lesson one",
      order: 1,
      unitsRemaining: 5,
      unitsDoneToday: 0,
      completionPercent: null,
      xpReward: 10,
    },
  ],
  quests: [],
  roadmapStageTitle: null,
};

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <HomeScreen />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  mockGet.mockReset();
  mockGet.mockResolvedValue(answer(200, PATH));
  client = createQueryClient();
});

afterEach(async () => {
  await act(async () => {});
  client.clear();
});

describe("the home screen's daily path", () => {
  it("shows the path from one read, though the screen is focused as it mounts", async () => {
    await renderScreen();

    expect(await screen.findByText("Lesson one")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith(
      "/api/daily-path",
      expect.objectContaining({ signal: expect.anything() }),
    );
  });

  it("offers a retry when the path cannot be read, and shows it once it can", async () => {
    mockGet.mockResolvedValue(answer(503));
    await renderScreen();

    const retry = await screen.findByText("Thử lại");
    mockGet.mockResolvedValue(answer(200, PATH));
    await fireEvent.press(retry);

    expect(await screen.findByText("Lesson one")).toBeTruthy();
  });
});
