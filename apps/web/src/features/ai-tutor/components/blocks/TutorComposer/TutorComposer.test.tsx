import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TutorComposer } from "./index";

describe("TutorComposer", () => {
  it("retains the draft on failure and clears it only after delivery", async () => {
    const send = vi
      .fn()
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(true);
    const user = userEvent.setup();
    render(
      <MantineProvider>
        <TutorComposer onSend={send} disabled={false} />
      </MantineProvider>,
    );
    const input = screen.getByRole("textbox");
    await user.type(input, "Explain this sentence");
    await user.click(screen.getByRole("button", { name: "Gửi câu hỏi" }));
    await waitFor(() => expect(input).toHaveValue("Explain this sentence"));
    await user.click(screen.getByRole("button", { name: "Gửi câu hỏi" }));
    await waitFor(() => expect(input).toHaveValue(""));
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("shows a mic button beside the send button only when voice is offered", async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    const { rerender } = render(
      <MantineProvider>
        <TutorComposer onSend={vi.fn()} disabled={false} />
      </MantineProvider>,
    );
    expect(
      screen.queryByRole("button", { name: "Hỏi bằng giọng nói" }),
    ).not.toBeInTheDocument();

    rerender(
      <MantineProvider>
        <TutorComposer
          onSend={vi.fn()}
          disabled={false}
          voice={{ open: false, onToggle }}
        />
      </MantineProvider>,
    );
    const mic = screen.getByRole("button", { name: "Hỏi bằng giọng nói" });
    expect(mic).toHaveAttribute("aria-expanded", "false");
    await user.click(mic);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Gửi câu hỏi" }),
    ).toBeInTheDocument();
  });
});
