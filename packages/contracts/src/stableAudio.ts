/**
 * A recording's `audioUrl` is a 10-minute presigned link the backend signs again on
 * every read, and the section screens read every 10 seconds. A player that follows
 * each new link restarts the clip, so the screen keeps the link it first got and
 * only takes a new one when it must.
 */
export type HeldAudioSource = { url: string; since: number };

/** Re-signed links last 10 minutes; ask for a fresh one well before the held one lapses. */
export const AUDIO_URL_REFRESH_AFTER_MS = 8 * 60 * 1000;

/** The same recording, whatever signature the link carries. */
const identity = (url: string) => url.split(/[?#]/)[0];

/**
 * The source to play, given the one held and the link the latest read returned.
 * A different recording replaces it at once. The same recording keeps its link
 * while it is young or playing, and takes the fresh link once the held one is old
 * and nothing is playing.
 */
export function nextAudioSource(
  held: HeldAudioSource | null,
  incoming: string | null | undefined,
  now: number,
  playing: boolean,
): HeldAudioSource | null {
  if (!incoming) return null;
  if (!held || identity(held.url) !== identity(incoming))
    return { url: incoming, since: now };
  if (held.url === incoming) return held;
  return !playing && now - held.since >= AUDIO_URL_REFRESH_AFTER_MS
    ? { url: incoming, since: now }
    : held;
}
