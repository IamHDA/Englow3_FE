import { Stack, usePreventRemove } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { View } from "react-native";
import {
  criterionLabels,
  gradingForm,
  reviewPayload,
  type ReviewForm,
} from "@englow3/contracts";
import {
  GradingStatus,
  gradingMutations,
  gradingQueries,
  type Grading,
  type GradingPage,
} from "@englow3/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/AuthProvider";
import { api } from "@/lib/api/client";
import { errorMessage } from "@/lib/errors";
import { useDeviceDraft } from "@/lib/useDeviceDraft";
import { OptionPicker } from "@/ui/OptionPicker";
import { ClipPlayer } from "@/ui/audio";
import {
  AppText,
  Button,
  Card,
  Chip,
  ChipRow,
  LoadingState,
  Notice,
  Pager,
  Screen,
  Section,
  TextField,
} from "@/ui/components";
import { spacing } from "@/ui/theme";
export default function GradingScreen() {
  const { me } = useAuth();
  const client = useQueryClient();
  const [status, setStatus] = useState<GradingStatus>(
      GradingStatus.NEEDS_REVIEW,
    ),
    [page, setPage] = useState(0),
    [data, setData] = useState<GradingPage | null>(null),
    [selected, setSelected] = useState<Grading | null>(null),
    [error, setError] = useState<string | null>(null),
    [busy, setBusy] = useState(false);
  usePreventRemove(busy, () => undefined);
  // The queue is read from the server every time it is asked for, never from
  // an earlier read.
  const load = useCallback(
    () =>
      client
        .fetchQuery({
          ...gradingQueries.queue(api, { status, page, size: 20 }),
          staleTime: 0,
        })
        .then((queue) => setData(queue))
        .catch((failure) =>
          setError(
            errorMessage(
              failure,
              {},
              "Không tải được hàng chấm. Kiểm tra mạng rồi thử lại.",
            ),
          ),
        ),
    [client, status, page],
  );
  useEffect(() => {
    void load();
  }, [load]);
  async function open(id: string) {
    try {
      setSelected(
        await client.fetchQuery({
          ...gradingQueries.detail(api, id),
          staleTime: 0,
        }),
      );
      setError(null);
    } catch {
      setError("Không mở được bài. Bài có thể đã được phân công lại.");
    }
  }
  return (
    <Screen>
      <Stack.Screen options={{ title: "Chấm bài theo đề thi" }} />
      <Notice message={error} />
      {selected && me ? (
        <>
          <Button
            title="Về danh sách"
            disabled={busy}
            variant="ghost"
            onPress={() => setSelected(null)}
          />
          <ReviewEditor
            key={`${selected.id}:${selected.revision}:${selected.status}`}
            grading={selected}
            actor={me.id}
            admin={me.role === "ADMIN"}
            onBusy={setBusy}
            onChanged={(g) => {
              setSelected(g);
              void load();
            }}
          />
        </>
      ) : (
        <>
          <ChipRow>
            <Chip
              label="Chờ giáo viên"
              selected={status === GradingStatus.NEEDS_REVIEW}
              onPress={() => {
                setStatus(GradingStatus.NEEDS_REVIEW);
                setPage(0);
              }}
            />
            <Chip
              label="Đã chấm"
              selected={status === GradingStatus.COMPLETED}
              onPress={() => {
                setStatus(GradingStatus.COMPLETED);
                setPage(0);
              }}
            />
          </ChipRow>
          <Button title="Tải lại" onPress={() => void load()} />
          {!data ? (
            <LoadingState />
          ) : data.items.length === 0 ? (
            <AppText>Không có bài trong hàng chờ này.</AppText>
          ) : (
            <Section title={`${data.totalItems} bài`}>
              {data.items.map((g) => (
                <Card
                  key={g.id}
                  style={{ marginBottom: spacing.sm }}
                  onPress={() => void open(g.id)}
                >
                  <AppText variant="label">
                    {g.skill} · {new Date(g.createdAt).toLocaleString("vi-VN")}
                  </AppText>
                  <AppText tone="muted">
                    {g.status} · phiên bản {g.revision}
                    {g.assignedTo ? " · Đã phân công" : ""}
                  </AppText>
                </Card>
              ))}
              <Pager
                page={page}
                totalPages={data.totalPages}
                onChange={setPage}
              />
            </Section>
          )}
        </>
      )}
    </Screen>
  );
}
function ReviewEditor({
  grading,
  actor,
  admin,
  onBusy,
  onChanged,
}: {
  grading: Grading;
  actor: string;
  admin: boolean;
  onBusy: (v: boolean) => void;
  onChanged: (v: Grading) => void;
}) {
  const draft = useDeviceDraft(
    actor,
    `exam-grading:${grading.id}:${grading.revision}:${grading.status}`,
    gradingForm(grading),
    (v) =>
      !!v &&
      typeof v === "object" &&
      Array.isArray((v as ReviewForm).criteria) &&
      typeof (v as ReviewForm).summary === "string" &&
      typeof (v as ReviewForm).note === "string" &&
      typeof (v as ReviewForm).transcript === "string",
  );
  const [busy, setBusy] = useState(false),
    [error, setError] = useState<string | null>(null),
    [reviewers, setReviewers] = useState<{ id: string; displayName: string }[]>(
      [],
    ),
    [reviewer, setReviewer] = useState(actor);
  const pending = useRef(false);
  const client = useQueryClient();
  const { mutateAsync: assignGrading } = useMutation(
    gradingMutations.assign(api),
  );
  const { mutateAsync: reviewGrading } = useMutation(
    gradingMutations.review(api),
  );
  const { mutateAsync: correctGrading } = useMutation(
    gradingMutations.correct(api),
  );
  const canReview =
      grading.status === "NEEDS_REVIEW" &&
      (admin || grading.assignedTo === actor),
    correcting = grading.status === "COMPLETED" && admin;
  useEffect(() => {
    void client
      .fetchQuery({ ...gradingQueries.reviewers(api), staleTime: 0 })
      .then(setReviewers)
      .catch(() => undefined);
  }, [client]);
  useEffect(() => {
    onBusy(busy);
    return () => onBusy(false);
  }, [busy, onBusy]);
  async function assign() {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      onChanged(
        await assignGrading({
          id: grading.id,
          revision: grading.revision,
          expectedAssignee: grading.assignedTo,
          reviewer,
          note: draft.value.note.trim() || "Nhận bài để chấm",
        }),
      );
    } catch (failure) {
      setError(
        errorMessage(
          failure,
          {},
          "Chưa kết nối được máy chủ. Kiểm tra mạng, tải lại bài rồi thử lại.",
        ),
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function save() {
    if (pending.current || !draft.ready) return;
    let payload;
    try {
      payload = reviewPayload(draft.value, grading.revision);
    } catch (f) {
      setError((f as Error).message);
      return;
    }
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const next = await (correcting ? correctGrading : reviewGrading)({
        id: grading.id,
        ...payload,
      });
      draft.markSaved();
      onChanged(next);
    } catch (failure) {
      setError(`${errorMessage(failure)} Nội dung bạn nhập vẫn được giữ.`);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  let prompt: {
    instructions?: string;
    rubricNotes?: string;
    sampleAnswer?: string;
  } = {};
  try {
    prompt = JSON.parse(grading.promptSnapshot);
  } catch {
    /* Defensive rendering of older snapshots. */
  }
  const disabled = busy || !draft.ready || (!canReview && !correcting);
  return (
    <View>
      <AppText variant="heading">Đánh giá {grading.skill}</AppText>
      <AppText>{prompt.instructions}</AppText>
      <Card>
        <AppText variant="label">Hướng dẫn chấm</AppText>
        <AppText>{prompt.rubricNotes}</AppText>
        <AppText>{prompt.sampleAnswer}</AppText>
      </Card>
      {grading.audioUrl ? (
        <ClipPlayer url={grading.audioUrl} />
      ) : (
        <AppText>{grading.answerText}</AppText>
      )}
      <Notice
        tone="info"
        message={draft.restored ? "Đã khôi phục nhận xét chưa lưu." : null}
      />
      <Notice
        message={
          draft.storageError ? "Chưa lưu được nháp trên thiết bị." : null
        }
      />
      {grading.status === "NEEDS_REVIEW" ? (
        <>
          {admin ? (
            <OptionPicker
              label="Giáo viên"
              value={reviewer}
              options={reviewers.map((r) => ({
                value: r.id,
                label: r.displayName,
              }))}
              onChange={setReviewer}
              disabled={busy}
            />
          ) : null}
          <Button
            title="Nhận / phân công bài"
            disabled={busy}
            onPress={() => void assign()}
          />
        </>
      ) : null}
      {draft.value.criteria.map((c, i) => (
        <Card key={c.key} style={{ marginTop: spacing.sm }}>
          <OptionPicker
            label={criterionLabels[c.key] ?? c.key}
            value={String(c.score)}
            options={Array.from({ length: 19 }, (_, n) => ({
              value: String(n / 2),
              label: String(n / 2),
            }))}
            disabled={disabled}
            onChange={(v) =>
              draft.setValue((p) => ({
                ...p,
                criteria: p.criteria.map((old, index) =>
                  index === i ? { ...old, score: Number(v) } : old,
                ),
              }))
            }
          />
          <TextField
            label="Nhận xét có dẫn chứng"
            multiline
            maxLength={3000}
            editable={!disabled}
            value={c.feedback}
            onChangeText={(feedback) =>
              draft.setValue((p) => ({
                ...p,
                criteria: p.criteria.map((old, index) =>
                  index === i ? { ...old, feedback } : old,
                ),
              }))
            }
          />
        </Card>
      ))}
      <TextField
        label="Nhận xét tổng quát"
        multiline
        maxLength={4000}
        editable={!disabled}
        value={draft.value.summary}
        onChangeText={(summary) => draft.setValue((p) => ({ ...p, summary }))}
      />
      {grading.skill === "SPEAKING" ? (
        <TextField
          label="Bản chép lời đã kiểm tra"
          multiline
          maxLength={30000}
          editable={!disabled}
          value={draft.value.transcript}
          onChangeText={(transcript) =>
            draft.setValue((p) => ({ ...p, transcript }))
          }
        />
      ) : null}
      <TextField
        label="Lý do / ghi chú đánh giá *"
        multiline
        maxLength={2000}
        editable={!busy && draft.ready}
        value={draft.value.note}
        onChangeText={(note) => draft.setValue((p) => ({ ...p, note }))}
      />
      <Notice message={error} />
      {canReview || correcting ? (
        <Button
          title={correcting ? "Lưu phiên bản sửa điểm" : "Hoàn tất đánh giá"}
          loading={busy}
          disabled={!draft.ready}
          onPress={() => void save()}
        />
      ) : null}
    </View>
  );
}
