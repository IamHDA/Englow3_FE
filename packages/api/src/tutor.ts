import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import { ApiError } from "./error";
import type { components } from "./generated/backend";
import { readEventData } from "./sse";

type Schemas = components["schemas"];

/** `T` with some of its fields replaced: how a plain `string` becomes the set of values it can hold, or a field the spec calls required is allowed to be `null`. */
type With<T, Fields> = Omit<T, keyof Fields> & Fields;

/** Who wrote a turn. Spring builds these with `enum.name()`, so its spec carries a plain `string`. */
export const TutorMessageRole = {
  USER: "USER",
  ASSISTANT: "ASSISTANT",
} as const;
export type TutorMessageRole =
  (typeof TutorMessageRole)[keyof typeof TutorMessageRole];

/**
 * Whether a turn has something to show yet. Only the tutor's side is ever
 * `PENDING`; the learner's own message is `READY` the moment it arrives.
 */
export const TutorMessageStatus = {
  PENDING: "PENDING",
  READY: "READY",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
} as const;
export type TutorMessageStatus =
  (typeof TutorMessageStatus)[keyof typeof TutorMessageStatus];

/** What a reply was written from: one entry of the knowledge library. */
export type TutorSource =
  Schemas["com.englow3.tutor.dto.result.TutorSourceResult"];

/** One turn of a conversation. */
export type TutorMessage = With<
  Schemas["com.englow3.tutor.dto.result.TutorMessageResult"],
  { role: TutorMessageRole; status: TutorMessageStatus }
>;

export type TutorConversationSummary =
  Schemas["com.englow3.tutor.dto.result.TutorConversationSummaryResult"];

/** A conversation and the turns on this page of it - also what sending, retrying, selecting and the like answer with. */
export type TutorConversation = With<
  Schemas["com.englow3.tutor.dto.result.TutorConversationResult"],
  { messages: TutorMessage[] }
>;

export type TutorHistoryPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.tutor.dto.result.TutorConversationSummaryResult"];

export type TutorMessagePage = With<
  Schemas["com.englow3.tutor.dto.result.TutorMessagePageResult"],
  { messages: TutorMessage[] }
>;

export type TutorUsage =
  Schemas["com.englow3.tutor.dto.result.TutorUsageResult"];

export type TutorMemory =
  Schemas["com.englow3.tutor.dto.result.TutorMemoryResult"];

/** What the back office may change about the tutor, and what it is run on. */
export type TutorPolicy =
  Schemas["com.englow3.tutor.dto.result.TutorPolicyResult"];

/**
 * One version of a reply. Spring's spec does not mark which of these may be
 * `null`: the ones a version that failed or was cancelled never got.
 */
export type TutorReplyVersion = With<
  Schemas["com.englow3.tutor.dto.result.TutorReplyHistoryResult.Version"],
  {
    status: TutorMessageStatus;
    content: string | null;
    model: string | null;
    correction: string | null;
  }
>;

/** The versions of one reply, and whether the learner may still pick another. */
export type TutorReplyHistory = With<
  Schemas["com.englow3.tutor.dto.result.TutorReplyHistoryResult"],
  { items: TutorReplyVersion[] }
>;

/** One entry of the knowledge library; `reviewNote` is `null` until a reviewer wrote one. */
export type TutorResource = With<
  Schemas["com.englow3.tutor.dto.result.TutorResourceResult"],
  { reviewNote: string | null }
>;

export type TutorResourcePage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.tutor.dto.result.TutorResourceResult"],
  { items: TutorResource[] }
>;

/**
 * A learner's report on a tutor answer, with the reviewer's side of it. Spring's
 * spec does not mark which of these may be `null`: the ones nobody has filled in yet.
 */
export type TutorReport = With<
  Schemas["com.englow3.tutor.dto.result.TutorReportResult"],
  {
    question: string | null;
    answer: string | null;
    learnerNote: string | null;
    assignedTo: string | null;
    reviewerNote: string | null;
    correction: string | null;
    resolvedAt: string | null;
  }
