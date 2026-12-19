import { Card, Skeleton, Stack } from "@mantine/core";

/** The versions of an answer on their way: a few cards, each a version heading and three lines of text. */
export function TutorAnswerHistorySkeleton({ count = 2 }: { count?: number }) {
  return (
    <Stack aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} withBorder radius="md">
          <Stack gap="xs">
            <Skeleton height={16} width={140} radius="sm" />
            <Stack gap={6}>
              <Skeleton height={14} radius="sm" />
              <Skeleton height={14} radius="sm" />
              <Skeleton height={14} width="60%" radius="sm" />
            </Stack>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}
