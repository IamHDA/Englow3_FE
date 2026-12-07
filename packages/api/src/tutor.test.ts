import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import {
  readTutorDataPage,
  tutorKeys,
  tutorMutations,
  tutorQueries,
} from "./tutor";

function setup(
  respond: (request: Request) => Response | Promise<Response> = () =>
    Response.json({ ok: true }),
) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(
    async (request) => respond(request),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const paths = () =>
    fetchMock.mock.calls.map(([request]) => new URL(request.url).pathname);
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  const body = async (call = 0) => sent(call).clone().json();
  return { api, client, sent, paths, params, body };
}

type Context = ReturnType<typeof setup>;

function run<Data, Variables>(
  context: Context,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const ID = "11111111-1111-4111-8111-111111111111";
const MESSAGE = "22222222-2222-4222-8222-222222222222";
const CLIENT = "33333333-3333-4333-8333-333333333333";
const PAGE = { items: [], page: 0, size: 20, totalItems: 0, totalPages: 0 };

describe("reading the conversations", () => {
  it("asks for the history, first page of 20, with no search and the live conversations, when nothing is said", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(tutorQueries.history(context.api));

    expect(context.paths()).toEqual(["/api/tutor/history"]);
    expect(context.params()).toEqual({
      page: "0",
      size: "20",
      search: "",
      archived: "false",
    });
  });

  it("sends the page, search and archive it is given, caps the page size at 100 and never goes below the first page", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      tutorQueries.history(context.api, {
        page: -3,
        size: 1000,
        search: "past tense",
        archived: true,
      }),
    );
    await context.client.fetchQuery(
      tutorQueries.history(context.api, { page: 2, size: 0 }),
    );

    expect(context.params(0)).toEqual({
      page: "0",
      size: "100",
      search: "past tense",
      archived: "true",
    });
    expect(context.params(1)).toMatchObject({ page: "2", size: "1" });
  });

  it("keys the history by what is sent, under the prefix every page shares", () => {
    expect(tutorKeys.history()).toEqual(
      tutorKeys.history({ page: 0, size: 20, search: "", archived: false }),
    );
    expect(tutorKeys.history({ archived: true })).not.toEqual(
      tutorKeys.history(),
    );
    expect(tutorKeys.history({ page: 1 }).slice(0, 2)).toEqual(
      tutorKeys.histories(),
    );
  });

  it("reads a conversation, a page of its turns (30 by default) and one turn", async () => {
    const context = setup();

    await context.client.fetchQuery(tutorQueries.conversation(context.api, ID));
    await context.client.fetchQuery(tutorQueries.messages(context.api, ID));
    await context.client.fetchQuery(
      tutorQueries.messages(context.api, ID, { page: 2, size: 500 }),
    );
    await context.client.fetchQuery(
      tutorQueries.reply(context.api, ID, MESSAGE),
    );

    expect(context.paths()).toEqual([
      `/api/tutor/conversations/${ID}`,
      `/api/tutor/conversations/${ID}/messages`,
      `/api/tutor/conversations/${ID}/messages`,
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}`,
    ]);
    expect(context.params(1)).toEqual({ page: "0", size: "30" });
    expect(context.params(2)).toEqual({ page: "2", size: "100" });
  });

  it("reads the receipt of a send by its client id, the versions of a reply and the memory", async () => {
    const context = setup();

    await context.client.fetchQuery(tutorQueries.receipt(context.api, CLIENT));
    await context.client.fetchQuery(
      tutorQueries.replyHistory(context.api, ID, MESSAGE),
    );
    await context.client.fetchQuery(tutorQueries.memory(context.api, ID));
    await context.client.fetchQuery(tutorQueries.usage(context.api));

    expect(context.paths()).toEqual([
      `/api/tutor/requests/${CLIENT}`,
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/versions`,
      `/api/tutor/conversations/${ID}/memory`,
      "/api/tutor/usage",
    ]);
  });

  it("fails a conversation that is not the learner's with the code Spring gave", async () => {
    const context = setup(() =>
      Response.json({ code: "TUTOR_CONVERSATION_NOT_FOUND" }, { status: 404 }),
    );

    await expect(
      context.client.fetchQuery(tutorQueries.conversation(context.api, ID)),
    ).rejects.toMatchObject({
      kind: "NOT_FOUND",
      code: "TUTOR_CONVERSATION_NOT_FOUND",
    });
  });
});