>;

export type TutorReportPage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.tutor.dto.result.TutorReportResult"],
  { items: TutorReport[] }
>;

/** Someone a report can be assigned to. */
export type TutorReviewer =
  Schemas["com.englow3.user.api.UserDirectory.StaffMember"];

/** The shared AI queue as the back office sees it: the counts and, when there are samples, the timings. */
export type TutorOperations = With<
  Schemas["com.englow3.ai.api.AiJobQueue.Operations"],
  {
    oldestPendingAt: string | null;
    metrics: TutorQueueMetrics | null;
  }
>;

export type TutorQueueMetrics = With<
  Schemas["com.englow3.ai.api.AiJobQueue.Metrics"],
  { queueP95Ms: number | null; completionP95Ms: number | null }
>;

/**
 * What a spoken question came to. `transcript` is there once it has been
 * written down, `errorCode` when it could not be.
 */
export type TutorRecording = With<
  Schemas["com.englow3.tutor.dto.result.TutorRecordingResult"],
  { transcript: string | null; errorCode: string | null }
>;

/**
 * A spoken question sent to be written down: the recording itself, as the
 * page's `Blob` or the phone's bytes (the WAV file either way), and what it is
 * known by. The same `clientMessageId` is the same question: Spring answers it
 * once, and reading it back asks for that answer.
 */
export type UploadTutorRecordingInput = {
  clientMessageId: string;
  /** The language spoken, as a tag such as `en-US`. */
  locale?: string | null;
  recording: Blob | Uint8Array;
  /** Gives the upload up when it fires: how a page puts a time limit on it. */
  signal?: AbortSignal;
};

export type DiscardTutorRecordingInput = {
  id: string;
  /** Gives the call up when it fires: how a page puts a time limit on it. */
  signal?: AbortSignal;
};

/** One page of what the tutor keeps about a learner, as the data export reads it. */
export type TutorDataPage =
  Schemas["com.englow3.tutor.dto.result.TutorDataPageResult"];

/**
 * What a frame of the reply stream is: `reset` clears the text of the turn,
 * `delta` adds to it, `ping` only keeps the connection open, `done` carries
 * the finished turn and `gone` says there is nothing to stream for it (the
 * screen reads the turn instead).
 */
export const TutorStreamEventType = {
  PING: "ping",
  RESET: "reset",
  DELTA: "delta",
  DONE: "done",
  GONE: "gone",
} as const;
export type TutorStreamEventType =
  (typeof TutorStreamEventType)[keyof typeof TutorStreamEventType];

/**
 * One frame of the reply stream, as `tutorStreams.replyEvents` hands it over.
 *
 * This is the one shape in the package that is declared by hand: Spring's spec
 * types the stream's 200 as `SseEmitter`, and an OpenAPI document has no way
 * to describe what the frames of a `text/event-stream` carry. It is made of
 * what the spec does describe - the finished turn is a `TutorMessage` - and
 * every frame is checked for its `type` before it is handed over.
 */
export type TutorStreamEvent = {
  type: TutorStreamEventType;
  /** Where the frame sits in the stream: sent back as `cursor` to go on after it. */
  id?: string | null;
  /** The text a `delta` adds to the turn. */
  delta?: string | null;
  /** The finished turn a `done` carries. */
  message?: TutorMessage | null;
};

/** Which reply to follow, and from where. */
export type TutorReplyEventsInput = {
  conversationId: string;
  messageId: string;
  /** The `id` of the last frame read, to go on after it; left out or empty to start from the beginning. */
  cursor?: string | null;
};

export type TutorHistoryParams = {
  page?: number | null;
  size?: number | null;
  search?: string | null;
  archived?: boolean | null;
};

export type TutorMessagesParams = {
  page?: number | null;
  size?: number | null;
};

/** A list of the back office, narrowed to one status (any, when it is left out) and paged from 0. */
export type TutorListParams = {
  status?: string | null;
  page?: number | null;
};

