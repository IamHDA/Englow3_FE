import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

/** Where a report stands: OPEN when sent, CLOSED when nothing more will be done. */
export const SupportTicketStatus = {
  OPEN: "OPEN",
  IN_PROGRESS: "IN_PROGRESS",
  RESOLVED: "RESOLVED",
  CLOSED: "CLOSED",
} as const;
export type SupportTicketStatus =
  (typeof SupportTicketStatus)[keyof typeof SupportTicketStatus];

/**
 * A report of a problem, as its sender sees it and as the staff handling it
 * do. `response` is the staff's answer, `null` until there is one; `version`
 * goes back with the next change so two staff members cannot overwrite each
 * other.
 */
export type SupportTicket =
  Schemas["com.englow3.support.dto.response.SupportTicketResponse"];
export type SupportTicketPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.support.dto.response.SupportTicketResponse"];
/** Where to PUT a screenshot, and the `imageId` to attach it to a report with. */
export type SupportImageUpload =
  Schemas["com.englow3.support.dto.response.SupportImageUploadResponse"];

export type CreateSupportTicketInput =
  Schemas["com.englow3.support.dto.request.CreateSupportTicketRequest"];
export type StartSupportImageUploadInput = {
  /** `image/png`, `image/jpeg` or `image/webp`. */
  contentType: string;
  /** Bytes; the backend refuses an upload over its limit. */
  contentLength: number;
};
/** Which report to answer, the status it moves to, the answer, and the `version` that was read. */
export type HandleSupportTicketInput = Omit<
  Schemas["com.englow3.support.dto.request.HandleSupportTicketRequest"],
  "response"
> & { id: string; response?: string | null };

export type SupportTicketsParams = {
  page?: number | null;
  size?: number | null;
};
export type SupportQueueParams = SupportTicketsParams & {
  /** Left out, it asks for every status. */
  status?: SupportTicketStatus | null;
};

/** What the BFF filled in and capped at: the backend trusts the size it is given. */
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;

function pageOf({ page, size }: SupportTicketsParams) {
  return {
    page: page ?? 0,
    size: Math.min(size ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };
}

function queueQuery({ status, ...paging }: SupportQueueParams) {
  const query: { status?: SupportTicketStatus; page: number; size: number } =
    pageOf(paging);
  if (status) query.status = status;
  return query;
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call can drop or refresh the whole module.
 */
export const supportKeys = {
  all: ["support"] as const,
  /** The sender's own reports, at every page. */
  mines: () => [...supportKeys.all, "mine"] as const,
  mine: (params: SupportTicketsParams = {}) =>
    [...supportKeys.mines(), pageOf(params)] as const,
  /** The staff queue, at every page and filter. */
  queues: () => [...supportKeys.all, "queue"] as const,
  queue: (params: SupportQueueParams = {}) =>
    [...supportKeys.queues(), queueQuery(params)] as const,
};

/**
 * Query options for each read. Spread them into `useQuery`, with whatever the
 * screen adds (`enabled`, `refetchInterval`, `gcTime`).
 */
export const supportQueries = {
  /** The reports the signed-in learner has sent, newest first. */
  mine: (api: ApiClient, params: SupportTicketsParams = {}) =>
    queryOptions({
      queryKey: supportKeys.mine(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/support/tickets", {
            params: { query: pageOf(params) },
            signal,
          }),
        ) as Promise<SupportTicketPage>,
    }),

  /** Every learner's reports, for staff. The backend answers 403 to anyone else. */
  queue: (api: ApiClient, params: SupportQueueParams = {}) =>
    queryOptions({
      queryKey: supportKeys.queue(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/support/tickets", {
            params: { query: queueQuery(params) },
            signal,
          }),
        ) as Promise<SupportTicketPage>,
    }),
};

/**
 * None of them invalidates anything: the screen says what to refresh after
 * one, as the GraphQL screen did with `refetch()`.
 */
export const supportMutations = {
  /** Sends a report. Attach a screenshot by uploading it first and passing its `imageId`. */
  create: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...supportKeys.all, "create"],
      mutationFn: (input: CreateSupportTicketInput) =>
        unwrap(
          api.POST("/api/support/tickets", {
            // A report sent without a screenshot leaves `imageId` out.
            body: { ...input, imageId: input.imageId ?? undefined },
          }),
        ) as Promise<SupportTicket>,
    }),

  /** Asks where to PUT a screenshot. The upload itself goes straight to storage. */
  startImageUpload: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...supportKeys.all, "start-image-upload"],
      mutationFn: (input: StartSupportImageUploadInput) =>
        unwrap(
          api.POST("/api/support/tickets/image-uploads", { body: input }),
        ) as Promise<SupportImageUpload>,
    }),

  /**
   * Staff move a report to a status and answer it. Refused with
   * `SUPPORT_TICKET_CHANGED` when someone else saved it since `version` was read.
   */
  handle: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...supportKeys.all, "handle"],
      mutationFn: ({ id, response, ...rest }: HandleSupportTicketInput) =>
        unwrap(
          api.PUT("/api/admin/support/tickets/{id}", {
            params: { path: { id } },
            body: { ...rest, response: response ?? undefined },
          }),
        ) as Promise<SupportTicket>,
    }),
};
