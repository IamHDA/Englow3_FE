"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Group,
  Loader,
  Modal,
  NumberInput,
  Pagination,
  Select,
  Stack,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import {
  gradingForm,
  reviewPayload,
  criterionLabels,
  type GradingReview,
  type PageResult,
  type ReviewForm,
} from "@englow3/contracts";
import { useCurrentUserQuery } from "@/lib/graphql/generated/hooks";
import { useRecoverableForm } from "@/shared/hooks/useRecoverableForm";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { rest, RestError } from "@/shared/network/rest";
import { Page } from "@/shared/components/Page";
export function GradingQueueView() {
  const me = useCurrentUserQuery().data?.me;
  const { isVi } = useLanguage();
  const tr = (v: string, e: string) => (isVi ? v : e);
  const [status, setStatus] = useState("NEEDS_REVIEW"),
    [page, setPage] = useState(0),
    [data, setData] = useState<PageResult<GradingReview> | null>(null),
    [selected, setSelected] = useState<GradingReview | null>(null),
    [error, setError] = useState<string | null>(null);
  const load = useCallback(
    () =>
      rest<PageResult<GradingReview>>(
        `/admin/gradings?status=${status}&page=${page}&size=20`,
      )
        .then(setData)
        .catch(() =>
          setError("Không tải được hàng chấm. Kiểm tra mạng rồi thử lại."),
        ),
    [status, page],
  );
  useEffect(() => {
    void load();
  }, [load]);
  async function open(id: string) {
    try {
      setSelected(await rest<GradingReview>(`/admin/gradings/${id}`));
      setError(null);
    } catch {
      setError("Không mở được bài. Bài có thể đã chuyển cho giáo viên khác.");
    }
  }
  return (
    <Page>
      <Title order={1}>
        {tr("Chấm bài theo đề thi", "Exam answer grading")}
      </Title>
      <Text c="dimmed">
        {tr(
          "Chấm Writing/Speaking theo tiêu chí. Mỗi lần sửa điểm được lưu thành một phiên bản lịch sử.",
          "Review writing and speaking against the rubric. Each correction is retained as a new revision.",
        )}
      </Text>
      <Group>
        <Select
          label={tr("Trạng thái", "Status")}
          value={status}
          data={[
            {
              value: "NEEDS_REVIEW",
              label: tr("Chờ giáo viên", "Needs review"),
            },
            { value: "COMPLETED", label: tr("Đã chấm", "Completed") },
            { value: "QUEUED", label: tr("Đang chấm AI", "AI queued") },
            { value: "FAILED", label: tr("Lỗi", "Failed") },
          ]}
          onChange={(v) => {
            setStatus(v ?? "NEEDS_REVIEW");
            setPage(0);
            setData(null);
          }}
        />
        <Button onClick={() => void load()}>{tr("Tải lại", "Refresh")}</Button>
      </Group>
      {error ? <Alert color="red">{error}</Alert> : null}
      {!data ? (
        <Loader />
      ) : data.items.length === 0 ? (
        <Text>
          {tr(
            "Không có bài trong hàng chờ này.",
            "No submissions in this queue.",
          )}
        </Text>
      ) : (
        <Stack>
          {data.items.map((g) => (
            <Card withBorder key={g.id}>
              <Group justify="space-between">
                <div>
                  <Text fw={600}>
                    {g.skill} ·{" "}
                    {new Date(g.createdAt).toLocaleString(
                      isVi ? "vi-VN" : "en-US",
                    )}
                  </Text>
                  <Text size="sm">
                    {g.status} · {tr("Phiên bản", "Revision")} {g.revision}
                    {g.assignedTo ? ` · ${tr("Đã phân công", "Assigned")}` : ""}
                  </Text>
                </div>
                <Button onClick={() => void open(g.id)}>
                  {tr("Mở bài", "Open")}
                </Button>
              </Group>
            </Card>
          ))}
          <Pagination
            total={Math.max(1, data.totalPages)}
            value={page + 1}
            onChange={(v) => setPage(v - 1)}
          />
        </Stack>
      )}
      <Modal
        opened={!!selected}
        onClose={() => setSelected(null)}
        title={tr("Đánh giá bài làm", "Review submission")}
        size="xl"
      >
        {selected && me ? (
          <ReviewEditor
            key={`${selected.id}:${selected.revision}`}
            grading={selected}
            actor={me.id}
            admin={me.role === "ADMIN"}
            onChanged={(g) => {
              setSelected(g);
              void load();
            }}
          />
        ) : null}
      </Modal>
    </Page>
  );
}
function ReviewEditor({
  grading,
  actor,
  admin,
  onChanged,
}: {
  grading: GradingReview;
  actor: string;
  admin: boolean;
  onChanged: (v: GradingReview) => void;
}) {
  const draft = useRecoverableForm<ReviewForm>(
    `exam-grading:${grading.id}:${grading.revision}`,
    gradingForm(grading),
  );
  const [busy, setBusy] = useState(false),
    [error, setError] = useState<string | null>(null),
    [reviewers, setReviewers] = useState<{ id: string; displayName: string }[]>(
      [],
    ),
    [reviewer, setReviewer] = useState(actor);
  const pending = useRef(false);
  const canReview =
    grading.status === "NEEDS_REVIEW" &&
    (admin || grading.assignedTo === actor);
  const correcting = grading.status === "COMPLETED" && admin;
  useEffect(() => {
    void rest<{ id: string; displayName: string }[]>(
      "/admin/gradings/reviewers",
    )
      .then(setReviewers)
      .catch(() => undefined);
  }, []);
  async function assign() {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      onChanged(
        await rest<GradingReview>(`/admin/gradings/${grading.id}/assign`, {
          method: "POST",
          body: {
            revision: grading.revision,
            expectedAssignee: grading.assignedTo,
            reviewer,
            note: draft.value.note.trim() || "Nhận bài để chấm",
          },
        }),
      );
    } catch {
      setError(
        "Chưa phân công được. Tải lại bài để kiểm tra giáo viên hiện tại.",
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function save() {
    if (pending.current) return;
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
      const result = await rest<GradingReview>(
        `/admin/gradings/${grading.id}/${correcting ? "correct" : "review"}`,
        { method: "POST", body: payload },
      );
      draft.markSaved();
      onChanged(result);
    } catch (f) {
      setError(
        f instanceof RestError &&
          [
            "GRADE_CHANGED",
            "GRADING_ASSIGNMENT_CHANGED",
            "CONCURRENT_UPDATE",
          ].includes(f.code)
          ? "Bài hoặc điểm đã thay đổi. Giữ lại nhận xét rồi tải lại phiên bản mới."
          : "Không lưu được đánh giá. Nội dung bạn nhập được giữ lại để thử lại.",
      );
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
    /* The service validates new snapshots. */
  }
  return (
    <Stack>
      <Text style={{ whiteSpace: "pre-wrap" }}>{prompt.instructions}</Text>
      <Alert title="Hướng dẫn chấm">
        <Text style={{ whiteSpace: "pre-wrap" }}>{prompt.rubricNotes}</Text>
        <Text style={{ whiteSpace: "pre-wrap" }}>{prompt.sampleAnswer}</Text>
      </Alert>
      {grading.audioUrl ? (
        <audio controls src={grading.audioUrl} />
      ) : (
        <Text style={{ whiteSpace: "pre-wrap" }}>{grading.answerText}</Text>
      )}
      {draft.restored ? (
        <Alert>Đã khôi phục phần nhận xét chưa lưu trên thiết bị.</Alert>
      ) : null}
      {draft.storageError ? (
        <Alert color="orange">Chưa lưu được bản nháp trên thiết bị.</Alert>
      ) : null}
      {grading.status === "NEEDS_REVIEW" ? (
        <Group>
          {admin ? (
            <Select
              label="Giáo viên"
              value={reviewer}
              data={reviewers.map((r) => ({
                value: r.id,
                label: r.displayName,
              }))}
              onChange={(v) => setReviewer(v ?? actor)}
            />
          ) : null}
          <Button disabled={busy} onClick={() => void assign()}>
            {grading.assignedTo === actor
              ? "Giữ phân công hiện tại"
              : "Nhận / phân công bài"}
          </Button>
        </Group>
      ) : null}
      {draft.value.criteria.map((c, index) => (
        <Card withBorder key={c.key}>
          <NumberInput
            label={criterionLabels[c.key] ?? c.key}
            min={0}
            max={9}
            step={0.5}
            value={c.score}
            disabled={busy || (!canReview && !correcting)}
            onChange={(v) =>
              draft.setValue((p) => ({
                ...p,
                criteria: p.criteria.map((old, i) =>
                  i === index
                    ? { ...old, score: typeof v === "number" ? v : 0 }
                    : old,
                ),
              }))
            }
          />
          <Textarea
            label="Nhận xét có dẫn chứng"
            maxLength={3000}
            autosize
            minRows={2}
            value={c.feedback}
            disabled={busy || (!canReview && !correcting)}
            onChange={(e) => {
              const feedback = e.currentTarget.value;
              draft.setValue((p) => ({
                ...p,
                criteria: p.criteria.map((old, i) =>
                  i === index ? { ...old, feedback } : old,
                ),
              }));
            }}
          />
        </Card>
      ))}
      <Textarea
        label="Nhận xét tổng quát"
        maxLength={4000}
        value={draft.value.summary}
        disabled={busy || (!canReview && !correcting)}
        onChange={(e) => {
          const summary = e.currentTarget.value;
          draft.setValue((p) => ({ ...p, summary }));
        }}
      />
      {grading.skill === "SPEAKING" ? (
        <Textarea
          label="Bản chép lời đã kiểm tra"
          maxLength={30000}
          value={draft.value.transcript}
          disabled={busy || (!canReview && !correcting)}
          onChange={(e) => {
            const transcript = e.currentTarget.value;
            draft.setValue((p) => ({ ...p, transcript }));
          }}
        />
      ) : null}
      <Textarea
        label="Lý do / ghi chú đánh giá *"
        maxLength={2000}
        value={draft.value.note}
        disabled={busy}
        onChange={(e) => {
          const note = e.currentTarget.value;
          draft.setValue((p) => ({ ...p, note }));
        }}
      />
      {error ? <Alert color="red">{error}</Alert> : null}
      {canReview || correcting ? (
        <Button loading={busy} onClick={() => void save()}>
          {correcting ? "Lưu phiên bản sửa điểm" : "Hoàn tất đánh giá"}
        </Button>
      ) : null}
    </Stack>
  );
}