export type TutorDataPageParams = {
  /** Which of the tutor's records to read; Spring refuses one it does not keep. */
  kind: string;
  page?: number | null;
};

/** What the learner typed, and what it was typed in. Everything after `message` is left out when it does not apply. */
export type SendTutorMessageInput = {
  message: string;
  conversationId?: string | null;
  topic?: string | null;
  clientMessageId?: string | null;
  mode?: string | null;
  personalized?: boolean | null;
  examAttemptId?: string | null;
  examQuestionId?: string | null;
};

export type BranchTutorConversationInput = {
  conversationId: string;
  messageId: string;
  message: string;
  clientMessageId: string;
  personalized?: boolean | null;
};

/** What a reviewer asks of a resource or a report: the `action`, and what it needs. */
export type TutorReviewInput = {
  action: string;
  assignedTo?: string | null;
  note?: string | null;
  correction?: string | null;
};

export type SaveTutorResourceInput = {
  title: string;
  body: string;
  /** The version the edit was made against; a newer one refuses it. A new resource starts at 0. */
  rowVersion?: number | null;
};

export type UpdateTutorPolicyInput = {
  accepting: boolean;
  allowedModes: string[];
  version: number;
  reason: string;
};

/** How a recording is sent: Spring takes the WAV file as the whole body. */
const RECORDING_CONTENT_TYPE = "audio/wav";

/** What the reply stream answers with. */
const EVENT_STREAM = "text/event-stream";
const STREAM_EVENT_TYPES = new Set<string>(Object.values(TutorStreamEventType));

/** What the history shows when a screen does not say: 20 conversations to a page. */
const DEFAULT_HISTORY_SIZE = 20;
/** What a conversation shows when a screen does not say: 30 turns to a page. */
const DEFAULT_MESSAGES_SIZE = 30;
/** Rows to a page of the back-office lists. */
const ADMIN_PAGE_SIZE = 15;
/** The cap the BFF put on every page. */
const MAX_PAGE_SIZE = 100;

const page = (value: number | null | undefined) => Math.max(0, value ?? 0);
const size = (value: number | null | undefined, fallback: number) =>
  Math.min(Math.max(1, value ?? fallback), MAX_PAGE_SIZE);

/** The history's query as it is sent, with the defaults filled in. Requests and cache keys are built from it. */
function historyQuery({
  page: at,
  size: rows,
  search,
  archived,
}: TutorHistoryParams) {
  return {
    page: page(at),
    size: size(rows, DEFAULT_HISTORY_SIZE),
    search: search ?? "",
    archived: archived ?? false,
  };
}

function messagesQuery({ page: at, size: rows }: TutorMessagesParams) {
  return {
    page: page(at),
    size: size(rows, DEFAULT_MESSAGES_SIZE),
  };
}

function listQuery({ status, page: at }: TutorListParams) {
  return {
    status: status ?? "",
    page: page(at),
    size: ADMIN_PAGE_SIZE,
  };
}

