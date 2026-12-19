import {
  criterionLabel,
  type GradingReportView,
  type WritingTask,
} from "@englow3/contracts";
import { View } from "react-native";

import { AppText, Badge } from "@/ui/components";
import { spacing } from "@/ui/theme";

/** The marker's report: each criterion with its score and feedback, the summary, strengths and next steps. */
export function GradingReport({
  report,
  task,
}: {
  report: GradingReportView;
  /** The Writing task, which names the first criterion; null for Speaking. */
  task: WritingTask | null;
}) {
  return (
    <View style={{ gap: spacing.md }}>
      {report.criteria.map((criterion) => (
        <View key={criterion.key} style={{ gap: spacing.xs }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: spacing.sm,
            }}
          >
            <AppText variant="label" style={{ flex: 1 }}>
              {criterionLabel(criterion.key, "vi", task)}
            </AppText>
            {criterion.score !== null ? (
              <Badge label={criterion.score.toFixed(1)} />
            ) : null}
          </View>
          {criterion.feedback ? <AppText>{criterion.feedback}</AppText> : null}
        </View>
      ))}
      {report.summary ? (
        <View style={{ gap: spacing.xs }}>
          <AppText variant="label">Nhận xét chung</AppText>
          <AppText>{report.summary}</AppText>
        </View>
      ) : null}
      {report.strengths.length > 0 ? (
        <View style={{ gap: spacing.xs }}>
          <AppText variant="label">Điểm mạnh</AppText>
          {report.strengths.map((item) => (
            <AppText key={item}>• {item}</AppText>
          ))}
        </View>
      ) : null}
      {report.improvements.length > 0 ? (
        <View style={{ gap: spacing.xs }}>
          <AppText variant="label">Cần cải thiện</AppText>
          {report.improvements.map((item) => (
            <AppText key={item}>• {item}</AppText>
          ))}
        </View>
      ) : null}
    </View>
  );
}