describe("reading the back office", () => {
  it("lists resources and reports 15 to a page, of any status unless one is said", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(tutorQueries.resources(context.api));
    await context.client.fetchQuery(
      tutorQueries.resources(context.api, { status: "DRAFT", page: 3 }),
    );
    await context.client.fetchQuery(
      tutorQueries.reports(context.api, { status: "OPEN", page: -1 }),
    );

    expect(context.paths()).toEqual([
      "/api/admin/tutor/resources",
      "/api/admin/tutor/resources",
      "/api/admin/tutor/reports",
    ]);
    expect(context.params(0)).toEqual({ status: "", page: "0", size: "15" });
    expect(context.params(1)).toEqual({
      status: "DRAFT",
      page: "3",
      size: "15",
    });
    expect(context.params(2)).toEqual({
      status: "OPEN",
      page: "0",
      size: "15",
    });
  });

  it("keys a list by what is sent, under the prefix every page shares", () => {
    expect(tutorKeys.resourceList()).toEqual(
      tutorKeys.resourceList({ status: "", page: 0 }),
    );
    expect(tutorKeys.resourceList({ status: "DRAFT" })).not.toEqual(
      tutorKeys.resourceList(),
    );
    expect(tutorKeys.reportList({ page: 4 }).slice(0, 2)).toEqual(
      tutorKeys.reportLists(),
    );
    expect(tutorKeys.reportLists()).not.toEqual(tutorKeys.resourceLists());
  });

  it("reads one resource, one report, the staff, the queue and the policy", async () => {
    const context = setup();

    await context.client.fetchQuery(tutorQueries.resource(context.api, ID));
    await context.client.fetchQuery(tutorQueries.report(context.api, ID));
    await context.client.fetchQuery(tutorQueries.staff(context.api));
    await context.client.fetchQuery(tutorQueries.operations(context.api));
    await context.client.fetchQuery(tutorQueries.policy(context.api));

    expect(context.paths()).toEqual([
      `/api/admin/tutor/resources/${ID}`,
      `/api/admin/tutor/reports/${ID}`,
      "/api/admin/tutor/staff",
      "/api/admin/tutor/operations",
      "/api/admin/tutor/policy",
    ]);
  });
});

describe("the data export", () => {
  it("reads one page of one kind, from the first page unless one is said", async () => {
    const context = setup(() =>
      Response.json({ items: [{ a: 1 }], page: 0, hasMore: true }),
    );

    const first = await readTutorDataPage(context.api, { kind: "messages" });
    await readTutorDataPage(context.api, { kind: "messages", page: 4 });

    expect(first).toEqual({ items: [{ a: 1 }], page: 0, hasMore: true });
    expect(context.paths()).toEqual([
      "/api/tutor/data/export",
      "/api/tutor/data/export",
    ]);
    expect(context.params(0)).toEqual({ kind: "messages", page: "0" });
    expect(context.params(1)).toEqual({ kind: "messages", page: "4" });
  });

  it("stops reading when the signal is aborted", async () => {
    const context = setup(
      (request) =>
        new Promise((_resolve, reject) =>
          request.signal.addEventListener("abort", () =>
            reject(new DOMException("aborted", "AbortError")),
          ),
        ),
    );
    const controller = new AbortController();

    const pending = readTutorDataPage(
      context.api,
      { kind: "messages" },
      controller.signal,
    );
    controller.abort();

    await expect(pending).rejects.toMatchObject({ name: "AbortError" });
  });

  it("erases everything with one DELETE and says nothing back", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await run(context, tutorMutations.purgeData(context.api), undefined);

    expect(context.sent().method).toBe("DELETE");
    expect(context.paths()).toEqual(["/api/tutor/data"]);
  });
});

