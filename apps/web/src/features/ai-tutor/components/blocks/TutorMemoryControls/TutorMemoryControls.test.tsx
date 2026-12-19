import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { TutorMemoryControls } from "./index";

const http = vi.hoisted(() => ({ GET: vi.fn(), DELETE: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: http }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const memory = {
  enabled: true,
  content: "Synthetic AI notes",
  throughOrder: 20,
  remainingMessages: 24,
  pendingMessageId: null,
  batchSize: 20,
};

let client = createQueryClient();
beforeEach(() => {
  client = createQueryClient();
  localStorage.setItem("englow3_lang", "vi");
  http.GET.mockReset();
  http.DELETE.mockReset();
  http.GET.mockResolvedValue(answer(200, memory));
  http.DELETE.mockResolvedValue(answer(204));
});
afterEach(() => client.clear());

function tree(
  onSummarize = vi.fn().mockResolvedValue(true),
  canSummarize = true,
  updated = 0,
) {
  return (
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <TutorMemoryControls
            conversationId="owned"
            busy={false}
            updated={updated}
            archived={false}
            canSummarize={canSummarize}
            onSummarize={onSummarize}
          />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}

async function mount(
  onSummarize = vi.fn().mockResolvedValue(true),
  canSummarize = true,
) {
  const view = render(tree(onSummarize, canSummarize));
  // Nothing is shown until the notes have been read.
  await screen.findByText("Synthetic AI notes");
  return { onSummarize, view };
}

it("reads the notes of the conversation from Spring", async () => {
  await mount();
  expect(http.GET).toHaveBeenCalledWith(
    "/api/tutor/conversations/{id}/memory",
    expect.objectContaining({ params: { path: { id: "owned" } } }),
  );
});

it("states the AI allowance cost and never starts a summary on its own", async () => {
  const { onSummarize } = await mount();
  expect(onSummarize).not.toHaveBeenCalled();
  expect(
    screen.getByText(/Mỗi lần tổng kết dùng 1 lượt AI/),
  ).toBeInTheDocument();
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Tổng kết 20 tin · 1 lượt AI" }));
  expect(onSummarize).toHaveBeenCalledTimes(1);
});

it("allows clearing derived notes even when no AI allowance is left, and reads them again", async () => {
  await mount(undefined, false);
  expect(
    screen.getByRole("button", { name: "Tổng kết 20 tin · 1 lượt AI" }),
  ).toBeDisabled();
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Ngừng dùng ghi nhớ này" }));
  await waitFor(() =>
    expect(http.DELETE).toHaveBeenCalledWith(
      "/api/tutor/conversations/{id}/memory",
      expect.objectContaining({ params: { path: { id: "owned" } } }),
    ),
  );
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(2));
});

it("retains the visible notes if clearing fails", async () => {
  http.DELETE.mockRejectedValue(new Error("offline"));
  await mount();
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Ngừng dùng ghi nhớ này" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Nội dung chat được giữ",
  );
  expect(screen.getByText("Synthetic AI notes")).toBeInTheDocument();
});

it("reads the notes again when the conversation has been updated, and on request", async () => {
  const { view } = await mount();
  expect(http.GET).toHaveBeenCalledTimes(1);

  view.rerender(tree(undefined, true, 1));
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(2));

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Cập nhật trạng thái" }));
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(3));
});

it("shows a failed read as a warning instead of the notes", async () => {
  http.GET.mockResolvedValue(answer(500, { code: "INTERNAL" }));
  render(tree());
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Nội dung chat được giữ",
  );
});
