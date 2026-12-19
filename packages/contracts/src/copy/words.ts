/** One piece of interface copy in both languages the web shows. */
export type Words = { vi: string; en: string };

/** The Vietnamese side of a copy map, for a client that speaks only Vietnamese. */
export function inVietnamese<K extends string>(
  copy: Record<K, Words>,
): Record<K, string> {
  return Object.fromEntries(
    Object.entries<Words>(copy).map(([key, words]) => [key, words.vi]),
  ) as Record<K, string>;
}
