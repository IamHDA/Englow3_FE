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
  supportMutations,
  supportQueries,
  type SupportTicket,
} from "@englow3/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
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
  const [selected, setSelected] = useState<SupportTicket | null>(null);
  // A list is read again each time it opens: it is what other people have
  // sent or answered since, so it is never shown as current from before.
  const mine = useQuery({
    ...supportQueries.mine(api, { page: page - 1, size: PAGE_SIZE }),
    enabled: !admin && !!session,
  });
  const queue = useQuery({
    ...supportQueries.queue(api, { page: page - 1, size: PAGE_SIZE, status }),
    enabled: admin && !!session,
  });
  const create = useMutation(supportMutations.create(api));
  const startUpload = useMutation(supportMutations.startImageUpload(api));
  const handle = useMutation(supportMutations.handle(api));
  const query = admin ? queue : mine;
  const tickets = query.data;
  const loading = query.isFetching;
  const refresh = () => {
    void query.refetch();
  };
  const send = async (values: TicketFormValues) => {
    let imageId: string | undefined;
    if (values.image) {
      const target = await startUpload.mutateAsync({
        contentType: values.image.type,
        contentLength: values.image.size,
      });
      const result = await fetch(target.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": target.contentType },
        body: values.image,
        signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
      });
      if (!result.ok) throw new Error("Screenshot upload failed");
      imageId = target.imageId;
    }
    await create.mutateAsync({
      title: values.title,
      description: values.description,
      imageId,
    });
    notifications.show({
      color: "teal",
      message: copy.ticketSent,
    });
    if (page !== 1) setPage(1);
    else refresh();
  };
  const save = async (
    ticket: SupportTicket,
    values: HandleTicketFormValues,
  ) => {
    await handle.mutateAsync({
      id: ticket.id,
      ...values,
      version: ticket.version,
    });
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
          disabled={loading || !session}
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
      {loading ? (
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
