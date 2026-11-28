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
  Radio,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { Globe, Lock, Plus, Trash2, Users } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
  useWatch,
} from "react-hook-form";
import { FlashcardSetVisibility } from "@/lib/graphql/generated";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  CEFR_LEVELS,
  PERSONAL_SET_LIMITS,
} from "../../../constants/personalSets";
import {
  EMPTY_PERSONAL_CARD,
  personalSetSchema,
  type PersonalSetValues,
} from "../../../personalSetSchema";
import { PersonalCardFields } from "../../parts/PersonalCardFields";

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
  const visibility = useWatch({ control, name: "visibility" });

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
                      value={FlashcardSetVisibility.PRIVATE}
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
                      value={FlashcardSetVisibility.PUBLIC}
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
                              "Mọi học viên đều tìm thấy và học được, trừ người đã chặn hoặc bị bạn chặn.",
                              "Every learner can find and study it, except anyone you blocked or who blocked you.",
                            )}
                          </Text>
                        </Stack>
                      </Group>
                    </Radio.Card>
                    <Radio.Card
                      value={FlashcardSetVisibility.SELECTED_FRIENDS}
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
            {visibility === FlashcardSetVisibility.SELECTED_FRIENDS &&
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
              {cards.fields.map((card, index) => (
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
                        onClick={() => cards.remove(index)}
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
              <Button
                variant="light"
                leftSection={<Plus size={16} />}
                disabled={
                  submitting || cards.fields.length >= PERSONAL_SET_LIMITS.cards
                }
                onClick={() => cards.append({ ...EMPTY_PERSONAL_CARD })}
              >
                {tr("Thêm thẻ", "Add a card")}
              </Button>
            </Stack>
          </Paper>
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
