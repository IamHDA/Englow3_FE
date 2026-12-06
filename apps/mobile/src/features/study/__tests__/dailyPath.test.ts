import { DailyTaskKind } from "@/lib/graphql/generated";

import { taskHref, taskKey } from "../dailyPath";

const PAPER = "12345678-1234-1234-1234-123456789012";
const WRITING_PART = "aaaaaaaa-1234-1234-1234-123456789012";
const SPEAKING_PART = "bbbbbbbb-1234-1234-1234-123456789012";

describe("taskHref", () => {
  it("opens a Writing or Speaking node on the paper screen with its part", () => {
    expect(
      taskHref({
        kind: DailyTaskKind.WRITING,
        targetId: PAPER,
        partId: WRITING_PART,
      }),
    ).toEqual({
      pathname: "/exams/[id]",
      params: { id: PAPER, part: WRITING_PART },
    });
    expect(
      taskHref({
        kind: DailyTaskKind.SPEAKING,
        targetId: PAPER,
        partId: SPEAKING_PART,
      }),
    ).toEqual({
      pathname: "/exams/[id]",
      params: { id: PAPER, part: SPEAKING_PART },
    });
  });

  it("opens the bare paper when a node has no part", () => {
    expect(
      taskHref({ kind: DailyTaskKind.WRITING, targetId: PAPER, partId: null }),
    ).toEqual({ pathname: "/exams/[id]", params: { id: PAPER } });
  });

  it("leaves the other kinds on their own screens", () => {
    expect(taskHref({ kind: DailyTaskKind.DICTATION, targetId: "d1" })).toEqual(
      {
        pathname: "/study/dictation/[lessonId]",
        params: { lessonId: "d1" },
      },
    );
  });
});

describe("taskKey", () => {
  it("tells apart two parts of one paper", () => {
    expect(
      taskKey({
        kind: DailyTaskKind.WRITING,
        targetId: PAPER,
        partId: WRITING_PART,
      }),
    ).not.toBe(
      taskKey({
        kind: DailyTaskKind.WRITING,
        targetId: PAPER,
        partId: SPEAKING_PART,
      }),
    );
  });
});
