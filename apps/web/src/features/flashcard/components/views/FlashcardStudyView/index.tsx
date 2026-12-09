"use client";

import { flashcardMutations, flashcardQueries } from "@englow3/api";
import { requestErrorWords } from "@englow3/contracts";
import {
  Alert,
  Box,
  Button,
  Group,
  Progress,
  Stack,
  Text,
} from "@mantine/core";
import { IconArrowLeft, IconClock } from "@tabler/icons-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { useFlashcardStudy } from "../../../hooks/useFlashcardStudy";
import { api } from "@/lib/api/client";
import { FlashcardStudySkeleton } from "../../blocks/FlashcardStudySkeleton";
import { Flashcard3DCard } from "../../blocks/Flashcard3DCard";
import { FlashcardSessionSummary } from "../../blocks/FlashcardSessionSummary";
import { FlashcardStudyControls } from "../../blocks/FlashcardStudyControls";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";

interface FlashcardStudyViewProps {
  setId: string;
}

export function FlashcardStudyView({ setId }: FlashcardStudyViewProps) {
  const { isVi, t } = useLanguage();

  // Hàng chờ do backend xếp: thẻ tới hạn trước, thẻ chưa gặp sau. Chỉ lấy một
  // lần cho cả phiên - lấy lại giữa chừng sẽ xáo thứ tự dưới chân người học.
  // Read afresh on each visit (nothing is kept once the session is left, as
  // `network-only` did) and then never on its own: only `startNextSession` asks again.
  const {
    data: queueData,
    isFetching: queueLoading,
    error: queueError,
    refetch: refetchQueue,
  } = useQuery({
    ...flashcardQueries.studyQueue(api, { setId }),
    gcTime: 0,
    staleTime: Infinity,
  });
  // Read once and kept, as a cache-first query was.
  const { data: set } = useQuery({
    ...flashcardQueries.setSummary(api, setId),
    staleTime: Infinity,
  });
  const { mutateAsync: rateFlashcard } = useMutation(
    flashcardMutations.rate(api),
  );
  const [isStartingNextSession, setIsStartingNextSession] = useState(false);
  const [startNextSessionError, setStartNextSessionError] = useState(false);
  const startingNextSessionRef = useRef(false);

  const cards = queueData ?? [];

  const {
    currentIndex,
    totalCards,
    currentCard,
    isFlipped,
    progressPercent,
    studyDurationFormatted,
    isCompleted,
    summaryData,
    flipCard,
    speakCard,
    pronunciationMode,
    rateCard,
    restartStudy,
    saving,
    saveError,
    lastSavedSchedule,
  } = useFlashcardStudy({
    cards,
    setName: set?.name ?? "",
    onRate: (flashcardId, rating, timeSpentSeconds) =>
      rateFlashcard({ flashcardId, rating, timeSpentSeconds }),
  });

  const saveWords = requestErrorWords(
    saveError?.failure,
    {},
    {
      vi: "Chưa lưu được đánh giá. Thẻ vẫn được giữ lại; kiểm tra kết nối rồi chọn đánh giá để thử lại.",
      en: "Your rating could not be saved. This card is still here; check your connection and rate it again.",
    },
  );

  const pronunciationMessage =
    pronunciationMode === "recorded"
      ? t.flashcard.recordedAudioLabel
      : pronunciationMode === "synthesized"
        ? t.flashcard.synthesizedAudioLabel
        : pronunciationMode === "unavailable"
          ? t.flashcard.unavailableAudioLabel
          : null;
  const lastSavedScheduleMessage = lastSavedSchedule
    ? t.flashcard.lastSavedScheduleLabel
        .replace("{word}", lastSavedSchedule.cardLemma)
        .replace(
          "{date}",
          new Date(lastSavedSchedule.dueAt).toLocaleString(
            isVi ? "vi-VN" : "en-GB",
            { dateStyle: "medium", timeStyle: "short" },
          ),
        )
    : null;

  // Phiên mới thì xin hàng chờ mới. Chạy lại danh sách cũ là chấm lại đúng những
  // thẻ vừa chấm xong, chưa tới hạn - backend không tính đó là ôn tập, và người
  // học chỉ thấy lại thứ vừa xem. Lấy lại thất bại thì vẫn ở màn tổng kết để thử lại.
  const startNextSession = async () => {
    if (startingNextSessionRef.current) return;
    startingNextSessionRef.current = true;
    setIsStartingNextSession(true);
    setStartNextSessionError(false);
    try {
      const result = await refetchQueue();
      if (result.error || !result.data) {
        throw result.error ?? new Error("Review queue was not returned");
      }
      restartStudy();
    } catch {
      setStartNextSessionError(true);
    } finally {
      startingNextSessionRef.current = false;
      setIsStartingNextSession(false);
    }
  };

  if (!isCompleted && queueLoading && cards.length === 0) {
    return <FlashcardStudySkeleton />;
  }

  if (!isCompleted && queueError && cards.length === 0) {
    return (
      <Page>
        <LoadErrorState
          error={queueError}
          thing={{ vi: "bộ thẻ", en: "deck" }}
          back={{
            href: "/study/flashcards",
            label: t.flashcard.backToDecksButton,
          }}
          onRetry={() => void refetchQueue()}
        />
      </Page>
    );
  }

  if (isCompleted) {
    return (
      <Page>
        <FlashcardSessionSummary
          summary={summaryData}
          onRestart={startNextSession}
          isRestarting={isStartingNextSession}
          restartError={startNextSessionError}
        />
      </Page>
    );
  }

  // Nothing due and nothing new: say so, rather than the blank page this
  // used to be.
  if (!currentCard) {
    return (
      <Page>
        <Stack align="center" gap="md" py={60}>
          <Text size="lg" fw={700} c="navy.9" ta="center">
            {t.flashcard.nothingToReviewTitle}
          </Text>
          <Text size="sm" c="ink.6" ta="center" maw={420}>
            {t.flashcard.nothingToReviewDescription}
          </Text>
          <Button
            component={Link}
            href={`/study/flashcards/${setId}`}
            variant="default"
            leftSection={<IconArrowLeft size={16} />}
          >
            {t.flashcard.backToDeckButton}
          </Button>
        </Stack>
      </Page>
    );
  }

  return (
    <Page>
      <Stack gap="xl">
        {/* Top Navigation & Status Bar */}
        <Group justify="space-between" align="center">
          <Button
            component={Link}
            href={`/study/flashcards/${setId}`}
            variant="subtle"
            color="gray"
            size="sm"
            leftSection={<IconArrowLeft size={16} />}
          >
            {t.flashcard.exitSessionButton}
          </Button>

          <Stack gap={2} align="center">
            <Text fw={700} fz="sm" c="dark.9">
              {set?.name ?? ""}
            </Text>
            <Text fz="xs" c="dimmed">
              {t.flashcard.cardPositionLabel
                .replace("{current}", String(currentIndex + 1))
                .replace("{total}", String(totalCards))}
            </Text>
          </Stack>

          <Group gap="xs">
            <IconClock size={16} color="var(--mantine-color-dimmed)" />
            <Text fz="xs" fw={600} c="dimmed">
              {studyDurationFormatted}
            </Text>
          </Group>
        </Group>

        {/* Progress Bar */}
        <Box>
          <Progress
            aria-label={isVi ? "Tiến độ phiên học" : "Session progress"}
            value={progressPercent}
            color="indigo"
            size="sm"
            radius="xl"
            animated
          />
        </Box>

        {/* 3D Flashcard */}
        <Flashcard3DCard
          key={currentCard.id}
          card={currentCard}
          isFlipped={isFlipped}
          onFlip={flipCard}
          onSpeak={speakCard}
        />

        {/* Study SRS Controls */}
        {saveError && (
          <Alert color="red" role="alert">
            {isVi ? saveWords.vi : saveWords.en}
          </Alert>
        )}
        {saving && (
          <Text role="status" ta="center">
            {isVi ? "Đang lưu đánh giá…" : "Saving rating…"}
          </Text>
        )}
        {pronunciationMessage && (
          <Text role="status" ta="center" fz="xs" c="dimmed">
            {pronunciationMessage}
          </Text>
        )}
        {lastSavedScheduleMessage && (
          <Text role="status" ta="center" fz="xs" c="dimmed">
            {lastSavedScheduleMessage}
          </Text>
        )}
        <FlashcardStudyControls
          disabled={saving}
          isFlipped={isFlipped}
          onFlip={flipCard}
          onRate={rateCard}
        />
      </Stack>
    </Page>
  );
}
