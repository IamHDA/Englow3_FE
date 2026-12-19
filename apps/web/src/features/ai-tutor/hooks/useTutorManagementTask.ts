"use client";

import { useRef, useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

/**
 * One piece of back-office work at a time, and the banner that says how it went.
 *
 * `run` ignores a call while another is running, clears the banner when it
 * starts, and turns any failure into one message that says the draft is kept.
 * Each task returns whether it finished. The banner is shared with whatever
 * else on the screen has something to report, so `setError` is handed out too.
 */
export function useTutorManagementTask() {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const guard = useRef(false);

  async function run(task: () => Promise<unknown>) {
    if (guard.current) return false;
    guard.current = true;
    setBusy(true);
    setError(null);
    try {
      await task();
      return true;
    } catch {
      setError(
        tr(
          "Chưa hoàn tất. Kiểm tra quyền, trạng thái hiện tại rồi thử lại; nội dung đang nhập vẫn được giữ.",
          "Could not finish. Check access and current status before retrying. Your draft is kept.",
        ),
      );
      return false;
    } finally {
      guard.current = false;
      setBusy(false);
    }
  }

  return { busy, error, setError, run };
}
