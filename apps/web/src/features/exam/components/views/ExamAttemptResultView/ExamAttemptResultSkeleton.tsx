import { Card, Group, SimpleGrid, Skeleton, Stack } from "@mantine/core";

const QUESTION_ROWS = 6;

/** Stands in for a scored attempt while it loads: the way back, the score card and the answer review. */
export function ExamAttemptResultSkeleton() {
  return (
    <Stack gap="lg" aria-busy="true">
      <Skeleton height={16} width={180} />
      <Card withBorder radius="lg" p={{ base: "lg", md: "xl" }}>
        <Stack gap="md" align="center">
          <Skeleton height={56} circle />
          <Skeleton height={28} width="45%" />
          <Skeleton height={44} width={120} />
          <Skeleton height={14} width="35%" />
        </Stack>
      </Card>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} height={88} radius="lg" />
        ))}
      </SimpleGrid>
      <Stack gap="sm">
        <Group gap="xs">
          <Skeleton height={32} width={90} radius="xl" />
          <Skeleton height={32} width={90} radius="xl" />
          <Skeleton height={32} width={90} radius="xl" />
        </Group>
        {Array.from({ length: QUESTION_ROWS }, (_, index) => (
          <Skeleton key={index} height={64} radius="md" />
        ))}
      </Stack>
    </Stack>
  );
}
