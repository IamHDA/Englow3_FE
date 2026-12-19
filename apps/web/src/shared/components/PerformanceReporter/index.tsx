"use client";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { CSRF_HEADER, CSRF_VALUE } from "@/lib/security/csrf";
import {
  performanceMetric,
  performanceRoute,
} from "@/shared/performance/metrics";

function report(metric: { name: string; value: number }, route: string) {
  // Optional sampling is controlled at build time. No cookies or identities sent.
  const rate = Math.min(
    1,
    Math.max(
      0,
      Number(process.env.NEXT_PUBLIC_PERFORMANCE_SAMPLE_RATE ?? "0.1"),
    ),
  );
  if (!(Math.random() < rate)) return;
  const value = performanceMetric({
    name: metric.name,
    value: metric.value,
    route: route,
  });
  if (!value) return;
  void fetch("/api/performance", {
    method: "POST",
    credentials: "omit",
    keepalive: true,
    headers: { "content-type": "application/json", [CSRF_HEADER]: CSRF_VALUE },
    body: JSON.stringify(value),
    signal: AbortSignal.timeout(5000),
  }).catch(() => undefined);
}
export function PerformanceReporter() {
  const pathname = usePathname();
  // Browser Web Vitals describe the initial document, even after an SPA navigation.
  const [route] = useState(() => performanceRoute(pathname));
  const callback = useCallback(
    (metric: { name: string; value: number }) => report(metric, route),
    [route],
  );
  useReportWebVitals(callback);
  return null;
}
