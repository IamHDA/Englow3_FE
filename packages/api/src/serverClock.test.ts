import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The offset is module state: a fresh copy per test.
let clock: typeof import("./serverClock");

const DEVICE = Date.parse("2026-01-01T10:00:00.000Z");
const header = (ms: number) => new Date(ms).toUTCString();

beforeEach(async () => {
  vi.resetModules();
  vi.useFakeTimers({ now: DEVICE });
  clock = await import("./serverClock");
});

afterEach(() => {
  vi.useRealTimers();
});

describe("serverNow", () => {
  it("is the device clock until a Date header is read", () => {
    clock.noteServerDate(null, DEVICE, DEVICE);
    clock.noteServerDate("not a date", DEVICE, DEVICE);

    expect(clock.serverNow()).toBe(DEVICE);
  });

  it("follows a server clock that is ahead, counting from the middle of the round trip", () => {
    // Sent at DEVICE, back 200ms later; the server said DEVICE + 2 minutes.
    clock.noteServerDate(header(DEVICE + 120_000), DEVICE, DEVICE + 200);

    // +500 for the second the header rounds away, -100 for half the trip.
    expect(clock.serverNow()).toBe(DEVICE + 120_400);
  });

  it("follows a server clock that is behind", () => {
    clock.noteServerDate(header(DEVICE - 120_000), DEVICE, DEVICE);

    expect(clock.serverNow()).toBe(DEVICE - 119_500);
  });

  it("is not moved by one odd reading", () => {
    for (let i = 0; i < 4; i++)
      clock.noteServerDate(header(DEVICE + 60_000), DEVICE, DEVICE);
    clock.noteServerDate(header(DEVICE - 3_600_000), DEVICE, DEVICE);

    expect(clock.serverNow()).toBe(DEVICE + 60_500);
  });

  it("moves to a new offset once most recent readings agree", () => {
    for (let i = 0; i < 5; i++)
      clock.noteServerDate(header(DEVICE + 60_000), DEVICE, DEVICE);
    for (let i = 0; i < 3; i++)
      clock.noteServerDate(header(DEVICE), DEVICE, DEVICE);

    expect(clock.serverNow()).toBe(DEVICE + 500);
  });
});
