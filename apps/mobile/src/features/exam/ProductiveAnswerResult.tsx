import {
  answerBand,
  AWAITING_MARKS_STATUS,
  GRADED_STATUS,
  parseGradingReport,
  type WritingTask,
} from "@englow3/contracts";
import type { SectionSitting } from "@englow3/api";
import { View } from "react-native";

import { ClipPlayer } from "@/ui/audio";
import { AppText, Badge } from "@/ui/components";
import { colors, radius, spacing } from "@/ui/theme";

import { GradingReport } from "./GradingReport";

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
}: {
  kind: "WRITING" | "SPEAKING";
  /** The Writing task of the question; null for Speaking. */
  task: WritingTask | null;
  /** The sitting's answer for this question, if the learner handed one in. */
  result: SectionSitting["answers"][number] | undefined;
  maxRawScore: number;
}) {
  const written = kind === "WRITING";
  const waiting = result?.gradingStatus === AWAITING_MARKS_STATUS;
  const answered =
    !!result?.textAnswer?.trim() ||
    !!result?.audioUrl ||
    waiting ||
    !!result?.report;
  if (!result || !answered)
    return <AppText tone="muted">Bạn chưa trả lời câu này.</AppText>;
  const report = parseGradingReport(result.report);
  const band = answerBand({
    report,
    marked: result.gradingStatus === GRADED_STATUS,
    rawScore: result.rawScore,
    maxRawScore,
  });
  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="label">
        {written ? "Bài viết của bạn" : "Bản ghi của bạn"}
      </AppText>
      {written ? (
        <View
          style={{
            backgroundColor: colors.background,
            borderRadius: radius.md,
            padding: spacing.md,
          }}
        >
          <AppText selectable>{result.textAnswer}</AppText>
        </View>
      ) : result.audioUrl ? (
        <ClipPlayer url={result.audioUrl} />
      ) : null}
      {written ? (
        <AppText variant="caption" tone="muted">
          {wordsIn(result.textAnswer ?? "")} từ
        </AppText>
      ) : null}
      {waiting ? <Badge label="Đang chờ chấm" tone="accent" /> : null}
      {band !== null ? (
        <AppText variant="heading">
          Band {band.toFixed(1)}
          {report?.estimated ? " · điểm ước tính từ AI" : ""}
        </AppText>
      ) : null}
      {report ? <GradingReport report={report} task={task} /> : null}
    </View>
  );
}
