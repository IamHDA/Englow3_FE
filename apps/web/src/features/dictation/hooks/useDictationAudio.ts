"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

function isAbortError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "AbortError"
  );
}

interface UseDictationAudioOptions {
  /**
   * Bản ghi, ký sẵn và ngắn hạn. Trước đây hook này đọc transcript bằng speech
   * synthesis - nghĩa là trình duyệt phải có sẵn đáp án để nói ra nó. Giờ nó
   * phát đúng file, nên đáp án không còn cần tới phía client.
   */
  audioUrl: string | null;
  durationSeconds?: number;
  /**
   * Câu này nằm ở đoạn nào trong file, với bài cắt từ một bản ghi dài.
   *
   * Null cả hai nghĩa là file chính là câu này - đúng như mọi bài có một clip
   * mỗi dòng vẫn vậy. Nên bài cũ không đổi gì, và bài nhập từ shadowing batch
   * phát đúng đoạn của nó thay vì cả đoạn văn.
   */
  audioStartMs?: number | null;
  audioEndMs?: number | null;
}

interface FailedAudio {
  url: string | null;
  startMs: number | null;
  endMs: number | null;
}

export function useDictationAudio({
  audioUrl,
  durationSeconds = 5,
  audioStartMs = null,
  audioEndMs = null,
}: UseDictationAudioOptions) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [replayCount, setReplayCount] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [failedAudio, setFailedAudio] = useState<FailedAudio | null>(null);
  const error =
    failedAudio?.url === audioUrl &&
    failedAudio.startMs === audioStartMs &&
    failedAudio.endMs === audioEndMs;

  /** Cửa sổ của câu, tính bằng giây. Chỉ có khi cả hai mốc cùng có. */
  const window_ = useMemo(() => {
    if (
      audioStartMs == null ||
      audioEndMs == null ||
      audioEndMs <= audioStartMs
    ) {
      return null;
    }
    return { start: audioStartMs / 1000, end: audioEndMs / 1000 };
  }, [audioStartMs, audioEndMs]);

  // Độ dài người nghe thực sự nghe. Với một câu cắt ra từ đoạn văn, đó là độ
  // dài của câu chứ không phải của cả bản ghi - hiện cả bản ghi thì thanh tiến
  // trình gần như đứng yên suốt.
  const duration = window_ ? window_.end - window_.start : durationSeconds;
  const durationRef = useRef(duration);
  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  const stopAudio = useCallback(() => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
    setCurrentTime(0);
  }, []);

  const pauseAudio = useCallback(() => {
    const element = audioRef.current;
    if (element) {
      element.pause();
      const offset = element.currentTime - (window_?.start ?? 0);
      setCurrentTime(Math.min(durationRef.current, Math.max(0, offset)));
    }
    setIsPlaying(false);
  }, [window_]);

  const playFrom = useCallback(
    (offsetSeconds: number) => {
      if (typeof window === "undefined") return;

      stopAudio();
      setIsPlaying(true);
      setCurrentTime(offsetSeconds);

      setFailedAudio(null);
      if (!audioUrl) {
        setIsPlaying(false);
        setFailedAudio({
          url: audioUrl,
          startMs: audioStartMs,
          endMs: audioEndMs,
        });
        return;
      }

      const element = new Audio(audioUrl);
      element.playbackRate = playbackSpeed;
      element.currentTime = (window_?.start ?? 0) + offsetSeconds;

      // Thời gian lấy từ chính phần tử audio, không phải từ đồng hồ. Đồng hồ
      // trôi khỏi âm thanh ngay khi file tải chậm hoặc trình duyệt đổi tốc độ,
      // và với một cửa sổ thì nó còn phải biết dừng ở đâu.
      element.ontimeupdate = () => {
        if (audioRef.current !== element) return;
        const played = element.currentTime - (window_?.start ?? 0);
        if (window_ && element.currentTime >= window_.end) {
          element.pause();
          setCurrentTime(durationRef.current);
          setIsPlaying(false);
          return;
        }
        setCurrentTime(Math.max(0, played));
      };

      element.onended = () => {
        if (audioRef.current !== element) return;
        setCurrentTime(durationRef.current);
        setIsPlaying(false);
      };

      element.onerror = () => {
        if (audioRef.current !== element) return;
        setFailedAudio({
          url: audioUrl,
          startMs: audioStartMs,
          endMs: audioEndMs,
        });
        setIsPlaying(false);
      };

      audioRef.current = element;
      void element.play().catch((playError: unknown) => {
        if (audioRef.current !== element || isAbortError(playError)) return;
        setFailedAudio({
          url: audioUrl,
          startMs: audioStartMs,
          endMs: audioEndMs,
        });
        // Trình duyệt chặn phát tự động: giữ nguyên trạng thái dừng thay vì
        // hiện thanh tiến trình chạy trong im lặng.
        setIsPlaying(false);
      });
    },
    [audioEndMs, audioStartMs, audioUrl, playbackSpeed, stopAudio, window_],
  );

  const playAudio = useCallback(() => playFrom(0), [playFrom]);

  const resumeAudio = useCallback(() => {
    const element = audioRef.current;
    if (!element) {
      playFrom(0);
      return;
    }
    const offset = element.currentTime - (window_?.start ?? 0);
    if (offset >= durationRef.current) {
      playFrom(0);
      return;
    }

    setFailedAudio(null);
    setIsPlaying(true);
    void element.play().catch((playError: unknown) => {
      if (audioRef.current !== element || isAbortError(playError)) return;
      setFailedAudio({
        url: audioUrl,
        startMs: audioStartMs,
        endMs: audioEndMs,
      });
      setIsPlaying(false);
    });
  }, [audioEndMs, audioStartMs, audioUrl, playFrom, window_]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseAudio();
    } else {
      resumeAudio();
    }
  }, [isPlaying, pauseAudio, resumeAudio]);

  const replay = useCallback(() => {
    setReplayCount((prev) => prev + 1);
    playAudio();
  }, [playAudio]);

  const resetReplayCount = useCallback(() => setReplayCount(0), []);

  /**
   * Tua thật, không chỉ đổi con số.
   *
   * Trước đây hai nút này chỉ dịch giá trị hiển thị, nên người học bấm "lùi 5
   * giây" và nghe tiếp đúng chỗ cũ trong khi đồng hồ nhảy lùi.
   */
  const seekBy = useCallback(
    (deltaSeconds: number) => {
      const next = Math.min(
        durationRef.current,
        Math.max(0, currentTime + deltaSeconds),
      );
      if (audioRef.current) {
        audioRef.current.currentTime = (window_?.start ?? 0) + next;
        setCurrentTime(next);
        if (window_ && next === durationRef.current) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
        return;
      }
      playFrom(next);
    },
    [currentTime, playFrom, window_],
  );

  const back5 = useCallback(() => seekBy(-5), [seekBy]);
  const forward5 = useCallback(() => seekBy(5), [seekBy]);

  const changeSpeed = useCallback((speed: number) => {
    setPlaybackSpeed(speed);
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio, audioUrl, audioStartMs, audioEndMs]);

  return {
    error,
    isPlaying,
    currentTime,
    duration,
    playbackSpeed,
    replayCount,
    togglePlay,
    replay,
    resetReplayCount,
    back5,
    forward5,
    changeSpeed,
    stopAudio,
  };
}
