import { Card, Group, Skeleton, Stack } from "@mantine/core";

const ROWS = 6;

/** Stands in for the history while it loads: the title and one card per attempt. */
export function ExamHistorySkeleton() {
  return (
    <Stack gap="xl" aria-busy="true">
      <Skeleton height={36} width={240} />
      <Stack gap="sm">
        {Array.from({ length: ROWS }, (_, index) => (
          <Card key={index} withBorder radius="lg" p="md">
            <Group justify="space-between" wrap="nowrap">
              <Stack gap={8} flex={1}>
                <Skeleton height={18} width="55%" />
                <Group gap="xs">
                  <Skeleton height={20} width={72} radius="sm" />
                  <Skeleton height={14} width={140} />
                </Group>
              </Stack>
              <Stack gap={6} align="flex-end">
                <Skeleton height={24} width={64} />
                <Skeleton height={20} width={90} radius="xl" />
              </Stack>
            </Group>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}
