import { describe, expect, it } from "vitest";

import type { SectionSitting } from "@englow3/api";
import { nextWrittenSection, sectionLock } from "@englow3/contracts";

const NOW = Date.parse("2026-12-09T10:00:00Z");
const LATER = "2026-12-09T11:00:00Z";
const EARLIER = "2026-12-09T09:00:00Z";
type Section = SectionSitting["sections"][number];

function sitting(
  statuses: Partial<Record<Section["type"], [Section["status"], string?]>>,
  mode: SectionSitting["mode"] = "FULL",
): SectionSitting {
  const types = ["LISTENING", "READING", "WRITING", "SPEAKING"] as const;
  return {
    mode,
    status: "IN_PROGRESS",
    deadlineAt: LATER,
    sections: types.map((type) => {
      const [status, expiresAt] = statuses[type] ?? ["NOT_STARTED"];
      return { type, status, expiresAt: expiresAt ?? null } as Section;
    }),
  } as SectionSitting;
}

describe("sectionLock", () => {
  it("opens Listening or Speaking first and nothing else", () => {
    const fresh = sitting({});
    expect(sectionLock(fresh, "LISTENING", NOW)).toBeNull();
    expect(sectionLock(fresh, "SPEAKING", NOW)).toBeNull();
    expect(sectionLock(fresh, "READING", NOW)).toBe("EARLIER_FIRST");
    expect(sectionLock(fresh, "WRITING", NOW)).toBe("EARLIER_FIRST");
  });

  it("allows no second clock", () => {
    const s = sitting({ SPEAKING: ["IN_PROGRESS", LATER] });
    expect(sectionLock(s, "LISTENING", NOW)).toBe("ANOTHER_RUNNING");
  });

  it("keeps Speaking out of the middle of the written skills", () => {
    const s = sitting({ LISTENING: ["SUBMITTED"] });
    expect(sectionLock(s, "SPEAKING", NOW)).toBe("SPEAKING_BETWEEN");
    expect(sectionLock(s, "READING", NOW)).toBeNull();
    const done = sitting({
      LISTENING: ["SUBMITTED"],
      READING: ["EXPIRED"],
      WRITING: ["IN_PROGRESS", EARLIER],
    });
    expect(sectionLock(done, "SPEAKING", NOW)).toBeNull();
  });

  it("locks every waiting section once the sitting is past its deadline or over", () => {
    const late = { ...sitting({}), deadlineAt: EARLIER };
    expect(sectionLock(late, "LISTENING", NOW)).toBe("CLOSED");
    const over = { ...sitting({}, "PRACTICE"), status: "EXPIRED" as const };
    expect(sectionLock(over, "LISTENING", NOW)).toBe("CLOSED");
  });

  it("never locks a practice", () => {
    expect(sectionLock(sitting({}, "PRACTICE"), "WRITING", NOW)).toBeNull();
  });
});

describe("nextWrittenSection", () => {
  it("chains Listening to Reading to Writing, and stops there", () => {
    const s = sitting({ LISTENING: ["SUBMITTED"] });
    expect(nextWrittenSection(s, "LISTENING")).toBe("READING");
    expect(nextWrittenSection(sitting({}), "WRITING")).toBeNull();
    expect(nextWrittenSection(sitting({}), "SPEAKING")).toBeNull();
    expect(nextWrittenSection(sitting({}, "PRACTICE"), "LISTENING")).toBeNull();
  });
});
