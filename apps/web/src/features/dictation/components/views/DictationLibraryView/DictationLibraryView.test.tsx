import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import type { DictationLesson } from "../../../types";
import { DictationLibraryView } from "./index";

type Query = { topic?: string; page: number; size: number };

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  /** What the fake backend knows; a test changes it to change the next answer. */
  library: { lessons: [] as unknown[], fails: false },
}));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const lessons: DictationLesson[] = Array.from({ length: 109 }, (_, index) => ({
  id: `lesson-${index + 1}`,
  slug: `lesson-${index + 1}`,
  title: `Lesson ${String(index + 1).padStart(3, "0")}`,
  topic: index < 96 ? "Work" : "Travel",
  targetLevel: "A1",
  sentenceCount: 5,
  completedSentenceCount: 0,
  totalDurationSeconds: 60,
  lastPractisedAt: null,
  publishedAt: null,
}));

function library(client = createQueryClient()) {
  return (
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <DictationLibraryView />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}

/** Mounted, and waited for until the first page of lessons has arrived. */
async function renderLibrary() {
  const client = createQueryClient();
  render(library(client));
  await screen.findByRole("status");
  return client;
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "vi");
  mocks.get.mockReset();
  mocks.library.lessons = lessons;
  mocks.library.fails = false;
  mocks.get.mockImplementation(
    async (path: string, init: { params: { query: Query } }) => {
      if (path !== "/api/dictation/catalogue")
        throw new Error(`unexpected request to ${path}`);
      if (mocks.library.fails) return answer(500, { code: "INTERNAL" });
      const { topic, page, size } = init.params.query;
      const rows = (mocks.library.lessons as DictationLesson[]).filter(
        (lesson) => !topic || lesson.topic === topic,
      );
      return answer(200, {
        items: rows.slice(page * size, (page + 1) * size),
        page,
        size,
        totalItems: rows.length,
        totalPages: Math.ceil(rows.length / size),
        continueLesson: null,
      });
    },
  );
  Element.prototype.scrollIntoView = vi.fn();
});

/**
 * The whole view is a skeleton while a page it has not seen is on its way, so
 * what a test looks for appears only once the answer has.
 */
async function showing(text: string) {
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent(text),
  );
}

describe("dictation library pagination", () => {
  it("limits both views to 12 lessons and includes the final lesson", async () => {
    const user = userEvent.setup();
    await renderLibrary();
    await showing("1–12 / 109");
    expect(screen.queryByText("Lesson 013")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Trang sau" }));
    await showing("13–24 / 109");
    expect(screen.getByText("Lesson 013")).toBeInTheDocument();
    expect(screen.queryByText("Lesson 001")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Xem dạng danh sách" }),
    );
    expect(screen.getAllByRole("row")).toHaveLength(13);
    await showing("13–24 / 109");

    await user.click(screen.getByRole("button", { name: "Trang 10" }));
    await showing("109–109 / 109");
    expect(screen.getByText("Lesson 109")).toBeInTheDocument();
    expect(screen.getAllByRole("row")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Trang sau" })).toBeDisabled();
  });

  it("filters the entire library before paginating and resets on filter or sort changes", async () => {
    const user = userEvent.setup();
    await renderLibrary();
    await user.click(screen.getByRole("button", { name: "Trang 10" }));
    await showing("109–109 / 109");
    await user.click(screen.getByRole("combobox", { name: "Lọc theo chủ đề" }));
    await user.click(
      await screen.findByRole("option", { name: "Du lịch & Sân bay" }),
    );
    await showing("1–12 / 13");
    expect(mocks.get).toHaveBeenLastCalledWith(
      "/api/dictation/catalogue",
      expect.objectContaining({
        params: {
          query: expect.objectContaining({
            topic: "Travel",
            page: 0,
            size: 12,
          }),
        },
      }),
    );
    expect(screen.getByText("Lesson 097")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Trang sau" }));
    await showing("13–13 / 13");
    expect(screen.getByText("Lesson 109")).toBeInTheDocument();

    await user.click(screen.getByRole("combobox", { name: "Sắp xếp bài học" }));
    await user.click(
      await screen.findByRole("option", { name: "Bài học mới nhất" }),
    );
    await showing("1–12 / 13");
  });

  it("keeps the page valid after data shrinks and hides pagination for empty results", async () => {
    const user = userEvent.setup();
    const client = await renderLibrary();
    await user.click(screen.getByRole("button", { name: "Trang 10" }));
    await showing("109–109 / 109");
    mocks.library.lessons = lessons.slice(0, 2);
    await act(() => client.invalidateQueries());
    await showing("1–2 / 2");
    expect(
      screen.queryByRole("navigation", { name: "Phân trang bài nghe" }),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("combobox", { name: "Lọc theo chủ đề" }));
    await user.click(
      await screen.findByRole("option", { name: "Du lịch & Sân bay" }),
    );
    await showing("0–0 / 0");
    expect(
      screen.getByText(/Không có bài nào khớp bộ lọc/),
    ).toBeInTheDocument();
  });
});

describe("dictation library loading", () => {
  it("shows the skeleton until the first page arrives", async () => {
    render(library());

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    await screen.findByRole("status");
  });

  it("asks only for the first page of the catalogue on the lessons tab, none of the stats", async () => {
    await renderLibrary();

    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/dictation/catalogue",
      expect.objectContaining({
        params: {
          query: { order: "recent", page: 0, size: 12 },
        },
      }),
    );
  });

  it("says so when the lessons cannot be loaded, and Retry asks again", async () => {
    const user = userEvent.setup();
    mocks.library.fails = true;
    render(library());

    await screen.findByText("Không tải được bài học");
    expect(screen.getByRole("status")).toHaveTextContent("0–0 / 0");

    mocks.library.fails = false;
    await user.click(screen.getByRole("button", { name: "Thử lại" }));

    await showing("1–12 / 109");
    expect(
      screen.queryByText("Không tải được bài học"),
    ).not.toBeInTheDocument();
  });
});
