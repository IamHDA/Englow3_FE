import { Card, Group, Skeleton, Stack } from "@mantine/core";

/** The report on its way: the status badge, the question and the reported answer, the learner's note, then the reviewer's fields and buttons. */
export function TutorReportDetailSkeleton() {
  return (
    <Stack aria-hidden="true">
      <Skeleton height={22} width={88} radius="xl" />
      {[0, 1].map((index) => (
        <Card key={index} withBorder>
          <Stack gap={6}>
            <Skeleton height={14} width={140} radius="sm" />
            <Skeleton height={14} radius="sm" />
            <Skeleton height={14} width="60%" radius="sm" />
          </Stack>
        </Card>
      ))}
      <Skeleton height={14} width="45%" radius="sm" />
      <Skeleton height={68} radius="sm" />
      <Skeleton height={110} radius="sm" />
      <Group>
        <Skeleton height={36} width={120} radius="sm" />
        <Skeleton height={36} width={140} radius="sm" />
      </Group>
    </Stack>
  );
}