export const tutorKeys = {
  all: ["tutor"] as const,
  usage: () => [...tutorKeys.all, "usage"] as const,
  /** Every page of the history, whatever its search. */
  histories: () => [...tutorKeys.all, "history"] as const,
  history: (params: TutorHistoryParams = {}) =>
    [...tutorKeys.histories(), historyQuery(params)] as const,
  /** Everything read about one conversation. */
  conversations: () => [...tutorKeys.all, "conversation"] as const,
  conversation: (id: string) => [...tutorKeys.conversations(), id] as const,
  messages: (id: string, params: TutorMessagesParams = {}) =>
    [...tutorKeys.all, "messages", id, messagesQuery(params)] as const,
  reply: (conversationId: string, messageId: string) =>
    [...tutorKeys.all, "reply", conversationId, messageId] as const,
  receipt: (clientMessageId: string) =>
    [...tutorKeys.all, "receipt", clientMessageId] as const,
  recording: (clientMessageId: string) =>
    [...tutorKeys.all, "recording", clientMessageId] as const,
  replyHistory: (conversationId: string, messageId: string) =>
    [...tutorKeys.all, "reply-history", conversationId, messageId] as const,
  memory: (conversationId: string) =>
    [...tutorKeys.all, "memory", conversationId] as const,
  policy: () => [...tutorKeys.all, "policy"] as const,
  operations: () => [...tutorKeys.all, "operations"] as const,
  staff: () => [...tutorKeys.all, "staff"] as const,
  /** Every page of the knowledge library, whatever its status. */
  resourceLists: () => [...tutorKeys.all, "resource-list"] as const,
  resourceList: (params: TutorListParams = {}) =>
    [...tutorKeys.resourceLists(), listQuery(params)] as const,
  resource: (id: string) => [...tutorKeys.all, "resource", id] as const,
  /** Every page of the report queue, whatever its status. */
  reportLists: () => [...tutorKeys.all, "report-list"] as const,
  reportList: (params: TutorListParams = {}) =>
    [...tutorKeys.reportLists(), listQuery(params)] as const,
  report: (id: string) => [...tutorKeys.all, "report", id] as const,
  /** One page of one kind of record, as the data export reads it. */
  dataPage: (params: TutorDataPageParams) =>
    [
      ...tutorKeys.all,
      "data-page",
      { kind: params.kind, page: page(params.page) },
    ] as const,
};

