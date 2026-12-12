"use client";

import { SimpleGrid, Stack, Text, UnstyledButton } from "@mantine/core";
import {
  IconArrowsLeftRight,
  IconClockHour4,
  IconMessages,
  IconPencilCheck,
} from "@tabler/icons-react";
import React from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { TUTOR_STARTERS } from "../../../constants/tutorChat";
import classes from "./TutorStarters.module.css";

/** One icon per starter, in the order of TUTOR_STARTERS: compare, correct, explain a tense, role-play. */
const STARTER_ICONS = [
  IconArrowsLeftRight,
  IconPencilCheck,
  IconClockHour4,
  IconMessages,
];

interface TutorStartersProps {
  onPick: (message: string) => void;
  disabled: boolean;
}

/** Màn hình trống thì khó bắt đầu. Bốn gợi ý, mỗi cái là một việc gia sư làm được. */
export function TutorStarters({ onPick, disabled }: TutorStartersProps) {
  const { isVi } = useLanguage();
  return (
    <Stack gap="sm" w="100%">
      <Text size="sm" c="dimmed" ta="center">
        {isVi
          ? "Chưa biết hỏi gì? Thử một trong số này:"
          : "Not sure what to ask? Try one of these:"}
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
        {TUTOR_STARTERS[isVi ? "vi" : "en"].map((starter, index) => {
          const Icon = STARTER_ICONS[index % STARTER_ICONS.length];
          return (
            <UnstyledButton
              key={starter}
              className={classes.card}
              disabled={disabled}
              data-disabled={disabled || undefined}
              onClick={() => onPick(starter)}
            >
              <span className={classes.icon} aria-hidden="true">
                <Icon size={18} />
              </span>
              <Text size="sm" className={classes.text}>
                {starter}
              </Text>
            </UnstyledButton>
          );
        })}
      </SimpleGrid>
    </Stack>
  );
}
