"use client";
import { useEffect } from "react";

/**
 * While `active`, closing the tab, reloading or typing another address makes
 * the browser ask before leaving. The wording is the browser's own.
 */
export function useLeaveWarning(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [active]);
}
