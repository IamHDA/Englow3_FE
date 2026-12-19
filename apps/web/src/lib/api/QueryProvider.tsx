"use client";

import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

/**
 * The query cache for `@englow3/api` calls. One per mount, and the root layout
 * keys it by the signed-in user, so one person's cached data is dropped
 * before the next is shown. Its defaults are shared with the phone; see
 * `createQueryClient`.
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient);
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
