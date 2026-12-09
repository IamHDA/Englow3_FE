import { roadmapQueries } from "@englow3/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { useAuth } from "@/features/auth/AuthProvider";
import type { LevelCheck, LevelCheckState } from "@/features/roadmap/types";
import { useStartLevelCheck } from "@/features/roadmap/useStartLevelCheck";
import { CEFR_LABELS } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import { errorMessage } from "@/lib/errors";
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
  // Always asks the server and never starts from what an earlier visit saw
  // (what `network-only` was): the status changes while the learner is away
  // sitting the paper. `gcTime: 0` drops the answer when the screen is left.
  // Looks again every few seconds while the spoken answer is being graded.
  const latest = useQuery({
    ...roadmapQueries.latestLevelCheck(api),
    gcTime: 0,
    refetchInterval: (query) =>
      query.state.data?.status === "AWAITING_GRADES" ? POLL_MS : false,
  });
  const [choosing, setChoosing] = useState(start === "1");
  const [includeSpeaking, setIncludeSpeaking] = useState(true);
  const starter = useStartLevelCheck();
  // The spec types `status` as a plain string; see `LevelCheckState`.
  const check = (latest.data ?? null) as LevelCheck | null;

  const awaitingGrades = check?.status === "AWAITING_GRADES";

  // A scored check moves the learner's onboarding on.
  useEffect(() => {
    if (check?.status === "SCORED") void refetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [check?.status]);

  const isOpen =
    check != null &&
    (check.status === "IN_PROGRESS" || check.status === "AWAITING_GRADES");
  const showStart = !isOpen && (check == null || choosing);
  const settingUp = me != null && me.onboardingStep !== "COMPLETED";

  return (
    <Screen
      refreshing={latest.isFetching && latest.data !== undefined}
      onRefresh={() => void latest.refetch()}
    >
      <Stack.Screen options={{ title: "Kiểm tra trình độ" }} />
      {latest.isLoading ? (
        <LoadingState />
      ) : latest.error && latest.data === undefined ? (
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
                tone={check.status === "SCORED" ? "success" : "neutral"}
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

          {check.status === "IN_PROGRESS" ? (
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

          {check.status === "AWAITING_GRADES" ? (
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

          {check.status === "SCORED" ? (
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

          {check.status === "EXPIRED" ? (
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

function statusLabel(status: LevelCheckState): string {
  switch (status) {
    case "IN_PROGRESS":
      return "Đang làm";
    case "AWAITING_GRADES":
      return "Đang chờ chấm";
    case "SCORED":
      return "Đã có kết quả";
    case "EXPIRED":
      return "Đã hết hạn";
  }
}
