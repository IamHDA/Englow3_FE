import { examQueries } from "@englow3/api";
import { useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { View } from "react-native";

import { useAuth } from "@/features/auth/AuthProvider";
import { api } from "@/lib/api/client";
import { backendCodeOf, errorMessage } from "@/lib/errors";
import { AppText, Button, Card, Notice } from "@/ui/components";
import { spacing } from "@/ui/theme";

import { useTour } from "./TourProvider";

/**
 * "Get started" on a learner's home, as the web's LearnerStartCard: the guide,
 * and the placement test until a placement result is on record.
 */
export function StartCard() {
  const { me } = useAuth();
  const { canReplay, replay } = useTour();
  const client = useQueryClient();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false);

  if (me?.role !== "LEARNER") return null;
  const setupDone = me.onboardingStep === "COMPLETED";
  // Setup is done and the level measured: nothing here is still to do.
  if (me.onboardingState?.placementAttemptId && setupDone) return null;

  async function startPlacement() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError(null);
    try {
      // Asked of the server every time, so a placement paper published since
      // the last try is the one opened.
      const placement = await client.fetchQuery({
        ...examQueries.placement(api),
        staleTime: 0,
      });
      router.push({ pathname: "/exams/[id]", params: { id: placement.id } });
    } catch (failure) {
      setError(
        backendCodeOf(failure) === "NOT_FOUND"
          ? "Chưa có đề kiểm tra đầu vào được phát hành. Bạn vẫn có thể tự chọn trình độ khi thiết lập mục tiêu và quay lại làm bài sau."
          : errorMessage(
              failure,
              {},
              "Chưa tải được bài kiểm tra. Hãy thử lại khi kết nối ổn định.",
            ),
      );
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <Card style={{ marginBottom: spacing.lg }}>
      <AppText variant="heading">Bắt đầu cùng Englow3</AppText>
      <View style={{ marginTop: spacing.sm }}>
        <AppText variant="label">Hướng dẫn sử dụng</AppText>
        <AppText variant="caption" tone="muted">
          Khám phá lộ trình, bài luyện, gia sư AI và cách xem kết quả.
        </AppText>
        <Button
          title="Xem hướng dẫn"
          icon="help-circle-outline"
          size="sm"
          variant="secondary"
          disabled={!canReplay}
          onPress={replay}
          style={{ alignSelf: "flex-start", marginTop: spacing.xs }}
        />
        {!setupDone ? (
          <AppText variant="caption" tone="muted">
            Hướng dẫn tự mở sau khi hoàn tất thiết lập.
          </AppText>
        ) : null}
      </View>
      {!me.onboardingState?.placementAttemptId ? (
        <View style={{ marginTop: spacing.md }}>
          <AppText variant="label">Bài kiểm tra đầu vào</AppText>
          <AppText variant="caption" tone="muted">
            Kiểm tra trình độ hiện tại trước khi học hoặc đánh giá lại sau một
            thời gian luyện tập.
          </AppText>
          <Button
            title="Làm bài kiểm tra đầu vào"
            icon="school-outline"
            size="sm"
            loading={pending}
            onPress={() => void startPlacement()}
            style={{ alignSelf: "flex-start", marginTop: spacing.xs }}
          />
          <Notice message={error} />
        </View>
      ) : null}
    </Card>
  );
}
