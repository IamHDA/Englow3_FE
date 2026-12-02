import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useRef, useState } from "react";
import type { QuizAnswer } from "./answerEncoding";

type Draft = { answers: Record<string, QuizAnswer>; locked: boolean };
const empty = (): Draft => ({ answers: {}, locked: false });
function valid(value: unknown): value is Draft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Draft;
  return (
    typeof draft.locked === "boolean" &&
    !!draft.answers &&
    typeof draft.answers === "object" &&
    !Array.isArray(draft.answers) &&
    Object.keys(draft.answers).length <= 500 &&
    Object.values(draft.answers).every(
      (a) =>
        typeof a === "string" ||
        (Array.isArray(a) && a.every((s) => typeof s === "string")) ||
        (!!a &&
          typeof a === "object" &&
          Object.values(a).every((s) => typeof s === "string")),
    )
  );
}

/** The timer's retry always uses the same locked answers, including after a restart. */
export function useQuizDraft(
  owner: string | null | undefined,
  attemptId: string,
) {
  const key = owner ? `englow3:quiz:${owner}:${attemptId}` : null;
  const [draft, setDraft] = useState<Draft>(empty);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const ready = key !== null && loadedKey === key;
  const [storageError, setStorageError] = useState(false);
  const current = useRef<Draft>(empty());
  const writes = useRef<Promise<unknown>>(Promise.resolve());
  const cleared = useRef(false);
  const currentKey = useRef(key);
  useEffect(() => {
    let active = true;
    currentKey.current = key;
    current.current = empty();
    cleared.current = false;
    if (!key) return;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!active) return;
        const parsed: unknown = raw ? JSON.parse(raw) : null;
        current.current = valid(parsed) ? parsed : empty();
        setDraft(current.current);
        setStorageError(false);
        setLoadedKey(key);
      })
      .catch(() => {
        if (active) {
          setDraft(empty());
          setLoadedKey(key);
          setStorageError(true);
        }
      });
    return () => {
      active = false;
    };
  }, [key]);
  const persist = useCallback(
    (next: Draft) => {
      current.current = next;
      setDraft(next);
      if (!key || cleared.current) return;
      writes.current = writes.current
        .catch(() => undefined)
        .then(() => AsyncStorage.setItem(key, JSON.stringify(next)))
        .then(
          () => {
            if (currentKey.current === key) setStorageError(false);
          },
          () => {
            if (currentKey.current === key) setStorageError(true);
          },
        );
    },
    [key],
  );
  const answer = useCallback(
    (id: string, value: QuizAnswer) => {
      if (
        !ready ||
        currentKey.current !== key ||
        current.current.locked ||
        cleared.current
      )
        return;
      persist({
        answers: { ...current.current.answers, [id]: value },
        locked: false,
      });
    },
    [persist, ready, key],
  );
  const lock = useCallback(() => {
    if (!ready || currentKey.current !== key || cleared.current) return {};
    if (!current.current.locked) persist({ ...current.current, locked: true });
    return current.current.answers;
  }, [persist, ready, key]);
  const clear = useCallback(async () => {
    cleared.current = true;
    await writes.current.catch(() => undefined);
    if (key) await AsyncStorage.removeItem(key);
  }, [key]);
  return {
    ...(ready ? draft : empty()),
    ready,
    storageError,
    answer,
    lock,
    clear,
  };
}
