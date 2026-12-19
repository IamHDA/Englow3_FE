import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";

import { NEW_RESOURCE } from "../../../constants/tutorReview";
import type { TutorResource, TutorViewer } from "../../../types";
import { TutorResourceEditorModal } from "./index";

const ME: TutorViewer = { admin: false, profileId: "me" };
const ADMIN: TutorViewer = { admin: true, profileId: "admin" };

const resource = (over: Partial<TutorResource> = {}): TutorResource => ({
  id: "res-1",
  documentId: "doc-1",
  versionNumber: 1,
  title: "Gerunds",
  body: "A gerund is...",
  status: "DRAFT",
  authorId: "me",
  reviewNote: null,
  rowVersion: 3,
  ...over,
});

type Props = Partial<Parameters<typeof TutorResourceEditorModal>[0]>;

function modal(props: Props = {}) {
  return (
    <MantineProvider env="test">
      <LanguageProvider>
        <TutorResourceEditorModal
          opened
          resource={NEW_RESOURCE}
          viewer={ME}
          busy={false}
          error={null}
          onSubmit={vi.fn()}
          onClose={vi.fn()}
          {...props}
        />
      </LanguageProvider>
    </MantineProvider>
  );
}

const title = () => screen.getByRole("textbox", { name: "Title" });
const body = () =>
  screen.getByRole("textbox", { name: "Explanation and examples" });
const save = () => screen.getByRole("button", { name: "Save draft" });
const type = (field: HTMLElement, value: string) =>
  fireEvent.change(field, { target: { value } });

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
});

describe("writing a new resource", () => {
  it("starts blank and cannot be saved until both fields have something other than blanks", () => {
    render(modal());
    expect(screen.getByText("New resource")).toBeInTheDocument();
    expect(title()).toHaveValue("");
    expect(body()).toHaveValue("");
    expect(save()).toBeDisabled();

    type(title(), "   ");
    type(body(), "Body");
    expect(save()).toBeDisabled();

    type(title(), "Title");
    type(body(), " \n ");
    expect(save()).toBeDisabled();

    type(body(), "Body");
    expect(save()).toBeEnabled();
  });

  it("hands over the title and body exactly as typed", () => {
    const onSubmit = vi.fn();
    render(modal({ onSubmit }));
    type(title(), " Gerunds ");
    type(body(), "A gerund is...\nSecond line ");
    fireEvent.click(save());
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith(
      " Gerunds ",
      "A gerund is...\nSecond line ",
    );
  });

  it("limits how much can be typed", () => {
    render(modal());
    expect(title()).toHaveAttribute("maxlength", "200");
    expect(body()).toHaveAttribute("maxlength", "12000");
  });
});

describe("opening an existing resource", () => {
  it("starts from its own title and body and lets its author change them", () => {
    render(modal({ resource: resource() }));
    expect(screen.getByText("Resource")).toBeInTheDocument();
    expect(title()).toHaveValue("Gerunds");
    expect(body()).toHaveValue("A gerund is...");
    expect(title()).not.toHaveAttribute("readonly");
    expect(save()).toBeEnabled();
  });

  it("lets an administrator change someone else's rejected resource", () => {
    render(
      modal({
        resource: resource({ status: "REJECTED", authorId: "other" }),
        viewer: ADMIN,
      }),
    );
    expect(title()).not.toHaveAttribute("readonly");
    expect(save()).toBeEnabled();
  });

  it.each([
    ["someone else's draft", resource({ authorId: "other" }), ME],
    ["a submitted resource", resource({ status: "SUBMITTED" }), ME],
    ["a published resource", resource({ status: "PUBLISHED" }), ADMIN],
    ["an archived resource", resource({ status: "ARCHIVED" }), ADMIN],
  ])("only lets %s be read", (_name, value, viewer) => {
    render(modal({ resource: value, viewer }));
    expect(title()).toHaveValue(value.title);
    expect(title()).toHaveAttribute("readonly");
    expect(body()).toHaveAttribute("readonly");
    expect(
      screen.queryByRole("button", { name: "Save draft" }),
    ).not.toBeInTheDocument();
  });

  it("starts again from the resource's own text each time it opens", () => {
    const { rerender } = render(modal({ resource: resource() }));
    type(title(), "Typed over it");

    rerender(modal({ opened: false, resource: null }));
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();

    rerender(
      modal({
        resource: resource({ id: "res-2", title: "Another", body: "B" }),
      }),
    );
    expect(title()).toHaveValue("Another");
    expect(body()).toHaveValue("B");
  });
});

describe("saving", () => {
  it("shows why the last attempt failed, with the draft still in place", () => {
    render(modal({ error: "Could not finish." }));
    expect(screen.getByText("Could not finish.")).toBeInTheDocument();
  });

  it("waits for the save, and cannot be closed meanwhile", () => {
    const onClose = vi.fn();
    const { baseElement } = render(modal({ busy: true, onClose }));
    expect(save()).toHaveAttribute("data-loading", "true");
    fireEvent.click(baseElement.querySelector(".mantine-Modal-close")!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("closes when asked, once nothing is being saved", () => {
    const onClose = vi.fn();
    const { baseElement } = render(modal({ onClose }));
    fireEvent.click(baseElement.querySelector(".mantine-Modal-close")!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
