"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ActionIcon,
  Alert,
  Anchor,
  Autocomplete,
  Button,
  Flex,
  Group,
  MultiSelect,
  Paper,
  Pagination,
  Radio,
  Select,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { Globe, Lock, Plus, Trash2, Upload, Users } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
  useWatch,
} from "react-hook-form";
import type { FlashcardSetVisibility } from "@englow3/api";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  CEFR_LEVELS,
  PERSONAL_SET_LIMITS,
} from "../../../constants/personalSets";
import {
  EMPTY_PERSONAL_CARD,
  personalSetSchema,
  type PersonalCardValues,
  type PersonalSetValues,
} from "../../../personalSetSchema";
import { PersonalCardFields } from "../../parts/PersonalCardFields";
import { PersonalFlashcardImport } from "../PersonalFlashcardImport";

export interface FriendOption {
  id: string;
  displayName: string;
}

/**
 * A learner's own set: its details, who can see it, and - when it is being
 * created - its first cards. Once a set exists its cards are edited one at a
 * time elsewhere, so that progress on an untouched card is never disturbed.
 */
export function PersonalSetForm({
  mode,
  defaultValues,
  friends,
  friendsLoading,
  topicSuggestions,
  submitting,
  onSubmit,
}: {
  mode: "create" | "edit";
  defaultValues: PersonalSetValues;
  friends: FriendOption[];
  friendsLoading: boolean;
  topicSuggestions: string[];
  submitting: boolean;
  onSubmit: (values: PersonalSetValues) => Promise<void>;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const schema = useMemo(() => personalSetSchema(isVi), [isVi]);
  const form = useForm<PersonalSetValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = form;
  const cards = useFieldArray({ control, name: "cards" });
  const watchedCards = useWatch({ control, name: "cards" }) ?? [];
  const visibility = useWatch({ control, name: "visibility" });
  const [importOpened, setImportOpened] = useState(false);
  const [importedIndexes, setImportedIndexes] = useState<number[]>([]);
  const [importedPage, setImportedPage] = useState(1);
  const importedIndexSet = useMemo(
    () => new Set(importedIndexes),
    [importedIndexes],
  );
  const isEmptyCard = (card: PersonalCardValues) =>
    Object.values(card).every((value) => !value.trim());
  // Thẻ trống (kể cả thẻ trắng mặc định) sẽ bị thay bằng thẻ nhập từ file, nên
  // không tính vào chỗ còn lại.
  const blankCardCount = watchedCards.filter(isEmptyCard).length;
  const cardsAvailableToImport = Math.max(
    0,
    PERSONAL_SET_LIMITS.cards - (watchedCards.length - blankCardCount),
  );
  const cardsToCompare = watchedCards
    .filter((card) => card.lemma.trim() || card.definitionVi.trim())
    .map(({ lemma, definitionVi }) => ({ lemma, definitionVi }));
  const importedPages = Math.max(1, Math.ceil(importedIndexes.length / 10));
  const visibleImportedIndexes = importedIndexes.slice(
    (importedPage - 1) * 10,
    importedPage * 10,
  );

  const handleImportDraftCards = async (
    importedCards: PersonalCardValues[],
  ) => {
    const current = form.getValues("cards") ?? [];
    const base = current.filter((card) => !isEmptyCard(card));
    if (base.length + importedCards.length > PERSONAL_SET_LIMITS.cards)
      throw new Error(
        tr(
          `Bộ thẻ chỉ nhận tối đa ${PERSONAL_SET_LIMITS.cards} thẻ khi tạo.`,
          `A new set can have at most ${PERSONAL_SET_LIMITS.cards} cards.`,
        ),
      );
    cards.replace([...base, ...importedCards]);
    const newIndexes = importedCards.map((_, index) => base.length + index);
    // Bỏ thẻ trống làm các chỉ số thẻ đã nhập trước đó dịch chỗ, nên tính lại.
    const keptIndexes = current
      .map((card, index) => (isEmptyCard(card) ? -1 : index))
      .filter((index) => index >= 0);
    setImportedIndexes((currentIndexes) => [
      ...currentIndexes
        .map((oldIndex) => keptIndexes.indexOf(oldIndex))
        .filter((newIndex) => newIndex >= 0),
      ...newIndexes,
    ]);
    setImportedPage(1);
    return { importedCount: importedCards.length, skippedCount: 0 };
  };

  const removeDraftCard = (index: number) => {
    cards.remove(index);
    setImportedIndexes((currentIndexes) =>
      currentIndexes
        .filter((cardIndex) => cardIndex !== index)
        .map((cardIndex) => (cardIndex > index ? cardIndex - 1 : cardIndex)),
    );
    setImportedPage(1);
  };

  const removeImportedCards = () => {
    const current = form.getValues("cards") ?? [];
    const remaining = current.filter(
      (_, index) => !importedIndexSet.has(index),
    );
    cards.replace(remaining.length ? remaining : [{ ...EMPTY_PERSONAL_CARD }]);
    setImportedIndexes([]);
    setImportedPage(1);
  };

  const friendData = friends.map((friend) => ({
    value: friend.id,
    label: friend.displayName,
  }));

  return (
    <FormProvider {...form}>
      <Flex
        component="form"
        direction="column"
        gap="lg"
        noValidate
        onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      >
        <Paper withBorder radius="md" p="lg">
          <Stack gap="sm">
            <Title order={3} fz="lg">
              {tr("Thông tin bộ thẻ", "Set details")}
            </Title>
            <TextInput
              label={tr("Tên bộ thẻ", "Set name")}
              withAsterisk
              maxLength={PERSONAL_SET_LIMITS.name}
              disabled={submitting}
              error={errors.name?.message}
              {...register("name")}
            />
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
              <Controller
                control={control}
                name="topic"
                render={({ field }) => (
                  <Autocomplete
                    label={tr("Chủ đề", "Topic")}
                    placeholder={tr("Ví dụ: Du lịch", "e.g. Travel")}
                    withAsterisk
                    data={topicSuggestions}
                    maxLength={PERSONAL_SET_LIMITS.topic}
                    disabled={submitting}
                    error={errors.topic?.message}
                    {...field}
                  />
                )}
              />
              <Controller
                control={control}
                name="targetLevel"
                render={({ field }) => (
                  <Select
                    label={tr("Trình độ", "Level")}
                    data={[
                      { value: "", label: tr("Nhiều trình độ", "Mixed") },
                      ...CEFR_LEVELS.map((level) => ({
                        value: level,
                        label: level,
                      })),
                    ]}
                    allowDeselect={false}
                    disabled={submitting}
                    value={field.value}
                    onChange={(value) => field.onChange(value ?? "")}
                  />
                )}
              />
            </SimpleGrid>
            <Textarea
              label={tr("Mô tả", "Description")}
              autosize
              minRows={2}
              maxLength={PERSONAL_SET_LIMITS.description}
              disabled={submitting}
              error={errors.description?.message}
              {...register("description")}
            />
          </Stack>
        </Paper>

        <Paper withBorder radius="md" p="lg">
          <Stack gap="sm">
            <Title order={3} fz="lg">
              {tr("Ai được xem?", "Who can see it?")}
            </Title>
            <Controller
              control={control}
              name="visibility"
              render={({ field }) => (
                <Radio.Group
                  value={field.value}
                  onChange={(value) =>
                    field.onChange(value as FlashcardSetVisibility)
                  }
                  aria-label={tr("Ai được xem?", "Who can see it?")}
                >
                  <Stack gap="xs">
                    <Radio.Card
                      value={"PRIVATE"}
                      p="sm"
                      radius="md"
                      disabled={submitting}
                    >
                      <Group wrap="nowrap" align="flex-start">
                        <Radio.Indicator />
                        <Lock size={18} />
                        <Stack gap={0}>
                          <Text fw={600} fz="sm">
                            {tr("Riêng tư", "Private")}
                          </Text>
                          <Text fz="xs" c="dimmed">
                            {tr("Chỉ mình bạn thấy.", "Only you can see it.")}
                          </Text>
                        </Stack>
                      </Group>
                    </Radio.Card>
                    <Radio.Card
                      value={"PUBLIC"}
                      p="sm"
                      radius="md"
                      disabled={submitting}
                    >
                      <Group wrap="nowrap" align="flex-start">
                        <Radio.Indicator />
                        <Globe size={18} />
                        <Stack gap={0}>
                          <Text fw={600} fz="sm">
                            {tr("Công khai", "Public")}
                          </Text>
                          <Text fz="xs" c="dimmed">
                            {tr(
                              "Mọi học viên đều tìm thấy và học được.",
                              "Every learner can find and study it.",
                            )}
                          </Text>
                        </Stack>
                      </Group>
                    </Radio.Card>
                    <Radio.Card
                      value={"SELECTED_FRIENDS"}
                      p="sm"
                      radius="md"
                      disabled={submitting}
                    >
                      <Group wrap="nowrap" align="flex-start">
                        <Radio.Indicator />
                        <Users size={18} />
                        <Stack gap={0}>
                          <Text fw={600} fz="sm">
                            {tr("Bạn bè được chọn", "Selected friends")}
                          </Text>
                          <Text fz="xs" c="dimmed">
                            {tr(
                              "Chỉ những người bạn bạn chọn. Nếu hủy kết bạn, người đó không xem được nữa.",
                              "Only the friends you pick. Someone you unfriend loses access.",
                            )}
                          </Text>
                        </Stack>
                      </Group>
                    </Radio.Card>
                  </Stack>
                </Radio.Group>
              )}
            />
            {visibility === "SELECTED_FRIENDS" &&
              (!friendsLoading && friends.length === 0 ? (
                <Alert color="gray" variant="light">
                  {tr(
                    "Bạn chưa có bạn bè nào để chia sẻ. ",
                    "You have no friends to share with yet. ",
                  )}
                  <Anchor component={Link} href="/friends" fz="sm">
                    {tr("Tìm bạn", "Find friends")}
                  </Anchor>
                </Alert>
              ) : (
                <Controller
                  control={control}
                  name="friendIds"
                  render={({ field }) => (
                    <MultiSelect
                      label={tr("Chia sẻ với", "Share with")}
                      placeholder={
                        friendsLoading
                          ? tr("Đang tải danh sách bạn bè…", "Loading friends…")
                          : tr("Chọn bạn bè", "Choose friends")
                      }
                      data={friendData}
                      searchable
                      clearable
                      maxValues={PERSONAL_SET_LIMITS.friends}
                      nothingFoundMessage={tr("Không tìm thấy", "No match")}
                      disabled={submitting || friendsLoading}
                      error={errors.friendIds?.message}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              ))}
          </Stack>
        </Paper>

        {mode === "create" && (
          <Paper withBorder radius="md" p="lg">
            <Stack gap="md">
              <Group justify="space-between">
                <Title order={3} fz="lg">
                  {tr("Thẻ", "Cards")} ({cards.fields.length})
                </Title>
                <Text fz="xs" c="dimmed">
                  {tr(
                    "Có thể thêm thẻ sau khi tạo.",
                    "You can add cards after creating the set.",
                  )}
                </Text>
              </Group>
              <Group>
                <Button
                  variant="light"
                  leftSection={<Upload size={16} />}
                  disabled={submitting || cardsAvailableToImport === 0}
                  onClick={() => setImportOpened(true)}
                >
                  {tr("Nhập thẻ", "Import cards")}
                </Button>
                <Button
                  variant="light"
                  leftSection={<Plus size={16} />}
                  disabled={
                    submitting ||
                    cards.fields.length >= PERSONAL_SET_LIMITS.cards
                  }
                  onClick={() => cards.append({ ...EMPTY_PERSONAL_CARD })}
                >
                  {tr("Thêm thẻ thủ công", "Add a card manually")}
                </Button>
              </Group>
              {importedIndexes.length > 0 && (
                <Paper withBorder radius="md" p="sm">
                  <Stack gap="sm">
                    <Group justify="space-between">
                      <Title order={4} fz="sm">
                        {tr(
                          `Thẻ đã nhập (${importedIndexes.length})`,
                          `Imported cards (${importedIndexes.length})`,
                        )}
                      </Title>
                      <Button
                        variant="subtle"
                        color="red"
                        size="compact-sm"
                        disabled={submitting}
                        onClick={removeImportedCards}
                      >
                        {tr("Xóa thẻ đã nhập", "Remove imported cards")}
                      </Button>
                    </Group>
                    <Table.ScrollContainer minWidth={420}>
                      <Table striped withTableBorder>
                        <Table.Thead>
                          <Table.Tr>
                            <Table.Th>{tr("Dòng", "Card")}</Table.Th>
                            <Table.Th>
                              {tr("Từ tiếng Anh", "English term")}
                            </Table.Th>
                            <Table.Th>
                              {tr("Nghĩa tiếng Việt", "Vietnamese meaning")}
                            </Table.Th>
                          </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                          {visibleImportedIndexes.map((index) => (
                            <Table.Tr key={`imported-${index}`}>
                              <Table.Td>{index + 1}</Table.Td>
                              <Table.Td>{watchedCards[index]?.lemma}</Table.Td>
                              <Table.Td>
                                {watchedCards[index]?.definitionVi}
                              </Table.Td>
                            </Table.Tr>
                          ))}
                        </Table.Tbody>
                      </Table>
                    </Table.ScrollContainer>
                    {importedPages > 1 && (
                      <Group justify="center">
                        <Pagination
                          value={importedPage}
                          total={importedPages}
                          onChange={setImportedPage}
                          getItemProps={(pageNumber) => ({
                            "aria-label": tr(
                              `Trang ${pageNumber}`,
                              `Page ${pageNumber}`,
                            ),
                          })}
                        />
                      </Group>
                    )}
                  </Stack>
                </Paper>
              )}
              {cards.fields
                .map((card, index) => ({ card, index }))
                .filter(({ index }) => !importedIndexSet.has(index))
                .map(({ card, index }) => (
                  <Paper
                    key={card.id}
                    withBorder
                    radius="md"
                    p="sm"
                    bg="var(--mantine-color-default-hover)"
                  >
                    <Stack gap="xs">
                      <Group justify="space-between">
                        <Text fz="sm" fw={600}>
                          {tr("Thẻ", "Card")} {index + 1}
                        </Text>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          aria-label={tr(
                            `Xóa thẻ ${index + 1}`,
                            `Remove card ${index + 1}`,
                          )}
                          disabled={submitting}
                          onClick={() => removeDraftCard(index)}
                        >
                          <Trash2 size={16} />
                        </ActionIcon>
                      </Group>
                      <PersonalCardFields
                        prefix={`cards.${index}.`}
                        disabled={submitting}
                      />
                    </Stack>
                  </Paper>
                ))}
            </Stack>
          </Paper>
        )}

        {mode === "create" && (
          <PersonalFlashcardImport
            opened={importOpened}
            mode="create"
            existingCards={cardsToCompare}
            maxCards={cardsAvailableToImport}
            onConfirm={handleImportDraftCards}
            onClose={() => setImportOpened(false)}
          />
        )}

        <Group justify="flex-end">
          <Button type="submit" loading={submitting}>
            {mode === "create"
              ? tr("Tạo bộ thẻ", "Create set")
              : tr("Lưu thay đổi", "Save changes")}
          </Button>
        </Group>
      </Flex>
    </FormProvider>
  );
}
