import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { AdminContentView } from ".";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  show: vi.fn(),
  role: "ADMIN" as "ADMIN" | "STAFF",
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));
vi.mock("@/features/account", () => ({
  useAccountProfile: () => ({ profile: { role: mocks.role } }),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));
// The import panels talk to the import endpoints and have their own tests.
vi.mock("../../blocks/FlashcardImportPanel", () => ({
  FlashcardImportPanel: () => null,
}));

/** The pair `api.GET` and `api.POST` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const ID = "11111111-1111-4111-8111-111111111111";

function review(status: string, over: Record<string, unknown> = {}) {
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
    ...over,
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

function renderView(props: Parameters<typeof AdminContentView>[0] = {}) {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <AdminContentView {...props} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

const listCalls = () => mocks.get.mock.calls.map(([path]) => path as string);

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.role = "ADMIN";
  mocks.get.mockReset();
  mocks.post.mockReset();
  mocks.show.mockReset();
  mocks.get.mockResolvedValue(answer(200, page(review("PENDING_REVIEW"))));
  mocks.post.mockResolvedValue(answer(200, review("PUBLISHED")));
});
afterEach(() => client.clear());

describe("AdminContentView", () => {
  it("reads the first page of the flashcard list at every status", async () => {
    renderView();

    expect(await screen.findByText("Unit one")).toBeInTheDocument();
    expect(screen.getByText("12 cards")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/flashcards/sets",
      expect.objectContaining({ params: { query: { page: 0, size: 20 } } }),
    );
  });

  it("opens on the kind and status the overview links to", async () => {
    renderView({
      initialKind: "DICTATION_LESSON",
      initialStatus: "PENDING_REVIEW",
    });

    expect(await screen.findByText("Unit one")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/dictation/lessons",
      expect.objectContaining({
        params: { query: { status: "PENDING_REVIEW", page: 0, size: 20 } },
      }),
    );
    expect(screen.getByText("12 sentences")).toBeInTheDocument();
  });

  it("reads the other kind's list from its own resource when the tab changes", async () => {
    const user = userEvent.setup();
    renderView();
    await screen.findByText("Unit one");

    await user.click(screen.getByText("Dictation"));

    await waitFor(() =>
      expect(listCalls()).toEqual([
        "/api/admin/flashcards/sets",
        "/api/admin/dictation/lessons",
      ]),
    );
  });

  it("approves, says so, and reads the list again", async () => {
    const user = userEvent.setup();
    mocks.get
      .mockResolvedValueOnce(answer(200, page(review("PENDING_REVIEW"))))
      .mockResolvedValueOnce(answer(200, page(review("PUBLISHED"))));
    renderView();

    await user.click(await screen.findByRole("button", { name: /Approve/ }));

    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));
    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/flashcards/sets/{id}/approve",
      { params: { path: { id: ID } } },
    );
    expect(mocks.show).toHaveBeenCalledWith({
      color: "green",
      message: "Approved and published.",
    });
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: /Approve/ })).toBeNull(),
    );
  });

  it("returns an item with the reason it was given", async () => {
    const user = userEvent.setup();
    renderView();

    await user.click(await screen.findByRole("button", { name: /Return/ }));
    await user.type(
      await screen.findByLabelText(/Reason/),
      "Twelve cards have no audio.",
    );
    const buttons = screen.getAllByRole("button", { name: "Return" });
    await user.click(buttons[buttons.length - 1]!);

    await waitFor(() =>
      expect(mocks.post).toHaveBeenCalledWith(
        "/api/admin/flashcards/sets/{id}/reject",
        {
          params: { path: { id: ID } },
          body: { note: "Twelve cards have no audio." },
        },
      ),
    );
    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith({
        color: "green",
        message: "Returned with a reason.",
      }),
    );
  });

  it("tells staff to submit, and offers them no approval", async () => {
    mocks.role = "STAFF";
    mocks.get.mockResolvedValue(answer(200, page(review("DRAFT"))));
    renderView();

    expect(
      await screen.findByRole("button", { name: /Submit/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Approve/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Publish/ })).toBeNull();
    expect(
      screen.getByText(/You write and submit; an administrator approves/),
    ).toBeInTheDocument();
  });

  it("explains a refusal in the kind's own words and leaves the list alone", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(
      answer(409, { code: "FLASHCARD_SET_NOT_PENDING_REVIEW" }),
    );
    renderView();

    await user.click(await screen.findByRole("button", { name: /Approve/ }));

    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith({
        color: "warn",
        title: "That did not work",
        message:
          "This set is no longer awaiting review - someone may have just handled it.",
      }),
    );
    expect(mocks.get).toHaveBeenCalledTimes(1);
  });

  it("warns when the action saved but the list could not be read again", async () => {
    const user = userEvent.setup();
    mocks.get
      .mockResolvedValueOnce(answer(200, page(review("PENDING_REVIEW"))))
      .mockResolvedValueOnce(answer(503, { code: "BACKEND_DOWN" }));
    renderView();

    await user.click(await screen.findByRole("button", { name: /Approve/ }));

    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith({
        color: "orange",
        message: "Saved, but the list did not refresh. Reload the page.",
      }),
    );
  });

  it("says there is no access to an account that is not staff", async () => {
    mocks.get.mockResolvedValue(answer(403, { code: "ACCESS_DENIED" }));
    renderView();

    expect(await screen.findByText("No access")).toBeInTheDocument();
  });

  it("offers a retry when the list cannot be read", async () => {
    const user = userEvent.setup();
    mocks.get
      .mockResolvedValueOnce(answer(503, { code: "BACKEND_DOWN" }))
      .mockResolvedValueOnce(answer(200, page(review("PUBLISHED"))));
    renderView();

    await user.click(await screen.findByRole("button", { name: "Thử lại" }));

    expect(await screen.findByText("Unit one")).toBeInTheDocument();
  });
});