export const tutorQueries = {
  /** What the learner may still ask today, and what the tutor can do for them. */
  usage: (api: ApiClient) =>
    queryOptions({
      queryKey: tutorKeys.usage(),
      queryFn: ({ signal }) =>
        unwrap(api.GET("/api/tutor/usage", { signal })) as Promise<TutorUsage>,
    }),

  /** The learner's conversations, newest first; the archived ones or the rest, narrowed by a search. */
  history: (api: ApiClient, params: TutorHistoryParams = {}) =>
    queryOptions({
      queryKey: tutorKeys.history(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/history", {
            params: { query: historyQuery(params) },
            signal,
          }),
        ) as Promise<TutorHistoryPage>,
    }),

  conversation: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: tutorKeys.conversation(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/conversations/{id}", {
            params: { path: { id } },
            signal,
          }),
        ) as Promise<TutorConversation>,
    }),

  /** One page of a conversation's turns, with the conversation they belong to. */
  messages: (api: ApiClient, id: string, params: TutorMessagesParams = {}) =>
    queryOptions({
      queryKey: tutorKeys.messages(id, params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/conversations/{id}/messages", {
            params: { path: { id }, query: messagesQuery(params) },
            signal,
          }),
        ) as Promise<TutorMessagePage>,
    }),

  /** One turn as it stands now: how a screen watches a reply that is still being written. */
  reply: (api: ApiClient, conversationId: string, messageId: string) =>
    queryOptions({
      queryKey: tutorKeys.reply(conversationId, messageId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/conversations/{id}/messages/{messageId}", {
            params: { path: { id: conversationId, messageId } },
            signal,
          }),
        ) as Promise<TutorMessage>,
    }),

  /**
   * What became of a question sent with this `clientMessageId`: for a send
   * whose answer never arrived, to learn whether it went through.
   */
  receipt: (api: ApiClient, clientMessageId: string) =>
    queryOptions({
      queryKey: tutorKeys.receipt(clientMessageId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/requests/{clientId}", {
            params: { path: { clientId: clientMessageId } },
            signal,
          }),
        ) as Promise<TutorConversation>,
    }),

  /**
   * What became of the spoken question sent with this `clientMessageId`: still
   * being written down, ready with its transcript, or failed. Refused with a
   * 404 when none was sent under it; `null` when Spring answers with nothing.
   * `signal` ends the read early, joined to the query's own: how a page puts
   * a time limit on it.
   */
  recording: (
    api: ApiClient,
    clientMessageId: string,
    { signal: deadline }: { signal?: AbortSignal } = {},
  ) =>
    queryOptions({
      queryKey: tutorKeys.recording(clientMessageId),
      // It holds what the learner said, and the recording is theirs to
      // discard: nothing of it is kept once it has been read.
      gcTime: 0,
      queryFn: async ({ signal }) =>
        ((await unwrap(
          api.GET("/api/tutor/recordings/requests/{clientMessageId}", {
            params: { path: { clientMessageId } },
            signal: deadline ? AbortSignal.any([signal, deadline]) : signal,
          }),
        )) ?? null) as TutorRecording | null,
    }),

  /** The versions of one reply. */
  replyHistory: (api: ApiClient, conversationId: string, messageId: string) =>
    queryOptions({
      queryKey: tutorKeys.replyHistory(conversationId, messageId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET(
            "/api/tutor/conversations/{id}/messages/{messageId}/versions",
            { params: { path: { id: conversationId, messageId } }, signal },
          ),
        ) as Promise<TutorReplyHistory>,
    }),

  memory: (api: ApiClient, conversationId: string) =>
    queryOptions({
      queryKey: tutorKeys.memory(conversationId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/conversations/{id}/memory", {
            params: { path: { id: conversationId } },
            signal,
          }),
        ) as Promise<TutorMemory>,
    }),

  /** Administrators only. */
  policy: (api: ApiClient) =>
    queryOptions({
      queryKey: tutorKeys.policy(),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/tutor/policy", { signal }),
        ) as Promise<TutorPolicy>,
    }),

  /** Administrators only. */
  operations: (api: ApiClient) =>
    queryOptions({
      queryKey: tutorKeys.operations(),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/tutor/operations", { signal }),
        ) as Promise<TutorOperations>,
    }),

  /** The people a report can be assigned to. Administrators only. */
  staff: (api: ApiClient) =>
    queryOptions({
      queryKey: tutorKeys.staff(),
      queryFn: ({ signal }) =>
        unwrap(api.GET("/api/admin/tutor/staff", { signal })) as Promise<
          TutorReviewer[]
        >,
    }),

  /** The knowledge library, 15 to a page, of any status or of one. Staff and administrators. */
  resources: (api: ApiClient, params: TutorListParams = {}) =>
    queryOptions({
      queryKey: tutorKeys.resourceList(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/tutor/resources", {
            params: { query: listQuery(params) },
            signal,
          }),
        ) as Promise<TutorResourcePage>,
    }),

  resource: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: tutorKeys.resource(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/tutor/resources/{id}", {
            params: { path: { id } },
            signal,
          }),
        ) as Promise<TutorResource>,
    }),

  /** The learners' reports on tutor answers, 15 to a page, of any status or of one. Staff and administrators. */
  reports: (api: ApiClient, params: TutorListParams = {}) =>
    queryOptions({
      queryKey: tutorKeys.reportList(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/tutor/reports", {
            params: { query: listQuery(params) },
            signal,
          }),
        ) as Promise<TutorReportPage>,
    }),

  report: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: tutorKeys.report(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/tutor/reports/{id}", {
            params: { path: { id } },
            signal,
          }),
        ) as Promise<TutorReport>,
    }),

  /**
   * One page of what the tutor keeps about the learner, for the data export,
   * which reads page after page until `hasMore` is false: read it with
   * `queryClient.fetchQuery`. It is the learner's own data, so nothing of it is
   * kept once it has been read. `signal` ends the read early, joined to the
   * query's own: how the export stops when the learner cancels or leaves.
   */
  dataPage: (
    api: ApiClient,
    params: TutorDataPageParams,
    { signal: deadline }: { signal?: AbortSignal } = {},
  ) =>
    queryOptions({
      queryKey: tutorKeys.dataPage(params),
      gcTime: 0,
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/tutor/data/export", {
            params: { query: { kind: params.kind, page: page(params.page) } },
            signal: deadline ? AbortSignal.any([signal, deadline]) : signal,
          }),
        ),
    }),
};

