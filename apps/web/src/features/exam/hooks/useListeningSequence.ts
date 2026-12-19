"use client";

import { serverNow } from "@englow3/api";
import { useEffect, useRef, useState } from "react";
import type { ListeningClip } from "../listeningSequence";

type AnswerPause = { clipId: string; nextId: string | null; expiresAt: string };

/** A sheet owns its sequence, so leaving it cancels pending playback. */
export function useListeningSequence(
  clips: ListeningClip[],
  autoPlayFirst: boolean,
) {
  const first = autoPlayFirst ? (clips[0]?.id ?? null) : null;
  const [autoClip, setAutoClip] = useState<string | null>(first);
  const [answerPause, setAnswerPause] = useState<AnswerPause | null>(null);
  const active = useRef<{
    id: string;
    phase: "playing" | "waiting" | "finished";
  } | null>(first ? { id: first, phase: "playing" } : null);

  function onClipStarted(id: string) {
    active.current = { id, phase: "playing" };
    setAnswerPause(null);
    setAutoClip(null);
  }

  function onClipEnded(id: string) {
    if (
      active.current &&
      (active.current.id !== id || active.current.phase !== "playing")
    )
      return;
    const index = clips.findIndex((clip) => clip.id === id);
    if (index < 0) return;
    const nextId = clips[index + 1]?.id ?? null;
    const wait = clips[index].answerPauseMs;
    if (wait > 0) {
      active.current = { id, phase: "waiting" };
      setAutoClip(null);
      setAnswerPause({
        clipId: id,
        nextId,
        expiresAt: new Date(serverNow() + wait).toISOString(),
      });
    } else {
      active.current = nextId
        ? { id: nextId, phase: "playing" }
        : { id, phase: "finished" };
      setAutoClip(nextId);
    }
  }

  useEffect(() => {
    if (!answerPause) return;
    const timer = setTimeout(
      () => {
        if (
          active.current?.id !== answerPause.clipId ||
          active.current.phase !== "waiting"
        )
          return;
        active.current = answerPause.nextId
          ? { id: answerPause.nextId, phase: "playing" }
          : { id: answerPause.clipId, phase: "finished" };
        setAutoClip(answerPause.nextId);
        setAnswerPause(null);
      },
      Math.max(0, Date.parse(answerPause.expiresAt) - serverNow()),
    );
    return () => clearTimeout(timer);
  }, [answerPause]);

  return { autoClip, answerPause, onClipStarted, onClipEnded };
}
