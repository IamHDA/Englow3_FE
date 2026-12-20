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
 * One page of the marking queue. It is read from the server every time it is
 * shown, and the page on screen is never one read earlier: while a page is
 * being read - on opening it, on moving to another status or page, on refresh -
 * there is no data, only `loading`. A read that fails is `error`, which is not
 * the same as an empty queue.
 */
export function useGradingQueue(
  status: GradingStatus,
  skill: GradingSkill,
  page: number,
) {
  const query = useQuery({
    ...gradingQueries.queue(api, {
      status,
      skill,
      page,
      size: GRADING_QUEUE_PAGE_SIZE,
    }),
    gcTime: 0,
  });
  const loading = query.isFetching;
  return {
    data: loading ? undefined : query.data,
    loading,
    error: !loading && query.isError,
    /** Lỗi của lần đọc hỏng, để màn chọn lời: chỉ lỗi không có phản hồi mới nhắc kiểm tra kết nối. */
    failure: !loading && query.isError ? query.error : null,
    refresh: () => void query.refetch(),
  };
}
