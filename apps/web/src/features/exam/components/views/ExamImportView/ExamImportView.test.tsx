import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ExamImportView } from "./index";
const mocks = vi.hoisted(() => ({ run: vi.fn() }));
vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: true }),
}));
vi.mock("../../../import/importExamFolder", async (original) => ({
  ...(await original<typeof import("../../../import/importExamFolder")>()),
  importExamFolder: mocks.run,
}));
const originalCreate = URL.createObjectURL,
  originalRevoke = URL.revokeObjectURL;
afterEach(() => {
  mocks.run.mockReset();
  URL.createObjectURL = originalCreate;
  URL.revokeObjectURL = originalRevoke;
});
function renderView() {
  URL.createObjectURL = vi.fn(() => "blob:sample");
  URL.revokeObjectURL = vi.fn();
  render(
    <QueryClientProvider client={createQueryClient()}>
      <MantineProvider>
        <ExamImportView />
      </MantineProvider>
    </QueryClientProvider>,
  );
}
function files() {
  const root = join(process.cwd(), "public/templates/exam-folder-csv-v1");
  function walk(folder: string): File[] {
    return readdirSync(folder, { withFileTypes: true }).flatMap((e) => {
      const path = join(folder, e.name);
      if (e.isDirectory()) return walk(path);
      const file = new File([new Uint8Array(readFileSync(path))], e.name);
      Object.defineProperty(file, "webkitRelativePath", {
        value: "paper/" + path.slice(root.length + 1).replaceAll("\\", "/"),
      });
      return [file];
    });
  }
  return walk(root);
}
it("offers separate folder and manual entry flows, with the existing editor link", () => {
  renderView();
  expect(
    screen.getByRole("heading", { name: "Nhập thư mục đã chuẩn bị" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Mở form nhập đề" })).toHaveAttribute(
    "href",
    "/admin/content/editor/EXAM/new",
  );
  expect(mocks.run).not.toHaveBeenCalled();
});
it("focuses readable validation errors and does not import an incomplete folder", async () => {
  renderView();
  fireEvent.click(
    screen.getByRole("button", { name: "Chọn cách nhập thư mục" }),
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [new File(["bad"], "unknown.csv")] },
  });
  const title = await screen.findByRole("heading", {
    name: "Cần kiểm tra trước khi tiếp tục",
  });
  await waitFor(() => expect(title.parentElement).toHaveFocus());
  expect(mocks.run).not.toHaveBeenCalled();
});
it("previews a real CSV folder without creating anything, then imports only after confirmation", async () => {
  mocks.run.mockImplementation(async (_folder, session, progress) => {
    session.draft = { id: "draft-id" };
    progress({ stage: "done", current: 1, total: 1 });
  });
  renderView();
  fireEvent.click(
    screen.getByRole("button", { name: "Chọn cách nhập thư mục" }),
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: files() },
  });
  const confirm = await screen.findByRole("button", {
    name: "Xác nhận nhập thành đề nháp",
  });
  expect(screen.getByText("5 câu hỏi")).toBeInTheDocument();
  expect(mocks.run).not.toHaveBeenCalled();
  expect(
    screen.getByRole("link", { name: "Tải mẫu Excel (.zip)" }),
  ).toHaveAttribute("href", "/templates/exam-folder-excel-v1.zip");
  fireEvent.click(confirm);
  expect(await screen.findByText(/Đã nhập thành đề nháp/)).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Mở nháp để chỉnh sửa" }),
  ).toHaveAttribute("href", "/admin/content/editor/EXAM/draft-id");
  expect(mocks.run).toHaveBeenCalledOnce();
});
it("retains a partial draft for explicit resume after upload failure", async () => {
  mocks.run.mockImplementation(async (_folder, session) => {
    session.draft = { id: "retained-draft" };
    throw new Error("Storage offline");
  });
  renderView();
  fireEvent.click(
    screen.getByRole("button", { name: "Chọn cách nhập thư mục" }),
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: files() },
  });
  fireEvent.click(
    await screen.findByRole("button", { name: "Xác nhận nhập thành đề nháp" }),
  );
  expect(
    await screen.findByRole("button", { name: "Tiếp tục nhập vào nháp này" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Mở nháp để chỉnh sửa" }),
  ).toHaveAttribute("href", "/admin/content/editor/EXAM/retained-draft");
  expect(mocks.run).toHaveBeenCalledOnce();
});
