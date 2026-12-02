"use client";

import {
  Card,
  Group,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import {
  IconClock,
  IconHelpCircle,
  IconHistory,
} from "@tabler/icons-react";
import React from "react";
import type { QuizSummary } from "../../../types";
import { LibraryCard } from "@/shared/components/LibraryCard";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  categoryLabel,
  QUIZ_CATEGORY_OPTIONS,
} from "@/shared/constants/contentCategories";

interface QuizCatalogueProps {
  quizzes: QuizSummary[];
  category: string;
  onCategoryChange: (category: string) => void;
}

export function QuizCatalogue({
  quizzes,
  category,
  onCategoryChange,
}: QuizCatalogueProps) {
  const { t, isVi } = useLanguage();

  return (
    <Stack gap="md">
      <Group justify="space-between" align="center" wrap="wrap">
        <Text fw={700} fz="lg" c="dark.9">
          {t.quiz.catalogueTitle}
        </Text>

        <SegmentedControl
          size="xs"
          value={category}
          onChange={onCategoryChange}
          data={[
            { value: "ALL", label: t.quiz.allCategoriesSegment },
            ...QUIZ_CATEGORY_OPTIONS.map((option) => ({
              value: option.value,
              label: isVi ? option.vi : option.en,
            })),
          ]}
        />
      </Group>

      {quizzes.length === 0 && (
        <Card withBorder radius="md" p="xl">
          <Text ta="center" c="dimmed" fz="sm">
            {t.quiz.noQuizzesPublished}
          </Text>
        </Card>
      )}

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {quizzes.map((quiz) => (
          <LibraryCard
            key={quiz.id}
            eyebrow={categoryLabel(quiz.category, isVi)}
            level={quiz.targetLevel}
            title={quiz.title}
            meta={[
              {
                icon: <IconHelpCircle size={15} />,
                label: `${quiz.questionCount} ${t.quiz.questionsCountSuffix}`,
              },
              {
                icon: <IconClock size={15} />,
                label: `${Math.round(quiz.timeLimitSeconds / 60)} ${t.quiz.minutesUnitShort}`,
              },
              {
                icon: <IconHistory size={15} />,
                label: `${quiz.attemptCount} ${t.quiz.attemptCountLabel}`,
              },
            ]}
            progress={
              quiz.bestScorePercent != null
                ? {
                    value: quiz.bestScorePercent,
                    label: t.quiz.bestScoreLabel,
                  }
                : undefined
            }
            action={{
              label: t.common.start,
              href: `/study/quiz/${quiz.id}`,
            }}
          />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
