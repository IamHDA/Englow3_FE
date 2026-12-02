import { Ionicons } from "@expo/vector-icons";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { useAuth } from "@/features/auth/AuthProvider";
import { useStartLevelCheck } from "@/features/roadmap/useStartLevelCheck";
import { CEFR_LABELS } from "@/features/shared/labels";
import { errorMessage } from "@/lib/errors";
import {
  LevelCheckStatus,
  OnboardingStep,
  useLatestLevelCheckQuery,
} from "@/lib/graphql/generated";
import {
  AppText,
  Badge,
  Button,
  Card,
  Choice,
  ErrorState,
  LoadingState,
  Notice,
  Row,
  Screen,
  Spacer,
} from "@/ui/components";
import { colors, spacing } from "@/ui/theme";

/** How often to look again while the spoken answer is being graded. */
const POLL_MS = 8000;

/**
 * The level check is one attempt of the level check paper (reading, listening,
 * speaking), sat on the section screen. This page starts it, after the learner
 * chooses whether to do Speaking, and shows where it stands: open, waiting on
 * Speaking marks with the provisional level, or the final level.
 */
export default function LevelCheckScreen() {
  const { start } = useLocalSearchParams<{ start?: string }>();
  const { me, refetchMe } = useAuth();
  const latest = useLatestLevelCheckQuery({ fetchPolicy: "network-only" });
  const [choosing, setChoosing] = useState(start === "1");
  const [includeSpeaking, setIncludeSpeaking] = useState(true);
  const starter = useStartLevelCheck();
  const check = latest.data?.latestLevelCheck ?? null;
  const { startPolling, stopPolling } = latest;

  const awaitingGrades = check?.status === LevelCheckStatus.AWAITING_GRADES;
  useEffect(() => {
    if (awaitingGrades) startPolling(POLL_MS);
    else stopPolling();
    return () => stopPolling();
  }, [awaitingGrades, startPolling, stopPolling]);

  // A scored check moves the learner's onboarding on.
  useEffect(() => {
    if (check?.status === LevelCheckStatus.SCORED) void refetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [check?.status]);

  const isOpen =
    check != null &&
    (check.status === LevelCheckStatus.IN_PROGRESS ||
      check.status === LevelCheckStatus.AWAITING_GRADES);
  const showStart = !isOpen && (check == null || choosing);
  const settingUp =
    me != null && me.onboardingStep !== OnboardingStep.COMPLETED;

  return (
    <Screen
      refreshing={latest.loading && Boolean(latest.data)}
      onRefresh={() => void latest.refetch()}
    >
      <Stack.Screen options={{ title: "Kiểm tra trình độ" }} />
      {latest.loading && !latest.data ? (
        <LoadingState />
      ) : latest.error && !latest.data ? (
        <ErrorState
          message={errorMessage(latest.error)}
          onRetry={() => void latest.refetch()}
        />
      ) : showStart ? (
        <>
          <AppText tone="muted" style={{ marginBottom: spacing.md }}>
            Bài gồm từ vựng - ngữ pháp, nghe và nói. Bạn làm từng phần trên màn
            thi, mỗi phần có đồng hồ riêng.
          </AppText>
          <AppText variant="label" style={{ marginBottom: spacing.sm }}>
            Bạn có muốn làm phần Nói không?
          </AppText>
          <Choice
            label="Có, làm phần Nói. Cần micro; kết quả chính thức có sau vài phút khi bài nói được chấm."
            selected={includeSpeaking}
            onPress={() => setIncludeSpeaking(true)}
          />
          <Choice
            label="Không, bỏ qua phần Nói. Trình độ được tính ngay từ từ vựng, ngữ pháp và nghe."
            selected={!includeSpeaking}
            onPress={() => setIncludeSpeaking(false)}
          />
          <Spacer />
          <Notice message={starter.error} />
          <Button
            title="Bắt đầu bài đo"
            loading={starter.pending}
            onPress={() => void starter.begin(includeSpeaking)}
          />
        </>
      ) : check ? (
        <>
          <Card style={{ marginBottom: spacing.md }}>
            <Row style={{ justifyContent: "space-between" }}>
              <AppText variant="label">Kết quả từng phần</AppText>
              <Badge
                label={statusLabel(check.status)}
                tone={
                  check.status === LevelCheckStatus.SCORED
                    ? "success"
                    : "neutral"
                }
              />
            </Row>
            <AppText>Từ vựng và ngữ pháp: {check.vocabLevel ?? "—"}</AppText>
            <AppText>Nghe: {check.listeningLevel ?? "—"}</AppText>
            <AppText>
              Nói:{" "}
              {check.speakingLevel ??
                (check.speakingSkipped
                  ? "Đã bỏ qua"
                  : awaitingGrades
                    ? "Đang chờ chấm"
                    : "—")}
            </AppText>
          </Card>

          {check.status === LevelCheckStatus.IN_PROGRESS ? (
            <>
              <AppText tone="muted" style={{ marginBottom: spacing.sm }}>
                Bạn đang làm dở bài đo. Làm tiếp và nộp từng phần để có kết quả.
              </AppText>
              <Button
                title="Làm tiếp"
                onPress={() => openAttempt(check.examAttemptId)}
              />
            </>
          ) : null}

          {check.status === LevelCheckStatus.AWAITING_GRADES ? (
            <>
              {check.provisionalLevel ? (
                <Notice
                  tone="info"
                  message={`Trình độ tạm tính: ${check.provisionalLevel}.`}
                />
              ) : null}
              <AppText tone="muted" style={{ marginBottom: spacing.sm }}>
                Bài nói đang được chấm, thường mất vài phút. Kết quả chính thức
                hiện ở đây khi chấm xong.
              </AppText>
              <Button
                title="Xem bài làm"
                variant="secondary"
                onPress={() => openAttempt(check.examAttemptId)}
              />
            </>
          ) : null}

          {check.status === LevelCheckStatus.SCORED ? (
            <Card style={{ alignItems: "center" }}>
              <Ionicons name="ribbon" size={40} color={colors.accent} />
              <AppText variant="title">{check.resultLevel ?? "—"}</AppText>
              {check.resultLevel ? (
                <AppText tone="muted">
                  {CEFR_LABELS[check.resultLevel].label}
                </AppText>
              ) : null}
              <View style={{ marginTop: spacing.md, alignSelf: "stretch" }}>
                <Button
                  title={settingUp ? "Tiếp tục đặt mục tiêu" : "Xem lộ trình"}
                  onPress={() =>
                    router.replace(settingUp ? "/onboarding" : "/study/roadmap")
                  }
                />
                <Spacer size={spacing.sm} />
                <Button
                  title="Làm lại bài đo"
                  variant="ghost"
                  onPress={() => setChoosing(true)}
                />
              </View>
            </Card>
          ) : null}

          {check.status === LevelCheckStatus.EXPIRED ? (
            <>
              <AppText tone="muted" style={{ marginBottom: spacing.sm }}>
                Lượt làm này đã hết hạn nên không có kết quả. Bạn có thể làm
                lại.
              </AppText>
              <Button
                title="Làm lại bài đo"
                onPress={() => setChoosing(true)}
              />
            </>
          ) : null}
        </>
      ) : null}
    </Screen>
  );
}

function openAttempt(attemptId: string) {
  router.push({
    pathname: "/exams/sections/[attemptId]",
    params: { attemptId },
  });
}

function statusLabel(status: LevelCheckStatus): string {
  switch (status) {
    case LevelCheckStatus.IN_PROGRESS:
      return "Đang làm";
    case LevelCheckStatus.AWAITING_GRADES:
      return "Đang chờ chấm";
    case LevelCheckStatus.SCORED:
      return "Đã có kết quả";
    case LevelCheckStatus.EXPIRED:
      return "Đã hết hạn";
  }
}
