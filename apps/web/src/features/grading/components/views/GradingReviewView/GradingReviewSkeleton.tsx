import { Skeleton, Stack } from "@mantine/core";

export function GradingReviewSkeleton() {
  return (
    <Stack gap="md">
      <Skeleton height={80} />
      <Skeleton height={160} />
      <Skeleton height={44} />
    </Stack>
  );
}
