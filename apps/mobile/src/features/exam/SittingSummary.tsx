import type { AwaitingAnswer } from "@englow3/contracts";
import { View } from "react-native";

import { AppText, Card, Notice } from "@/ui/components";
import { spacing } from "@/ui/theme";

import { awaitingLabel } from "./sectionLabels";

/**
 * What the learner is waiting for, or has earned, across the whole sitting: the
 * overall band once the server has one, and the Writing/Speaking answers still being
 * marked with the time marking is due.
 */
export function SittingSummary({
  overallBand,
  estimated,
  gradingDeadlineAt,
  awaiting,
}: {
  overallBand: number | null;
  /** True while the overall is not final yet. */
  estimated: boolean;
  gradingDeadlineAt: string | null;
  awaiting: AwaitingAnswer[];
}) {
  return (
    <View style={{ gap: spacing.md }}>
      {overallBand != null ? (
        <Card>
          <AppText variant="caption" tone="muted">
            Band tổng{estimated ? " · tạm thời" : ""}
          </AppText>
          <AppText variant="title">{overallBand.toFixed(1)}</AppText>
        </Card>
      ) : null}
      {awaiting.length > 0 ? (
        <Card>
          <AppText variant="heading">Đang chấm bài</AppText>
          <AppText tone="muted">
            Các bài sau đang chờ AI hoặc giáo viên chấm. Bạn có thể rời trang và
            quay lại xem kết quả.
          </AppText>
          {awaiting.map((answer) => (
            <AppText key={answer.questionId}>• {awaitingLabel(answer)}</AppText>
          ))}
          {gradingDeadlineAt ? (
            <Notice
              tone="info"
              message={`Chấm xong chậm nhất: ${new Date(gradingDeadlineAt).toLocaleString("vi-VN")}`}
            />
          ) : null}
        </Card>
      ) : null}
    </View>
  );
}
