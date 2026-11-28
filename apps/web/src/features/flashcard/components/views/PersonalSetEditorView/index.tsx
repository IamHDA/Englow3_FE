"use client";

import { Button, Group, Modal, Stack, Text, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FlashcardSetVisibility,
  type PersonalFlashcardFieldsFragment,
  type PersonalFlashcardSetFieldsFragment,
} from "@/lib/graphql/generated";
// Import thẳng từ "hooks" chứ không qua barrel: barrel cố ý không re-export
// hooks để Server Component không kéo theo "@apollo/client/react".
import {
  useAddMyFlashcardMutation,
  useCreateMyFlashcardSetMutation,
  useDeleteMyFlashcardMutation,
  useDeleteMyFlashcardSetMutation,
  useFlashcardTopicsQuery,
  useFriendsQuery,
  useMyFlashcardSetQuery,
  useUpdateMyFlashcardMutation,
  useUpdateMyFlashcardSetMutation,
} from "@/lib/graphql/generated/hooks";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { Page } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";
import {
  FRIEND_PICKER_PAGE_SIZE,
  PERSONAL_SET_REFUSALS,
} from "../../../constants/personalSets";
import {
  EMPTY_PERSONAL_CARD,
  toPersonalCardInput,
  toPersonalSetInput,
  type PersonalCardValues,
  type PersonalSetValues,
} from "../../../personalSetSchema";
import { FlashcardVisibilityBadge } from "../../blocks/FlashcardVisibilityBadge";
import { PersonalCardForm } from "../../blocks/PersonalCardForm";
import { PersonalCardTable } from "../../blocks/PersonalCardTable";
import { PersonalSetEditorSkeleton } from "../../blocks/PersonalSetEditorSkeleton";
import { PersonalSetForm } from "../../blocks/PersonalSetForm";

const MY_SETS_HREF = "/study/flashcards?scope=MINE";

const NEW_SET: PersonalSetValues = {
  name: "",
  description: "",
  topic: "",
  targetLevel: "",
  visibility: FlashcardSetVisibility.PRIVATE,
  friendIds: [],
  cards: [{ ...EMPTY_PERSONAL_CARD }],
};

function valuesOf(set: PersonalFlashcardSetFieldsFragment): PersonalSetValues {
  return {
    name: set.name,
    description: set.description,
    topic: set.topic,
    targetLevel: (set.targetLevel ?? "") as PersonalSetValues["targetLevel"],
    visibility: set.visibility,
    friendIds: set.sharedWith.map((person) => person.id),
    cards: [],
  };
}

function cardValuesOf(
  card: PersonalFlashcardFieldsFragment,
): PersonalCardValues {
  return {
    lemma: card.lemma,
    definitionVi: card.definitionVi,
    partOfSpeech: card.partOfSpeech ?? "",
    ipaUs: card.ipaUs ?? "",
    definitionEn: card.definitionEn ?? "",
    exampleSentence: card.exampleSentence ?? "",
    exampleTranslationVi: card.exampleTranslationVi ?? "",
    mnemonicTipVi: card.mnemonicTipVi ?? "",
  };
}

/** Which card the modal is editing: a new one, or an existing one. */
type CardEditing =
  { kind: "new" } | { kind: "existing"; card: PersonalFlashcardFieldsFragment };

/**
 * Creating a learner's own set (no `setId`) or editing one. Details and who
 * can see the set are saved together; cards of an existing set are added,
 * changed and removed one at a time.
 */
