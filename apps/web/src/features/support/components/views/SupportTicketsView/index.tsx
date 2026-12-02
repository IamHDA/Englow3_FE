"use client";
import { supportCopy } from "../../../constants/copy";

import { useState } from "react";
import {
  Alert,
  Anchor,
  Badge,
  Button,
  Divider,
  Group,
  Image,
  Modal,
  Pagination,
  Select,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { RefreshCw } from "lucide-react";
import {
  SupportTicketStatus,
  type SupportTicketFieldsFragment,
} from "@/lib/graphql/generated";
import {
  useMySupportTicketsQuery,
  useAdminSupportTicketsQuery,
  useCreateSupportTicketMutation,
  useStartSupportImageUploadMutation,
  useHandleSupportTicketMutation,
} from "@/lib/graphql/generated/hooks";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAuth } from "@/features/auth";
import { errorCodeOf } from "@/shared/network/loadError";
import {
  PAGE_SIZE,
  supportStatuses,
  UPLOAD_TIMEOUT_MS,
} from "../../../constants/support";
import type {
  TicketFormValues,
  HandleTicketFormValues,
} from "../../../schemas/ticket";
import { supportError } from "../../../errors";
import { CreateTicketForm } from "../../blocks/CreateTicketForm";
import { HandleTicketForm } from "../../blocks/HandleTicketForm";
import { TicketList } from "../../blocks/TicketList";
import { TicketListSkeleton } from "../../blocks/TicketList/TicketListSkeleton";

export function SupportTicketsView({ admin = false }: { admin?: boolean }) {
  const { isVi } = useLanguage();
  const copy = supportCopy[isVi ? "vi" : "en"];
  const { session } = useAuth();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<SupportTicketStatus | null>(null);
  const [selected, setSelected] = useState<SupportTicketFieldsFragment | null>(
    null,
  );
  const mine = useMySupportTicketsQuery({
    variables: { page: page - 1, size: PAGE_SIZE },
    skip: admin || !session,
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });
  const queue = useAdminSupportTicketsQuery({
    variables: { page: page - 1, size: PAGE_SIZE, status },
    skip: !admin || !session,
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });
  const [create] = useCreateSupportTicketMutation();
  const [startUpload] = useStartSupportImageUploadMutation();
  const [handle] = useHandleSupportTicketMutation();
  const query = admin ? queue : mine;
  const tickets = admin
    ? queue.data?.adminSupportTickets
    : mine.data?.mySupportTickets;
  const refresh = () => {
    void query.refetch().catch(() => undefined);
  };
  const send = async (values: TicketFormValues) => {
    let imageId: string | undefined;
    if (values.image) {
      const upload = await startUpload({
        variables: {
          contentType: values.image.type,
          contentLength: values.image.size,
        },
      });
      const target = upload.data?.startSupportImageUpload;
      if (!target) throw new Error("No upload authorization");
      const result = await fetch(target.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": target.contentType },
        body: values.image,
        signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
      });
      if (!result.ok) throw new Error("Screenshot upload failed");
      imageId = target.imageId;
    }
    const result = await create({
      variables: {
        input: {
          title: values.title,
          description: values.description,
          imageId,
        },
      },
    });
    if (!result.data) throw new Error("Ticket was not returned");
    notifications.show({
      color: "teal",
      message: copy.ticketSent,
    });
    if (page !== 1) setPage(1);
    else refresh();
  };
  const save = async (
    ticket: SupportTicketFieldsFragment,
    values: HandleTicketFormValues,
  ) => {
    const result = await handle({
      variables: {
        id: ticket.id,
        input: { ...values, version: ticket.version },
      },
    });
    if (!result.data) throw new Error("Ticket update was not returned");
    setSelected(null);
    notifications.show({
      color: "teal",
      message: copy.ticketUpdated,
    });
    refresh();
  };
  const title = admin ? copy.supportTickets : copy.supportReportAnIssue;
  if (!session)
    return (
      <Page>
        <Alert color="orange">{copy.signInRequired}</Alert>
      </Page>
    );
  return (
    <Page width="focus">
      <PageHeader
        title={title}
        description={admin ? copy.adminDescription : copy.userDescription}
      />
      {!admin && <CreateTicketForm onSubmit={send} />}
      <Group justify="space-between">
        <Title order={2} size="h3">
          {admin ? copy.ticketQueue : copy.yourTickets}
        </Title>
        <Button
          variant="subtle"
          leftSection={<RefreshCw size={16} />}
          onClick={refresh}
          disabled={query.loading || !session}
        >
          {copy.refresh}
        </Button>
      </Group>
      {admin && (
        <Select
          label={copy.filterByStatus}
          placeholder={copy.allStatuses}
          clearable
          value={status}
          data={Object.entries(supportStatuses).map(([value, copy]) => ({
            value,
            label: isVi ? copy.vi : copy.en,
          }))}
          onChange={(value) => {
            setStatus(
              value
                ? SupportTicketStatus[value as keyof typeof SupportTicketStatus]
                : null,
            );
            setPage(1);
          }}
        />
      )}
      {query.error && (
        <Alert color="red" role="alert">
          {errorCodeOf(query.error) === "FORBIDDEN"
            ? copy.queueForbidden
            : supportError(query.error, isVi)}
        </Alert>
      )}
      {query.loading ? (
        <TicketListSkeleton />
      ) : (
        tickets && (
          <Stack>
            {tickets.items.length === 0 ? (
              <Text c="dimmed">{copy.empty}</Text>
            ) : (
              <TicketList
                tickets={tickets.items}
                isVi={isVi}
                onSelect={setSelected}
              />
            )}
            {tickets.totalPages > 1 && (
              <Pagination
                total={tickets.totalPages}
                value={page}
                onChange={setPage}
                aria-label={copy.ticketPages}
              />
            )}
          </Stack>
        )
      )}
      <Modal
        opened={selected !== null}
        onClose={() => setSelected(null)}
        title={copy.ticketDetails}
        size="lg"
      >
        {selected && (
          <Stack>
            <Group justify="space-between">
              <Title order={2} size="h3" style={{ overflowWrap: "anywhere" }}>
                {selected.title}
              </Title>
              <Badge color={supportStatuses[selected.status].color}>
                {isVi
                  ? supportStatuses[selected.status].vi
                  : supportStatuses[selected.status].en}
              </Badge>
            </Group>
            <Text size="xs" c="dimmed">
              {copy.ticketId}: {selected.id}
            </Text>
            <Text size="xs" c="dimmed">
              {copy.updated}:{" "}
              {new Date(selected.updatedAt).toLocaleString(copy.locale)}
            </Text>
            <Text style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
              {selected.description}
            </Text>
            {selected.imageUrl && (
              <Anchor
                href={selected.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={selected.imageUrl}
                  alt={copy.attachedIssueScreenshot}
                  mah={360}
                  fit="contain"
                />
                <Text size="sm">{copy.openScreenshot}</Text>
              </Anchor>
            )}
            <Divider />
            {admin ? (
              <HandleTicketForm
                key={`${selected.id}:${selected.version}`}
                ticket={selected}
                onSubmit={(values) => save(selected, values)}
              />
            ) : (
              <Stack gap="xs">
                <Title order={3} size="h4">
                  {copy.supportResponse}
                </Title>
                <Text
                  style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
                >
                  {selected.response || copy.awaitingResponse}
                </Text>
              </Stack>
            )}
          </Stack>
        )}
      </Modal>
    </Page>
  );
}
