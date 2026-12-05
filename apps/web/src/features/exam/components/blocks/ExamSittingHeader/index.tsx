"use client";

import React from "react";
import {
  Box,
  Button,
  Divider,
  Flex,
  Group,
  Progress,
  Stack,
  Text,
} from "@mantine/core";
import { Clock, Send, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/shared/hooks/useLanguage";
import classes from "./ExamSittingHeader.module.css";

export interface ExamSittingHeaderProps {
  title: string;
  sectionTitle: string;
  formattedTime: string;
  isWarning: boolean;
  isCritical: boolean;
  answeredCount: number;
  totalQuestions: number;
  onSubmitClick: () => void;
  onExitClick: () => void;
  submitDisabled?: boolean;
  /** Defaults to submitting the whole test; a section sitting hands in one section. */
  submitLabel?: string;
  /** Defaults to leaving the test; a section sitting goes back to its sections. */
  exitLabel?: string;
}

export function ExamSittingHeader({
  title,
  sectionTitle,
  formattedTime,
  isWarning,
  answeredCount,
  totalQuestions,
  onSubmitClick,
  onExitClick,
  submitDisabled = false,
  submitLabel,
  exitLabel,
}: ExamSittingHeaderProps) {
  const { t, isVi } = useLanguage();
  const progressPercent =
    totalQuestions > 0
      ? Math.min(100, Math.max(0, (answeredCount / totalQuestions) * 100))
      : 0;

  return (
    <Box className={classes.headerRoot}>
      <Box px={{ base: "md", md: "xl" }} py="xs">
        {/* One row at every width: the bar stays in view while the learner
            scrolls, so on a phone it must not eat a fifth of the screen. */}
        <Flex justify="space-between" align="center" wrap="nowrap" gap="sm">
          {/* Left: Title and Section - the part that gives way on a phone */}
          <Group gap="sm" wrap="nowrap" style={{ flex: 1, minWidth: 0 }}>
            <Button
              variant="subtle"
              color="gray"
              size="xs"
              onClick={onExitClick}
              radius="xl"
              flex="none"
            >
              {exitLabel ?? t.exam.exitExam}
            </Button>
            <Divider orientation="vertical" visibleFrom="sm" />
            <Stack gap={1} style={{ minWidth: 0 }}>
              <Text fw={700} size="sm" c="navy.9" lineClamp={1}>
                {title}
              </Text>
              <Text size="xs" c="ink.5" fw={600} lineClamp={1}>
                {sectionTitle}
              </Text>
            </Stack>
          </Group>

          {/* Center: Live Timer */}
          <Group
            gap="xs"
            px={{ base: "sm", sm: "md" }}
            py={6}
            wrap="nowrap"
            className={isWarning ? classes.timerWarning : classes.timerNormal}
          >
            {isWarning ? (
              <AlertTriangle size={16} color="var(--mantine-color-warn-6)" />
            ) : (
              <Clock size={16} color="var(--mantine-color-navy-9)" />
            )}
            <Text
              fw={700}
              size="sm"
              c={isWarning ? "warn.6" : "navy.9"}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formattedTime}
            </Text>
          </Group>

          {/* Right: Progress and Submit CTA. On a phone the progress bar gives
              way: the palette below already counts what is answered. */}
          <Group gap="md" wrap="nowrap">
            <Box w={140} visibleFrom="sm">
              <Flex justify="space-between" mb={2}>
                <Text size="xs" c="ink.5" fw={600}>
                  {t.exam.progress}
                </Text>
                <Text size="xs" fw={700} c="navy.9">
                  {answeredCount}/{totalQuestions}
                </Text>
              </Flex>
              <Progress
                aria-label={isVi ? "Số câu đã trả lời" : "Questions answered"}
                value={progressPercent}
                size="xs"
                color="navy.9"
                radius="xl"
              />
            </Box>

            <Button
              onClick={onSubmitClick}
              disabled={submitDisabled}
              radius="xl"
              size="sm"
              rightSection={<Send size={14} />}
              className={classes.submitBtn}
            >
              {submitLabel ?? t.exam.submitExamCTA}
            </Button>
          </Group>
        </Flex>
      </Box>
    </Box>
  );
}