export function PersonalSetEditorView({ setId }: { setId?: string }) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const router = useRouter();
  const editing = setId !== undefined;

  const setQuery = useMyFlashcardSetQuery({
    variables: { id: setId ?? "" },
    skip: !editing,
    fetchPolicy: "cache-and-network",
  });
  const friendsQuery = useFriendsQuery({
    variables: { page: 0, size: FRIEND_PICKER_PAGE_SIZE },
  });
  const topicsQuery = useFlashcardTopicsQuery();

  const [createSet, createState] = useCreateMyFlashcardSetMutation();
  const [updateSet, updateState] = useUpdateMyFlashcardSetMutation();
  const [deleteSet, deleteState] = useDeleteMyFlashcardSetMutation();
  const [addCard, addState] = useAddMyFlashcardMutation();
  const [updateCard, updateCardState] = useUpdateMyFlashcardMutation();
  const [deleteCard, deleteCardState] = useDeleteMyFlashcardMutation();

  const [cardEditing, setCardEditing] = useState<CardEditing | null>(null);
  const [cardToDelete, setCardToDelete] =
    useState<PersonalFlashcardFieldsFragment | null>(null);
  const [confirmingSetDelete, setConfirmingSetDelete] = useState(false);

  const refuse = (failure: unknown) => {
    const copy = PERSONAL_SET_REFUSALS[backendCodeOf(failure) ?? ""];
    notifications.show({
      color: "red",
      message: copy
        ? isVi
          ? copy.vi
          : copy.en
        : tr(
            "Chưa lưu được. Kiểm tra kết nối rồi thử lại.",
            "Could not save. Check the connection and try again.",
          ),
    });
  };

  const friends = (friendsQuery.data?.friends.items ?? []).map((friend) => ({
    id: friend.userId,
    displayName: friend.displayName,
  }));
  const topics = topicsQuery.data?.flashcardCatalogueInfo.topics ?? [];

  if (editing && setQuery.loading && !setQuery.data) {
    return <PersonalSetEditorSkeleton />;
  }
  if (editing && (setQuery.error || !setQuery.data)) {
    return (
      <Page>
        <LoadErrorState
          error={setQuery.error}
          thing={{ vi: "bộ thẻ", en: "set" }}
          back={{
            href: MY_SETS_HREF,
            label: tr("Về bộ thẻ của tôi", "Back to my sets"),
          }}
          onRetry={() => void setQuery.refetch().catch(() => undefined)}
        />
      </Page>
    );
  }

  const set = setQuery.data?.myFlashcardSet ?? null;

  async function handleSaveSet(values: PersonalSetValues) {
    try {
      if (set) {
        await updateSet({
          variables: {
            id: set.id,
            input: toPersonalSetInput(values, set.version),
          },
        });
        notifications.show({
          color: "teal",
          message: tr("Đã lưu bộ thẻ.", "Set saved."),
        });
      } else {
        const result = await createSet({
          variables: { input: toPersonalSetInput(values, null) },
        });
        const id = result.data?.createMyFlashcardSet.id;
        notifications.show({
          color: "teal",
          message: tr("Đã tạo bộ thẻ.", "Set created."),
        });
        if (id) router.push(`/study/flashcards/${id}`);
      }
    } catch (failure) {
      refuse(failure);
    }
  }

  async function handleSaveCard(values: PersonalCardValues) {
    if (!set || !cardEditing) return;
    try {
      if (cardEditing.kind === "new") {
        await addCard({
          variables: { setId: set.id, input: toPersonalCardInput(values) },
        });
        await setQuery.refetch();
      } else {
        await updateCard({
          variables: {
            setId: set.id,
            cardId: cardEditing.card.id,
            input: toPersonalCardInput(values),
          },
        });
      }
      setCardEditing(null);
    } catch (failure) {
      refuse(failure);
    }
  }

  async function handleDeleteCard() {
    if (!set || !cardToDelete) return;
    try {
      await deleteCard({
        variables: { setId: set.id, cardId: cardToDelete.id },
      });
      await setQuery.refetch();
      setCardToDelete(null);
    } catch (failure) {
      refuse(failure);
    }
  }

  async function handleDeleteSet() {
    if (!set) return;
    try {
      await deleteSet({ variables: { id: set.id } });
      notifications.show({
        color: "teal",
        message: tr("Đã xóa bộ thẻ.", "Set deleted."),
      });
      router.push(MY_SETS_HREF);
    } catch (failure) {
      refuse(failure);
      setConfirmingSetDelete(false);
    }
  }

  const cardBusy =
    addState.loading || updateCardState.loading || deleteCardState.loading;

  return (
    <Page>
      <Stack gap="lg">
        <Group justify="space-between">
          <Button
            component={Link}
            href={set ? `/study/flashcards/${set.id}` : MY_SETS_HREF}
            variant="subtle"
            color="gray"
            leftSection={<ArrowLeft size={18} />}
          >
            {set
              ? tr("Về bộ thẻ", "Back to the set")
              : tr("Về bộ thẻ của tôi", "Back to my sets")}
          </Button>
          {set && (
            <Button
              variant="subtle"
              color="red"
              leftSection={<Trash2 size={16} />}
              onClick={() => setConfirmingSetDelete(true)}
            >
              {tr("Xóa bộ thẻ", "Delete set")}
            </Button>
          )}
        </Group>

        <Group gap="sm" align="center">
          <Title order={2}>
            {set
              ? tr("Sửa bộ thẻ", "Edit set")
              : tr("Tạo bộ thẻ mới", "Create a set")}
          </Title>
          {set && <FlashcardVisibilityBadge visibility={set.visibility} />}
        </Group>

        <PersonalSetForm
          // Remounted on each saved version, so the form starts from what the
          // server now holds rather than being reset from an effect.
          key={set ? `${set.id}:${set.version}` : "new"}
          mode={set ? "edit" : "create"}
          defaultValues={set ? valuesOf(set) : NEW_SET}
          friends={friends}
          friendsLoading={friendsQuery.loading}
          topicSuggestions={topics}
          submitting={createState.loading || updateState.loading}
          onSubmit={handleSaveSet}
        />

        {set && (
          <PersonalCardTable
            cards={set.cards}
            busy={cardBusy}
            onAdd={() => setCardEditing({ kind: "new" })}
            onEdit={(card) => setCardEditing({ kind: "existing", card })}
            onDelete={setCardToDelete}
          />
        )}
      </Stack>

      <Modal
        opened={cardEditing !== null}
        onClose={() => setCardEditing(null)}
        title={
          cardEditing?.kind === "existing"
            ? tr("Sửa thẻ", "Edit card")
            : tr("Thêm thẻ", "Add a card")
        }
        size="lg"
      >
        {cardEditing && (
          <PersonalCardForm
            defaultValues={
              cardEditing.kind === "existing"
                ? cardValuesOf(cardEditing.card)
                : EMPTY_PERSONAL_CARD
            }
            submitting={addState.loading || updateCardState.loading}
            onSubmit={handleSaveCard}
            onCancel={() => setCardEditing(null)}
          />
        )}
      </Modal>

      <Modal
        opened={cardToDelete !== null}
        onClose={() => setCardToDelete(null)}
        title={tr("Xóa thẻ?", "Delete this card?")}
      >
        <Stack gap="md">
          <Text fz="sm">
            {tr(
              `Thẻ "${cardToDelete?.lemma ?? ""}" và tiến độ học của mọi người trên thẻ này sẽ bị xóa.`,
              `"${cardToDelete?.lemma ?? ""}" and everyone's progress on it will be deleted.`,
            )}
          </Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setCardToDelete(null)}>
              {tr("Hủy", "Cancel")}
            </Button>
            <Button
              color="red"
              loading={deleteCardState.loading}
              onClick={() => void handleDeleteCard()}
            >
              {tr("Xóa thẻ", "Delete card")}
            </Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={confirmingSetDelete}
        onClose={() => setConfirmingSetDelete(false)}
        title={tr("Xóa bộ thẻ?", "Delete this set?")}
      >
        <Stack gap="md">
          <Text fz="sm">
            {tr(
              "Bộ thẻ, tất cả thẻ trong đó và tiến độ học của mọi người sẽ bị xóa. Không hoàn tác được.",
              "The set, all of its cards and everyone's progress on them will be deleted. This cannot be undone.",
            )}
          </Text>
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={() => setConfirmingSetDelete(false)}
            >
              {tr("Hủy", "Cancel")}
            </Button>
            <Button
              color="red"
              loading={deleteState.loading}
              onClick={() => void handleDeleteSet()}
            >
              {tr("Xóa bộ thẻ", "Delete set")}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Page>
  );
}
