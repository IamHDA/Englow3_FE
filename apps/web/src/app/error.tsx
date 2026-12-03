"use client";

import { RouteErrorState } from "@/shared/components/RouteErrorState";

export default function PageError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteErrorState
      reset={reset}
      back={{ href: "/", vi: "Về trang chủ", en: "Go home" }}
    />
  );
}
