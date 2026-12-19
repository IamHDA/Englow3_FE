"use client";

import { nextAudioSource, type HeldAudioSource } from "@englow3/contracts";
import { useEffect, useRef } from "react";

type StableAudioProps = {
  /** The recording's link; a re-signed link to the same recording does not interrupt playback. */
  src: string | null;
  label: string;
};

/**
 * Plays a recording whose link the backend signs again on every read. An `<audio>`
 * restarts when its `src` changes, so the element's source is set by hand, and only
 * when the recording changed or the link it holds is about to expire and nothing is
 * playing (see `nextAudioSource`).
 */
export function StableAudio({ src, label }: StableAudioProps) {
  const element = useRef<HTMLAudioElement>(null);
  const held = useRef<HeldAudioSource | null>(null);
  useEffect(() => {
    const audio = element.current;
    if (!audio) return;
    held.current = nextAudioSource(
      held.current,
      src,
      Date.now(),
      !audio.paused && !audio.ended,
    );
    if (!held.current) audio.removeAttribute("src");
    else if (audio.getAttribute("src") !== held.current.url)
      audio.src = held.current.url;
  }, [src]);
  return <audio ref={element} controls aria-label={label} />;
}
