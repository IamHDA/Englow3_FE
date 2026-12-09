import { Card, Group, Skeleton, Stack } from "@mantine/core";

/** The resources on their way: a few cards, each a title with its status badge, three lines of text and the action buttons. */
export function TutorResourceListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <Stack aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} withBorder radius="md" p="md">
          <Stack gap="sm">
            <Group justify="space-between">
              <Skeleton height={18} width="40%" radius="sm" />
              <Skeleton height={22} width={110} radius="xl" />
            </Group>
            <Stack gap={6}>
              <Skeleton height={14} radius="sm" />
              <Skeleton height={14} radius="sm" />
              <Skeleton height={14} width="60%" radius="sm" />
            </Stack>
            <Group>
              <Skeleton height={36} width={140} radius="sm" />
              <Skeleton height={36} width={120} radius="sm" />
            </Group>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}
