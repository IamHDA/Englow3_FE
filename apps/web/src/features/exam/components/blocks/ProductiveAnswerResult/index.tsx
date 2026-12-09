"use client";

import {
  answerBand,
  AWAITING_GRADE_STATUS,
  GRADED_STATUS,
  parseGradingReport,
  type WritingTask,
} from "@englow3/contracts";
import type { SectionSitting } from "@englow3/api";
import { Badge, Group, Paper, Stack, Text } from "@mantine/core";

import { StableAudio } from "@/shared/components/StableAudio";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { GradingReport } from "./GradingReport";

type ProductiveAnswerResultProps = {
  kind: "WRITING" | "SPEAKING";
  /** The Writing task of the question; null for Speaking. */
  task: WritingTask | null;
  /** The sitting's answer for this question, if the learner handed one in. */
  result: SectionSitting["answers"][number] | undefined;
  maxRawScore: number;
};

const wordsIn = (text: string) =>
  text.trim().split(/\s+/).filter(Boolean).length;

/**
 * One handed-in Writing or Speaking answer: what the learner wrote or recorded,
 * whether it is still being marked, and once it is marked its band and report.
 * A report that is missing or malformed still shows the band the mark stands for.
 */
export function ProductiveAnswerResult({
  kind,
  task,
  result,
  maxRawScore,
}: ProductiveAnswerResultProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const written = kind === "WRITING";
  const waiting = result?.gradingStatus === AWAITING_GRADE_STATUS;
  const answered =
    !!result?.textAnswer?.trim() ||
    !!result?.audioUrl ||
    waiting ||
    !!result?.report;
  if (!result || !answered)
    return (
      <Text size="sm" c="dimmed">
        {tr("Bạn chưa trả lời câu này.", "You did not answer this question.")}
      </Text>
    );
  const report = parseGradingReport(result.report);
  const band = answerBand({
    report,
    marked: result.gradingStatus === GRADED_STATUS,
    rawScore: result.rawScore,
    maxRawScore,
  });
  return (
    <Stack gap="sm">
      <Stack gap={4}>
        <Text size="sm" fw={600}>
          {written
            ? tr("Bài viết của bạn", "Your response")
            : tr("Bản ghi của bạn", "Your recording")}
        </Text>
        {written ? (
          <Paper withBorder radius="md" p="sm" bg="ink.0">
            <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
              {result.textAnswer}
            </Text>
          </Paper>
        ) : (
          <StableAudio
            src={result.audioUrl}
            label={tr("Bản ghi của bạn", "Your recording")}
          />
        )}
        {written ? (
          <Text size="xs" c="dimmed">
            {wordsIn(result.textAnswer ?? "")} {tr("từ", "words")}
          </Text>
        ) : null}
      </Stack>
      {waiting ? (
        <Badge variant="light" color="yellow" w="fit-content">
          {tr("Đang chờ chấm", "Awaiting marks")}
        </Badge>
      ) : null}
      {band !== null ? (
        <Group gap="xs" align="baseline">
          <Text fw={600}>Band</Text>
          <Text fw={700} fz="xl">
            {band.toFixed(1)}
          </Text>
          {report?.estimated ? (
            <Text size="xs" c="dimmed">
              {tr("Điểm ước tính từ AI", "AI estimate")}
            </Text>
          ) : null}
        </Group>
      ) : null}
      {report ? <GradingReport report={report} task={task} /> : null}
    </Stack>
  );
}
