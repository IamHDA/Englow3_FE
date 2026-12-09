import {
  ApiError,
  serverNow,
  type ExamSectionType,
  type SectionSitting,
} from "@englow3/api";

type Section = SectionSitting["sections"][number];

/**
 * Why a section cannot open: the sitting is over or past its deadline
 * (ATTEMPT_NOT_OPEN, ATTEMPT_DEADLINE_PASSED), or, in a full sitting, it is not
 * its turn yet (SECTION_OUT_OF_ORDER).
 */
export type SectionLock =
  "CLOSED" | "ANOTHER_RUNNING" | "EARLIER_FIRST" | "SPEAKING_BETWEEN";

const running = (s: Section, now: number) =>
  s.status === "IN_PROGRESS" && Date.parse(s.expiresAt ?? "") > now;
const over = (s: Section, now: number) =>
  s.status !== "NOT_STARTED" && !running(s, now);

/**
 * A full sitting runs as IELTS does: one clock at a time, the written skills
 * in paper order back to back, and Speaking before or after them, never
 * between. `sitting.sections` is already in paper order. A practice is never locked.
 */
export function sectionLock(
  sitting: SectionSitting,
  type: ExamSectionType,
  now = serverNow(),
): SectionLock | null {
  const section = sitting.sections.find((s) => s.type === type);
  if (!section || section.status !== "NOT_STARTED") return null;
  if (
    sitting.status !== "IN_PROGRESS" ||
    (sitting.deadlineAt != null && Date.parse(sitting.deadlineAt) <= now)
  )
    return "CLOSED";
  if (sitting.mode === "PRACTICE") return null;
  if (sitting.sections.some((s) => s.type !== type && running(s, now)))
    return "ANOTHER_RUNNING";
  const written = sitting.sections.filter((s) => s.type !== "SPEAKING");
  if (type === "SPEAKING")
    return written.some((s) => s.status !== "NOT_STARTED") &&
      !written.every((s) => over(s, now))
      ? "SPEAKING_BETWEEN"
      : null;
  const earlier = written.slice(0, written.indexOf(section));
  return earlier.every((s) => over(s, now)) ? null : "EARLIER_FIRST";
}

/** The written skill that follows `type` back to back in a full sitting, if it is still waiting. */
export function nextWrittenSection(
  sitting: SectionSitting,
  type: ExamSectionType,
): ExamSectionType | null {
  if (sitting.mode === "PRACTICE" || type === "SPEAKING") return null;
  const written = sitting.sections.filter((s) => s.type !== "SPEAKING");
  const at = written.findIndex((s) => s.type === type);
  const next = at < 0 ? undefined : written[at + 1];
  return next?.status === "NOT_STARTED" ? next.type : null;
}

/** The refusals of a hand-in sent after the section or the sitting closed. */
const CLOSED_CODES = [
  "SECTION_TIME_UP",
  "SECTION_NOT_OPEN",
  "ATTEMPT_NOT_OPEN",
];

/** A hand-in refused because the section already closed: the server handed in its last saved draft itself. */
export function closedBeforeHandIn(failure: unknown): boolean {
  return failure instanceof ApiError && CLOSED_CODES.includes(failure.code);
}
