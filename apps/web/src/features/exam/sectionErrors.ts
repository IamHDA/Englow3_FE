import { requestErrorWords, type Words } from "@englow3/contracts";

/** What the learner was doing when a section call failed. */
export type SectionFailureContext = "save" | "open";

/** Only this screen says "draft", and offers to restore one. */
const DRAFT_CHANGED: Words = {
  vi: "Bản nháp đã thay đổi trên thiết bị khác. Tải lại rồi chọn bản cần khôi phục.",
  en: "The draft changed on another device. Reload and choose which draft to restore.",
};

/** No answer from the server at all, worded by what was attempted. */
const OFFLINE: Record<SectionFailureContext, Words> = {
  open: {
    vi: "Chưa mở được phần này. Kiểm tra mạng rồi thử lại.",
    en: "This section could not be opened. Check the connection and try again.",
  },
  save: {
    vi: "Chưa lưu được thay đổi. Nội dung vẫn được giữ trên máy nếu bộ nhớ khả dụng. Kiểm tra mạng rồi thử lại.",
    en: "Changes could not be saved. Your device keeps a recovery copy when storage is available. Check the connection and retry.",
  },
};

/** The words for a failed section call: what the server's code means, and only a request that got no answer blames the network. */
export function sectionErrorMessage(
  failure: unknown,
  isVi: boolean,
  context: SectionFailureContext = "save",
): string {
  const words = requestErrorWords(
    failure,
    { CONTENT_CHANGED: DRAFT_CHANGED },
    OFFLINE[context],
  );
  return isVi ? words.vi : words.en;
}
