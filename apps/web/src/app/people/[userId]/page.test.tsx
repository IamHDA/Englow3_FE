import { MantineProvider } from "@mantine/core";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";

import PersonLoading from "./loading";
import PersonPage from "./page";

vi.mock("@/features/friends", () => ({
  WallView: () => <div data-testid="wall" />,
}));
vi.mock("@/features/friends/components/blocks/WallSkeleton", () => ({
  WallSkeleton: () => <div data-testid="wall-skeleton" />,
}));
vi.mock(
  "@/features/blog/components/blocks/WallPosts/WallPostsSkeleton",
  () => ({ WallPostsSkeleton: () => <div data-testid="posts-skeleton" /> }),
);

const inTheme = (ui: React.ReactElement) =>
  render(<MantineProvider theme={theme}>{ui}</MantineProvider>);

// The wall sits in the same frame as the header and the other social pages
// (/friends, /blog): the narrow `focus` frame is for one-task screens, and on a
// wide window it left the wall visibly pulled in from the header's edges.
describe("the wall's page frame", () => {
  it("is the wide frame, like /friends and /blog", async () => {
    const page = await PersonPage({
      params: Promise.resolve({ userId: "u2" }),
    });
    const { getByTestId } = inTheme(page);
    expect(getByTestId("wall").closest("[data-width]")).toHaveAttribute(
      "data-width",
      "wide",
    );
  });

  it("is the same frame while loading, so the page does not change width when it fills in", () => {
    const { getByTestId } = inTheme(<PersonLoading />);
    expect(
      getByTestId("wall-skeleton").closest("[data-width]"),
    ).toHaveAttribute("data-width", "wide");
  });
});
