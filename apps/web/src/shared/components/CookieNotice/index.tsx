"use client";

import { Button, Group, Paper, Text } from "@mantine/core";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { COOKIE_NOTICE_KEY } from "@/shared/constants/preferences";

import { useLanguage } from "@/shared/hooks/useLanguage";

import classes from "./CookieNotice.module.css";

const STORAGE_KEY = COOKIE_NOTICE_KEY;

function rememberCookie() {
  try {
    if (document.cookie.split("; ").includes(`${STORAGE_KEY}=1`)) return;
    document.cookie = `${STORAGE_KEY}=1; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  } catch {
    /* Restricted storage must never prevent the page from opening. */
  }
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function seen(): boolean {
  try {
    return (
      document.cookie.split("; ").includes(`${STORAGE_KEY}=1`) ||
      localStorage.getItem(STORAGE_KEY) === "1"
    );
  } catch {
    // Storage blocked: showing the notice on every page would be worse than
    // not showing it, and the notice is information, not a consent gate.
    return true;
  }
}

function acknowledge() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
    rememberCookie();
  } catch {
    // Nothing to remember it with; the notice goes away for this page view.
  }
  listeners.forEach((listener) => listener());
}

const copy = {
  vi: {
    text: "Englow3 chỉ dùng cookie cần thiết để giữ bạn đăng nhập và nhớ việc bạn đã đọc thông báo này. Không có cookie quảng cáo hay theo dõi.",
    more: "Chính sách bảo mật",
    ok: "Đã hiểu",
    label: "Thông báo về cookie",
  },
  en: {
    text: "Englow3 uses essential cookies to keep you signed in and remember that you have read this notice. There are no advertising or tracking cookies.",
    more: "Privacy policy",
    ok: "Got it",
    label: "Cookie notice",
  },
} as const;

/**
 * Tells a visitor, once, what the site stores. It is a notice and not a
 * choice: cookies keep the sign-in session and remember this acknowledgement.
 * If tracking cookies or advertising are ever added, this must become a real
 * consent prompt that gates them.
 */
export function CookieNotice({
  initiallyAcknowledged = false,
}: {
  initiallyAcknowledged?: boolean;
}) {
  const { language } = useLanguage();
  // Render first-visit content in HTML, rather than a late large paint after hydration.
  const dismissed = useSyncExternalStore(
    subscribe,
    seen,
    () => initiallyAcknowledged,
  );
  useEffect(() => {
    if (dismissed) rememberCookie();
  }, [dismissed]);
  if (dismissed) return null;
  const c = copy[language];

  return (
    <Paper
      role="region"
      aria-label={c.label}
      withBorder
      shadow="md"
      radius="lg"
      p="md"
      className={classes.notice}
    >
      <Group justify="space-between" align="center" gap="md" wrap="wrap">
        <Text size="sm" c="ink.8" className={classes.text}>
          {c.text}{" "}
          <Link href="/privacy" className={classes.link}>
            {c.more}
          </Link>
        </Text>
        <Button size="xs" color="navy.9" radius="md" onClick={acknowledge}>
          {c.ok}
        </Button>
      </Group>
    </Paper>
  );
}
