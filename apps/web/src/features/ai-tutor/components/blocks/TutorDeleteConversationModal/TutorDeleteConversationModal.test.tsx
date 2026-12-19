import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { beforeEach, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";

import { TutorHistoryPanel } from "../TutorHistoryPanel";
import { TutorDeleteConversationModal } from "./index";

beforeEach(() => localStorage.setItem("englow3_lang", "vi"));

function renderModal(
  props: Partial<ComponentProps<typeof TutorDeleteConversationModal>> = {},
) {
  const onConfirm = vi.fn();
  const onClose = vi.fn();
  render(
    <MantineProvider>
      <LanguageProvider>
        <TutorDeleteConversationModal
          opened
          title="Thì hiện tại hoàn thành"
          busy={false}
          error={null}
          onConfirm={onConfirm}
          onClose={onClose}
          {...props}
        />
      </LanguageProvider>
    </MantineProvider>,
  );
  return { onConfirm, onClose };
}

it("names the conversation, says it cannot be restored and deletes only on the red button", async () => {
  const { onConfirm, onClose } = renderModal();

  expect(
    await screen.findByRole("dialog", { name: "Xóa cuộc trò chuyện này?" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Thì hiện tại hoàn thành")).toBeInTheDocument();
  expect(screen.getByText(/không thể khôi phục/)).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "Hủy" }));
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(onConfirm).not.toHaveBeenCalled();

  await userEvent.click(screen.getByRole("button", { name: "Xóa vĩnh viễn" }));
  expect(onConfirm).toHaveBeenCalledTimes(1);
});

it("shows why the last attempt failed and cannot be cancelled while deleting", async () => {
  renderModal({
    busy: true,
    error: "Chưa hoàn tất thao tác. Vui lòng thử lại.",
  });

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Chưa hoàn tất thao tác",
  );
  expect(screen.getByRole("button", { name: "Hủy" })).toBeDisabled();
});

it("gives every conversation in the history its own named delete button", async () => {
  const onDelete = vi.fn();
  const onChoose = vi.fn();
  render(
    <MantineProvider>
      <LanguageProvider>
        <TutorHistoryPanel
          threads={[
            { id: "c1", title: "Mạo từ", messageCount: 4 },
            { id: "c2", title: "Câu bị động", messageCount: 2 },
          ]}
          totalPages={1}
          loading={false}
          failed={false}
          search=""
          searched=""
          archived={false}
          page={1}
          onSearchChange={vi.fn()}
          onArchivedChange={vi.fn()}
          onPageChange={vi.fn()}
          onChoose={onChoose}
          onDelete={onDelete}
          onRetry={vi.fn()}
        />
      </LanguageProvider>
    </MantineProvider>,
  );

  await userEvent.click(
    screen.getByRole("button", { name: "Xóa cuộc trò chuyện “Câu bị động”" }),
  );

  expect(onDelete).toHaveBeenCalledWith({ id: "c2", title: "Câu bị động" });
  expect(onChoose).not.toHaveBeenCalled();
});