function parseStreamEvent(data: string): TutorStreamEvent {
  const event: unknown = JSON.parse(data);
  if (
    typeof event !== "object" ||
    event === null ||
    !STREAM_EVENT_TYPES.has((event as { type?: unknown }).type as string)
  )
    throw new Error("Unknown stream event");
  return event as TutorStreamEvent;
}

/**
 * What is followed as it happens rather than read once: neither a query nor a
 * mutation, because there is nothing to cache and no single answer.
 */
export const tutorStreams = {
  /**
   * The frames of a reply that is still being written, in order, from after
   * `cursor`. Ends after a `done` or a `gone`, the two frames that close the
   * stream, or when the stream does; ends early, closing the connection, when
   * the caller stops reading. Rejects with an `ApiError` when Spring refuses,
   * and with a plain `Error` when what answers is not an event stream or a frame
   * is not one of ours. `signal` ends it as well: it rejects with whatever the
   * signal carries. A caller that is cut off asks again with the `id` of the
   * last frame it saw as `cursor`.
   */
  async *replyEvents(
    api: ApiClient,
    { conversationId, messageId, cursor }: TutorReplyEventsInput,
    { signal }: { signal?: AbortSignal } = {},
  ): AsyncGenerator<TutorStreamEvent, void, undefined> {
    const { data, error, response } = await api.GET(
      "/api/tutor/conversations/{id}/messages/{messageId}/events",
      {
        params: {
          path: { id: conversationId, messageId },
          query: { cursor: cursor ?? "" },
        },
        parseAs: "stream",
        signal,
      },
    );
    if (!response.ok) throw ApiError.fromBody(response.status, error);
    if (
      !data ||
      !response.headers.get("content-type")?.includes(EVENT_STREAM)
    ) {
      await data?.cancel().catch(() => undefined);
      throw new Error("Stream unavailable");
    }
    for await (const payload of readEventData(data)) {
      const event = parseStreamEvent(payload);
      yield event;
      if (
        event.type === TutorStreamEventType.DONE ||
        event.type === TutorStreamEventType.GONE
      )
        return;
    }
  },
};

/** An optional field as the request carries it: left out, never `null`, which Spring's spec does not allow. */
const optional = <T>(value: T | null | undefined) => value ?? undefined;

function reviewBody({
  action,
  assignedTo,
  note,
  correction,
}: TutorReviewInput) {
  return {
    action,
    assignedTo: optional(assignedTo),
    note: optional(note),
    correction: optional(correction),
  };
}

function resourceBody({ title, body, rowVersion }: SaveTutorResourceInput) {
  return { title, body, rowVersion: rowVersion ?? 0 };
}

