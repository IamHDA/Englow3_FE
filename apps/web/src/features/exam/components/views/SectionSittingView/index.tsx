"use client";
import { useVisiblePolling } from "@/shared/hooks/useVisiblePolling";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Button, Group } from "@mantine/core";
import {
  awaitingAnswers,
  createSectionDraftWriter,
  type RecordingTicket,
  type SectionSitting,
  type SectionType,
  type SubmittedAnswer,
} from "@englow3/contracts";
import { useAttemptPaperQuery } from "@/lib/graphql/generated/hooks";
import { useAuth } from "@/features/auth";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { rest } from "@/shared/network/rest";
import { Page } from "@/shared/components/Page";
import {
  DRAFT_SAVE_DELAY_MS,
  SITTING_POLL_INTERVAL_MS,
} from "../../../constants/sectionSitting";
import { useExamTimer } from "../../../hooks/useExamTimer";
import { sectionErrorMessage } from "../../../sectionErrors";
import { SectionHub } from "../../blocks/SectionHub";
import { SectionSittingSkeleton } from "./SectionSittingSkeleton";
import { SectionWorkspace } from "./SectionWorkspace";
export function SectionSittingView({ attemptId }: { attemptId: string }) {
  const { isVi } = useLanguage();
  const [initial, setInitial] = useState<SectionSitting | null>(null),
    [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    rest<SectionSitting>(`/exam-attempts/${attemptId}/sections`)
      .then((v) => {
        if (active) setInitial(v);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [attemptId]);
  if (initial) return <Loaded key={attemptId} initial={initial} />;
  return (
    <Page>
      {error ? (
        <Alert color="red">
          {isVi ? "Không mở được lượt thi." : "Could not open this attempt."}{" "}
          <Button onClick={() => window.location.reload()}>
            {isVi ? "Thử lại" : "Try again"}
          </Button>
        </Alert>
      ) : (
        <SectionSittingSkeleton />
      )}
    </Page>
  );
}
function Loaded({ initial }: { initial: SectionSitting }) {
  const { session } = useAuth();
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [data, setData] = useState(initial),
    [selected, setSelected] = useState<SectionType | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<{ message: string; save: boolean } | null>(
      null,
    );
  const pending = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefix = `/exam-attempts/${data.attemptId}`;
  const practice = data.mode === "PRACTICE";
  const untimed = practice && data.timeLimitSeconds == null;
  const [writer] = useState(() =>
    createSectionDraftWriter(initial.draftVersion, (type, revision, answers) =>
      rest<SectionSitting>(
        `/exam-attempts/${initial.attemptId}/sections/${type}/draft`,
        { method: "PUT", body: { version: revision, answers } },
      ),
    ),
  );
  const paper = useAttemptPaperQuery({
    variables: { attemptId: data.attemptId },
    fetchPolicy: "network-only",
  });
  const load = () => rest<SectionSitting>(`${prefix}/sections`).then(setData);
  const current = data.sections.find((s) => s.type === selected);
  const clock = useExamTimer({
    expiresAt: current?.expiresAt ?? null,
    isActive: current?.status === "IN_PROGRESS" && !untimed,
    onExpire: () => {
      void load().catch(() =>
        setError({
          message: tr(
            "Chưa cập nhật được trạng thái hết giờ. Thử tải lại.",
            "Could not refresh the expired section. Retry.",
          ),
          save: false,
        }),
      );
    },
  });
  useVisiblePolling(
    async () => {
      if (!pending.current)
        setData(
          await rest<SectionSitting>(
            `/exam-attempts/${initial.attemptId}/sections`,
          ),
        );
    },
    ["IN_PROGRESS", "AWAITING_GRADES"].includes(data.status),
    SITTING_POLL_INTERVAL_MS,
  );
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function explain(failure: unknown, context: "save" | "open" = "save") {
    return {
      message: sectionErrorMessage(failure, isVi, context),
      // Only a failed save is helped by saving again.
      save: context === "save",
    };
  }
  async function flush() {
    if (timer.current) clearTimeout(timer.current);
    const result = await writer.flush();
    if (result) setData(result);
  }
  async function open(type: SectionType) {
    if (data.sections.find((s) => s.type === type)?.status !== "NOT_STARTED") {
      setError(null);
      setSelected(type);
      return;
    }
    await run(async () => {
      setData(
        await rest<SectionSitting>(`${prefix}/sections/${type}/open`, {
          method: "POST",
        }),
      );
      setSelected(type);
    }, "open");
  }
  async function submit(type: SectionType, answers: SubmittedAnswer[]) {
    await run(async () => {
      // At expiry the server finalizes its last accepted draft; a failed late save must not block reading that result.
      if (untimed || clock.remainingSeconds > 0) await flush();
      setData(
        await rest<SectionSitting>(`${prefix}/sections/${type}/submit`, {
          method: "POST",
          body: { answers },
        }),
      );
      // Handed in: back to the sections, where the next one is waiting.
      setSelected(null);
    }, "save");
  }
  async function run(action: () => Promise<void>, context: "save" | "open") {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (failure) {
      setError(explain(failure, context));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const changed = useCallback(
    (type: SectionType, answers: SubmittedAnswer[]) => {
      writer.enqueue(type, answers);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        if (timer.current) clearTimeout(timer.current);
        void writer
          .flush()
          .then((result) => {
            if (result) setData(result);
            setError(null);
          })
          .catch((failure) =>
            setError({
              message: sectionErrorMessage(failure, isVi, "save"),
              save: true,
            }),
          );
      }, DRAFT_SAVE_DELAY_MS);
    },
    [writer, isVi],
  );
  async function uploadRecording(questionId: string, recording: Blob) {
    const ticket = await rest<RecordingTicket>(`${prefix}/recordings`, {
      method: "POST",
      body: { questionId, contentLength: recording.size },
    });
    const response = await fetch(ticket.uploadUrl, {
      method: "PUT",
      headers: { "content-type": ticket.contentType },
      body: recording,
    });
    if (!response.ok) throw new Error("upload");
    await rest(`${prefix}/recordings/${ticket.uploadId}/seal`, {
      method: "POST",
    });
    return ticket.uploadId;
  }
  async function leave() {
    try {
      await flush();
      setSelected(null);
    } catch (failure) {
      setError(explain(failure));
    }
  }

  const section = paper.data?.attemptPaper.sections.find(
    (s) => s.sectionType === selected,
  );
  const awaiting = awaitingAnswers(data.answers, paper.data?.attemptPaper);
  const alert = error ? (
    <Alert color="red" mb="md">
      {error.message}
      <Group mt="sm">
        {error.save ? (
          <Button
            variant="light"
            onClick={() => void flush().catch((f) => setError(explain(f)))}
          >
            {tr("Lưu lại", "Retry save")}
          </Button>
        ) : null}
        <Button variant="subtle" onClick={() => window.location.reload()}>
          {tr("Tải lại", "Reload")}
        </Button>
      </Group>
    </Alert>
  ) : paper.error ? (
    <Alert color="red" mb="md">
      {tr("Không tải được đề bài.", "Could not load the paper.")}
      <Group mt="sm">
        <Button variant="light" onClick={() => void paper.refetch()}>
          {tr("Thử lại", "Retry")}
        </Button>
      </Group>
    </Alert>
  ) : null;

  if (paper.data && section && current)
    return (
      <SectionWorkspace
        key={section.id}
        owner={session?.userId ?? ""}
        attemptId={data.attemptId}
        paper={paper.data.attemptPaper}
        section={section}
        state={current}
        practice={practice}
        untimed={untimed}
        draftAnswers={data.draftAnswers}
        results={data.answers}
        timer={clock}
        busy={busy}
        alert={alert}
        uploadRecording={uploadRecording}
        onChange={(answers) => changed(current.type, answers)}
        onSubmit={(answers) => void submit(current.type, answers)}
        onBusy={setBusy}
        onExit={() => void leave()}
      />
    );

  return (
    <Page>
      <SectionHub
        sitting={data}
        sectionLimits={Object.fromEntries(
          (paper.data?.attemptPaper.sections ?? []).map((s) => [
            s.sectionType,
            s.timeLimitSeconds,
          ]),
        )}
        awaiting={awaiting}
        busy={busy || (selected !== null && !paper.data)}
        alert={alert}
        onOpen={(type) => void open(type)}
      />
    </Page>
  );
}
