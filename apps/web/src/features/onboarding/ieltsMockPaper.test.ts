import { describe, expect, it } from "vitest";

import { pickIeltsMockPaper } from "./ieltsMockPaper";

const paper = (id: string, certificateVariant: string, attemptStatus: string) =>
  ({ id, certificateVariant, attemptStatus }) as Parameters<
    typeof pickIeltsMockPaper
  >[0][number];

describe("pickIeltsMockPaper", () => {
  it("returns nothing when no IELTS paper is published", () => {
    expect(pickIeltsMockPaper([])).toBeUndefined();
  });

  it("prefers a paper the learner has not sat, however new the sat ones are", () => {
    const papers = [
      paper("new-sat", "ACADEMIC", "COMPLETED"),
      paper("old-unsat", "GENERAL", "NOT_STARTED"),
    ];
    expect(pickIeltsMockPaper(papers)?.id).toBe("old-unsat");
  });

  it("takes Academic first among the papers not sat, then the newest", () => {
    expect(
      pickIeltsMockPaper([
        paper("general", "GENERAL", "NOT_STARTED"),
        paper("academic", "ACADEMIC", "NOT_STARTED"),
      ])?.id,
    ).toBe("academic");
    expect(
      pickIeltsMockPaper([
        paper("newest", "GENERAL", "NOT_STARTED"),
        paper("older", "GENERAL", "NOT_STARTED"),
      ])?.id,
    ).toBe("newest");
  });

  it("falls back to the newest Academic paper when all have been sat", () => {
    const papers = [
      paper("general", "GENERAL", "COMPLETED"),
      paper("academic", "ACADEMIC", "IN_PROGRESS"),
    ];
    expect(pickIeltsMockPaper(papers)?.id).toBe("academic");
  });
});
