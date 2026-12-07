import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { TutorDataControls } from "./index";

const http = vi.hoisted(() => ({ GET: vi.fn(), DELETE: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: http }));
vi.mock("@/shared/storage/browserDrafts", () => ({
  removeRecording: vi.fn().mockResolvedValue(undefined),
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const page = (items: unknown[] = [], hasMore = false) =>
  answer(200, { items, page: 0, hasMore });

let client = createQueryClient();
beforeEach(() => {
  client = createQueryClient();
  localStorage.setItem("englow3_lang", "vi");
  http.GET.mockReset();
  http.DELETE.mockReset();
});
afterEach(() => {
  client.clear();
  vi.unstubAllGlobals();
});

function tree(onPurged = vi.fn(), includeMemory = false) {
  return (
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <TutorDataControls
            account="old-account"
            includeMemory={includeMemory}
            onPurged={onPurged}
          />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}

/** Replaces the object URL the download is made from, and says what was downloaded. */
function captureDownload() {
  let blob: Blob | undefined;
  const BrowserURL = URL;
  vi.stubGlobal(
    "URL",
    class extends BrowserURL {
      static createObjectURL = vi.fn((made: Blob) => {
        blob = made;
        return "blob:synthetic";
      });
      static revokeObjectURL = vi.fn();
    },
  );
  const click = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => undefined);
  return {
    click,
    downloaded: async () => JSON.parse((await blob?.text()) ?? "null"),
  };
}

it("does not download old-account data if the export finishes after the component is removed", async () => {
  let finish: (value: unknown) => void = () => {};
  const delayed = new Promise((resolve) => {
    finish = resolve;
  });
  http.GET.mockImplementation(
    (_path: string, options: { params: { query: { kind: string } } }) => {
      if (!(options as { signal?: AbortSignal }).signal)
        throw new Error("Export requests must be abortable");
      return options.params.query.kind === "MEMORY" ? delayed : page();
    },
  );
  const { click } = captureDownload();
  const view = render(tree(vi.fn(), true));
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Xuất dữ liệu Tutor" }));
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(6));
  view.unmount();
  await act(async () => {
    finish(page());
  });
  expect(click).not.toHaveBeenCalled();
  const last = http.GET.mock.calls.at(-1)?.[1];
  expect(last?.signal?.aborted).toBe(true);
  click.mockRestore();
});

it("reads every kind page by page until none has more, and downloads them together", async () => {
  http.GET.mockImplementation(
    (
      _path: string,
      options: { params: { query: { kind: string; page: number } } },
    ) => {
      const { kind, page: at } = options.params.query;
      if (kind === "MESSAGES")
        return at === 0 ? page([{ id: "m1" }], true) : page([{ id: "m2" }]);
      return kind === "CONVERSATIONS" ? page([{ id: "c1" }]) : page();
    },
  );
  const { click, downloaded } = captureDownload();
  render(tree());

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Xuất dữ liệu Tutor" }));
  await waitFor(() => expect(click).toHaveBeenCalledTimes(1));

  const requested = http.GET.mock.calls.map(([path, options]) => [
    path,
    options.params.query,
  ]);
  expect(requested).toEqual([
    ["/api/tutor/data/export", { kind: "CONVERSATIONS", page: 0 }],
    ["/api/tutor/data/export", { kind: "MESSAGES", page: 0 }],
    ["/api/tutor/data/export", { kind: "MESSAGES", page: 1 }],
    ["/api/tutor/data/export", { kind: "VERSIONS", page: 0 }],
    ["/api/tutor/data/export", { kind: "REPORTS", page: 0 }],
    ["/api/tutor/data/export", { kind: "RECORDINGS", page: 0 }],
  ]);
  const file = await downloaded();
  expect(file.data.CONVERSATIONS).toEqual([{ id: "c1" }]);
  expect(file.data.MESSAGES).toEqual([{ id: "m1" }, { id: "m2" }]);
  click.mockRestore();
});

it("does not leave what it read in the query cache", async () => {
  http.GET.mockImplementation(
    (_path: string, options: { params: { query: { kind: string } } }) =>
      options.params.query.kind === "MESSAGES" ? page([{ id: "m1" }]) : page(),
  );
  const { click } = captureDownload();
  render(tree());

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Xuất dữ liệu Tutor" }));
  await waitFor(() => expect(click).toHaveBeenCalledTimes(1));

  await waitFor(() => expect(client.getQueryCache().getAll()).toEqual([]));
  click.mockRestore();
});

it("says the export did not finish, and downloads nothing, when a page fails", async () => {
  http.GET.mockResolvedValue(answer(500, { code: "INTERNAL" }));
  const { click } = captureDownload();
  render(tree());

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Xuất dữ liệu Tutor" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Chưa hoàn tất thao tác",
  );
  expect(click).not.toHaveBeenCalled();
  click.mockRestore();
});

async function confirmDeletion() {
  const user = userEvent.setup();
  await user.click(
    screen.getByRole("button", { name: "Xóa dữ liệu trò chuyện" }),
  );
  await user.type(screen.getByRole("textbox"), "DELETE");
  const buttons = screen.getAllByRole("button", { name: /Xóa/ });
  await user.click(buttons[buttons.length - 1]!);
}

it("erases the data on the server, then tells the screen so it can reload", async () => {
  http.DELETE.mockResolvedValue(answer(204));
  const onPurged = vi.fn();
  render(tree(onPurged));

  await confirmDeletion();

  await waitFor(() => expect(onPurged).toHaveBeenCalledTimes(1));
  expect(http.DELETE).toHaveBeenCalledWith("/api/tutor/data");
});

it("keeps what is on screen and says so when the server does not erase the data", async () => {
  http.DELETE.mockResolvedValue(answer(500, { code: "INTERNAL" }));
  const onPurged = vi.fn();
  render(tree(onPurged));

  await confirmDeletion();

  expect(await screen.findAllByRole("alert")).not.toHaveLength(0);
  expect(onPurged).not.toHaveBeenCalled();
});
