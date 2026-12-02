import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  SupportTicketStatus,
  type SupportTicketFieldsFragment,
} from "@/lib/graphql/generated";
import { HandleTicketForm } from "./index";
vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: true }),
}));
const ticket: SupportTicketFieldsFragment = {
  id: "t1",
  reporterId: "u1",
  title: "Bug",
  description: "Steps",
  status: SupportTicketStatus.RESOLVED,
  response: null,
  imageUrl: null,
  handledBy: null,
  createdAt: "2026-12-02T00:00:00Z",
  updatedAt: "2026-12-02T00:00:00Z",
  version: 0,
};
function setup(onSubmit = vi.fn().mockResolvedValue(undefined)) {
  render(
    <MantineProvider>
      <HandleTicketForm ticket={ticket} onSubmit={onSubmit} />
    </MantineProvider>,
  );
  return { user: userEvent.setup(), onSubmit };
}
describe("HandleTicketForm", () => {
  it("requires a public response for a resolved ticket", async () => {
    const { user, onSubmit } = setup();
    await user.click(screen.getByRole("button", { name: "Lưu xử lý" }));
    expect(
      await screen.findByText("Nhập phản hồi trước khi đánh dấu đã giải quyết"),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("submits a resolution and preserves it on a concurrent update error", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("conflict"));
    const { user } = setup(onSubmit);
    await user.type(
      screen.getByRole("textbox", { name: "Phản hồi cho người gửi" }),
      "Đã sửa lỗi",
    );
    await user.click(screen.getByRole("button", { name: "Lưu xử lý" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        status: SupportTicketStatus.RESOLVED,
        response: "Đã sửa lỗi",
      }),
    );
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Phản hồi cho người gửi" }),
    ).toHaveValue("Đã sửa lỗi");
  });
});
