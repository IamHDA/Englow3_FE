import { ExamAttemptStatus, examQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { Stack, router } from "expo-router";
import { useState } from "react";

import { formatDateTime } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import { Badge, EmptyState, ListItem, Pager, Screen } from "@/ui/components";
import { QueryView } from "@/ui/QueryView";

export default function ExamHistoryScreen() {
  const [page, setPage] = useState(0);
  const history = useQuery(examQueries.attemptList(api, { page, size: 20 }));

  return (
    <Screen
      refreshing={history.isFetching && Boolean(history.data)}
      onRefresh={() => void history.refetch()}
    >
      <Stack.Screen options={{ title: "Lịch sử làm đề" }} />
      <QueryView
        loading={history.isFetching}
        error={history.error}
        data={history.data}
        onRetry={() => void history.refetch()}
        isEmpty={(data) => data.items.length === 0}
        empty={
          <EmptyState
            icon="document-text-outline"
            title="Bạn chưa làm đề nào"
          />
        }
      >
        {(data) => (
          <>
            {data.items.map((attempt) => {
              const inProgress =
                attempt.status === ExamAttemptStatus.IN_PROGRESS;
              return (
                <ListItem
                  key={attempt.id}
                  icon={
                    inProgress ? "hourglass-outline" : "document-text-outline"
                  }
                  title={attempt.examTitle ?? "Đề thi"}
                  subtitle={`${attempt.mode === "PRACTICE" ? "Luyện tập" : "Thi thật"} · ${formatDateTime(attempt.submittedAt ?? attempt.startedAt)}`}
                  right={
                    inProgress ? (
                      <Badge label="Đang làm" tone="accent" />
                    ) : (
                      <Badge
                        label={
                          attempt.convertedScore != null
                            ? String(attempt.convertedScore)
                            : `${Math.round(attempt.scorePercentage ?? 0)}%`
                        }
                        tone="success"
                      />
                    )
                  }
                  onPress={() =>
                    router.push(
                      // Only an open sitting is sat (section by section when it has a
                      // deadline); every finished one, sectioned or not, is read back
                      // on the result screen.
                      inProgress
                        ? {
                            pathname: attempt.deadlineAt
                              ? "/exams/sections/[attemptId]"
                              : "/exams/sitting/[attemptId]",
                            params: { attemptId: attempt.id },
                          }
                        : {
                            pathname: "/exams/result/[attemptId]",
                            params: { attemptId: attempt.id },
                          },
                    )
                  }
                />
              );
            })}
            <Pager
              page={data.page}
              totalPages={data.totalPages}
              onChange={setPage}
            />
          </>
        )}
      </QueryView>
    </Screen>
  );
}
