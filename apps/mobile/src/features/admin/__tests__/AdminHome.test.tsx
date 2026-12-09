import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react-native";

import AdminHomeScreen from "@/app/(app)/admin";

const mockGet = jest.fn();
let mockRole = "ADMIN";

jest.mock("@/lib/api/client", () => ({
  api: { GET: (...args: unknown[]) => mockGet(...args) },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "u-1", role: mockRole } }),
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { push: jest.fn() },
}));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const OVERVIEW = {
  content: [],
  pendingReviewTotal: 3,
  learners: 40,
  newLearners: 5,
  activeLearners: 17,
  cardReviews: 90,
  dictationSentences: 12,
  examsSubmitted: 2,
  periodDays: 7,
};

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <AdminHomeScreen />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  mockRole = "ADMIN";
  mockGet.mockReset().mockImplementation(async () => answer(200, OVERVIEW));
});
afterEach(() => client.clear());

describe("AdminHomeScreen", () => {
  it("shows the figures from one read of /api/admin/overview", async () => {
    await renderScreen();

    expect(await screen.findByText("7 ngày qua")).toBeTruthy();
    expect(screen.getByText("40")).toBeTruthy();
    expect(screen.getByText("chờ duyệt")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith("/api/admin/overview", {
      signal: expect.any(AbortSignal),
    });
  });

  it("offers the admin-only entries to an administrator only", async () => {
    await renderScreen();
    expect(await screen.findByText("Người dùng")).toBeTruthy();

    mockRole = "STAFF";
    client = createQueryClient();
    await screen.unmount();
    await renderScreen();

    expect(await screen.findByText("Nội dung học")).toBeTruthy();
    expect(screen.queryByText("Người dùng")).toBeNull();
  });

  it("offers a retry when the figures cannot be read", async () => {
    mockGet.mockImplementationOnce(async () => answer(503));
    await renderScreen();

    expect(await screen.findByText("Thử lại")).toBeTruthy();
  });
});
