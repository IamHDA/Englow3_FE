"use client";

import {
  Alert,
  Badge,
  Button,
  Group,
  Paper,
  Stack,
  Title,
} from "@mantine/core";
import { dictationMutations, dictationQueries } from "@englow3/api";
import { requestErrorWords } from "@englow3/contracts";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { api } from "@/lib/api/client";
import { DictationPracticeSkeleton } from "../../blocks/DictationPracticeSkeleton";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAuth } from "@/features/auth";
import { useDictationAudio } from "../../../hooks/useDictationAudio";
import { useDictationPractice } from "../../../hooks/useDictationPractice";
import { DictationAudioPlayer } from "../../blocks/DictationAudioPlayer";
import { DictationInputArea } from "../../blocks/DictationInputArea";
import { DictationSessionSummary } from "../../blocks/DictationSessionSummary";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";

interface DictationPracticeViewProps {
  lessonId: string;
}

/**
 * Bài rỗng để hook luôn nhận đủ tham số trong lúc chờ dữ liệu. Không bao giờ
 * render ra - các nhánh loading và lỗi ở dưới chặn trước.
 */
const EMPTY_LESSON = {
  id: "",
  slug: "",
  title: "",
  topic: "",
  targetLevel: null,
  sentenceCount: 0,
  completedSentenceCount: 0,
  totalDurationSeconds: 0,
  lastPractisedAt: null,
  publishedAt: null,
};

