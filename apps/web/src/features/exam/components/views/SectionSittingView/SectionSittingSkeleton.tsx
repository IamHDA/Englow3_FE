import { Card, Group, SimpleGrid, Skeleton, Stack } from "@mantine/core";

const SECTION_CARDS = 4;

/** Stands in for the section list while it loads: the way back, the attempt's card and one card per section. */
export function SectionSittingSkeleton() {
  return (
    <Stack gap="lg" aria-busy="true">
      <Skeleton height={16} width={140} />
      <Card radius="lg" p={{ base: "lg", md: "xl" }} withBorder>
        <Stack gap="lg">
          <Stack gap={6}>
            <Group gap="xs">
              <Skeleton height={20} width={80} radius="sm" />
              <Skeleton height={20} width={100} radius="sm" />
            </Group>
            <Skeleton height={32} width="50%" />
            <Skeleton height={14} width="90%" />
            <Skeleton height={14} width="70%" />
          </Stack>
          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
            {Array.from({ length: SECTION_CARDS }, (_, index) => (
              <Card key={index} p="md" radius="md" withBorder>
                <Stack gap="xs">
                  <Group gap="xs">
                    <Skeleton height={34} circle />
                    <Skeleton height={18} width="50%" />
                  </Group>
                  <Skeleton height={20} width={90} radius="xl" />
                  <Skeleton height={14} width="40%" />
                  <Skeleton height={14} width="60%" />
                  <Skeleton height={36} radius="xl" mt="sm" />
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
        </Stack>
      </Card>
    </Stack>
  );
}
