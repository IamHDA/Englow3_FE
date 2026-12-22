import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";
import type { AccountProfile } from "../../../types";
import { ProfileTargetCard } from "../ProfileTargetCard";
import { ProfileLearningTab } from "./index";

const open = vi.hoisted(() => vi.fn());
vi.mock("@/features/onboarding", () => ({ useOnboarding: () => ({ open }) }));

function profile(role: string) {
  return {
    role,
    onboardingState: null,
  } as unknown as NonNullable<AccountProfile>;
}

function renderWith(element: React.ReactElement) {
  return render(
    <MantineProvider env="test">
      <LanguageProvider>{element}</LanguageProvider>
    </MantineProvider>,
  );
}

beforeEach(() => {
  open.mockReset();
  localStorage.setItem("englow3_lang", "vi");
});

describe.each([
  [
    "the learning tab",
    (p: NonNullable<AccountProfile>) => <ProfileLearningTab profile={p} />,
  ],
  [
    "the target card",
    (p: NonNullable<AccountProfile>) => <ProfileTargetCard profile={p} />,
  ],
])("%s", (_name, view) => {
  it("offers a learner the button that edits their goals", () => {
    renderWith(view(profile("LEARNER")));

    expect(
      screen.getByRole("button", { name: "Cập nhật mục tiêu học" }),
    ).toBeInTheDocument();
  });

  it.each(["ADMIN", "STAFF"])(
    "hides the button from %s, for whom it would do nothing",
    (role) => {
      renderWith(view(profile(role)));

      expect(
        screen.queryByRole("button", { name: "Cập nhật mục tiêu học" }),
      ).not.toBeInTheDocument();
    },
  );
});
