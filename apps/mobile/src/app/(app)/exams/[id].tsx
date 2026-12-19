import {
  ExamAttemptMode,
  ExamType,
  OpenAttemptChoice,
  examMutations,
  examQueries,
} from "@englow3/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, View } from "react-native";

import { formatDuration } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import { backendCodeOf, errorMessage } from "@/lib/errors";
import {
  AppText,
  Badge,
  Button,
  Card,
  Choice,
  Notice,
  Row,
  Screen,
  Section,
} from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
import { spacing } from "@/ui/theme";

const SECTION_LABELS: Record<string, string> = {
  LISTENING: "Nghe",
  READING: "Đọc",
  WRITING: "Viết",
  SPEAKING: "Nói",
};

export default function ExamDetailScreen() {
  // `part` comes from the daily path: a Writing or Speaking node is one part of
  // this paper, so the screen opens in practice mode with it already chosen.
  const { id, part } = useLocalSearchParams<{ id: string; part?: string }>();
  const detail = useQuery(examQueries.detail(api, id));
  const outline = useQuery(examQueries.outline(api, id));
  const start = useMutation(examMutations.startAttempt(api));
  const [mode, setMode] = useState<ExamAttemptMode>(
    part ? ExamAttemptMode.PRACTICE : ExamAttemptMode.FULL,
  );
  const [partIds, setPartIds] = useState<string[]>(part ? [part] : []);
  const [error, setError] = useState<string | null>(null);

  async function begin(onOpen?: OpenAttemptChoice) {
    setError(null);
    try {
      const attempt = await start.mutateAsync({
        examId: id,
        input: {
          mode,
          ...(mode === ExamAttemptMode.PRACTICE && partIds.length
            ? { partIds }
            : {}),
          ...(onOpen ? { onOpen } : {}),
        },
      });
      router.push({
        pathname: "/exams/sitting/[attemptId]",
        params: { attemptId: attempt.id },
      });
    } catch (failure) {
      if (backendCodeOf(failure) === "ATTEMPT_IN_PROGRESS") {
        Alert.alert(
          "Bạn đang có một lượt làm dở",
          "Tiếp tục lượt cũ, hay nộp lượt cũ và bắt đầu lượt mới?",
          [
            { text: "Huỷ", style: "cancel" },
            {
              text: "Làm mới",
              style: "destructive",
              onPress: () => void begin(OpenAttemptChoice.REPLACE),
            },
            {
              text: "Tiếp tục",
              onPress: () => void begin(OpenAttemptChoice.RESUME),
            },
          ],
        );
        return;
      }
      setError(
        // Đề chưa xuất bản được backend trả như đề không tồn tại.
        errorMessage(failure, {
          NOT_FOUND: "Đề này chưa được xuất bản hoặc không còn nữa.",
        }),
      );
    }
  }

  return (
    <Screen>
      <QueryView
        loading={detail.isFetching}
        error={detail.error}
        data={detail.data}
        onRetry={() => void detail.refetch()}
      >
        {(exam) => {
          const fullOnly =
            exam.examType === ExamType.LEVEL_CHECK ||
            exam.examType === ExamType.PLACEMENT;
          const sections = outline.data?.sections ?? [];
          return (
            <>
              <Stack.Screen options={{ title: exam.title }} />
              <Card style={{ marginBottom: spacing.lg }}>
                <AppText variant="heading">{exam.title}</AppText>
                {exam.description ? (
                  <AppText tone="muted">{exam.description}</AppText>
                ) : null}
                <Row wrap gap={spacing.sm} style={{ marginTop: spacing.sm }}>
                  {exam.certificateType ? (
                    <Badge label={exam.certificateType} />
                  ) : null}
                  {exam.certificateVariant ? (
                    <Badge label={exam.certificateVariant} tone="neutral" />
                  ) : null}
                  <Badge label={`${exam.questionCount} câu`} tone="neutral" />
                  <Badge
                    label={formatDuration(exam.durationSeconds)}
                    tone="neutral"
                  />
                  {exam.bestScorePercentage != null ? (
                    <Badge
                      label={`Tốt nhất ${Math.round(exam.bestScorePercentage)}%`}
                      tone="success"
                    />
                  ) : null}
                </Row>
              </Card>

              {sections.length > 0 ? (
                <Section title="Cấu trúc đề">
                  {[...sections]
                    .sort((a, b) => a.orderNo - b.orderNo)
                    .map((section) => (
                      <View
                        key={section.id}
                        style={{ marginBottom: spacing.sm }}
                      >
                        <AppText variant="label">
                          {SECTION_LABELS[section.sectionType] ??
                            section.sectionType}
                        </AppText>
                        {section.parts.map((part) =>
                          mode === ExamAttemptMode.PRACTICE ? (
                            <Choice
                              key={part.id}
                              label={`${part.title} · ${part.questionCount} câu`}
                              selected={partIds.includes(part.id)}
                              onPress={() =>
                                setPartIds((current) =>
                                  current.includes(part.id)
                                    ? current.filter((item) => item !== part.id)
                                    : [...current, part.id],
                                )
                              }
                            />
                          ) : (
                            <AppText
                              key={part.id}
                              variant="caption"
                              tone="muted"
                            >
                              • {part.title} · {part.questionCount} câu
                            </AppText>
                          ),
                        )}
                      </View>
                    ))}
                </Section>
              ) : null}

              {!fullOnly ? (
                <Row gap={spacing.sm} style={{ marginBottom: spacing.md }}>
                  <Choice
                    label="Thi thật (tính giờ)"
                    selected={mode === ExamAttemptMode.FULL}
                    onPress={() => setMode(ExamAttemptMode.FULL)}
                  />
                  <Choice
                    label="Luyện tập"
                    selected={mode === ExamAttemptMode.PRACTICE}
                    onPress={() => setMode(ExamAttemptMode.PRACTICE)}
                  />
                </Row>
              ) : null}
              {mode === ExamAttemptMode.PRACTICE ? (
                <AppText
                  variant="caption"
                  tone="muted"
                  style={{ marginBottom: spacing.sm }}
                >
                  Chọn phần muốn luyện ở trên; không chọn nghĩa là làm cả đề.
                </AppText>
              ) : null}

              <Notice message={error} />
              <Button
                title="Bắt đầu làm bài"
                icon="play"
                loading={start.isPending}
                onPress={() => void begin()}
              />
            </>
          );
        }}
      </QueryView>
    </Screen>
  );
}
