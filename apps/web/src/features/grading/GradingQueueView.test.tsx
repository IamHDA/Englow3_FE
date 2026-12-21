import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { GradingQueueView } from "./GradingQueueView";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));
vi.mock("@/features/account", () => ({
  useAccountProfile: () => ({
    profile: { id: "staff-1", role: "STAFF" },
    loading: false,
    refresh: vi.fn(),
  }),
}));

const emptyQueue = {
  items: [],
  page: 0,
  size: 20,
  totalItems: 0,
  totalPages: 0,
};
const answer = (body: unknown) => ({
  data: body,
  response: new Response(null, { status: 200 }),
});

function renderQueue() {
  const client = createQueryClient();
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <GradingQueueView />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

const lastQuery = () =>
  mocks.get.mock.calls.at(-1)?.[1]?.params?.query as Record<string, unknown>;

beforeEach(() => {
  mocks.get.mockReset();
  mocks.get.mockResolvedValue(answer(emptyQueue));
});

describe("GradingQueueView skill buttons", () => {
  it("starts on Writing and asks the server for Writing only", async () => {
    renderQueue();

    await waitFor(() => expect(mocks.get).toHaveBeenCalled());
    expect(lastQuery()).toMatchObject({
      status: "NEEDS_REVIEW",
      skill: "WRITING",
      page: 0,
    });
    expect(screen.getByRole("button", { name: /Bài viết/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: /Bài nói/ })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("switches to Speaking from the first page and keeps the status", async () => {
    const user = userEvent.setup();
    renderQueue();
    await screen.findByText(/Không có bài làm/);

    await user.click(screen.getByRole("button", { name: /Bài nói/ }));

    await waitFor(() =>
      expect(lastQuery()).toMatchObject({ skill: "SPEAKING" }),
    );
    expect(lastQuery()).toMatchObject({ status: "NEEDS_REVIEW", page: 0 });
    expect(screen.getByRole("button", { name: /Bài nói/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await screen.findByText(/bài nói/)).toBeInTheDocument();
  });

  it("shows a skill's earlier list at once when going back to it, and reads it again", async () => {
    const user = userEvent.setup();
    renderQueue();
    await screen.findByText(/Không có bài làm/);
    await user.click(screen.getByRole("button", { name: /Bài nói/ }));
    await screen.findByText(/bài nói/);
    const reads = mocks.get.mock.calls.length;
    // The renewing read stays pending: only the cache can fill the screen.
    mocks.get.mockReturnValue(new Promise(() => {}));

    await user.click(screen.getByRole("button", { name: /Bài viết/ }));

    expect(screen.getByText(/Không có bài làm/)).toBeInTheDocument();
    expect(document.querySelector('[aria-busy="true"]')).toBeNull();
    await waitFor(() => expect(mocks.get.mock.calls.length).toBe(reads + 1));
    expect(lastQuery()).toMatchObject({ skill: "WRITING" });
  });
});