describe("asking the tutor", () => {
  it("sends the question and leaves out everything that was not said", async () => {
    const context = setup();

    await run(context, tutorMutations.send(context.api), {
      message: "Explain the past perfect",
      conversationId: null,
      topic: null,
      clientMessageId: CLIENT,
      mode: "GENERAL",
      personalized: null,
    });

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual(["/api/tutor/messages"]);
    expect(await context.body()).toEqual({
      message: "Explain the past perfect",
      clientMessageId: CLIENT,
      mode: "GENERAL",
    });
  });

  it("sends the question exactly as typed, with the study context it is asked about", async () => {
    const context = setup();

    await run(context, tutorMutations.send(context.api), {
      message: "  spaced  ",
      conversationId: ID,
      topic: "Grammar",
      personalized: false,
      examAttemptId: MESSAGE,
      examQuestionId: CLIENT,
    });

    expect(await context.body()).toEqual({
      message: "  spaced  ",
      conversationId: ID,
      topic: "Grammar",
      personalized: false,
      examAttemptId: MESSAGE,
      examQuestionId: CLIENT,
    });
  });

  it("asks again, for another version, and for another version to be the one, each with its client id", async () => {
    const context = setup();

    await run(context, tutorMutations.retry(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
      clientMessageId: CLIENT,
    });
    await run(context, tutorMutations.regenerate(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
      clientMessageId: CLIENT,
    });
    await run(context, tutorMutations.select(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
      revision: 2,
      clientMessageId: CLIENT,
    });

    expect(context.paths()).toEqual([
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/retry`,
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/regenerate`,
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/select`,
    ]);
    expect(await context.body(0)).toEqual({ clientMessageId: CLIENT });
    expect(await context.body(1)).toEqual({ clientMessageId: CLIENT });
    expect(await context.body(2)).toEqual({
      revision: 2,
      clientMessageId: CLIENT,
    });
  });

  it("branches from an earlier turn and leaves out an unsaid personalisation", async () => {
    const context = setup();

    await run(context, tutorMutations.branch(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
      message: "What if it were future?",
      clientMessageId: CLIENT,
      personalized: null,
    });

    expect(context.paths()).toEqual([
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/branch`,
    ]);
    expect(await context.body()).toEqual({
      message: "What if it were future?",
      clientMessageId: CLIENT,
    });
  });

  it("cancels a reply with no body, and reports one with the learner's note or none", async () => {
    const context = setup();

    await run(context, tutorMutations.cancel(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
    });
    await run(context, tutorMutations.report(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
      note: "Wrong tense",
    });
    await run(context, tutorMutations.report(context.api), {
      conversationId: ID,
      messageId: MESSAGE,
      note: null,
    });

    expect(context.paths()).toEqual([
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/cancel`,
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/report`,
      `/api/tutor/conversations/${ID}/messages/${MESSAGE}/report`,
    ]);
    expect(await context.sent(0).clone().text()).toBe("");
    expect(await context.body(1)).toEqual({ note: "Wrong tense" });
    expect(await context.body(2)).toEqual({});
  });

  it("surfaces a refused send as the code the composer words", async () => {
    const context = setup(() =>
      Response.json({ code: "TUTOR_QUOTA_EXCEEDED" }, { status: 429 }),
    );

    await expect(
      run(context, tutorMutations.send(context.api), { message: "Hi" }),
    ).rejects.toMatchObject({
      kind: "TOO_MANY_REQUESTS",
      code: "TUTOR_QUOTA_EXCEEDED",
    });
  });
});

