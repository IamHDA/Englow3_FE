import { MantineProvider } from "@mantine/core";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FileDropzone, type FileDropzoneProps } from "./index";

vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: true }),
}));

const JSON_TYPES = { "application/json": [".json"] };

afterEach(() => vi.restoreAllMocks());

function renderZone(props: Partial<FileDropzoneProps> = {}) {
  const onFiles = vi.fn();
  render(
    <MantineProvider env="test">
      <FileDropzone label="Tải tệp lên" onFiles={onFiles} {...props} />
    </MantineProvider>,
  );
  return { onFiles, zone: screen.getByRole("button", { name: "Tải tệp lên" }) };
}

/** A drag carrying these files, as the browser hands it to the page. */
function transfer(files: File[], paths: string[] = []) {
  return {
    files,
    types: ["Files"],
    items: files.map((file, i) => ({
      kind: "file",
      type: file.type,
      getAsFile: () => file,
      webkitGetAsEntry: () =>
        paths[i] ? { isDirectory: false, fullPath: paths[i] } : null,
    })),
  };
}

async function drop(zone: HTMLElement, files: File[], paths?: string[]) {
  await act(async () => {
    fireEvent.drop(zone, { dataTransfer: transfer(files, paths) });
  });
}

function sized(name: string, type: string, bytes: number) {
  const file = new File(["x"], name, { type });
  Object.defineProperty(file, "size", { value: bytes });
  return file;
}

describe("FileDropzone", () => {
  it("hands over a dropped file that meets the rules", async () => {
    const { onFiles, zone } = renderZone({ accept: JSON_TYPES, maxSizeMb: 1 });
    const file = new File(["{}"], "batch.json", { type: "application/json" });

    await drop(zone, [file]);

    await waitFor(() => expect(onFiles).toHaveBeenCalledOnce());
    expect(onFiles.mock.calls[0][0][0].name).toBe("batch.json");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("turns away a file of the wrong type and says why", async () => {
    const { onFiles, zone } = renderZone({ accept: JSON_TYPES });

    await drop(zone, [new File(["x"], "photo.png", { type: "image/png" })]);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Không nhận photo.png: Định dạng tệp không được hỗ trợ",
    );
    expect(onFiles).not.toHaveBeenCalled();
  });

  it("turns away a file over the size limit and names the limit", async () => {
    const { onFiles, zone } = renderZone({ maxSizeMb: 2 });

    await drop(zone, [sized("clip.wav", "audio/wav", 2 * 1024 * 1024 + 1)]);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Không nhận clip.wav: Tệp quá lớn; tối đa 2 MiB",
    );
    expect(onFiles).not.toHaveBeenCalled();
  });

  it("clears the refusal once an acceptable file follows", async () => {
    const { onFiles, zone } = renderZone({ accept: JSON_TYPES });

    await drop(zone, [new File(["x"], "photo.png", { type: "image/png" })]);
    await screen.findByRole("alert");
    await drop(zone, [
      new File(["{}"], "batch.json", { type: "application/json" }),
    ]);

    await waitFor(() => expect(onFiles).toHaveBeenCalledOnce());
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("takes files up to the limit and refuses the rest", async () => {
    const { onFiles, zone } = renderZone({ multiple: true, maxFiles: 1 });

    await drop(zone, [
      new File(["a"], "a.txt", { type: "text/plain" }),
      new File(["b"], "b.txt", { type: "text/plain" }),
    ]);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Không nhận b.txt: Chỉ được chọn tối đa 1 tệp",
    );
    expect(onFiles).toHaveBeenCalledOnce();
    expect(onFiles.mock.calls[0][0].map((f: File) => f.name)).toEqual([
      "a.txt",
    ]);
  });

  it("shows that a dragged file will be taken while it is over the area", async () => {
    const { zone } = renderZone({ accept: JSON_TYPES });

    await act(async () => {
      fireEvent.dragEnter(zone, {
        dataTransfer: transfer([
          new File(["{}"], "batch.json", { type: "application/json" }),
        ]),
      });
    });

    expect(await screen.findByText("Thả vào đây để tải lên")).toBeVisible();
    expect(zone).toHaveAttribute("data-accept");
  });

  it("shows that a dragged file of the wrong type will be refused", async () => {
    const { zone } = renderZone({ accept: JSON_TYPES });

    await act(async () => {
      fireEvent.dragEnter(zone, {
        dataTransfer: transfer([
          new File(["x"], "photo.png", { type: "image/png" }),
        ]),
      });
    });

    await waitFor(() => expect(zone).toHaveAttribute("data-reject"));
  });

  it("opens the picker from the keyboard", () => {
    const click = vi.spyOn(HTMLInputElement.prototype, "click");
    const { zone } = renderZone();

    fireEvent.keyDown(zone, { key: "Enter" });

    expect(click).toHaveBeenCalled();
  });

  it("takes nothing while disabled", async () => {
    const { onFiles, zone } = renderZone({ disabled: true });

    await drop(zone, [new File(["x"], "a.txt", { type: "text/plain" })]);

    expect(zone).toHaveAttribute("aria-disabled", "true");
    expect(onFiles).not.toHaveBeenCalled();
  });

  it("shows the chosen file and lets it be removed", () => {
    const onClear = vi.fn();
    renderZone({
      value: new File(["{}"], "batch.json", { type: "application/json" }),
      onClear,
    });

    expect(screen.getByText("Đã chọn: batch.json")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Bỏ tệp" }));
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("keeps each file's place inside a dropped folder", async () => {
    const { onFiles, zone } = renderZone({ directory: true });

    await drop(
      zone,
      [
        new File(["a"], "exam.csv", { type: "text/csv" }),
        new File(["b"], "intro.mp3", { type: "audio/mpeg" }),
      ],
      ["/paper/exam.csv", "/paper/media/intro.mp3"],
    );

    await waitFor(() => expect(onFiles).toHaveBeenCalledOnce());
    expect(
      onFiles.mock.calls[0][0].map(
        (f: File & { relativePath: string }) => f.relativePath,
      ),
    ).toEqual(["/paper/exam.csv", "/paper/media/intro.mp3"]);
  });

  it("lets the picker choose a whole folder", () => {
    renderZone({ directory: true });

    expect(document.querySelector('input[type="file"]')).toHaveAttribute(
      "webkitdirectory",
    );
  });
});
