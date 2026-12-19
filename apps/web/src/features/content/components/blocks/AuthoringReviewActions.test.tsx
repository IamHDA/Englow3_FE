import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { AuthoringReviewActions } from "./AuthoringReviewActions";

const mocks = vi.hoisted(() => ({
  post: vi.fn(),
  show: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({ api: { POST: mocks.post } }));
vi.mock("@/features/account", () => ({
  useAccountProfile: () => ({ profile: { role: "ADMIN" } }),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const ID = "11111111-1111-4111-8111-111111111111";

let client = createQueryClient();
const refresh = vi.fn<() => Promise<void>>();

function renderActions(
  kind: "FLASHCARD_SET" | "DICTATION_LESSON" | "EXAM",
  status: string,
) {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <AuthoringReviewActions
            kind={kind}
            id={ID}
            status={status}
            dirty={false}
            refresh={refresh}
          />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.post.mockReset();
  mocks.show.mockReset();
  refresh.mockReset();
  refresh.mockResolvedValue(undefined);
  mocks.post.mockResolvedValue(answer(200, { id: ID }));
});
afterEach(() => client.clear());

describe("AuthoringReviewActions", () => {
  it("submits a flashcard set through its own resource, then refreshes the editor", async () => {
    const user = userEvent.setup();
    renderActions("FLASHCARD_SET", "DRAFT");

    await user.click(
      screen.getByRole("button", { name: "Submit saved content for review" }),
    );

    await waitFor(() => expect(refresh).toHaveBeenCalledTimes(1));
    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/flashcards/sets/{id}/submit-for-review",
      { params: { path: { id: ID } } },
    );
  });

  it("returns a dictation lesson with the note as it was typed", async () => {
    const user = userEvent.setup();
    renderActions("DICTATION_LESSON", "PENDING_REVIEW");

    const reject = screen.getByRole("button", { name: "Request changes" });
    expect(reject).toBeDisabled();
    await user.type(screen.getByLabelText(/Changes requested/), "Fix audio");
    await user.click(reject);

    await waitFor(() => expect(refresh).toHaveBeenCalledTimes(1));
    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/dictation/lessons/{id}/reject",
      { params: { path: { id: ID } }, body: { note: "Fix audio" } },
    );
  });

  it("approves an exam through the exam module, not the content one", async () => {
    const user = userEvent.setup();
    renderActions("EXAM", "PENDING_REVIEW");

    await user.click(
      screen.getByRole("button", { name: "Approve and publish" }),
    );

    await waitFor(() => expect(refresh).toHaveBeenCalledTimes(1));
    expect(mocks.post).toHaveBeenCalledWith("/api/admin/exams/{id}/approve", {
      params: { path: { id: ID } },
    });
  });

  it("shows the backend's code and does not refresh when an action is refused", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(409, { code: "FLASHCARD_SET_EMPTY" }));
    renderActions("FLASHCARD_SET", "DRAFT");

    await user.click(
      screen.getByRole("button", { name: "Submit saved content for review" }),
    );

    expect(
      await screen.findByText("(FLASHCARD_SET_EMPTY)"),
    ).toBeInTheDocument();
    expect(refresh).not.toHaveBeenCalled();
  });
});
