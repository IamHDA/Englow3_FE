"use client";

import { RouteErrorState } from "@/shared/components/RouteErrorState";

/** Keeps the admin shell around a page that failed, and leads back to the dashboard. */
export default function AdminPageError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteErrorState
      reset={reset}
      back={{
        href: "/admin",
        vi: "Về trang quản trị",
        en: "Back to administration",
      }}
    />
  );
}