export const tutorMutations = {
  /**
   * Stores the question and queues the answer: answers at once with the turn
   * that is still pending, which the screen then follows.
   */
  send: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "send"],
      mutationFn: (input: SendTutorMessageInput) =>
        unwrap(
          api.POST("/api/tutor/messages", {
            body: {
              message: input.message,
              conversationId: optional(input.conversationId),
              topic: optional(input.topic),
              clientMessageId: optional(input.clientMessageId),
              mode: optional(input.mode),
              personalized: optional(input.personalized),
              examAttemptId: optional(input.examAttemptId),
              examQuestionId: optional(input.examQuestionId),
            },
          }),
        ) as Promise<TutorConversation>,
    }),

  archive: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "archive"],
      mutationFn: (id: string) =>
        unwrap(
          api.DELETE("/api/tutor/conversations/{id}", {
            params: { path: { id } },
          }),
        ),
    }),

  restore: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "restore"],
      mutationFn: (id: string) =>
        unwrap(
          api.POST("/api/tutor/conversations/{id}/restore", {
            params: { path: { id } },
          }),
        ),
    }),

  rename: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "rename"],
      mutationFn: ({ id, title }: { id: string; title: string }) =>
        unwrap(
          api.PUT("/api/tutor/conversations/{id}/title", {
            params: { path: { id } },
            body: { title },
          }),
        ),
    }),

  /** Asks again for a reply that failed. The same `clientMessageId` is the same ask: Spring answers it once. */
  retry: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "retry"],
      mutationFn: ({
        conversationId,
        messageId,
        clientMessageId,
      }: {
        conversationId: string;
        messageId: string;
        clientMessageId: string;
      }) =>
        unwrap(
          api.POST("/api/tutor/conversations/{id}/messages/{messageId}/retry", {
            params: { path: { id: conversationId, messageId } },
            body: { clientMessageId },
          }),
        ) as Promise<TutorConversation>,
    }),

  /** Asks for another version of a reply that came out. */
  regenerate: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "regenerate"],
      mutationFn: ({
        conversationId,
        messageId,
        clientMessageId,
      }: {
        conversationId: string;
        messageId: string;
        clientMessageId: string;
      }) =>
        unwrap(
          api.POST(
            "/api/tutor/conversations/{id}/messages/{messageId}/regenerate",
            {
              params: { path: { id: conversationId, messageId } },
              body: { clientMessageId },
            },
          ),
        ) as Promise<TutorConversation>,
    }),

  /** Stops a reply that is still being written. */
  cancel: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "cancel"],
      mutationFn: ({
        conversationId,
        messageId,
      }: {
        conversationId: string;
        messageId: string;
      }) =>
        unwrap(
          api.POST(
            "/api/tutor/conversations/{id}/messages/{messageId}/cancel",
            { params: { path: { id: conversationId, messageId } } },
          ),
        ) as Promise<TutorMessage>,
    }),

  /** Makes another version of a reply the one the conversation goes on from. */
  select: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "select"],
      mutationFn: ({
        conversationId,
        messageId,
        revision,
        clientMessageId,
      }: {
        conversationId: string;
        messageId: string;
        revision: number;
        clientMessageId: string;
      }) =>
        unwrap(
          api.POST(
            "/api/tutor/conversations/{id}/messages/{messageId}/select",
            {
              params: { path: { id: conversationId, messageId } },
              body: { revision, clientMessageId },
            },
          ),
        ) as Promise<TutorConversation>,
    }),

  /** Asks a new question from an earlier turn, which starts a conversation of its own from there. */
  branch: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "branch"],
      mutationFn: ({
        conversationId,
        messageId,
        message,
        clientMessageId,
        personalized,
      }: BranchTutorConversationInput) =>
        unwrap(
          api.POST(
            "/api/tutor/conversations/{id}/messages/{messageId}/branch",
            {
              params: { path: { id: conversationId, messageId } },
              body: {
                message,
                clientMessageId,
                personalized: optional(personalized),
              },
            },
          ),
        ) as Promise<TutorConversation>,
    }),

  /** Tells the staff a reply was wrong; `note` is the learner's own words. */
  report: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "report"],
      mutationFn: ({
        conversationId,
        messageId,
        note,
      }: {
        conversationId: string;
        messageId: string;
        note?: string | null;
      }) =>
        unwrap(
          api.POST(
            "/api/tutor/conversations/{conversationId}/messages/{messageId}/report",
            {
              params: { path: { conversationId, messageId } },
              body: { note: optional(note) },
            },
          ),
        ) as Promise<TutorMessage>,
    }),

  /** Folds the next turns into the conversation's memory. */
  summarize: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "summarize"],
      mutationFn: ({
        conversationId,
        clientMessageId,
      }: {
        conversationId: string;
        clientMessageId: string;
      }) =>
        unwrap(
          api.POST("/api/tutor/conversations/{id}/memory/summarize", {
            params: { path: { id: conversationId } },
            body: { clientMessageId },
          }),
        ) as Promise<TutorConversation>,
    }),

  clearMemory: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "clear-memory"],
      mutationFn: async (conversationId: string) => {
        await unwrap(
          api.DELETE("/api/tutor/conversations/{id}/memory", {
            params: { path: { id: conversationId } },
          }),
        );
      },
    }),

  /**
   * Queues a spoken question to be written down, which the screen then follows
   * with `tutorQueries.recording`. Answers with where it stands.
   */
  uploadRecording: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "upload-recording"],
      mutationFn: ({
        clientMessageId,
        locale,
        recording,
        signal,
      }: UploadTutorRecordingInput) =>
        unwrap(
          api.POST("/api/tutor/recordings", {
            params: {
              query: { clientMessageId, locale: optional(locale) },
            },
            // Spring takes the recording as the raw body, which its spec does
            // not describe: it lists no body for this endpoint, hence the
            // `never`. The serializer hands over what it is given, untouched,
            // rather than writing it as JSON.
            body: recording as never,
            bodySerializer: (body) => body,
            headers: { "content-type": RECORDING_CONTENT_TYPE },
            signal,
          }),
        ) as Promise<TutorRecording>,
    }),

  /** Discards a recording. One that is already gone is not a failure. */
  discardRecording: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "discard-recording"],
      mutationFn: async ({ id, signal }: DiscardTutorRecordingInput) => {
        try {
          await unwrap(
            api.DELETE("/api/tutor/recordings/{id}", {
              params: { path: { id } },
              signal,
            }),
          );
        } catch (failure) {
          if (!(failure instanceof ApiError && failure.status === 404))
            throw failure;
        }
      },
    }),

  /** Erases everything the tutor keeps about the learner: every conversation, its memory and its recordings. */
  purgeData: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "purge-data"],
      mutationFn: async () => {
        await unwrap(api.DELETE("/api/tutor/data"));
      },
    }),

  /**
   * Deletes one conversation for good: its messages, answer versions, reports
   * and memory. Unlike `archive`, it cannot be restored.
   */
  deleteConversation: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "delete-conversation"],
      mutationFn: async (id: string) => {
        await unwrap(
          api.DELETE("/api/tutor/data/conversations/{id}", {
            params: { path: { id } },
          }),
        );
      },
    }),

  /** Administrators only. Refused with `TUTOR_POLICY_CONFLICT`-style codes when `version` is not the current one. */
  updatePolicy: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "update-policy"],
      mutationFn: (input: UpdateTutorPolicyInput) =>
        unwrap(
          api.PUT("/api/admin/tutor/policy", { body: input }),
        ) as Promise<TutorPolicy>,
    }),

  createResource: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "create-resource"],
      mutationFn: (input: SaveTutorResourceInput) =>
        unwrap(
          api.POST("/api/admin/tutor/resources", { body: resourceBody(input) }),
        ) as Promise<TutorResource>,
    }),

  /** Refused when `rowVersion` is not the resource's current one. */
  updateResource: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "update-resource"],
      mutationFn: ({ id, ...input }: { id: string } & SaveTutorResourceInput) =>
        unwrap(
          api.PUT("/api/admin/tutor/resources/{id}", {
            params: { path: { id } },
            body: resourceBody(input),
          }),
        ) as Promise<TutorResource>,
    }),

  /** Sends a resource on through review: submit, publish, reject, archive or start a new version. */
  reviewResource: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "review-resource"],
      mutationFn: ({ id, ...input }: { id: string } & TutorReviewInput) =>
        unwrap(
          api.POST("/api/admin/tutor/resources/{id}/actions", {
            params: { path: { id } },
            body: reviewBody(input),
          }),
        ) as Promise<TutorResource>,
    }),

  /** Answers a report: assign it, propose a correction, resolve it or dismiss it. */
  reviewReport: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...tutorKeys.all, "review-report"],
      mutationFn: ({ id, ...input }: { id: string } & TutorReviewInput) =>
        unwrap(
          api.POST("/api/admin/tutor/reports/{id}/actions", {
            params: { path: { id } },
            body: reviewBody(input),
          }),
        ) as Promise<TutorReport>,
    }),
};
