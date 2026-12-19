import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { LearnerHomeView } from ".";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));
vi.mock("@/features/account", () => ({
  useAccountProfile: () => ({ profile: { displayName: "An" } }),
}));
vi.mock("@/features/home/components/blocks/LearnerStartCard", () => ({
  LearnerStartCard: () => null,
}));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const task = (order: number, status: string, title: string) => ({
  kind: "DICTATION",
  status,
  targetId: `d${order}`,
  partId: null,
  title,
  order,
  unitsRemaining: 5,
  unitsDoneToday: 0,
  completionPercent: null,
  xpReward: 10,
});

const PATH = {
  streakDays: 4,
  totalXp: 120,
  level: 2,
  xpIntoLevel: 20,
  levelCostXp: 100,
  tasks: [
    task(1, "COMPLETED", "Done already"),
    task(2, "CURRENT", "Next lesson"),
  ],
  quests: [],
  roadmapStageTitle: null,
};

let client = createQueryClient();

function renderHome() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <LearnerHomeView />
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

describe("LearnerHomeView", () => {
  it("offers the first task that is not completed as the next thing to do, from one read", async () => {
    renderHome();

    expect(await screen.findByText("Next lesson")).toBeInTheDocument();
    expect(screen.getByText("4-day streak")).toBeInTheDocument();
    expect(screen.queryByText("Done already")).not.toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
  });

  it("offers a retry when the path cannot be read", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(503));
    renderHome();

    expect(
      await screen.findByText(/Could not load today's path/),
    ).toBeInTheDocument();

    mocks.get.mockResolvedValue(answer(200, PATH));
    await user.click(screen.getByRole("button", { name: "Retry" }));

    expect(await screen.findByText("Next lesson")).toBeInTheDocument();
  });
});
