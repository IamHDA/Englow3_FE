import { supportCopy } from "../../../constants/copy";
import { Badge, Button, Group, Paper, Stack, Text } from "@mantine/core";
import type { SupportTicketFieldsFragment } from "@/lib/graphql/generated";
import { supportStatuses } from "../../../constants/support";
export function TicketList({
  tickets,
  isVi,
  onSelect,
}: {
  tickets: SupportTicketFieldsFragment[];
  isVi: boolean;
  onSelect: (ticket: SupportTicketFieldsFragment) => void;
}) {
  const copy = supportCopy[isVi ? "vi" : "en"];
  return (
    <Stack>
      {tickets.map((ticket) => {
        const status = supportStatuses[ticket.status];
        return (
          <Paper key={ticket.id} withBorder p="md" radius="md">
            <Stack gap="xs">
              <Group justify="space-between" align="start">
                <Text fw={600} style={{ overflowWrap: "anywhere" }}>
                  {ticket.title}
                </Text>
                <Badge color={status.color}>
                  {isVi ? status.vi : status.en}
                </Badge>
              </Group>
              <Text size="sm" c="dimmed" lineClamp={2}>
                {ticket.description}
              </Text>
              <Group justify="space-between">
                <Text size="xs" c="dimmed">
                  {new Date(ticket.createdAt).toLocaleString(copy.locale)}
                </Text>
                <Button
                  variant="light"
                  size="xs"
                  onClick={() => onSelect(ticket)}
                  aria-label={`${copy.viewTicket}: ${ticket.title}`}
                >
                  {copy.viewDetails}
                </Button>
              </Group>
            </Stack>
          </Paper>
        );
      })}
    </Stack>
  );
}
