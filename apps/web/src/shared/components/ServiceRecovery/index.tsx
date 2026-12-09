"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { refetchAfterRecovery } from "@/shared/network/refetchAfterRecovery";
import {
  mountServiceChecks,
  onBackendRecovered,
} from "@/shared/network/serviceAvailability";

/**
 * Watches for the backend coming back and, when it does, reloads the screens
 * that were showing an error because it was down. It renders nothing.
 */
export function ServiceRecovery() {
  const queryClient = useQueryClient();
  useEffect(() => {
    const unsubscribe = onBackendRecovered(() => {
      void refetchAfterRecovery(queryClient);
    });
    const unmount = mountServiceChecks();
    return () => {
      unsubscribe();
      unmount();
    };
  }, [queryClient]);
  return null;
}
