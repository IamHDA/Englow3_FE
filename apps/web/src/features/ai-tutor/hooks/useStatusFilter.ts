"use client";

import { useState } from "react";

import { ANY_STATUS } from "../constants/tutorReview";

/**
 * A list narrowed by status and paged. Changing the status goes back to the
 * first page, because the page the reviewer was on may not exist any more.
 * The page counts from 1 on screen and from 0 in the query, so `variables`
 * carries it the way the query wants it.
 */
export function useStatusFilter() {
  const [status, setStatus] = useState(ANY_STATUS);
  const [page, setPage] = useState(1);

  function changeStatus(value: string | null) {
    setStatus(value ?? ANY_STATUS);
    setPage(1);
  }

  return {
    status,
    page,
    variables: { status, page: page - 1 },
    changeStatus,
    setPage,
  };
}
