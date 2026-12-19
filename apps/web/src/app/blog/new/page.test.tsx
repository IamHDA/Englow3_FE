import { MantineProvider } from "@mantine/core";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";

import NewBlogPostLoading from "./loading";
import NewBlogPostPage from "./page";

vi.mock("@/features/blog", () => ({
  BlogEditorView: () => <div data-testid="editor" />,
}));
vi.mock(
  "@/features/blog/components/views/BlogEditorView/BlogEditorViewSkeleton",
  () => ({ BlogEditorViewSkeleton: () => <div data-testid="skeleton" /> }),
);

const inTheme = (ui: React.ReactElement) =>
  render(<MantineProvider theme={theme}>{ui}</MantineProvider>);

// Writing a post sits in the same frame as the header and the other blog pages
// (/blog, /blog/saved): the narrow `focus` frame is for the reading column and
// one-task screens, and on a wide window it left the editor visibly pulled in
// from the header's edges.
describe("the new-post page's frame", () => {
  it("is the wide frame, like /blog", () => {
    const { getByTestId } = inTheme(<NewBlogPostPage />);
    expect(getByTestId("editor").closest("[data-width]")).toHaveAttribute(
      "data-width",
      "wide",
    );
  });

  it("is the same frame while loading, so the page does not change width when it fills in", () => {
    const { getByTestId } = inTheme(<NewBlogPostLoading />);
    expect(getByTestId("skeleton").closest("[data-width]")).toHaveAttribute(
      "data-width",
      "wide",
    );
  });
});
