import { Skeleton, Stack } from "@mantine/core";

/** The list of conversations on its way: a few threads, each a title line and a message count. */
export function TutorHistoryListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <Stack gap={4} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <Stack key={index} gap={3} px={10} py={8} mih={48}>
          <Skeleton height={14} width="75%" my={2} radius="sm" />
          <Skeleton height={12} width="35%" my={2} radius="sm" />
        </Stack>
      ))}
    </Stack>
  );
}
