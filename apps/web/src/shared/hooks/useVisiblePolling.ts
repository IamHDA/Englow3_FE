"use client";
import { useEffect, useEffectEvent } from "react";

/** One in-flight read, no background polling; failed reads back off. Writes never belong here. */
export function useVisiblePolling(
  read: () => Promise<unknown>,
  enabled: boolean,
  intervalMs: number,
) {
  const poll = useEffectEvent(read);
  useEffect(() => {
    if (!enabled) return;
    let stopped = false,
      flight = false,
      failures = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = async () => {
      clearTimeout(timer);
      if (stopped || flight || document.hidden || !navigator.onLine) return;
      flight = true;
      try {
        await poll();
        failures = 0;
      } catch {
        failures = Math.min(failures + 1, 4);
      } finally {
        flight = false;
        if (!stopped && !document.hidden && navigator.onLine) schedule();
      }
    };
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(
        () => void run(),
        Math.min(60000, intervalMs * 2 ** failures),
      );
    };
    const resume = () => {
      clearTimeout(timer);
      if (!document.hidden && navigator.onLine) void run();
    };
    schedule();
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("online", resume);
    window.addEventListener("offline", resume);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("online", resume);
      window.removeEventListener("offline", resume);
    };
  }, [enabled, intervalMs]);
}
