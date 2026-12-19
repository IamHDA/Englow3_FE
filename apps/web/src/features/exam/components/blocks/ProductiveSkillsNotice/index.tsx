"use client";

import { Paper, Stack, Text, Title } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

/**
 * Shown when a learner looks for Writing or Speaking among the mock exams. Those
 * skills are written or recorded and marked against a rubric, so they are not
 * listed as papers of their own: they are sections of an IELTS paper, practised
 * one part at a time from that paper's page.
 */
export function ProductiveSkillsNotice() {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Paper withBorder radius="lg" p="lg" bg="navy.0">
      <Stack gap={4}>
        <Title order={2} size="h4" c="navy.9">
          {tr(
            "Writing và Speaking nằm trong đề IELTS",
            "Writing and Speaking are part of the IELTS papers",
          )}
        </Title>
        <Text size="sm" c="ink.7">
          {tr(
            "Đề IELTS gồm cả Writing và Speaking. Bạn viết bài hoặc ghi âm câu trả lời, rồi được chấm theo 4 tiêu chí (thang 0–9) kèm nhận xét chi tiết. Muốn luyện riêng, mở trang của đề và chọn từng phần để luyện.",
            "IELTS papers include Writing and Speaking. You write an essay or record your answers, then they are marked against four criteria (0–9) with detailed feedback. To practise on their own, open the paper's page and choose a part to practise.",
          )}
        </Text>
      </Stack>
    </Paper>
  );
}
