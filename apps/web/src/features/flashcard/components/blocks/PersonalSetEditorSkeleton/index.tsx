import { Group, Paper, Skeleton, Stack } from "@mantine/core";
import { Page } from "@/shared/components/Page";

/** The editor's shape: back link, details card, audience card, card list. */
export function PersonalSetEditorSkeleton() {
  return (
    <Page>
      <Stack gap="lg" aria-busy="true">
        <Group justify="space-between">
          <Skeleton h={36} w={160} />
          <Skeleton h={36} w={120} />
        </Group>
        <Skeleton h={32} w="40%" />
        <Paper withBorder radius="md" p="lg">
          <Stack gap="sm">
            <Skeleton h={20} w={140} />
            <Skeleton h={56} />
            <Group grow>
              <Skeleton h={56} />
              <Skeleton h={56} />
            </Group>
            <Skeleton h={80} />
          </Stack>
        </Paper>
        <Paper withBorder radius="md" p="lg">
          <Stack gap="xs">
            <Skeleton h={20} w={140} />
            <Skeleton h={56} />
            <Skeleton h={56} />
            <Skeleton h={56} />
          </Stack>
        </Paper>
        <Paper withBorder radius="md" p="lg">
          <Stack gap="xs">
            <Skeleton h={20} w={100} />
            <Skeleton h={40} />
            <Skeleton h={40} />
            <Skeleton h={40} />
          </Stack>
        </Paper>
      </Stack>
    </Page>
  );
}
