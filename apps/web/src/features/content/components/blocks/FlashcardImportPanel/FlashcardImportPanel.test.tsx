import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { FlashcardImportPanel } from ".";

const mocks = vi.hoisted(() => ({ post: vi.fn() }));

vi.mock("@/lib/api/client", () => ({ api: { POST: mocks.post } }));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const SET = "11111111-1111-4111-8111-111111111111";
const BATCH = '[{"lemma":"run"}]';

const cards = (committed: boolean, over: Record<string, unknown> = {}) => ({
  committed,
  acceptedCount: 2,
  rejectedCount: 1,
  rejections: [{ index: 3, lemma: "walk", reason: "Duplicate lemma" }],
  ...over,
});

let client = createQueryClient();

function renderPanel(props: Parameters<typeof FlashcardImportPanel>[0] = {}) {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <FlashcardImportPanel {...props} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

async function choose(user: ReturnType<typeof userEvent.setup>) {
  const input = document.querySelector('input[type="file"]') as HTMLElement;
  await user.upload(
    input,
    new File([BATCH], "batch.json", { type: "application/json" }),
  );
}

/** The batch the call carried, read back out of its form. */
function sentFile(call = 0) {
  const text = new TextDecoder().decode(
    mocks.post.mock.calls[call][1].bodySerializer(),
  );
  return text.split("\r\n\r\n")[1]?.split("\r\n--")[0];
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.post.mockReset();
});
afterEach(() => client.clear());

describe("a card batch", () => {
  it("checks the file first, then imports it into the set once the report is read", async () => {
    const user = userEvent.setup();
    mocks.post
      .mockResolvedValueOnce(answer(200, cards(false)))
      .mockResolvedValueOnce(answer(200, cards(true)));
    renderPanel({ setId: SET });
    await choose(user);

    const importButton = screen.getByRole("button", {
      name: "Import into this set",
    });
    expect(importButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Dry run" }));
    expect(await screen.findByText(/Will import 2 cards/)).toBeVisible();
    expect(screen.getByText("walk")).toBeVisible();
    expect(mocks.post.mock.calls[0][0]).toBe(
      "/api/admin/flashcards/import/validate",
    );
    expect(sentFile(0)).toBe(BATCH);

    await user.click(importButton);
    expect(await screen.findByText(/Imported 2 cards/)).toBeVisible();
    expect(mocks.post.mock.calls[1][0]).toBe(
      "/api/admin/flashcards/sets/{id}/import",
    );
    expect(mocks.post.mock.calls[1][1].params).toEqual({ path: { id: SET } });
    expect(sentFile(1)).toBe(BATCH);
    expect(importButton).toBeDisabled();
  });

  it("sends nothing without a set to put the cards in", async () => {
    const user = userEvent.setup();
    renderPanel();
    await choose(user);

    await user.click(screen.getByRole("button", { name: "Dry run" }));

    expect(mocks.post).not.toHaveBeenCalled();
  });
});

describe("a dictation batch", () => {
  const report = (committed: boolean) => ({
    committed,
    acceptedCount: 4,
    sentenceCount: 17,
    rejectedCount: 1,
    rejections: [{ index: 2, clipId: "clip-9", reason: "No audio" }],
  });

  it("uses the dictation endpoints, which need no set, and counts sentences", async () => {
    const user = userEvent.setup();
    mocks.post
      .mockResolvedValueOnce(answer(200, report(false)))
      .mockResolvedValueOnce(answer(200, report(true)));
    renderPanel({ kind: "dictation" });
    await choose(user);

    await user.click(screen.getByRole("button", { name: "Dry run" }));
    expect(await screen.findByText(/Will import 4 lessons/)).toBeVisible();
    expect(screen.getByText(/17 sentences/)).toBeVisible();
    expect(screen.getByText("clip-9")).toBeVisible();
    expect(mocks.post.mock.calls[0][0]).toBe(
      "/api/admin/dictation/import/validate",
    );

    await user.click(
      screen.getByRole("button", { name: "Import these lessons" }),
    );
    expect(await screen.findByText(/Imported 4 lessons/)).toBeVisible();
    expect(mocks.post.mock.calls[1][0]).toBe("/api/admin/dictation/import");
  });
});

describe("a file that cannot be checked", () => {
  async function failWith(refusal: unknown) {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(refusal);
    renderPanel({ setId: SET });
    await choose(user);
    await user.click(screen.getByRole("button", { name: "Dry run" }));
  }

  it("shows the backend's own message as it came", async () => {
    await failWith(
      answer(400, { code: "IMPORT_INVALID", message: "Row 3 has no lemma" }),
    );

    expect(await screen.findByText("Row 3 has no lemma")).toBeVisible();
  });

  it("says so in its own words when the answer carried none", async () => {
    await failWith(answer(413, { code: "REQUEST_TOO_LARGE" }));

    expect(await screen.findByText("Không import được tệp này.")).toBeVisible();
  });

  it("asks for a new sign-in when the session is over", async () => {
    await failWith(answer(401, { code: "UNAUTHENTICATED" }));

    expect(
      await screen.findByText(
        "Your session has expired. Sign in again and retry.",
      ),
    ).toBeVisible();
  });

  it("shows the connection failure as it came, and drops the old report", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValueOnce(answer(200, cards(false)));
    renderPanel({ setId: SET });
    await choose(user);
    await user.click(screen.getByRole("button", { name: "Dry run" }));
    await screen.findByText(/Will import 2 cards/);

    mocks.post.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    await user.click(screen.getByRole("button", { name: "Dry run" }));

    expect(await screen.findByText("Failed to fetch")).toBeVisible();
    await waitFor(() =>
      expect(screen.queryByText(/Will import/)).not.toBeInTheDocument(),
    );
  });
});
