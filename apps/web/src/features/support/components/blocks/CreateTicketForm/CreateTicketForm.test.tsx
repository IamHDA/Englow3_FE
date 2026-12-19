import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CreateTicketForm } from "./index";
vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: true }),
}));
function setup(onSubmit = vi.fn().mockResolvedValue(undefined)) {
  render(
    <MantineProvider>
      <CreateTicketForm onSubmit={onSubmit} />
    </MantineProvider>,
  );
  return { user: userEvent.setup(), onSubmit };
}
describe("CreateTicketForm", () => {
  it("blocks empty submission", async () => {
    const { user, onSubmit } = setup();
    await user.click(screen.getByRole("button", { name: "Gửi ticket" }));
    expect(await screen.findByText("Nhập tiêu đề lỗi")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("sends valid input and clears the form after success", async () => {
    const { user, onSubmit } = setup();
    await user.type(screen.getByRole("textbox", { name: /Tiêu đề/ }), "Bug");
    await user.type(
      screen.getByRole("textbox", { name: /Mô tả lỗi/ }),
      "Steps",
    );
    await user.click(screen.getByRole("button", { name: "Gửi ticket" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        title: "Bug",
        description: "Steps",
        image: null,
      }),
    );
    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: /Tiêu đề/ })).toHaveValue(""),
    );
  });
  it("preserves user input when sending fails", async () => {
    const { user } = setup(vi.fn().mockRejectedValue(new Error("failed")));
    await user.type(screen.getByRole("textbox", { name: /Tiêu đề/ }), "Bug");
    await user.type(
      screen.getByRole("textbox", { name: /Mô tả lỗi/ }),
      "Steps",
    );
    await user.click(screen.getByRole("button", { name: "Gửi ticket" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Không thể hoàn tất yêu cầu",
    );
    expect(screen.getByRole("textbox", { name: /Tiêu đề/ })).toHaveValue("Bug");
  });
});
