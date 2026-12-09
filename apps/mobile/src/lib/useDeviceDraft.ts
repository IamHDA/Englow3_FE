import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useRef, useState } from "react";

const PREFIX = "englow3:draft:";
const MAX_AGE = 24 * 60 * 60 * 1000;
const WRITE_DELAY_MS = 400;

type Stored<T> = { baseline: string; at: number; value: T };

/**
 * A form's unsaved edits kept on the phone, so an app the system closes in
 * the background does not lose them. As the web's useRecoverableForm: a draft
 * is offered back only for the same owner, the same starting point (an edit
 * on the server since then discards it) and within a day.
 */
export function useDeviceDraft<T>(
  owner: string | null | undefined,
  identity: string,
  initial: T,
  validate: (value: unknown) => boolean,
) {
  const key = owner ? `${PREFIX}${owner}:${identity}` : null;
  const [baseline] = useState(() => JSON.stringify(initial));
  const [value, setValue] = useState(initial);
  const [restored, setRestored] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [ready, setReady] = useState(key === null);
  const saved = useRef(false);
  const writes = useRef<Promise<unknown>>(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef({ key, baseline, value, ready: false, dirty: false });
  const validateRef = useRef(validate);
  useEffect(() => {
    validateRef.current = validate;
  });

  const dirty = JSON.stringify(value) !== baseline;
  useEffect(() => {
    latest.current = { key, baseline, value, ready, dirty };
  }, [key, baseline, value, ready, dirty]);

  const persist = useCallback(
    (snapshot: typeof latest.current, report = true) => {
      if (!snapshot.key || !snapshot.ready) return;
      const destination = snapshot.key;
      writes.current = writes.current
        .catch(() => undefined)
        .then(() =>
          snapshot.dirty
            ? AsyncStorage.setItem(
                destination,
                JSON.stringify({
                  baseline: snapshot.baseline,
                  at: Date.now(),
                  value: snapshot.value,
                }),
              )
            : AsyncStorage.removeItem(destination),
        );
      if (report)
        void writes.current.then(
          () => setStorageError(false),
          () => setStorageError(true),
        );
      else void writes.current.catch(() => undefined);
    },
    [],
  );

  useEffect(() => {
    if (!key) return;
    let active = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!active) return;
        if (raw) {
          const draft = JSON.parse(raw) as Stored<T>;
          if (
            draft.baseline === baseline &&
            typeof draft.at === "number" &&
            draft.at <= Date.now() &&
            Date.now() - draft.at < MAX_AGE &&
            validateRef.current(draft.value)
          ) {
            setValue(draft.value);
            setRestored(true);
          } else void AsyncStorage.removeItem(key);
        }
        setReady(true);
      })
      .catch(() => {
        if (!active) return;
        setStorageError(true);
        setReady(true);
      });
    return () => {
      active = false;
    };
  }, [key, baseline]);

  useEffect(() => {
    if (!ready || !key || saved.current) return;
    timer.current = setTimeout(() => persist(latest.current), WRITE_DELAY_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [ready, key, dirty, value, baseline, persist]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      // Back/close before the debounce must still preserve the learner's latest edits.
      if (!saved.current) persist(latest.current, false);
    },
    [persist],
  );

  /** The server has the edits now; stop keeping them on the phone. */
  const markSaved = useCallback(() => {
    saved.current = true;
    if (timer.current) clearTimeout(timer.current);
    if (key) {
      // A slow older write must finish before removal, or it can resurrect a saved draft.
      writes.current = writes.current
        .catch(() => undefined)
        .then(() => AsyncStorage.removeItem(key));
      void writes.current.catch(() => undefined);
    }
  }, [key]);

  /** Drops the restored edits and goes back to what the server has. */
  const discard = useCallback(() => {
    setValue(JSON.parse(baseline) as T);
    setRestored(false);
    if (timer.current) clearTimeout(timer.current);
    latest.current = {
      ...latest.current,
      value: JSON.parse(baseline) as T,
      dirty: false,
    };
    if (key) {
      writes.current = writes.current
        .catch(() => undefined)
        .then(() => AsyncStorage.removeItem(key));
      void writes.current.catch(() => undefined);
    }
  }, [key, baseline]);

  return {
    value,
    setValue,
    dirty,
    restored,
    storageError,
    ready,
    markSaved,
    discard,
  };
}
