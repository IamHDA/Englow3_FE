"use client";

import React, { useEffect, useRef } from "react";

import { OnceOnlyAudio } from "./OnceOnlyAudio";

export interface StimulusAudioProps {
  src: string;
  /** Stable id of the clip: the signed URL changes on every load. */
  audioId: string;
  label: string;
  /**
   * A real test: each clip is heard once, with no controls. Its attempt id is
   * where what was heard is remembered. Left out, it is practice: an ordinary
   * player.
   */
  onceForAttempt?: string;
  autoPlay: boolean;
  onEnded: () => void;
  onPlay?: () => void;
  preload?: "none" | "auto";
}

/** The audio of a part or a question set, in a real test or in practice. */
export function StimulusAudio({
  src,
  audioId,
  label,
  onceForAttempt,
  autoPlay,
  onEnded,
  onPlay,
  preload = "none",
}: StimulusAudioProps) {
  if (onceForAttempt) {
    return (
      <OnceOnlyAudio
        key={audioId}
        src={src}
        audioId={audioId}
        attemptId={onceForAttempt}
        label={label}
        autoPlay={autoPlay}
        onEnded={onEnded}
        onPlay={onPlay}
        preload={preload}
      />
    );
  }
  return (
    <PracticeAudio
      key={audioId}
      src={src}
      label={label}
      autoPlay={autoPlay}
      onEnded={onEnded}
      onPlay={onPlay}
      preload={preload}
    />
  );
}

/**
 * Practice: the browser's own player, with every control. Asked to start, it
 * starts; a browser that blocks it leaves the player waiting for a click.
 */
function PracticeAudio({
  src,
  label,
  autoPlay,
  onEnded,
  onPlay,
  preload,
}: Pick<
  StimulusAudioProps,
  "src" | "label" | "autoPlay" | "onEnded" | "onPlay" | "preload"
>) {
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (autoPlay) void audio.current?.play().catch(() => undefined);
  }, [autoPlay]);

  return (
    <audio
      ref={audio}
      controls
      preload={preload}
      src={src}
      aria-label={label}
      onEnded={onEnded}
      onPlay={onPlay}
      style={{ width: "100%" }}
    />
  );
}
