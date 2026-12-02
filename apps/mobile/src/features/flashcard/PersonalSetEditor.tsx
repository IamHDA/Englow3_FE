import { router, usePreventRemove } from "expo-router";
import { useRef, useState } from "react";
import { Alert } from "react-native";
import { useAuth } from "@/features/auth/AuthProvider";
import { useDeviceDraft } from "@/lib/useDeviceDraft";
import { errorMessage } from "@/lib/errors";
import {
  FlashcardSetVisibility,
  type PersonalFlashcardSetFieldsFragment,
  type PersonalFlashcardFieldsFragment,
  useCreateMyFlashcardSetMutation,
  useUpdateMyFlashcardSetMutation,
  useDeleteMyFlashcardSetMutation,
  useAddMyFlashcardMutation,
  useUpdateMyFlashcardMutation,
  useDeleteMyFlashcardMutation,
  useFriendsQuery,
} from "@/lib/graphql/generated";
import {
  AppText,
  Button,
  Card,
  Choice,
  Notice,
  Pager,
  Section,
  TextField,
} from "@/ui/components";
import { OptionPicker } from "@/ui/OptionPicker";
import { spacing } from "@/ui/theme";
import {
  cardSchema,
  emptyCard,
  isCardDraft,
  isMetadataDraft,
  metadataSchema,
  personalErrors,
  type CardFields,
  type SetMetadata,
} from "./personalValidation";

