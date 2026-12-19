/** How many recent readings the offset is the median of: one odd answer (a cached response, a slow hop) cannot move it. */
const SAMPLES = 5;

const samples: number[] = [];
let offset = 0;

/**
 * Now by the server's clock, in epoch milliseconds: the device clock corrected
 * by the offset read from the `Date` header of API answers. Use it wherever a
 * server time (an exam's `expiresAt`) is compared with now - a device clock a
 * few minutes off otherwise gives the learner time the server has already
 * taken away, or takes away time it has not. Until an answer carries a
 * readable `Date` header it is plain `Date.now()`.
 */
export function serverNow(): number {
  return Date.now() + offset;
}

/**
 * Takes one reading from an answer's `Date` header, given when the request was
 * sent and the answer came back (device milliseconds). A missing or unreadable
 * header is ignored.
 */
export function noteServerDate(
  date: string | null,
  sentAt: number,
  receivedAt: number,
): void {
  const serverMs = date ? Date.parse(date) : NaN;
  if (Number.isNaN(serverMs)) return;
  // The header is in whole seconds, cut down: the server read its clock
  // somewhere in the second after it, most likely midway through the round trip.
  samples.push(serverMs + 500 - (sentAt + receivedAt) / 2);
  if (samples.length > SAMPLES) samples.shift();
  offset =
    [...samples].sort((a, b) => a - b)[Math.floor(samples.length / 2)] ?? 0;
}
