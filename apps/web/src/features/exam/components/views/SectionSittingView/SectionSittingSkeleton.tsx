import { Card, Group, Skeleton, Stack } from "@mantine/core";

const SECTION_CARDS = 4;

/** Stands in for the sitting while it loads: the title, the status line and one card per section. */
export function SectionSittingSkeleton() {
  return (
    <Stack gap="lg" aria-busy="true">
      <Skeleton height={36} width="50%" />
      <Group>
        <Skeleton height={22} width={110} radius="xl" />
        <Skeleton height={16} width={200} />
      </Group>
      <Skeleton height={16} width="80%" />
      <Group align="stretch" grow>
        {Array.from({ length: SECTION_CARDS }, (_, index) => (
          <Card withBorder key={index}>
            <Stack gap="xs">
              <Skeleton height={20} width="60%" />
              <Skeleton height={14} width="40%" />
              <Skeleton height={36} />
            </Stack>
          </Card>
        ))}
      </Group>
    </Stack>
  );
}
