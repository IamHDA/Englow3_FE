import { describe, expect, it } from "vitest";
import { SupportTicketStatus } from "@/lib/graphql/generated";
import { ticketSchema, handleTicketSchema } from "./ticket";
describe("support validation", () => {
  const valid = { title: " Bug ", description: " Steps ", image: null };
  it("trims title and description and permits a ticket without a screenshot", () => {
    expect(ticketSchema(true).parse(valid)).toEqual({
      title: "Bug",
      description: "Steps",
      image: null,
    });
  });
  it("rejects blank and oversized text", () => {
    expect(ticketSchema(true).safeParse({ ...valid, title: " " }).success).toBe(
      false,
    );
    expect(
      ticketSchema(true).safeParse({ ...valid, description: "x".repeat(10001) })
        .success,
    ).toBe(false);
  });
  it("rejects executable formats, empty files and oversized screenshots", () => {
    for (const image of [
      new File(["svg"], "bad.svg", { type: "image/svg+xml" }),
      new File([], "empty.png", { type: "image/png" }),
      new File([new Uint8Array(5242881)], "big.png", { type: "image/png" }),
    ]) {
      expect(ticketSchema(true).safeParse({ ...valid, image }).success).toBe(
        false,
      );
    }
  });
  it("accepts a small PNG screenshot", () =>
    expect(
      ticketSchema(true).safeParse({
        ...valid,
        image: new File(["png"], "shot.png", { type: "image/png" }),
      }).success,
    ).toBe(true));
  it("requires a support response when resolving", () => {
    expect(
      handleTicketSchema(true).safeParse({
        status: SupportTicketStatus.RESOLVED,
        response: " ",
      }).success,
    ).toBe(false);
    expect(
      handleTicketSchema(true).safeParse({
        status: SupportTicketStatus.RESOLVED,
        response: "Fixed",
      }).success,
    ).toBe(true);
  });
});
