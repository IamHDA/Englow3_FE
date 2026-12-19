import { Paper, Skeleton, Stack } from "@mantine/core";
export function TicketListSkeleton() {
  return (
    <Stack aria-label="Đang tải ticket / Loading tickets">
      {[0, 1, 2].map((key) => (
        <Paper withBorder p="md" key={key}>
          <Stack gap="sm">
            <Skeleton height={22} width="65%" />
            <Skeleton height={16} />
            <Skeleton height={16} width="80%" />
            <Skeleton height={28} width={100} />
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}
