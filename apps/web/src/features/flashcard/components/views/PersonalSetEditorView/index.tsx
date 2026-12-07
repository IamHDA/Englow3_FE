"use client";

import {
  flashcardKeys,
  flashcardMutations,
  flashcardQueries,
  friendshipQueries,
  type PersonalFlashcard,
  type PersonalFlashcardSet,
} from "@englow3/api";
import { Alert, Button, Group, Modal, Stack, Text, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { api } from "@/lib/api/client";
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
import { PersonalFlashcardImport } from "../../blocks/PersonalFlashcardImport";
import { PersonalSetEditorSkeleton } from "../../blocks/PersonalSetEditorSkeleton";
import { PersonalSetForm } from "../../blocks/PersonalSetForm";
import { flashcardImportErrorMessage } from "../../../import/flashcardImportErrors";

const MY_SETS_HREF = "/study/flashcards?scope=MINE";

const NEW_SET: PersonalSetValues = {
  name: "",
  description: "",
  topic: "",
  targetLevel: "",
  visibility: "PRIVATE",
  friendIds: [],
  cards: [{ ...EMPTY_PERSONAL_CARD }],
};

function valuesOf(set: PersonalFlashcardSet): PersonalSetValues {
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

function cardValuesOf(card: PersonalFlashcard): PersonalCardValues {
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
  { kind: "new" } | { kind: "existing"; card: PersonalFlashcard };

/**
 * Creating a learner's own set (no `setId`) or editing one. Details and who
 * can see the set are saved together; cards of an existing set are added,
 * changed and removed one at a time.
 */
export function PersonalSetEditorView({ setId }: { setId?: string }) {
  const { isVi, t } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const router = useRouter();
  const editing = setId !== undefined;

  const queryClient = useQueryClient();
  // Shown from what was read last time while it is read again, as
  // `cache-and-network` was.
  const setQuery = useQuery({
    ...flashcardQueries.mySet(api, setId ?? ""),
    enabled: editing,
  });
  // Read once and kept, as a cache-first query was: a friendship change marks it
  // stale (it is not on screen to refresh), and it is read again next time.
  const friendsQuery = useQuery({
    ...friendshipQueries.friends(api, {
      page: 0,
      size: FRIEND_PICKER_PAGE_SIZE,
    }),
    staleTime: Infinity,
  });
  // Read once and kept, as a cache-first query was.
  const topicsQuery = useQuery({
    ...flashcardQueries.catalogueInfo(api),
    staleTime: Infinity,
  });

  const createSet = useMutation(flashcardMutations.createMySet(api));
  const updateSet = useMutation(flashcardMutations.updateMySet(api));
  const deleteSet = useMutation(flashcardMutations.deleteMySet(api));
  const addCard = useMutation(flashcardMutations.addMyCard(api));
  const updateCard = useMutation(flashcardMutations.updateMyCard(api));
  const deleteCard = useMutation(flashcardMutations.deleteMyCard(api));
  const importCards = useMutation(flashcardMutations.importCards(api));

  const [cardEditing, setCardEditing] = useState<CardEditing | null>(null);
  const [cardToDelete, setCardToDelete] = useState<PersonalFlashcard | null>(
    null,
  );
  const [confirmingSetDelete, setConfirmingSetDelete] = useState(false);
  const [creatingSet, setCreatingSet] = useState(false);
  const [createdSet, setCreatedSet] = useState(false);
  const createPending = useRef(false);
  const [importOpened, setImportOpened] = useState(false);
  const [refreshCardsFailed, setRefreshCardsFailed] = useState(false);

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

  const friends = (friendsQuery.data?.items ?? []).map((friend) => ({
    id: friend.userId,
    displayName: friend.displayName,
  }));
  const topics = topicsQuery.data?.topics ?? [];
  const set = setQuery.data ?? null;

  if (editing && setQuery.isFetching && !set) {
    return <PersonalSetEditorSkeleton />;
  }
  if (editing && !set) {
    return (
      <Page>
        <LoadErrorState
          error={setQuery.error}
          thing={{ vi: "bộ thẻ", en: "set" }}
          back={{
            href: MY_SETS_HREF,
            label: tr("Về bộ thẻ của tôi", "Back to my sets"),
          }}
          onRetry={() => void setQuery.refetch()}
        />
      </Page>
    );
  }

  async function handleSaveSet(values: PersonalSetValues) {
    if (!set) {
      if (createPending.current) return;
      createPending.current = true;
      setCreatingSet(true);
      let created: { id: string };
      try {
        created = await createSet.mutateAsync({
          input: toPersonalSetInput(values, null),
        });
      } catch (failure) {
        createPending.current = false;
        setCreatingSet(false);
        notifications.show({
          color: "red",
          message: flashcardImportErrorMessage(failure, t.flashcard.importer),
        });
        return;
      }
      setCreatedSet(true);
      notifications.show({
        color: "teal",
        message: tr("Đã tạo bộ thẻ.", "Set created."),
      });
      router.push(`/study/flashcards/${created.id}`);
      return;
    }
    try {
      // What the save answers replaces what was read, as the cache did by id:
      // the new version restarts the form from what the backend now holds.
      const saved = await updateSet.mutateAsync({
        id: set.id,
        input: toPersonalSetInput(values, set.version),
      });
      queryClient.setQueryData(flashcardKeys.mySet(set.id), saved);
      notifications.show({
        color: "teal",
        message: tr("Đã lưu bộ thẻ.", "Set saved."),
      });
    } catch (failure) {
      refuse(failure);
    }
  }

  async function handleAppendImportedCards(
    cards: PersonalCardValues[],
    policy: "KEEP" | "SKIP_EXACT",
  ) {
    if (!set) throw new Error(t.flashcard.importer.missingSet);
    let result;
    try {
      result = await importCards.mutateAsync({
        setId: set.id,
        cards: cards.map(toPersonalCardInput),
        duplicatePolicy: policy,
      });
    } catch (failure) {
      throw new Error(
        flashcardImportErrorMessage(failure, t.flashcard.importer),
      );
    }
    try {
      await setQuery.refetch({ throwOnError: true });
      setRefreshCardsFailed(false);
    } catch {
      setRefreshCardsFailed(true);
    }
    return {
      importedCount: result.importedCount,
      skippedCount: result.skippedCount,
    };
  }

  async function refreshImportedCards() {
    try {
      await setQuery.refetch({ throwOnError: true });
      setRefreshCardsFailed(false);
    } catch {
      setRefreshCardsFailed(true);
    }
  }

  async function handleSaveCard(values: PersonalCardValues) {
    if (!set || !cardEditing) return;
    try {
      if (cardEditing.kind === "new") {
        await addCard.mutateAsync({
          setId: set.id,
          input: toPersonalCardInput(values),
        });
        await setQuery.refetch({ throwOnError: true });
      } else {
        // The card the save answers replaces the one in the set, as the cache
        // did by id.
        const saved = await updateCard.mutateAsync({
          setId: set.id,
          cardId: cardEditing.card.id,
          input: toPersonalCardInput(values),
        });
        queryClient.setQueryData<PersonalFlashcardSet>(
          flashcardKeys.mySet(set.id),
          (known) =>
            known && {
              ...known,
              cards: known.cards.map((card) =>
                card.id === saved.id ? saved : card,
              ),
            },
        );
      }
      setCardEditing(null);
    } catch (failure) {
      refuse(failure);
    }
  }

  async function handleDeleteCard() {
    if (!set || !cardToDelete) return;
    try {
      await deleteCard.mutateAsync({ setId: set.id, cardId: cardToDelete.id });
      await setQuery.refetch({ throwOnError: true });
      setCardToDelete(null);
    } catch (failure) {
      refuse(failure);
    }
  }

  async function handleDeleteSet() {
    if (!set) return;
    try {
      await deleteSet.mutateAsync({ id: set.id });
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
    addCard.isPending || updateCard.isPending || deleteCard.isPending;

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
          friendsLoading={friendsQuery.isLoading}
          topicSuggestions={topics}
          submitting={creatingSet || createdSet || updateSet.isPending}
          onSubmit={handleSaveSet}
        />

        {set && (
          <PersonalCardTable
            cards={set.cards}
            busy={cardBusy}
            onAdd={() => setCardEditing({ kind: "new" })}
            onImport={() => setImportOpened(true)}
            onEdit={(card) => setCardEditing({ kind: "existing", card })}
            onDelete={setCardToDelete}
          />
        )}
        {set && refreshCardsFailed && (
          <Alert color="yellow" variant="light">
            <Stack gap="sm">
              <Text size="sm">
                {tr(
                  "Thẻ đã được nhập nhưng danh sách chưa tải lại được. Thử làm mới để xem các thẻ mới.",
                  "The cards were imported, but the list could not refresh. Retry to show the new cards.",
                )}
              </Text>
              <Group>
                <Button
                  variant="light"
                  onClick={() => void refreshImportedCards()}
                >
                  {tr("Tải lại danh sách thẻ", "Refresh card list")}
                </Button>
              </Group>
            </Stack>
          </Alert>
        )}
      </Stack>

      {set && (
        <PersonalFlashcardImport
          opened={importOpened}
          mode="append"
          existingCards={set.cards.map(({ lemma, definitionVi }) => ({
            lemma,
            definitionVi,
          }))}
          onConfirm={handleAppendImportedCards}
          onClose={() => setImportOpened(false)}
        />
      )}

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
            submitting={addCard.isPending || updateCard.isPending}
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
              loading={deleteCard.isPending}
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
              loading={deleteSet.isPending}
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
