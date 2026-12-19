import { Group, Skeleton, Stack } from "@mantine/core";

/** The table of reports on its way: a few rows, each a title, a status badge, a date and the review button. */
export function TutorReportListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <Stack gap="xs" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <Group key={index} justify="space-between" wrap="nowrap" mih={52}>
          <Skeleton height={16} width="30%" radius="sm" />
          <Skeleton height={22} width={88} radius="xl" />
          <Skeleton height={16} width={140} radius="sm" />
          <Skeleton height={36} width={110} radius="sm" />
        </Group>
      ))}
    </Stack>
  );
}