export function DictationPracticeView({
  lessonId,
}: DictationPracticeViewProps) {
  const { session } = useAuth();
  const { isVi, t } = useLanguage();

  const {
    data,
    isFetching: loading,
    error,
    refetch,
  } = useQuery(dictationQueries.lesson(api, lessonId));
  const { mutateAsync: submitDictation } = useMutation(
    dictationMutations.submit(api),
  );

  const lesson = data?.lesson;
  const sentences = useMemo(() => data?.sentences ?? [], [data]);

  /**
   * Ghi một lần trả lời lên server. Câu đã được chấm ngay trên trình duyệt;
   * đây chỉ là việc lưu, và server chấm lại từ transcript của nó rồi mới ghi.
   */
  // Lỗi của lần ghi gần nhất, để lời báo chỉ nhắc kiểm tra kết nối khi máy chủ không trả lời.
  const [saveFailure, setSaveFailure] = useState<{ failure: unknown } | null>(
    null,
  );
  const recordAttempt = useCallback(
    async (sentenceId: string, typed: string, submissionId: string) => {
      const submission = await submitDictation({
        sentenceId,
        response: typed,
        submissionId,
      }).catch((failure: unknown) => {
        setSaveFailure({ failure });
        return null;
      });
      if (submission) setSaveFailure(null);
      return Boolean(submission);
    },
    [submitDictation],
  );

  const practice = useDictationPractice(
    lesson ?? EMPTY_LESSON,
    sentences,
    recordAttempt,
    session?.userId,
  );
  const audio = useDictationAudio({
    audioUrl: practice.currentSentence?.audioUrl ?? null,
    durationSeconds: practice.currentSentence
      ? practice.currentSentence.audioDurationSeconds
      : 5,
    audioStartMs: practice.currentSentence?.audioStartMs,
    audioEndMs: practice.currentSentence?.audioEndMs,
  });
  const resetAudioReplayCount = audio.resetReplayCount;
  const restartSession = practice.restartPractice;
  const addReplayCount = practice.addReplayCount;
  const replayIdentity = String(session?.userId ?? "") + ":" + lessonId;
  const lastAudioReplayCount = useRef({
    identity: replayIdentity,
    count: audio.replayCount,
  });
  const restartPractice = useCallback(() => {
    resetAudioReplayCount();
    lastAudioReplayCount.current = { identity: replayIdentity, count: 0 };
    restartSession();
  }, [replayIdentity, resetAudioReplayCount, restartSession]);

  const unsavedWords = requestErrorWords(
    saveFailure?.failure,
    {},
    {
      vi: "Kết quả vẫn hiện bình thường nhưng chưa được ghi vào lịch sử. Kiểm tra kết nối rồi thử lại.",
      en: "Your results are shown as usual but are not in your history yet. Check your connection and try again.",
    },
  );

  const saveStatus = practice.unsavedCount > 0 && (
    <Alert
      color={practice.failedCount > 0 ? "yellow" : "blue"}
      title={
        practice.failedCount > 0
          ? isVi
            ? "Chưa lưu được một số câu"
            : "Some answers are not saved"
          : isVi
            ? "Đang lưu câu trả lời"
            : "Saving answers"
      }
    >
      {practice.isSaving
        ? isVi
          ? "Đang ghi kết quả luyện tập vào lịch sử."
          : "Your practice results are being recorded in your history."
        : isVi
          ? unsavedWords.vi
          : unsavedWords.en}
      {practice.failedCount > 0 && (
        <Button
          variant="subtle"
          size="compact-sm"
          onClick={practice.retrySaving}
        >
          {isVi ? "Lưu lại" : "Save again"}
        </Button>
      )}
    </Alert>
  );

  useEffect(() => {
    const previous = lastAudioReplayCount.current;
    if (previous.identity === replayIdentity) {
      const replayDelta = audio.replayCount - previous.count;
      if (replayDelta > 0) addReplayCount(replayDelta);
    }
    lastAudioReplayCount.current = {
      identity: replayIdentity,
      count: audio.replayCount,
    };
  }, [addReplayCount, audio.replayCount, replayIdentity]);

  const draftStatus = practice.draftStorageFailed && (
    <Alert
      color="yellow"
      role="alert"
      title={isVi ? "Chưa lưu được bản nháp" : "Draft not saved"}
    >
      {isVi
        ? "Trình duyệt không thể lưu bản nháp phiên này. Hãy giữ trang đang mở để không mất câu trả lời."
        : "This browser could not save a resume copy. Keep this page open to retain your answers."}
    </Alert>
  );

  if (loading && lesson === undefined) {
    return <DictationPracticeSkeleton />;
  }

  if (error || lesson === undefined) {
    return (
      <Page>
        <LoadErrorState
          error={error}
          thing={{ vi: "bài nghe", en: "lesson" }}
          back={{
            href: "/study/dictation",
            label: t.dictation.backToLessonsButton,
          }}
          onRetry={() => void refetch()}
        />
      </Page>
    );
  }

  if (practice.isCompleted) {
    return (
      <Page>
        <Stack gap="lg">
          {draftStatus}
          {saveStatus}
          <DictationSessionSummary
            summary={practice.summaryData}
            onRestart={restartPractice}
            onReviewMistakes={practice.startMistakeReview}
          />
        </Stack>
      </Page>
    );
  }

  if (sentences.length === 0) {
    return (
      <Page>
        <Alert color="blue">
          {isVi
            ? "Bài nghe này chưa có câu luyện tập. Vui lòng chọn bài khác."
            : "This lesson has no practice sentences yet. Please choose another lesson."}
          <Button component={Link} href="/study/dictation" variant="subtle">
            {isVi ? "Về thư viện" : "Back to lessons"}
          </Button>
        </Alert>
      </Page>
    );
  }

  return (
    <Page>
      <Stack gap="lg">
        {draftStatus}
        {saveStatus}
        {audio.error && (
          <Alert color="red" role="alert">
            {isVi
              ? "Không phát được âm thanh. Thử phát lại hoặc tải lại bài nghe."
              : "Audio is unavailable. Try playing again or reload the lesson."}
          </Alert>
        )}
        {/* Top Header Navigation Bar */}
        <Paper radius="md" p="md" withBorder bg="white">
          <Group justify="space-between" align="center" wrap="wrap">
            <Group gap="sm">
              <Button
                component={Link}
                href="/study/dictation"
                variant="subtle"
                color="navy"
                size="xs"
                radius="md"
                leftSection={<ArrowLeft size={14} />}
              >
                {t.dictation.backToLibraryButton}
              </Button>

              <Title order={2} size="h5" fw={700} c="ink.9">
                {lesson.title}
              </Title>
            </Group>

            <Group gap="xs">
              <Badge size="sm" variant="light" color="navy">
                {lesson.targetLevel ?? ""}
              </Badge>
              <Badge size="sm" variant="filled" color="orange">
                {t.dictation.queuePositionLabel
                  .replace("{current}", String(practice.currentIndex + 1))
                  .replace("{total}", String(practice.totalSentences))}
              </Badge>
            </Group>
          </Group>
        </Paper>

        {/* Waveform Audio Player */}
        <DictationAudioPlayer
          isPlaying={audio.isPlaying}
          currentTime={audio.currentTime}
          duration={audio.duration}
          playbackSpeed={audio.playbackSpeed}
          replayCount={audio.replayCount}
          onTogglePlay={() => {
            practice.startSession();
            audio.togglePlay();
          }}
          onReplay={() => {
            practice.startSession();
            audio.replay();
          }}
          onBack5={() => {
            practice.startSession();
            audio.back5();
          }}
          onForward5={() => {
            practice.startSession();
            audio.forward5();
          }}
          onChangeSpeed={audio.changeSpeed}
        />

        {/* Typing Input Area */}
        <DictationInputArea
          value={practice.typedText}
          onChange={practice.handleType}
          onSubmit={practice.submitOrAdvance}
          onSkip={practice.skipSentence}
          checked={practice.isChecked}
          feedback={practice.progressiveFeedback}
          disabled={practice.isAdvancing}
          focusKey={practice.currentIndex}
        />
      </Stack>
    </Page>
  );
}
