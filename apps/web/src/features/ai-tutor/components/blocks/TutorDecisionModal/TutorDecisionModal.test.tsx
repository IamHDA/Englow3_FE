import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";

import { TutorDecisionModal } from "./index";

type Props = Partial<Parameters<typeof TutorDecisionModal>[0]>;

function modal(props: Props = {}) {
  return (
    <MantineProvider env="test">
      <LanguageProvider>
        <TutorDecisionModal
          opened
          busy={false}
          onSubmit={vi.fn()}
          onClose={vi.fn()}
          {...props}
        />
      </LanguageProvider>
    </MantineProvider>
  );
}

const reason = () => screen.getByRole("textbox", { name: "Reason" });
const confirm = () => screen.getByRole("button", { name: "Confirm" });
const type = (field: HTMLElement, value: string) =>
  fireEvent.change(field, { target: { value } });

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
});

describe("explaining a decision", () => {
  it("cannot be confirmed until the reason has something other than blanks", () => {
    render(modal());
    expect(screen.getByText("Explain your decision")).toBeInTheDocument();
    expect(confirm()).toBeDisabled();
    type(reason(), "  \n ");
    expect(confirm()).toBeDisabled();
    type(reason(), "Needs sources");
    expect(confirm()).toBeEnabled();
  });

  it("hands over the reason exactly as typed", () => {
    const onSubmit = vi.fn();
    render(modal({ onSubmit }));
    type(reason(), "  Needs sources ");
    fireEvent.click(confirm());
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith("  Needs sources ");
  });

  it("limits how long the reason can be", () => {
    render(modal());
    expect(reason()).toHaveAttribute("maxlength", "2000");
  });

  it("starts with an empty reason each time it opens", () => {
    const { rerender } = render(modal());
    type(reason(), "Left over");

    rerender(modal({ opened: false }));
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();

    rerender(modal());
    expect(reason()).toHaveValue("");
  });

  it("waits for the answer, and cannot be closed meanwhile", () => {
    const onClose = vi.fn();
    const { baseElement } = render(modal({ busy: true, onClose }));
    expect(confirm()).toHaveAttribute("data-loading", "true");
    fireEvent.click(baseElement.querySelector(".mantine-Modal-close")!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("closes when asked, once nothing is being sent", () => {
    const onClose = vi.fn();
    const { baseElement } = render(modal({ onClose }));
    fireEvent.click(baseElement.querySelector(".mantine-Modal-close")!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
