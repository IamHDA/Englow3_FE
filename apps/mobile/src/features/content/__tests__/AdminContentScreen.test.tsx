import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import AdminContentScreen from "@/app/(app)/admin/content";

const mockGet = jest.fn();
const mockPost = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
  },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "admin-1", role: "ADMIN" } }),
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { push: jest.fn() },
}));
// The import panel talks to the import endpoints and has its own tests.
jest.mock("@/features/content/ImportPanel", () => ({
  ImportPanel: () => null,
}));

/** The pair `api.GET` and `api.POST` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const ID = "11111111-1111-4111-8111-111111111111";

function review(status: string) {
  return {
    id: ID,
    slug: "unit-one",
    title: "Unit one",
    status,
    itemCount: 12,
    createdAt: "2026-01-02T00:00:00Z",
    publishedAt: null,
    submittedForReviewAt: "2026-01-03T00:00:00Z",
    reviewedByUserId: null,
    reviewedAt: null,
    reviewNote: null,
  };
}

const page = (...items: unknown[]) => ({
  items,
  page: 0,
  size: 20,
  totalItems: items.length,
  totalPages: 1,
});

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <AdminContentScreen />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  mockGet
    .mockReset()
    .mockImplementation(async () =>
      answer(200, page(review("PENDING_REVIEW"))),
    );
  mockPost
    .mockReset()
    .mockImplementation(async () => answer(200, review("PUBLISHED")));
});
// A finished mutation lingers in the cache on a timer, which would keep Jest
// from exiting.
afterEach(() => client.clear());

describe("AdminContentScreen", () => {
  it("reads the first twenty flashcard sets at every status", async () => {
    await renderScreen();

    expect(await screen.findByText("Unit one")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith("/api/admin/flashcards/sets", {
      params: { query: { page: 0, size: 20 } },
      signal: expect.any(AbortSignal),
    });
  });

  it("reads dictation lessons from their own resource, narrowed to a status", async () => {
    await renderScreen();
    await screen.findByText("Unit one");

    await fireEvent.press(screen.getByText("Nghe chép"));
    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(2));
    // The status chip comes before the badge of the row.
    await fireEvent.press(screen.getAllByText("Chờ duyệt")[0]!);

    await waitFor(() =>
      expect(mockGet).toHaveBeenLastCalledWith("/api/admin/dictation/lessons", {
        params: { query: { status: "PENDING_REVIEW", page: 0, size: 20 } },
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it("approves, says so, and reads the list again", async () => {
    mockGet
      .mockImplementationOnce(async () =>
        answer(200, page(review("PENDING_REVIEW"))),
      )
      .mockImplementationOnce(async () =>
        answer(200, page(review("PUBLISHED"))),
      );
    await renderScreen();

    await fireEvent.press(await screen.findByText("Duyệt"));

    expect(await screen.findByText("Đã duyệt và xuất bản.")).toBeTruthy();
    expect(mockPost).toHaveBeenCalledWith(
      "/api/admin/flashcards/sets/{id}/approve",
      { params: { path: { id: ID } } },
    );
    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(2));
  });

  it("returns an item with the reason typed into the prompt", async () => {
    await renderScreen();

    await fireEvent.press(await screen.findByText("Trả lại"));
    // The prompt is the first thing the screen renders, ahead of the list.
    const fields = await screen.findAllByDisplayValue("");
    await fireEvent.changeText(fields[0]!, "Mười hai thẻ chưa có audio.");
    await fireEvent.press(screen.getAllByText("Trả lại")[0]!);

    await waitFor(() =>
      expect(mockPost).toHaveBeenCalledWith(
        "/api/admin/flashcards/sets/{id}/reject",
        {
          params: { path: { id: ID } },
          body: { note: "Mười hai thẻ chưa có audio." },
        },
      ),
    );
    expect(await screen.findByText("Đã trả lại.")).toBeTruthy();
  });

  it("explains a refusal in the kind's own words and leaves the list alone", async () => {
    mockPost.mockImplementation(async () =>
      answer(409, { code: "FLASHCARD_SET_NOT_PENDING_REVIEW" }),
    );
    await renderScreen();

    await fireEvent.press(await screen.findByText("Duyệt"));

    expect(
      await screen.findByText(
        "Bộ thẻ này không còn chờ duyệt - có thể ai đó vừa xử lý.",
      ),
    ).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
  });

  it("offers a retry when the list cannot be read", async () => {
    mockGet.mockImplementationOnce(async () => answer(503));
    await renderScreen();

    await fireEvent.press(await screen.findByText("Thử lại"));

    expect(await screen.findByText("Unit one")).toBeTruthy();
  });
});
