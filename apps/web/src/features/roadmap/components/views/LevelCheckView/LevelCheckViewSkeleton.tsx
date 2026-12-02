import { Card, Group, Skeleton, Stack } from "@mantine/core";

import { Page } from "@/shared/components/Page";

/** Stands in for the level check page: its title and one card. */
export function LevelCheckViewSkeleton() {
  return (
    <Page width="focus">
      <Stack gap="lg" aria-busy="true">
        <Skeleton h={36} w={240} />
        <Skeleton h={16} w="80%" />
        <Card withBorder radius="lg">
          <Stack gap="md">
            <Skeleton h={22} w={280} />
            <Skeleton h={44} radius="md" />
            <Skeleton h={44} radius="md" />
            <Group>
              <Skeleton h={36} w={200} radius="md" />
            </Group>
          </Stack>
        </Card>
      </Stack>
    </Page>
  );
}
