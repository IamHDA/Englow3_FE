import { dictationQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { Stack, router } from "expo-router";
import { useState } from "react";

import { DictationExercise } from "@/features/dictation/DictationExercise";
import { api } from "@/lib/api/client";
import { AppText, Button, EmptyState, Screen } from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
import { spacing } from "@/ui/theme";

/** Every sentence the learner has not yet cleared, across lessons. */
export default function DictationReviewScreen() {
  // Always from the server, as `network-only` was: what was cached when the
  // screen last closed is not kept, so reopening it shows a spinner, not a
  // list that may already be answered.
  const mistakes = useQuery({
    ...dictationQueries.mistakes(api),
    gcTime: 0,
  });
  const [index, setIndex] = useState(0);

  return (
    <Screen>
      <Stack.Screen options={{ title: "Ôn câu chép sai" }} />
      <QueryView
        loading={mistakes.isFetching}
        error={mistakes.error}
        data={mistakes.data}
        onRetry={() => void mistakes.refetch()}
        isEmpty={(items) => items.length === 0}
        empty={
          <EmptyState
            icon="checkmark-done-circle-outline"
            title="Không còn câu nào cần ôn"
            message="Bạn đã chép đúng mọi câu đã luyện."
            action={<Button title="Quay lại" onPress={() => router.back()} />}
          />
        }
      >
        {(items) => {
          const item = items[index];
          if (!item) {
            return (
              <EmptyState
                icon="trophy-outline"
                title="Đã ôn hết lượt này"
                action={
                  <Button
                    title="Tải lại danh sách"
                    onPress={() => {
                      setIndex(0);
                      void mistakes.refetch();
                    }}
                  />
                }
              />
            );
          }
          return (
            <>
              <AppText tone="muted" style={{ marginBottom: spacing.sm }}>
                {index + 1}/{items.length} · {item.lessonTitle} · tốt nhất{" "}
                {item.bestAccuracyPercent}% sau {item.attemptCount} lần
              </AppText>
              <DictationExercise
                key={item.sentenceId}
                sentence={{
                  id: item.sentenceId,
                  audioUrl: item.audioUrl,
                  audioStartMs: item.audioStartMs,
                  audioEndMs: item.audioEndMs,
                }}
                onNext={() => setIndex(index + 1)}
              />
            </>
          );
        }}
      </QueryView>
    </Screen>
  );
}
