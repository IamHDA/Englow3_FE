"use client";

import {
  ActionIcon,
  Button,
  Group,
  Paper,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { Pencil, Plus, Trash2, Upload } from "lucide-react";
import type { PersonalFlashcardFieldsFragment } from "@/lib/graphql/generated";
import { useLanguage } from "@/shared/hooks/useLanguage";

/** The cards of a learner's own set, each with its edit and delete actions. */
export function PersonalCardTable({
  cards,
  busy,
  onAdd,
  onImport,
  onEdit,
  onDelete,
}: {
  cards: PersonalFlashcardFieldsFragment[];
  busy: boolean;
  onAdd: () => void;
  onImport: () => void;
  onEdit: (card: PersonalFlashcardFieldsFragment) => void;
  onDelete: (card: PersonalFlashcardFieldsFragment) => void;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);

  return (
    <Paper withBorder radius="md" p="lg">
      <Stack gap="md">
        <Group justify="space-between">
          <Title order={3} fz="lg">
            {tr("Thẻ", "Cards")} ({cards.length})
          </Title>
          <Group>
            <Button
              variant="light"
              leftSection={<Upload size={16} />}
              onClick={onImport}
              disabled={busy}
            >
              {tr("Nhập thẻ", "Import cards")}
            </Button>
            <Button
              variant="light"
              leftSection={<Plus size={16} />}
              onClick={onAdd}
              disabled={busy}
            >
              {tr("Thêm thẻ", "Add a card")}
            </Button>
          </Group>
        </Group>
        {cards.length === 0 ? (
          <Text c="dimmed" fz="sm" ta="center" py="md">
            {tr(
              "Bộ thẻ chưa có thẻ nào. Thêm thẻ đầu tiên để bắt đầu học.",
              "This set has no cards yet. Add the first one to start studying.",
            )}
          </Text>
        ) : (
          <Table.ScrollContainer minWidth={480}>
            <Table verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>{tr("Từ / cụm từ", "Word / phrase")}</Table.Th>
                  <Table.Th>{tr("Nghĩa", "Meaning")}</Table.Th>
                  <Table.Th ta="right">{tr("Thao tác", "Actions")}</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {cards.map((card) => (
                  <Table.Tr key={card.id}>
                    <Table.Td>
                      <Text fw={700} c="indigo">
                        {card.lemma}
                      </Text>
                      {card.partOfSpeech && (
                        <Text fz="xs" c="dimmed">
                          {card.partOfSpeech}
                        </Text>
                      )}
                    </Table.Td>
                    <Table.Td>
                      <Text fz="sm">{card.definitionVi}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={4} justify="flex-end" wrap="nowrap">
                        <ActionIcon
                          variant="subtle"
                          aria-label={tr(
                            `Sửa thẻ ${card.lemma}`,
                            `Edit card ${card.lemma}`,
                          )}
                          disabled={busy}
                          onClick={() => onEdit(card)}
                        >
                          <Pencil size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          aria-label={tr(
                            `Xóa thẻ ${card.lemma}`,
                            `Delete card ${card.lemma}`,
                          )}
                          disabled={busy}
                          onClick={() => onDelete(card)}
                        >
                          <Trash2 size={16} />
                        </ActionIcon>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Stack>
    </Paper>
  );
}
