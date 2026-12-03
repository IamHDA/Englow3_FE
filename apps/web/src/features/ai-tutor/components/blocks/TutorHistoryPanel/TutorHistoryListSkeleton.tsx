import { Group, Skeleton, Stack } from "@mantine/core";

/** The list of conversations on its way: a few threads, each an icon, a title line and a message count. */
export function TutorHistoryListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <Stack gap={4} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <Group key={index} wrap="nowrap" align="flex-start" p={12} mih={52}>
          <Skeleton height={18} width={18} radius="sm" />
          <Stack gap={3} flex={1} miw={0}>
            <Skeleton height={14} width="75%" my={4} radius="sm" />
            <Skeleton height={12} width="35%" my={3} radius="sm" />
          </Stack>
        </Group>
      ))}
    </Stack>
  );
}
