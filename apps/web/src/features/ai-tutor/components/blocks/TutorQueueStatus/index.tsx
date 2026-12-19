"use client";

import {
  Alert,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import type { TutorOperations } from "../../../types";

const MS_PER_SECOND = 1000;

type TutorQueueStatusProps = {
  /** The queue's counts and timings. Undefined until the first load has arrived. */
  operations?: TutorOperations;
  loading: boolean;
  failed: boolean;
  onRefresh: () => void;
};

/** How busy the AI queue shared with Writing and Speaking is: the jobs by state, then the timings, token use and error codes since the start of the day. */
export function TutorQueueStatus({
  operations,
  loading,
  failed,
  onRefresh,
}: TutorQueueStatusProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const metrics = operations?.metrics;
  const seconds = (ms?: number | null) =>
    ms == null
      ? tr("Chưa có mẫu", "No samples")
      : `${(ms / MS_PER_SECOND).toFixed(1)} s`;
  return (
    <Card withBorder radius="md">
      <Stack gap="sm">
        <Group justify="space-between">
          <Text fw={700}>
            {tr("Hàng đợi AI dùng chung", "Shared AI queue")}
          </Text>
          <Button variant="subtle" loading={loading} onClick={onRefresh}>
            {tr("Cập nhật trạng thái", "Refresh status")}
          </Button>
        </Group>
        {operations && (
          <Group gap="xl" wrap="wrap">
            {[
              { label: tr("Đang chờ", "Pending"), value: operations.pending },
              { label: tr("Đang xử lý", "Running"), value: operations.running },
              {
                label: tr("Hoàn tất hôm nay", "Completed today"),
                value: operations.completedToday,
              },
              {
                label: tr("Lỗi hôm nay", "Failed today"),
                value: operations.failedToday,
              },
            ].map(({ label, value }) => (
              <Stack key={label} gap={2}>
                <Text size="xs" c="dimmed">
                  {label}
                </Text>
                <Text size="xl" fw={700}>
                  {value}
                </Text>
              </Stack>
            ))}
          </Group>
        )}
        {failed && (
          <Text c="orange.8" size="sm">
            {tr(
              "Chưa tải được trạng thái hàng đợi",
              "Could not load queue status",
            )}
          </Text>
        )}
        {metrics && (
          <Stack gap="sm">
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
              {[
                {
                  label: tr("Chờ hàng đợi p95", "Queue wait p95"),
                  value: seconds(metrics.queueP95Ms),
                },
                {
                  label: tr("Hoàn tất p95", "Completion p95"),
                  value: seconds(metrics.completionP95Ms),
                },
                {
                  label: tr(
                    "Token Tutor đã biết · vào/ra",
                    "Known Tutor tokens · in/out",
                  ),
                  value: `${metrics.knownInputTokens.toLocaleString()} / ${metrics.knownOutputTokens.toLocaleString()}`,
                },
                {
                  label: tr(
                    "Lượt Tutor thiếu usage",
                    "Tutor jobs missing usage",
                  ),
                  value: metrics.unknownUsageJobs,
                },
              ].map(({ label, value }) => (
                <div key={label}>
                  <Text size="xs" c="dimmed">
                    {label}
                  </Text>
                  <Text fw={700}>{value}</Text>
                </div>
              ))}
            </SimpleGrid>
            <Text size="xs" c="dimmed">
              {tr(
                "Thống kê từ đầu ngày. p95 hoàn tất tính từ lúc tiếp nhận đến khi có kết quả thành công, gồm thời gian chờ. Token thiếu không được tính là 0; chưa cấu hình bảng giá nên chưa ước tính chi phí.",
                "Since the start of today. Completion p95 includes queue time and covers successful jobs. Missing usage is unknown, not zero. Cost estimates are unavailable without a configured price table.",
              )}
            </Text>
            {metrics.failures.length > 0 && (
              <Alert
                color="orange"
                title={tr("Mã lỗi cuối cùng", "Terminal error codes")}
              >
                <Stack gap={4}>
                  {metrics.failures.map((failure) => (
                    <Text size="sm" key={failure.code}>
                      <code>{failure.code}</code> · {failure.count}
                    </Text>
                  ))}
                </Stack>
              </Alert>
            )}
          </Stack>
        )}
        <Text size="xs" c="dimmed">
          {tr(
            "Số liệu gồm Tutor, Viết và Nói trong cùng môi trường; không hiển thị nội dung riêng tư.",
            "Includes Tutor, Writing and Speaking in this environment; no private content is shown.",
          )}
        </Text>
      </Stack>
    </Card>
  );
}