describe("keeping the conversations", () => {
  it("archives with a DELETE, restores with a POST and renames with a PUT", async () => {
    const context = setup();

    await run(context, tutorMutations.archive(context.api), ID);
    await run(context, tutorMutations.restore(context.api), ID);
    await run(context, tutorMutations.rename(context.api), {
      id: ID,
      title: "Tenses",
    });

    expect(context.sent(0).method).toBe("DELETE");
    expect(context.sent(1).method).toBe("POST");
    expect(context.sent(2).method).toBe("PUT");
    expect(context.paths()).toEqual([
      `/api/tutor/conversations/${ID}`,
      `/api/tutor/conversations/${ID}/restore`,
      `/api/tutor/conversations/${ID}/title`,
    ]);
    expect(await context.body(2)).toEqual({ title: "Tenses" });
  });

  it("summarizes into the memory with a client id and clears it with a DELETE", async () => {
    const context = setup((request) =>
      request.method === "DELETE"
        ? new Response(null, { status: 204 })
        : Response.json({ ok: true }),
    );

    await run(context, tutorMutations.summarize(context.api), {
      conversationId: ID,
      clientMessageId: CLIENT,
    });
    await run(context, tutorMutations.clearMemory(context.api), ID);

    expect(context.paths()).toEqual([
      `/api/tutor/conversations/${ID}/memory/summarize`,
      `/api/tutor/conversations/${ID}/memory`,
    ]);
    expect(await context.body(0)).toEqual({ clientMessageId: CLIENT });
    expect(context.sent(1).method).toBe("DELETE");
  });
});

