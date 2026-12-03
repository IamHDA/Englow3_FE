"use client";

import { useState } from "react";

import { ANY_STATUS } from "../constants/tutorReview";

/**
 * A list narrowed by status and paged. Changing the status goes back to the
 * first page, because the page the reviewer was on may not exist any more.
 * `changeStatus` says whether that moved the list - a different status, or a
 * page other than the first - because only then does the query load another
 * list by itself. The page counts from 1 on screen and from 0 in the query, so
 * `variables` carries it the way the query wants it.
 */
export function useStatusFilter() {
  const [status, setStatus] = useState(ANY_STATUS);
  const [page, setPage] = useState(1);

  function changeStatus(value: string | null) {
    const next = value ?? ANY_STATUS;
    const moved = next !== status || page !== 1;
    setStatus(next);
    setPage(1);
    return moved;
  }

  return {
    status,
    page,
    variables: { status, page: page - 1 },
    changeStatus,
    setPage,
  };
}
