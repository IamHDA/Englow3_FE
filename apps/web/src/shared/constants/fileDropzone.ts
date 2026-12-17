/** Words of the shared file drop area. "{max}" is a size in MiB, "{count}" a number of files. */
export interface FileDropzoneCopy {
  hint: string;
  folderHint: string;
  dropHere: string;
  wrongType: string;
  tooLarge: string;
  tooMany: string;
  rejected: string;
  remove: string;
  selected: string;
}

export const FILE_DROPZONE_COPY: Record<"vi" | "en", FileDropzoneCopy> = {
  vi: {
    hint: "Kéo thả tệp vào đây, hoặc bấm để chọn tệp",
    folderHint: "Kéo thả thư mục vào đây, hoặc bấm để chọn thư mục",
    dropHere: "Thả vào đây để tải lên",
    wrongType: "Định dạng tệp không được hỗ trợ",
    tooLarge: "Tệp quá lớn; tối đa {max} MiB",
    tooMany: "Chỉ được chọn tối đa {count} tệp",
    rejected: "Không nhận {name}: {reason}",
    remove: "Bỏ tệp",
    selected: "Đã chọn",
  },
  en: {
    hint: "Drag a file here, or click to choose one",
    folderHint: "Drag a folder here, or click to choose one",
    dropHere: "Drop to upload",
    wrongType: "This file type is not supported",
    tooLarge: "The file is too large; the limit is {max} MiB",
    tooMany: "Choose at most {count} files",
    rejected: "{name} was not accepted: {reason}",
    remove: "Remove file",
    selected: "Selected",
  },
};
