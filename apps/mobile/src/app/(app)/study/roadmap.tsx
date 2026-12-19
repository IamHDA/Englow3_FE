import {
  ExamAttemptMode,
  examMutations,
  roadmapMutations,
  roadmapQueries,
} from "@englow3/api";
import { Ionicons } from "@expo/vector-icons";
import { BACKEND_ERROR_MESSAGES } from "@englow3/contracts";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Stack, router } from "expo-router";
import { Alert, View } from "react-native";

import {
  ADJUSTMENT_LABELS,
  CONTENT_KIND_LABELS,
  ROADMAP_ERRORS,
  contentHref,
} from "@/features/roadmap/roadmap";
import type { RoadmapContentKind } from "@/features/roadmap/types";
import { formatDate } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import { backendCodeOf, errorMessage } from "@/lib/errors";
import {
  AppText,
  Badge,
  Button,
  Card,
  EmptyState,
  ListItem,
  LoadingState,
  Notice,
  ProgressBar,
  Row,
  Screen,
  Section,
} from "@/ui/components";
import { colors, spacing } from "@/ui/theme";

export default function RoadmapScreen() {
  // Looks again every few seconds while the AI is planning.
  const roadmap = useQuery({
    ...roadmapQueries.current(api),
    refetchInterval: (query) => {
      const current = query.state.data;
      return current != null &&
        (current.status === "GENERATING" || current.adjusting)
        ? 5000
        : false;
    },
  });
  const create = useMutation(roadmapMutations.create(api));
  const abandon = useMutation(roadmapMutations.abandon(api));
  const startPractice = useMutation(examMutations.startAttempt(api));
  // `undefined` is "not answered yet"; `null` is "answered: no roadmap".
  const plan = roadmap.data ?? null;
  const generating = plan?.status === "GENERATING" || plan?.adjusting;
  // Why the last plan or adjustment did not happen.
  const failure = plan?.failureCode
    ? (ROADMAP_ERRORS[plan.failureCode] ??
      BACKEND_ERROR_MESSAGES[plan.failureCode]?.vi)
    : undefined;
  const datePassed = plan?.failureCode === "ROADMAP_TARGET_DATE_PASSED";

  const actionError = create.error ?? abandon.error ?? startPractice.error;

  /**
   * A part of an IELTS paper starts its one-part practice and opens it on the
   * section screen. When another attempt at the paper is open, the paper's
   * page offers to resume or replace it.
   */
  async function openItem(item: {
    kind: RoadmapContentKind;
    contentId: string;
    examId?: string | null;
  }) {
    const href = contentHref(item.kind, item.contentId, item.examId);
    if (item.kind !== "EXAM_PART" || !item.examId) {
      router.push(href);
      return;
    }
    try {
      const attempt = await startPractice.mutateAsync({
        examId: item.examId,
        input: {
          mode: ExamAttemptMode.PRACTICE,
          partIds: [item.contentId],
          timeLimitMinutes: null,
        },
      });
      router.push(
        attempt.deadlineAt
          ? {
              pathname: "/exams/sections/[attemptId]",
              params: { attemptId: attempt.id },
            }
          : href,
      );
    } catch (failure) {
      if (backendCodeOf(failure) === "ATTEMPT_IN_PROGRESS") router.push(href);
      // any other failure renders above through startPractice.error
    }
  }

  return (
    <Screen
      refreshing={roadmap.isFetching && roadmap.data !== undefined}
      onRefresh={() => void roadmap.refetch()}
    >
      <Stack.Screen options={{ title: "Lộ trình học" }} />
      <Notice
        message={actionError ? errorMessage(actionError, ROADMAP_ERRORS) : null}
      />

      {roadmap.isLoading ? (
        <LoadingState />
      ) : roadmap.error && roadmap.data === undefined ? (
        <EmptyState
          icon="cloud-offline-outline"
          title={errorMessage(roadmap.error)}
          action={
            <Button title="Thử lại" onPress={() => void roadmap.refetch()} />
          }
        />
      ) : !plan || plan.status === "ABANDONED" || plan.status === "FAILED" ? (
        <EmptyState
          icon="map-outline"
          title={
            plan?.status === "FAILED"
              ? "Chưa lập được lộ trình"
              : "Bạn chưa có lộ trình"
          }
          message={
            plan?.failureCode
              ? (failure ?? "Hãy thử tạo lại.")
              : "Englow3 sẽ chia mục tiêu của bạn thành từng giai đoạn với bài học mỗi tuần."
          }
          action={
            <View style={{ gap: spacing.sm, alignSelf: "stretch" }}>
              {datePassed ? null : (
                <Button
                  title="Tạo lộ trình"
                  icon="sparkles"
                  loading={create.isPending}
                  onPress={() =>
                    void create
                      .mutateAsync()
                      .then(() => roadmap.refetch({ throwOnError: true }))
                      .catch(() => undefined)
                  }
                />
              )}
              <Button
                title={
                  datePassed ? "Đặt ngày mục tiêu mới" : "Cập nhật mục tiêu"
                }
                variant={datePassed ? "primary" : "ghost"}
                onPress={() => router.push("/onboarding")}
              />
            </View>
          }
        />
      ) : generating ? (
        <LoadingState
          label={
            plan.adjusting
              ? "Đang điều chỉnh lộ trình…"
              : "AI đang lập lộ trình cho bạn…"
          }
        />
      ) : (
        <>
          <Card style={{ marginBottom: spacing.lg }}>
            <AppText variant="heading">
              {plan.targetCertificate
                ? `${plan.targetCertificate} ${plan.targetScore ?? ""}`
                : `Đạt ${plan.targetLevel ?? ""}`}
            </AppText>
            <AppText tone="muted">
              {[
                plan.startLevel ? `Bắt đầu ${plan.startLevel}` : null,
                plan.targetDate ? `hạn ${formatDate(plan.targetDate)}` : null,
                plan.dailyMinutes ? `${plan.dailyMinutes} phút/ngày` : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </AppText>
            {plan.status === "COMPLETED" ? (
              <View style={{ marginTop: spacing.sm, gap: spacing.sm }}>
                <Badge label="Đã hoàn thành lộ trình 🎉" tone="success" />
                <Button
                  title="Tạo lộ trình mới"
                  icon="sparkles"
                  onPress={() => router.push("/onboarding")}
                />
              </View>
            ) : null}
          </Card>

          {plan.status === "ACTIVE" && plan.failureCode ? (
            <Card style={{ marginBottom: spacing.lg }}>
              <AppText>
                {failure ??
                  "Chưa điều chỉnh được lộ trình. Bạn vẫn học theo lộ trình hiện tại."}
              </AppText>
              {datePassed ? (
                <Button
                  title="Đặt ngày mục tiêu mới"
                  size="sm"
                  style={{ marginTop: spacing.sm }}
                  onPress={() => router.push("/onboarding")}
                />
              ) : null}
            </Card>
          ) : null}

          {[...plan.stages]
            .sort((a, b) => a.orderNo - b.orderNo)
            .map((stage) => {
              const current = stage.status === "CURRENT";
              const locked = stage.status === "LOCKED";
              const milestone = stage.milestone;
              return (
                <Section
                  key={stage.id}
                  title={`${stage.orderNo}. ${stage.title}`}
                  action={
                    <Badge
                      label={
                        current ? "Đang học" : locked ? "Chưa mở" : "Đã qua"
                      }
                      tone={current ? "accent" : locked ? "neutral" : "success"}
                    />
                  }
                >
                  <AppText tone="muted" style={{ marginBottom: spacing.xs }}>
                    {stage.summary}
                  </AppText>
                  <AppText variant="caption" tone="muted">
                    {stage.fromLevel} → {stage.toLevel}
                    {stage.plannedEnd
                      ? ` · đến ${formatDate(stage.plannedEnd)}`
                      : ""}
                  </AppText>
                  <View style={{ marginVertical: spacing.sm }}>
                    <ProgressBar
                      value={stage.percentDone / 100}
                      color={colors.success}
                    />
                  </View>

                  {!locked
                    ? stage.items.map((item) => (
                        <ListItem
                          key={item.id}
                          icon={
                            item.done ? "checkmark-circle" : "ellipse-outline"
                          }
                          iconColor={
                            item.done ? colors.success : colors.primary
                          }
                          title={item.title}
                          subtitle={[
                            CONTENT_KIND_LABELS[item.kind],
                            item.required ? "bắt buộc" : "tự chọn",
                            `${item.estimatedMinutes} phút`,
                            `${item.percentDone}%`,
                          ].join(" · ")}
                          onPress={() => void openItem(item)}
                        />
                      ))
                    : null}

                  {milestone ? (
                    <Card
                      style={{
                        borderColor:
                          milestone.ready && current
                            ? colors.accent
                            : colors.border,
                      }}
                    >
                      <Row>
                        <Ionicons name="flag" size={20} color={colors.accent} />
                        <AppText variant="label" style={{ flex: 1 }}>
                          {milestone.kind === "LEVEL_CHECK"
                            ? `Đạt trình độ ${milestone.requiredLevel ?? ""}`
                            : `Đạt ${milestone.requiredScore ?? ""} điểm thi thử`}
                        </AppText>
                        {milestone.status === "PASSED" ? (
                          <Badge label="Đạt" tone="success" />
                        ) : null}
                      </Row>
                      {milestone.attemptCount > 0 ? (
                        <AppText variant="caption" tone="muted">
                          Lần gần nhất:{" "}
                          {milestone.resultScore ?? milestone.resultLevel}
                          {milestone.status === "FAILED" ? " · chưa đạt" : ""}
                        </AppText>
                      ) : null}
                      {current && !milestone.ready ? (
                        <AppText variant="caption" tone="muted">
                          Nên làm xong các bài bắt buộc trước, nhưng bạn có thể
                          thi sớm nếu đã đủ trình độ.
                        </AppText>
                      ) : null}
                      {current && milestone.status !== "PASSED" ? (
                        milestone.kind === "CERTIFICATE_MOCK" &&
                        milestone.examId ? (
                          <Button
                            title={
                              milestone.ready ? "Làm đề thi thử" : "Thi sớm"
                            }
                            variant={milestone.ready ? "accent" : "secondary"}
                            size="sm"
                            style={{ marginTop: spacing.sm }}
                            onPress={() =>
                              router.push({
                                pathname: "/exams/[id]",
                                params: { id: milestone.examId ?? "" },
                              })
                            }
                          />
                        ) : milestone.kind === "LEVEL_CHECK" ? (
                          <Button
                            title={
                              milestone.ready
                                ? "Làm bài đo trình độ"
                                : "Thi sớm"
                            }
                            variant={milestone.ready ? "accent" : "secondary"}
                            size="sm"
                            style={{ marginTop: spacing.sm }}
                            onPress={() =>
                              router.push({
                                pathname: "/study/level-check",
                                params: { start: "1" },
                              })
                            }
                          />
                        ) : null
                      ) : null}
                    </Card>
                  ) : null}
                </Section>
              );
            })}

          {plan.adjustments.length > 0 ? (
            <Section title="Điều chỉnh gần đây">
              {plan.adjustments.slice(0, 5).map((adjustment) => (
                <AppText
                  key={adjustment.createdAt}
                  variant="caption"
                  tone="muted"
                >
                  {formatDate(adjustment.createdAt)} ·{" "}
                  {ADJUSTMENT_LABELS[adjustment.reason]}
                </AppText>
              ))}
            </Section>
          ) : null}

          <Button
            title="Huỷ lộ trình"
            variant="ghost"
            loading={abandon.isPending}
            onPress={() =>
              Alert.alert(
                "Huỷ lộ trình?",
                "Tiến độ đã học vẫn được giữ, nhưng Englow3 sẽ ngừng gợi ý theo lộ trình này.",
                [
                  { text: "Giữ lại", style: "cancel" },
                  {
                    text: "Huỷ lộ trình",
                    style: "destructive",
                    onPress: () =>
                      void abandon
                        .mutateAsync()
                        .then(() => roadmap.refetch({ throwOnError: true }))
                        .catch(() => undefined),
                  },
                ],
              )
            }
          />
        </>
      )}
    </Screen>
  );
}
