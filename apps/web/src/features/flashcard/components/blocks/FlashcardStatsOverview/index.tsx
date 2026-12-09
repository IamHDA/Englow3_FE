"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { Card, Grid, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import {
  IconBrain,
  IconCards,
  IconClock,
  IconFlame,
} from "@tabler/icons-react";
import React from "react";
import { FlashcardStatsData } from "../../../types";

interface FlashcardStatsOverviewProps {
  stats: FlashcardStatsData;
}

export function FlashcardStatsOverview({ stats }: FlashcardStatsOverviewProps) {
  const { isVi, t } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const statItems = [
    {
      title: t.flashcard.cardsReviewedLabel,
      value: `${stats.cardsReviewed} ${t.flashcard.cardsUnit}`,
      icon: IconCards,
      color: "indigo",
    },
    {
      title: t.flashcard.selfAssessedRecallLabel,
      value: `${stats.selfAssessedRecallPercent}%`,
      icon: IconBrain,
      color: "teal",
    },
    {
      title: tr("Tổng thời gian ôn tập", "Total review time"),
      value: `${stats.studyTimeHours} ${tr("giờ", "h")}`,
      icon: IconClock,
      color: "blue",
    },
    {
      title: tr("Chuỗi ngày liên tục", "Day streak"),
      value: `${stats.dailyStreakDays} ${tr("ngày", "days")}`,
      icon: IconFlame,
      color: "orange",
    },
  ];

  return (
    <Grid gap="md">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <Grid.Col key={index} span={{ base: 12, sm: 6, md: 3 }}>
            <Card withBorder padding="md" radius="md">
              <Group justify="space-between" align="flex-start" wrap="nowrap">
                <Stack gap={2}>
                  <Text fz="xs" c="dimmed" fw={600}>
                    {item.title}
                  </Text>
                  <Text fz="xl" fw={700} c="dark.9">
                    {item.value}
                  </Text>
                </Stack>
                <ThemeIcon
                  variant="light"
                  color={item.color}
                  size="lg"
                  radius="md"
                >
                  <Icon size={22} />
                </ThemeIcon>
              </Group>
            </Card>
          </Grid.Col>
        );
      })}
    </Grid>
  );
}
