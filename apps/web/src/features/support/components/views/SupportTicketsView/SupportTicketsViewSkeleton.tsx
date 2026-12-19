import { Paper, Skeleton, Stack } from "@mantine/core";
import { Page } from "@/shared/components/Page";
import { TicketListSkeleton } from "../../blocks/TicketList/TicketListSkeleton";
export function SupportTicketsViewSkeleton({
  admin = false,
}: {
  admin?: boolean;
}) {
  return (
    <Page width="focus">
      <Stack>
        <Skeleton height={36} width="60%" />
        {!admin && (
          <Paper withBorder p="lg">
            <Stack>
              <Skeleton height={22} width="60%" />
              <Skeleton height={42} />
              <Skeleton height={130} />
              <Skeleton height={42} />
            </Stack>
          </Paper>
        )}
        {admin && <Skeleton height={42} />}
        <TicketListSkeleton />
      </Stack>
    </Page>
  );
}
