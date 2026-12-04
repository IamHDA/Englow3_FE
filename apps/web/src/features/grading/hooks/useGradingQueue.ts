"use client";

import { useCallback, useEffect, useState } from "react";
import type { GradingReview, PageResult } from "@englow3/contracts";
import { rest } from "@/shared/network/rest";
import {
  GRADING_QUEUE_PAGE_SIZE,
  type GradingStatus,
} from "../constants/queue";

export function useGradingQueue(status: GradingStatus, page: number) {
  const [revision, setRevision] = useState(0);
  const key = JSON.stringify([status, page, revision]);
  const [loaded, setLoaded] = useState<{
    key: string;
    data?: PageResult<GradingReview>;
    failed?: boolean;
  }>({ key: "" });

  useEffect(() => {
    const abort = new AbortController();
    void rest<PageResult<GradingReview>>(
      `/admin/gradings?${new URLSearchParams({ status, page: String(page), size: String(GRADING_QUEUE_PAGE_SIZE) })}`,
      { signal: abort.signal },
    )
      .then((data) => {
        if (!abort.signal.aborted) setLoaded({ key, data });
      })
      .catch(() => {
        if (!abort.signal.aborted) setLoaded({ key, failed: true });
      });
    return () => abort.abort();
  }, [status, page, revision, key]);

  const refresh = useCallback(() => setRevision((value) => value + 1), []);
  const loading = loaded.key !== key;
  return {
    data: loading ? undefined : loaded.data,
    loading,
    error: !loading && Boolean(loaded.failed),
    refresh,
  };
}
