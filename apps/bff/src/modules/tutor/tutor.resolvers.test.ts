import { describe, expect, it, vi } from "vitest";

import { tutorResolvers } from "./tutor.resolvers.js";
import { makeContext } from "../../test/makeContext.js";

describe("Query.tutorHistory", () => {
  it("fails before calling the backend when there is no token", () => {
    const getHistory = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { tutorApi: { getHistory } },
    });

    expect(() =>
      tutorResolvers.Query.tutorHistory(
        {},
        { page: 0, size: 20, search: "", archived: false },
        ctx,
      ),
    ).toThrow("Missing or invalid access token");
    expect(getHistory).not.toHaveBeenCalled();
  });

  it("returns what the backend returned", async () => {
    const threads = {
      items: [{ id: "c1", title: "What is a gerund?" }],
      totalElements: 1,
      totalPages: 1,
    };
    const getHistory = vi.fn().mockResolvedValue(threads);
    const ctx = makeContext({
      apis: {
        tutorApi: { getHistory },
      },
    });

    await expect(
      tutorResolvers.Query.tutorHistory(
        {},
        { page: 2, size: 10, search: "gerund", archived: true },
        ctx,
      ),
    ).resolves.toBe(threads);
    expect(getHistory).toHaveBeenCalledWith(2, 10, "gerund", true);
  });
});

describe("Query.tutorConversation", () => {
  it("fails before calling the backend when there is no token", () => {
    const getConversation = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { tutorApi: { getConversation } },
    });

    expect(() =>
      tutorResolvers.Query.tutorConversation({}, { id: "c1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(getConversation).not.toHaveBeenCalled();
  });

  it("asks for the thread the caller named", () => {
    const getConversation = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { getConversation } } });

    tutorResolvers.Query.tutorConversation({}, { id: "c1" }, ctx);

    expect(getConversation).toHaveBeenCalledWith("c1");
  });
});

describe("Mutation.sendTutorMessage", () => {
  it("fails before calling the backend when there is no token", () => {
    const sendMessage = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { tutorApi: { sendMessage } },
    });

    expect(() =>
      tutorResolvers.Mutation.sendTutorMessage(
        {},
        { message: "What is a gerund?" },
        ctx,
      ),
    ).toThrow("Missing or invalid access token");
    expect(sendMessage).not.toHaveBeenCalled();
  });

  // Forwarded as typed. Trimming or truncating here would send the tutor
  // something the learner did not write, and they would be reading an answer to
  // a question they never asked.
  it("forwards the message exactly as it was typed", () => {
    const sendMessage = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { sendMessage } } });

    tutorResolvers.Mutation.sendTutorMessage(
      {},
      { message: "  what is a GERUND?  ", topic: "grammar" },
      ctx,
    );

    expect(sendMessage).toHaveBeenCalledWith({
      message: "  what is a GERUND?  ",
      topic: "grammar",
    });
  });

  it("starts a new thread when no conversation is named", () => {
    const sendMessage = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { sendMessage } } });

    tutorResolvers.Mutation.sendTutorMessage({}, { message: "hello" }, ctx);

    expect(sendMessage.mock.calls[0][0].conversationId).toBeUndefined();
  });

  it("continues an existing thread when one is named", () => {
    const sendMessage = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { sendMessage } } });

    tutorResolvers.Mutation.sendTutorMessage(
      {},
      { conversationId: "c1", message: "and an example?" },
      ctx,
    );

    expect(sendMessage.mock.calls[0][0].conversationId).toBe("c1");
  });

  // Refused here rather than after a round trip. The whole message is re-sent
  // with every later question in the thread, so the cap is about what the
  // conversation costs from here on, not just this one request.
  it("refuses a message longer than the backend would take", () => {
    const sendMessage = vi.fn();
    const ctx = makeContext({ apis: { tutorApi: { sendMessage } } });

    expect(() =>
      tutorResolvers.Mutation.sendTutorMessage(
        {},
        { message: "x".repeat(4_001) },
        ctx,
      ),
    ).toThrow(
      expect.objectContaining({
        message: expect.stringContaining("at most 4000 characters"),
        extensions: { code: "BAD_USER_INPUT" },
      }),
    );
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("accepts a message exactly at the limit", () => {
    const sendMessage = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { sendMessage } } });

    tutorResolvers.Mutation.sendTutorMessage(
      {},
      { message: "x".repeat(4_000) },
      ctx,
    );

    expect(sendMessage).toHaveBeenCalled();
  });
});

describe("Mutation.reportTutorMessage", () => {
  it("fails before calling the backend when there is no token", () => {
    const reportMessage = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { tutorApi: { reportMessage } },
    });

    expect(() =>
      tutorResolvers.Mutation.reportTutorMessage(
        {},
        { conversationId: "c1", messageId: "m1" },
        ctx,
      ),
    ).toThrow("Missing or invalid access token");
    expect(reportMessage).not.toHaveBeenCalled();
  });

  // A learner who can see the answer is wrong should not have to explain why in
  // order to say so.
  it("sends a report with no note", () => {
    const reportMessage = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { reportMessage } } });

    tutorResolvers.Mutation.reportTutorMessage(
      {},
      { conversationId: "c1", messageId: "m1" },
      ctx,
    );

    expect(reportMessage).toHaveBeenCalledWith("c1", "m1", undefined);
  });

  it("passes the learner's note through", () => {
    const reportMessage = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { tutorApi: { reportMessage } } });

    tutorResolvers.Mutation.reportTutorMessage(
      {},
      { conversationId: "c1", messageId: "m1", note: "That rule is wrong." },
      ctx,
    );

    expect(reportMessage).toHaveBeenCalledWith(
      "c1",
      "m1",
      "That rule is wrong.",
    );
  });
});

describe("Mutation.archiveTutorConversation", () => {
  it("fails before calling the backend when there is no token", () => {
    const archiveConversation = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { tutorApi: { archiveConversation } },
    });

    expect(() =>
      tutorResolvers.Mutation.archiveTutorConversation({}, { id: "c1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(archiveConversation).not.toHaveBeenCalled();
  });
});
