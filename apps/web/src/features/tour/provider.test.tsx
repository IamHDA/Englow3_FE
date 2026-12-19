import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { UserTourProvider, useUserTour } from "./provider";
import { ADMIN_TOUR, LEARNER_TOUR } from "./constants/tourSteps";

const state = vi.hoisted(() => ({
  role: "LEARNER",
  pathname: "/",
  requiresOnboarding: false,
  completed: false,
  statusError: false,
  read: vi.fn(),
  complete: vi.fn(),
  push: vi.fn(),
  targetClick: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => state.pathname,
  useRouter: () => ({ push: state.push }),
}));
vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { userId: "u1", role: state.role } }),
}));
vi.mock("@/features/account", () => ({
  useAccountProfile: () => ({
    profile: {
      id: "application-user-id",
      role: state.role,
      onboardingStep: "COMPLETED",
    },
  }),
}));
vi.mock("@/features/onboarding", () => ({
  useOnboarding: () => ({ requiresOnboarding: state.requiresOnboarding }),
}));
vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: true }),
}));
vi.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => state.read(...args),
    PUT: (...args: unknown[]) => state.complete(...args),
  },
}));

/** The pair `api.GET` and `api.PUT` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

let client = createQueryClient();

function ReplayButton() {
  const { replay } = useUserTour();
  return <button onClick={replay}>Replay tour</button>;
}

function renderTour() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider>
        <UserTourProvider>
          <ReplayButton />
          {Array.from(
            new Set(
              [...LEARNER_TOUR, ...ADMIN_TOUR].map((step) => step.target),
            ),
          ).map((target) => (
            <button
              key={target}
              data-tour={target}
              onClick={state.targetClick}
            >{`Open ${target}`}</button>
          ))}
        </UserTourProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.restoreAllMocks();
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      if (!this.hasAttribute("data-tour")) return new DOMRect(0, 0, 0, 0);
      return new DOMRect(100, 200, 180, 48);
    },
  );
  state.role = "LEARNER";
  state.pathname = "/";
  state.requiresOnboarding = false;
  state.completed = false;
  state.statusError = false;
  client = createQueryClient();
  state.read = vi
    .fn()
    .mockImplementation(async () =>
      state.statusError
        ? answer(503)
        : answer(200, { completed: state.completed }),
    );
  state.push.mockReset();
  state.targetClick.mockReset();
  state.complete = vi.fn().mockResolvedValue(answer(200, { completed: true }));
});

afterEach(() => client.clear());

describe("UserTourProvider", () => {
  it("highlights a real control for a learner whose application UUID differs from the Supabase UUID", async () => {
    renderTour();
    expect(await screen.findByRole("dialog")).toBeVisible();
    expect(screen.getByText("Bài kiểm tra đầu vào")).toBeVisible();
    await waitFor(() =>
      expect(
        document.querySelector('[data-tour-highlight="learner-placement"]'),
      ).toBeInTheDocument(),
    );
  });

  it("allows manual guidance if the status request failed, without reopening automatically", async () => {
    state.statusError = true;
    renderTour();
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Replay tour" }));
    expect(await screen.findByRole("dialog")).toBeVisible();
  });

  it("does not interrupt password recovery", async () => {
    state.pathname = "/auth/reset";
    renderTour();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("waits until learner onboarding has finished", async () => {
    state.requiresOnboarding = true;
    renderTour();

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows seven anchored learner steps and persists a skip", async () => {
    renderTour();

    expect(await screen.findByText("Bước 1 / 7")).toBeTruthy();
    fireEvent.click(await screen.findByRole("button", { name: "Bỏ qua" }));

    await waitFor(() => expect(state.complete).toHaveBeenCalledOnce());
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("moves the highlight to the next button and back without saving completion", async () => {
    renderTour();
    fireEvent.click(await screen.findByRole("button", { name: "Tiếp" }));
    await waitFor(() =>
      expect(
        document.querySelector('[data-tour-highlight="learner-daily-path"]'),
      ).toBeInTheDocument(),
    );
    expect(
      document.querySelector('[data-tour-highlight="learner-placement"]'),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Quay lại" }));
    await waitFor(() =>
      expect(
        document.querySelector('[data-tour-highlight="learner-placement"]'),
      ).toBeInTheDocument(),
    );
    expect(state.complete).not.toHaveBeenCalled();
  });

  it("lets a learner activate the highlighted control without marking the guide completed", async () => {
    renderTour();
    fireEvent.click(
      await screen.findByRole("button", { name: "Dùng mục này" }),
    );
    expect(state.targetClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(state.complete).not.toHaveBeenCalled();
  });

  it("does not interrupt a sitting and returns to the tour home only on explicit replay", async () => {
    state.pathname = "/exams/in-progress";
    renderTour();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(state.push).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Replay tour" }));
    expect(state.push).toHaveBeenCalledWith("/");
  });

  it("allows a temporary close if completion cannot be saved", async () => {
    state.complete.mockRejectedValue(new Error("Backend unavailable"));
    renderTour();
    fireEvent.click(await screen.findByRole("button", { name: "Bỏ qua" }));
    fireEvent.click(await screen.findByRole("button", { name: "Đóng tạm" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows the staff tour only inside administration", async () => {
    state.role = "STAFF";
    state.pathname = "/admin";
    renderTour();

    expect(await screen.findByText("Bước 1 / 4")).toBeTruthy();
    expect(await screen.findByText("Xem tổng quan công việc")).toBeTruthy();
  });

  it("lets an admin replay a completed tour without writing again", async () => {
    state.role = "ADMIN";
    state.pathname = "/admin";
    state.completed = true;
    renderTour();

    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Replay tour" }));
    expect(await screen.findByText("Bước 1 / 4")).toBeTruthy();
    fireEvent.click(await screen.findByRole("button", { name: "Bỏ qua" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(state.complete).not.toHaveBeenCalled();
  });
});