describe("spoken questions", () => {
  const RECORDING = { id: ID, status: "QUEUED", transcript: null };
  /** Every byte value, with the ones a text encoding would change. */
  const WAV = Uint8Array.from([
    ...Array.from({ length: 256 }, (_, index) => index),
    ...new TextEncoder().encode("RIFF\r\n--x--\r\n"),
  ]);
  const bytesOf = async (request: Request) =>
    new Uint8Array(await request.arrayBuffer());

  it("reads what became of a question by the id it was sent under", async () => {
    const context = setup(() => Response.json(RECORDING));

    const recording = await context.client.fetchQuery(
      tutorQueries.recording(context.api, CLIENT),
    );

    expect(recording).toEqual(RECORDING);
    expect(context.sent().method).toBe("GET");
    expect(context.paths()).toEqual([
      `/api/tutor/recordings/requests/${CLIENT}`,
    ]);
    expect(tutorKeys.recording(CLIENT)).toEqual(["tutor", "recording", CLIENT]);
  });

  it("settles to nothing when Spring answers with nothing, which the cache cannot hold as such", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      context.client.fetchQuery(tutorQueries.recording(context.api, CLIENT)),
    ).resolves.toBeNull();
  });

  it("does not keep what the learner said once it has been read", () => {
    const context = setup();

    expect(tutorQueries.recording(context.api, CLIENT).gcTime).toBe(0);
  });

  it("fails a question nobody sent with the status and the code Spring gave", async () => {
    const context = setup(() =>
      Response.json({ code: "TUTOR_RECORDING_NOT_FOUND" }, { status: 404 }),
    );

    await expect(
      context.client.fetchQuery(tutorQueries.recording(context.api, CLIENT)),
    ).rejects.toMatchObject({
      status: 404,
      kind: "NOT_FOUND",
      code: "TUTOR_RECORDING_NOT_FOUND",
    });
  });

  it("gives a read up when the signal it is handed fires, and not before", async () => {
    const context = setup(
      (request) =>
        new Promise((_resolve, reject) =>
          request.signal.addEventListener("abort", () =>
            reject(new DOMException("aborted", "TimeoutError")),
          ),
        ),
    );
    const deadline = new AbortController();

    const pending = context.client.fetchQuery(
      tutorQueries.recording(context.api, CLIENT, { signal: deadline.signal }),
    );
    await vi.waitFor(() => expect(context.paths()).toHaveLength(1));
    expect(context.sent().signal.aborted).toBe(false);
    deadline.abort();

    await expect(pending).rejects.toMatchObject({ name: "TimeoutError" });
  });

  it("sends the recording as the whole body, byte for byte, as audio/wav", async () => {
    const context = setup(() => Response.json(RECORDING));

    const recording = await run(
      context,
      tutorMutations.uploadRecording(context.api),
      { clientMessageId: CLIENT, locale: "vi-VN", recording: WAV },
    );

    expect(recording).toEqual(RECORDING);
    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual(["/api/tutor/recordings"]);
    expect(context.params()).toEqual({
      clientMessageId: CLIENT,
      locale: "vi-VN",
    });
    expect(context.sent().headers.get("content-type")).toBe("audio/wav");
    expect(await bytesOf(context.sent())).toEqual(WAV);
  });

  it("sends a Blob the same way, whatever type it says it is", async () => {
    const context = setup(() => Response.json(RECORDING));

    await run(context, tutorMutations.uploadRecording(context.api), {
      clientMessageId: CLIENT,
      locale: "en-US",
      recording: new Blob([WAV], { type: "audio/webm" }),
    });

    expect(context.sent().headers.get("content-type")).toBe("audio/wav");
    expect(await bytesOf(context.sent())).toEqual(WAV);
  });

  it("leaves the language out of the address when it is not said", async () => {
    const context = setup(() => Response.json(RECORDING));

    await run(context, tutorMutations.uploadRecording(context.api), {
      clientMessageId: CLIENT,
      recording: WAV,
    });

    expect(context.params()).toEqual({ clientMessageId: CLIENT });
  });

  it("gives an upload up when the signal it is handed fires", async () => {
    const context = setup(
      (request) =>
        new Promise((_resolve, reject) =>
          request.signal.addEventListener("abort", () =>
            reject(new DOMException("aborted", "TimeoutError")),
          ),
        ),
    );
    const deadline = new AbortController();

    const pending = run(context, tutorMutations.uploadRecording(context.api), {
      clientMessageId: CLIENT,
      recording: WAV,
      signal: deadline.signal,
    });
    await vi.waitFor(() => expect(context.paths()).toHaveLength(1));
    deadline.abort();

    await expect(pending).rejects.toMatchObject({ name: "TimeoutError" });
  });

  it("surfaces a refused upload as the status and the code Spring gave", async () => {
    const context = setup(() =>
      Response.json({ code: "TUTOR_AUDIO_TOO_LARGE" }, { status: 413 }),
    );

    await expect(
      run(context, tutorMutations.uploadRecording(context.api), {
        clientMessageId: CLIENT,
        recording: WAV,
      }),
    ).rejects.toMatchObject({ status: 413, code: "TUTOR_AUDIO_TOO_LARGE" });
  });

  it("discards a recording with a DELETE on its id", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await run(context, tutorMutations.discardRecording(context.api), {
      id: ID,
    });

    expect(context.sent().method).toBe("DELETE");
    expect(context.paths()).toEqual([`/api/tutor/recordings/${ID}`]);
  });

  it("does not count a recording that is already gone as a failure, but any other refusal is one", async () => {
    const gone = setup(() =>
      Response.json({ code: "TUTOR_RECORDING_NOT_FOUND" }, { status: 404 }),
    );
    const refused = setup(() =>
      Response.json({ code: "BACKEND_UNAVAILABLE" }, { status: 503 }),
    );

    await expect(
      run(gone, tutorMutations.discardRecording(gone.api), { id: ID }),
    ).resolves.toBeUndefined();
    await expect(
      run(refused, tutorMutations.discardRecording(refused.api), { id: ID }),
    ).rejects.toMatchObject({ status: 503, code: "BACKEND_UNAVAILABLE" });
  });

  it("gives a discard up when the signal it is handed fires", async () => {
    const context = setup(
      (request) =>
        new Promise((_resolve, reject) =>
          request.signal.addEventListener("abort", () =>
            reject(new DOMException("aborted", "TimeoutError")),
          ),
        ),
    );
    const deadline = new AbortController();

    const pending = run(context, tutorMutations.discardRecording(context.api), {
      id: ID,
      signal: deadline.signal,
    });
    await vi.waitFor(() => expect(context.paths()).toHaveLength(1));
    deadline.abort();

    await expect(pending).rejects.toMatchObject({ name: "TimeoutError" });
  });
});

