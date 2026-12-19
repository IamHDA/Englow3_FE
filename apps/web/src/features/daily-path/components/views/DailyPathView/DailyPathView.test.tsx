import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { DailyPathView } from ".";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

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
  roadmapStageTitle: "Stage A",
};

let client = createQueryClient();

function renderView() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <DailyPathView />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.get.mockReset();
  mocks.get.mockResolvedValue(answer(200, PATH));
});
afterEach(() => client.clear());

describe("DailyPathView", () => {
  it("shows the path from one read of /api/daily-path", async () => {
    renderView();

    expect(await screen.findByText("Lesson one")).toBeInTheDocument();
    expect(screen.getByText("Stage A")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/daily-path",
      expect.objectContaining({ signal: expect.anything() }),
    );
  });

  it("says there is no roadmap when the stage title is null", async () => {
    mocks.get.mockResolvedValue(
      answer(200, { ...PATH, roadmapStageTitle: null }),
    );
    renderView();

    expect(
      await screen.findByText(/You have no active roadmap/),
    ).toBeInTheDocument();
  });

  it("offers a retry when the path cannot be read, and shows it once it can", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(503));
    renderView();

    expect(
      await screen.findByText("Could not load your path"),
    ).toBeInTheDocument();

    mocks.get.mockResolvedValue(answer(200, PATH));
    await user.click(screen.getByRole("button", { name: "Try Again" }));

    expect(await screen.findByText("Lesson one")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(2);
  });
});
