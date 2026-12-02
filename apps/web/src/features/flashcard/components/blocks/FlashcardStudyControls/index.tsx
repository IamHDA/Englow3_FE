"use client";

import { Button, Group, Kbd, Stack, Text } from "@mantine/core";
import { ReviewRating } from "@/lib/graphql/generated";
import {
  IconCheck,
  IconClock,
  IconMoodSmile,
  IconRotateClockwise,
  IconX,
} from "@tabler/icons-react";
import React from "react";
import { SRSRating } from "../../../types";
import { useLanguage } from "@/shared/hooks/useLanguage";

interface FlashcardStudyControlsProps {
  isFlipped: boolean;
  disabled?: boolean;
  onFlip: () => void;
  onRate: (rating: SRSRating) => void;
}

export function FlashcardStudyControls({
  isFlipped,
  disabled = false,
  onFlip,
  onRate,
}: FlashcardStudyControlsProps) {
  const { t } = useLanguage();

  if (!isFlipped) {
    return (
      <Group justify="center" mt="md">
        <Button
          size="lg"
          variant="filled"
          color="indigo"
          radius="xl"
          onClick={onFlip}
          disabled={disabled}
          leftSection={<IconRotateClockwise size={20} />}
          rightSection={<Kbd size="xs">Space</Kbd>}
          style={{ minWidth: 260 }}
        >
          {t.flashcard.flipPrompt}
        </Button>
      </Group>
    );
  }

  return (
    <Stack gap="xs" align="center" mt="md">
      <Text fz="xs" c="dimmed" fw={600}>
        {t.flashcard.assessRetentionLabel}
      </Text>
      <Group justify="center" gap="sm" wrap="wrap">
        {/* Rating 1: Again */}
        <Button
          size="md"
          variant="light"
          color="red"
          radius="md"
          onClick={() => onRate(ReviewRating.AGAIN)}
          disabled={disabled}
          leftSection={<IconX size={18} />}
          rightSection={<Kbd size="xs">1</Kbd>}
          aria-label={`${t.flashcard.ratingAgainHint}. ${t.flashcard.ratingAgainDescription}`}
        >
          <Stack gap={0} align="center">
            <Text fz="sm" fw={600} lh={1.2}>
              {t.flashcard.ratingAgainHint}
            </Text>
            <Text fz="xs" c="dimmed" fw={400} lh={1.2}>
              {t.flashcard.ratingAgainDescription}
            </Text>
          </Stack>
        </Button>

        {/* Rating 2: Hard */}
        <Button
          size="md"
          variant="light"
          color="orange"
          radius="md"
          onClick={() => onRate(ReviewRating.HARD)}
          disabled={disabled}
          leftSection={<IconClock size={18} />}
          rightSection={<Kbd size="xs">2</Kbd>}
          aria-label={`${t.flashcard.ratingHardHint}. ${t.flashcard.ratingHardDescription}`}
        >
          <Stack gap={0} align="center">
            <Text fz="sm" fw={600} lh={1.2}>
              {t.flashcard.ratingHardHint}
            </Text>
            <Text fz="xs" c="dimmed" fw={400} lh={1.2}>
              {t.flashcard.ratingHardDescription}
            </Text>
          </Stack>
        </Button>

        {/* Rating 3: Good */}
        <Button
          size="md"
          variant="light"
          color="blue"
          radius="md"
          onClick={() => onRate(ReviewRating.GOOD)}
          disabled={disabled}
          leftSection={<IconCheck size={18} />}
          rightSection={<Kbd size="xs">3</Kbd>}
          aria-label={`${t.flashcard.ratingGoodHint}. ${t.flashcard.ratingGoodDescription}`}
        >
          <Stack gap={0} align="center">
            <Text fz="sm" fw={600} lh={1.2}>
              {t.flashcard.ratingGoodHint}
            </Text>
            <Text fz="xs" c="dimmed" fw={400} lh={1.2}>
              {t.flashcard.ratingGoodDescription}
            </Text>
          </Stack>
        </Button>

        {/* Rating 4: Easy */}
        <Button
          size="md"
          variant="light"
          color="teal"
          radius="md"
          onClick={() => onRate(ReviewRating.EASY)}
          disabled={disabled}
          leftSection={<IconMoodSmile size={18} />}
          rightSection={<Kbd size="xs">4</Kbd>}
          aria-label={`${t.flashcard.ratingEasyHint}. ${t.flashcard.ratingEasyDescription}`}
        >
          <Stack gap={0} align="center">
            <Text fz="sm" fw={600} lh={1.2}>
              {t.flashcard.ratingEasyHint}
            </Text>
            <Text fz="xs" c="dimmed" fw={400} lh={1.2}>
              {t.flashcard.ratingEasyDescription}
            </Text>
          </Stack>
        </Button>
      </Group>
    </Stack>
  );
}
