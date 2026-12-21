"use client";

import { gradingQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import {
  GRADING_QUEUE_PAGE_SIZE,
  type GradingSkill,
  type GradingStatus,
} from "../constants/queue";

/**
 * One page of the marking queue. A page read before (switching back to a skill
 * or status, or to an earlier page) is shown at once from the cache while it is
 * read again from the server in the background, so what is on screen is never
 * left uncorrected for long. Only a page with nothing read yet is `loading`,
 * with no data. A read that fails is `error`, which is not the same as an empty
 * queue, and it hides the page it could not renew.
 */
export function useGradingQueue(
  status: GradingStatus,
  skill: GradingSkill,
  page: number,
) {
  const query = useQuery(
    gradingQueries.queue(api, {
      status,
      skill,
      page,
      size: GRADING_QUEUE_PAGE_SIZE,
    }),
  );
  /** A read is under way, whether or not an earlier page is already on screen. */
  const refreshing = query.isFetching;
  const failed = !refreshing && query.isError;
  const loading = refreshing && query.data === undefined;
  return {
    data: failed ? undefined : query.data,
    loading,
    refreshing,
    error: failed,
    /** Lỗi của lần đọc hỏng, để màn chọn lời: chỉ lỗi không có phản hồi mới nhắc kiểm tra kết nối. */
    failure: failed ? query.error : null,
    refresh: () => void query.refetch(),
  };
}
