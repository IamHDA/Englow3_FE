"use client";

import { Button, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { ApiError } from "@englow3/api";
import { BACKEND_ERROR_MESSAGES, requestErrorWords } from "@englow3/contracts";
import {
  ArrowLeft,
  RotateCw,
  SearchX,
  TriangleAlert,
  WifiOff,
} from "lucide-react";
import Link from "next/link";

import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  backendCodeOf,
  errorCodeOf,
  loadErrorKind,
  type LoadErrorKind,
} from "@/shared/network/loadError";

type LoadErrorStateProps = {
  error?: unknown;
  /** Set when the page already knows, without an error to read it from. */
  kind?: LoadErrorKind;
  /**
   * What was being opened, as the sentence needs it: "bộ thẻ", "bài nghe"...
   * A plain string is already in the interface language (it came from
   * `useLanguage().t`); a pair is chosen from here.
   */
  thing: string | { vi: string; en: string };
  back: { href: string; label: string };
  /**
   * What to say when the thing does not exist. The default sends the person
   * back to "the library", which suits a deck or an exam and reads wrongly for
   * a person, so a page whose subject is not in a library says its own.
   */
  notFoundDescription?: string;
  /** Offered only when the server failed - retrying a missing thing is pointless. */
  onRetry?: () => void;
};

/**
 * What a detail page shows when it cannot show its subject. Every such page
 * used to say something different - one blamed the connection for an id that
 * does not exist, one went blank, one offered to start a quiz that was not
 * there - and some left no way back. This tells the two cases apart: a thing that does not
 * exist (say so, and point back to the library) and a server that did not
 * answer (say so, and offer to try again).
 */
export function LoadErrorState({
  error,
  kind,
  thing,
  back,
  notFoundDescription,
  onRetry,
}: LoadErrorStateProps) {
  const { isVi, t } = useLanguage();
  const backendCode = backendCodeOf(error);
  // A business-rule refusal (a 400 for an exam that cannot be practised by part)
  // is not "not found": the server answered and has words for it.
  const hasOwnWords =
    backendCode !== null && backendCode in BACKEND_ERROR_MESSAGES;
  const notFound =
    !hasOwnWords && (kind ?? loadErrorKind(error)) === "not-found";
  const name = typeof thing === "string" ? thing : isVi ? thing.vi : thing.en;
  const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);

  const code = errorCodeOf(error);
  const unauthorized = code === "UNAUTHENTICATED";
  const forbidden = code === "FORBIDDEN";
  // Only a server that did not answer (or is down) reads as a connection problem.
  const unreachable =
    !(error instanceof ApiError) || code === "BACKEND_UNAVAILABLE";
  const title = unauthorized
    ? isVi
      ? "Phiên đăng nhập đã hết hạn"
      : "Your session has expired"
    : forbidden
      ? isVi
        ? "Bạn không có quyền truy cập"
        : "Access denied"
      : (notFound ? t.common.notFoundTitle : t.common.loadErrorTitle).replace(
          "{thing}",
          name,
        );
  const description = unauthorized
    ? isVi
      ? "Về trang chủ và đăng nhập lại để tiếp tục."
      : "Return home and sign in again to continue."
    : forbidden
      ? isVi
        ? "Tài khoản hiện tại không được phép mở nội dung này."
        : "Your account cannot access this content."
      : notFound
        ? (notFoundDescription ??
          t.common.notFoundDescription.replace("{Thing}", capitalizedName))
        : unreachable
          ? t.common.loadErrorDescription
          : requestErrorWords(error)[isVi ? "vi" : "en"];

  return (
    <Stack align="center" gap="md" py={60} role="alert">
      <ThemeIcon
        size={56}
        radius="xl"
        variant="light"
        color={notFound ? "ink" : "warn"}
      >
        {notFound ? (
          <SearchX size={28} />
        ) : unreachable ? (
          <WifiOff size={28} />
        ) : (
          <TriangleAlert size={28} />
        )}
      </ThemeIcon>
      <Text size="lg" fw={700} c="navy.9" ta="center">
        {title}
      </Text>
      <Text size="sm" c="ink.6" ta="center" maw={420}>
        {description}
      </Text>
      <Group gap="sm" justify="center">
        <Button
          component={Link}
          href={unauthorized ? "/" : back.href}
          variant="default"
          leftSection={<ArrowLeft size={16} aria-hidden="true" />}
        >
          {unauthorized
            ? isVi
              ? "Về trang chủ để đăng nhập"
              : "Go home to sign in"
            : back.label}
        </Button>
        {!notFound && !unauthorized && !forbidden && onRetry && (
          <Button
            onClick={onRetry}
            leftSection={<RotateCw size={16} aria-hidden="true" />}
          >
            {t.common.retry}
          </Button>
        )}
      </Group>
    </Stack>
  );
}
