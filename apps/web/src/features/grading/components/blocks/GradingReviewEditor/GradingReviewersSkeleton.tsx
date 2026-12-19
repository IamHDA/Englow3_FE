import { Skeleton, Stack } from "@mantine/core";

export function GradingReviewersSkeleton() {
  return (
    <Stack gap="sm">
      <Skeleton height={16} width={120} />
      <Skeleton height={44} />
    </Stack>
  );
}