describe("running the back office", () => {
  it("saves a policy with its version and the reason", async () => {
    const context = setup();
    const input = {
      accepting: false,
      allowedModes: ["GENERAL", "PRACTICE"],
      version: 7,
      reason: "Maintenance window",
    };

    await run(context, tutorMutations.updatePolicy(context.api), input);

    expect(context.sent().method).toBe("PUT");
    expect(context.paths()).toEqual(["/api/admin/tutor/policy"]);
    expect(await context.body()).toEqual(input);
  });

  it("creates a resource at version 0 and updates one against the version it was read at", async () => {
    const context = setup();

    await run(context, tutorMutations.createResource(context.api), {
      title: "Articles",
      body: "A or an",
    });
    await run(context, tutorMutations.updateResource(context.api), {
      id: ID,
      title: "Articles",
      body: "A, an or the",
      rowVersion: 4,
    });
    await run(context, tutorMutations.updateResource(context.api), {
      id: ID,
      title: "Articles",
      body: "A, an or the",
      rowVersion: null,
    });

    expect(context.sent(0).method).toBe("POST");
    expect(context.sent(1).method).toBe("PUT");
    expect(context.paths()).toEqual([
      "/api/admin/tutor/resources",
      `/api/admin/tutor/resources/${ID}`,
      `/api/admin/tutor/resources/${ID}`,
    ]);
    expect(await context.body(0)).toEqual({
      title: "Articles",
      body: "A or an",
      rowVersion: 0,
    });
    expect((await context.body(1)).rowVersion).toBe(4);
    expect((await context.body(2)).rowVersion).toBe(0);
  });

  it("sends a resource through review with its action and the reason, and nothing else", async () => {
    const context = setup();

    await run(context, tutorMutations.reviewResource(context.api), {
      id: ID,
      action: "SUBMIT",
    });
    await run(context, tutorMutations.reviewResource(context.api), {
      id: ID,
      action: "REJECT",
      note: "Needs sources",
    });

    expect(context.paths()).toEqual([
      `/api/admin/tutor/resources/${ID}/actions`,
      `/api/admin/tutor/resources/${ID}/actions`,
    ]);
    expect(await context.body(0)).toEqual({ action: "SUBMIT" });
    expect(await context.body(1)).toEqual({
      action: "REJECT",
      note: "Needs sources",
    });
  });

  it("answers a report with what each action carries, leaving out an unassigned reviewer", async () => {
    const context = setup();

    await run(context, tutorMutations.reviewReport(context.api), {
      id: ID,
      action: "ASSIGN",
      assignedTo: CLIENT,
    });
    await run(context, tutorMutations.reviewReport(context.api), {
      id: ID,
      action: "ASSIGN",
      assignedTo: null,
    });
    await run(context, tutorMutations.reviewReport(context.api), {
      id: ID,
      action: "PROPOSE",
      note: "Fine",
      correction: "She went",
    });

    expect(context.paths()).toEqual([
      `/api/admin/tutor/reports/${ID}/actions`,
      `/api/admin/tutor/reports/${ID}/actions`,
      `/api/admin/tutor/reports/${ID}/actions`,
    ]);
    expect(await context.body(0)).toEqual({
      action: "ASSIGN",
      assignedTo: CLIENT,
    });
    expect(await context.body(1)).toEqual({ action: "ASSIGN" });
    expect(await context.body(2)).toEqual({
      action: "PROPOSE",
      note: "Fine",
      correction: "She went",
    });
  });

  it("surfaces a resource changed meanwhile as the code the editor words", async () => {
    const context = setup(() =>
      Response.json({ code: "TUTOR_RESOURCE_CONFLICT" }, { status: 409 }),
    );

    await expect(
      run(context, tutorMutations.updateResource(context.api), {
        id: ID,
        title: "T",
        body: "B",
        rowVersion: 1,
      }),
    ).rejects.toMatchObject({
      kind: "CONFLICT",
      code: "TUTOR_RESOURCE_CONFLICT",
    });
  });
});