export function PersonalSetEditor({
  set,
  refresh,
}: {
  set?: PersonalFlashcardSetFieldsFragment;
  refresh?: () => Promise<unknown>;
}) {
  const { me } = useAuth();
  const initial: SetMetadata = {
    name: set?.name ?? "",
    description: set?.description ?? "",
    topic: set?.topic ?? "",
    targetLevel: (set?.targetLevel ?? "") as SetMetadata["targetLevel"],
    visibility: set?.visibility ?? FlashcardSetVisibility.PRIVATE,
    friendIds: set?.sharedWith.map((p) => p.id) ?? [],
  };
  // Keep the version we actually loaded; a later network response must not silently authorize overwriting it.
  const [version] = useState(set?.version);
  const draft = useDeviceDraft(
    me?.id,
    `personal-set:${set?.id ?? "new"}`,
    initial,
    isMetadataDraft,
  );
  const [create] = useCreateMyFlashcardSetMutation();
  const [update] = useUpdateMyFlashcardSetMutation();
  const [remove] = useDeleteMyFlashcardSetMutation();
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [friendPage, setFriendPage] = useState(0);
  const friends = useFriendsQuery({
    variables: { page: friendPage, size: 50 },
    skip: draft.value.visibility !== FlashcardSetVisibility.SELECTED_FRIENDS,
  });
  const [editing, setEditing] = useState<
    PersonalFlashcardFieldsFragment | "new" | null
  >(null);
  const [cardBusy, setCardBusy] = useState(false);
  const allowLeave = usePreventRemove(busy || cardBusy, () => {
    Alert.alert(
      "Đang lưu thay đổi",
      "Chờ thao tác hoàn tất trước khi rời màn hình.",
    );
  });
  const value = draft.value;
  function change<K extends keyof SetMetadata>(key: K, next: SetMetadata[K]) {
    draft.setValue((v) => ({ ...v, [key]: next }));
  }
  async function save() {
    if (pending.current || !draft.ready || cardBusy) return;
    const parsed = metadataSchema.safeParse(value);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Kiểm tra lại dữ liệu.");
      return;
    }
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const input = {
        ...parsed.data,
        friendIds:
          value.visibility === FlashcardSetVisibility.SELECTED_FRIENDS
            ? parsed.data.friendIds
            : [],
        targetLevel: parsed.data.targetLevel || null,
        version,
      };
      if (set) {
        const result = await update({ variables: { id: set.id, input } });
        if (!result.data) throw new Error("Missing result");
        draft.markSaved();
        setBusy(false);
        allowLeave();
        router.back();
      } else {
        const result = await create({ variables: { input } });
        if (!result.data) throw new Error("Missing result");
        draft.markSaved();
        setBusy(false);
        allowLeave();
        router.replace({
          pathname: "/study/flashcards/[setId]/edit",
          params: { setId: result.data.createMyFlashcardSet.id },
        });
      }
    } catch (failure) {
      setError(errorMessage(failure, personalErrors));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function destroy() {
    if (!set || pending.current || cardBusy) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const result = await remove({ variables: { id: set.id } });
      if (!result.data?.deleteMyFlashcardSet)
        throw new Error("Delete not acknowledged");
      draft.markSaved();
      setBusy(false);
      allowLeave();
      router.replace("/study/flashcards");
    } catch (failure) {
      setError(errorMessage(failure, personalErrors));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return (
    <>
      <Notice
        tone="info"
        message={
          draft.restored
            ? "Đã khôi phục phần bạn chưa lưu trên thiết bị."
            : null
        }
      />
      {draft.restored ? (
        <Button
          title="Bỏ bản nháp"
          variant="ghost"
          disabled={busy}
          onPress={draft.discard}
        />
      ) : null}
      <Notice
        message={
          draft.storageError
            ? "Chưa lưu được bản nháp trên thiết bị. Hãy lưu trước khi rời màn hình."
            : null
        }
      />
      <Card>
        <TextField
          label="Tên bộ thẻ *"
          value={value.name}
          maxLength={200}
          editable={draft.ready && !busy}
          onChangeText={(v) => change("name", v)}
        />
        <TextField
          label="Chủ đề *"
          value={value.topic}
          maxLength={60}
          editable={draft.ready && !busy}
          onChangeText={(v) => change("topic", v)}
        />
        <TextField
          label="Mô tả"
          value={value.description}
          multiline
          maxLength={2000}
          editable={draft.ready && !busy}
          onChangeText={(v) => change("description", v)}
        />
        <OptionPicker
          label="Trình độ"
          value={value.targetLevel}
          disabled={!draft.ready || busy}
          options={[
            { value: "", label: "Nhiều trình độ" },
            ...["A1", "A2", "B1", "B2", "C1", "C2"].map((v) => ({
              value: v,
              label: v,
            })),
          ]}
          onChange={(v) =>
            change("targetLevel", v as SetMetadata["targetLevel"])
          }
        />
        <OptionPicker
          label="Ai có thể xem?"
          value={value.visibility}
          disabled={!draft.ready || busy}
          options={[
            { value: FlashcardSetVisibility.PRIVATE, label: "Chỉ mình tôi" },
            { value: FlashcardSetVisibility.PUBLIC, label: "Cộng đồng" },
            {
              value: FlashcardSetVisibility.SELECTED_FRIENDS,
              label: "Bạn bè được chọn",
            },
          ]}
          onChange={(v) => change("visibility", v as FlashcardSetVisibility)}
        />
        {value.visibility === FlashcardSetVisibility.SELECTED_FRIENDS ? (
          <>
            <AppText variant="label">
              Đã chọn {value.friendIds.length}/200 bạn
            </AppText>
            {value.friendIds.map((id) => (
              <Button
                key={id}
                title={`Bỏ chia sẻ: ${friends.data?.friends.items.find((f) => f.userId === id)?.displayName ?? set?.sharedWith.find((f) => f.id === id)?.displayName ?? id}`}
                size="sm"
                variant="ghost"
                disabled={busy}
                onPress={() =>
                  change(
                    "friendIds",
                    value.friendIds.filter((v) => v !== id),
                  )
                }
              />
            ))}
            <Notice
              message={
                friends.error ? "Không tải được danh sách bạn bè." : null
              }
            />
            <Button
              title="Tải lại danh sách bạn bè"
              variant="ghost"
              loading={friends.loading}
              onPress={() => void friends.refetch()}
            />
            {friends.data?.friends.items.map((f) => (
              <Choice
                key={f.userId}
                label={f.displayName}
                selected={value.friendIds.includes(f.userId)}
                onPress={
                  busy
                    ? undefined
                    : () =>
                        change(
                          "friendIds",
                          value.friendIds.includes(f.userId)
                            ? value.friendIds.filter((id) => id !== f.userId)
                            : value.friendIds.length < 200
                              ? [...value.friendIds, f.userId]
                              : value.friendIds,
                        )
                }
              />
            ))}
            {friends.data ? (
              <Pager
                page={friendPage}
                totalPages={friends.data.friends.totalPages}
                onChange={setFriendPage}
              />
            ) : null}
          </>
        ) : null}
        <Notice message={error} />
        <Button
          title={set ? "Lưu thông tin bộ thẻ" : "Tạo bộ thẻ và thêm từ"}
          loading={busy}
          disabled={!draft.ready || cardBusy}
          onPress={() => void save()}
        />
      </Card>
      {set ? (
        <Section title={`${set.cards.length}/500 thẻ`}>
          <Button
            title="Thêm thẻ"
            disabled={
              busy || cardBusy || set.cards.length >= 500 || editing !== null
            }
            onPress={() => setEditing("new")}
          />
          {editing !== null ? (
            <PersonalCardEditor
              key={typeof editing === "string" ? "new" : editing.id}
              setId={set.id}
              card={editing === "new" ? undefined : editing}
              onBusy={setCardBusy}
              onSaved={async () => {
                await refresh?.();
                setEditing(null);
              }}
              onCancel={() => setEditing(null)}
            />
          ) : null}
          {set.cards.map((card) => (
            <Card key={card.id} style={{ marginTop: spacing.sm }}>
              <AppText variant="label">{card.lemma}</AppText>
              <AppText>{card.definitionVi}</AppText>
              <Button
                title={`Sửa: ${card.lemma}`}
                variant="secondary"
                disabled={busy || cardBusy || editing !== null}
                onPress={() => setEditing(card)}
              />
              <DeleteCard
                setId={set.id}
                card={card}
                disabled={busy || cardBusy || editing !== null}
                onBusy={setCardBusy}
                refresh={refresh}
              />
            </Card>
          ))}
          <Button
            title="Xóa bộ thẻ"
            variant="danger"
            disabled={busy || cardBusy}
            onPress={() =>
              Alert.alert(
                "Xóa bộ thẻ?",
                "Toàn bộ thẻ, lượt chia sẻ và tiến độ học liên quan sẽ mất. Không thể khôi phục.",
                [
                  { text: "Hủy", style: "cancel" },
                  {
                    text: "Xóa",
                    style: "destructive",
                    onPress: () => void destroy(),
                  },
                ],
              )
            }
          />
        </Section>
      ) : null}
    </>
  );
}

const labels: Record<keyof CardFields, string> = {
  lemma: "Từ vựng *",
  definitionVi: "Nghĩa tiếng Việt *",
  partOfSpeech: "Loại từ",
  ipaUs: "Phiên âm IPA",
  definitionEn: "Nghĩa tiếng Anh",
  exampleSentence: "Câu ví dụ",
  exampleTranslationVi: "Dịch ví dụ",
  mnemonicTipVi: "Mẹo ghi nhớ",
};
const limits: Record<keyof CardFields, number> = {
  lemma: 120,
  definitionVi: 2000,
  partOfSpeech: 20,
  ipaUs: 120,
  definitionEn: 2000,
  exampleSentence: 1000,
  exampleTranslationVi: 1000,
  mnemonicTipVi: 1000,
};
function PersonalCardEditor({
  setId,
  card,
  onSaved,
  onCancel,
  onBusy,
}: {
  setId: string;
  card?: PersonalFlashcardFieldsFragment;
  onSaved: () => Promise<void>;
  onCancel: () => void;
  onBusy: (v: boolean) => void;
}) {
  const { me } = useAuth();
  const initial = Object.fromEntries(
    Object.keys(emptyCard).map((k) => [k, card?.[k as keyof CardFields] ?? ""]),
  ) as CardFields;
  const draft = useDeviceDraft(
    me?.id,
    `personal-card:${setId}:${card?.id ?? "new"}`,
    initial,
    isCardDraft,
  );
  const [add] = useAddMyFlashcardMutation();
  const [update] = useUpdateMyFlashcardMutation();
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const committed = useRef(false);
  const [hasCommitted, setHasCommitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function save() {
    if (pending.current || !draft.ready) return;
    const parsed = cardSchema.safeParse(draft.value);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Kiểm tra lại dữ liệu.");
      return;
    }
    pending.current = true;
    setBusy(true);
    onBusy(true);
    setError(null);
    try {
      // If the refresh failed after a successful write, retry only the refresh, never create the card twice.
      if (!committed.current) {
        const response = card
          ? await update({
              variables: { setId, cardId: card.id, input: parsed.data },
            })
          : await add({ variables: { setId, input: parsed.data } });
        if (!response.data) throw new Error("Missing card result");
        committed.current = true;
        setHasCommitted(true);
        draft.markSaved();
      }
      await onSaved();
    } catch (failure) {
      setError(
        committed.current
          ? "Thẻ đã lưu nhưng chưa tải lại được danh sách. Bấm Tải lại danh sách để tiếp tục."
          : errorMessage(failure, personalErrors),
      );
    } finally {
      pending.current = false;
      setBusy(false);
      onBusy(false);
    }
  }
  return (
    <Card style={{ marginTop: spacing.sm }}>
      <AppText variant="heading">{card ? "Sửa thẻ" : "Thẻ mới"}</AppText>
      <Notice
        tone="info"
        message={draft.restored ? "Đã khôi phục thẻ đang soạn." : null}
      />
      <Notice
        message={
          draft.storageError ? "Chưa lưu được bản nháp trên thiết bị." : null
        }
      />
      {(Object.keys(labels) as (keyof CardFields)[]).map((k) => (
        <TextField
          key={k}
          label={labels[k]}
          value={draft.value[k]}
          maxLength={limits[k]}
          multiline={limits[k] >= 1000}
          editable={draft.ready && !busy && !hasCommitted}
          onChangeText={(v) => draft.setValue((prev) => ({ ...prev, [k]: v }))}
        />
      ))}
      <Notice message={error} />
      <Button
        title={hasCommitted ? "Tải lại danh sách" : "Lưu thẻ"}
        loading={busy}
        disabled={!draft.ready}
        onPress={() => void save()}
      />
      <Button title="Đóng" variant="ghost" disabled={busy} onPress={onCancel} />
    </Card>
  );
}
function DeleteCard({
  setId,
  card,
  disabled,
  onBusy,
  refresh,
}: {
  setId: string;
  card: PersonalFlashcardFieldsFragment;
  disabled: boolean;
  onBusy: (v: boolean) => void;
  refresh?: () => Promise<unknown>;
}) {
  const [remove] = useDeleteMyFlashcardMutation();
  const pending = useRef(false);
  const [error, setError] = useState<string | null>(null);
  async function run() {
    if (pending.current) return;
    pending.current = true;
    onBusy(true);
    setError(null);
    try {
      const result = await remove({ variables: { setId, cardId: card.id } });
      if (!result.data?.deleteMyFlashcard)
        throw new Error("Delete not acknowledged");
      await refresh?.();
    } catch (failure) {
      setError(errorMessage(failure, personalErrors));
    } finally {
      pending.current = false;
      onBusy(false);
    }
  }
  return (
    <>
      <Notice message={error} />
      <Button
        title={`Xóa: ${card.lemma}`}
        variant="ghost"
        disabled={disabled}
        onPress={() =>
          Alert.alert("Xóa thẻ?", "Tiến độ học của thẻ này cũng bị xóa.", [
            { text: "Hủy", style: "cancel" },
            { text: "Xóa", style: "destructive", onPress: () => void run() },
          ])
        }
      />
    </>
  );
}
