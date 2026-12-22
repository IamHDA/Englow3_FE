"use client";
import { useVisiblePolling } from "@/shared/hooks/useVisiblePolling";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Button, Group } from "@mantine/core";
import {
  awaitingAnswers,
  closedBeforeHandIn,
  createSectionDraftWriter,
  nextWrittenSection,
  sectionLock,
} from "@englow3/contracts";
import {
  ExamAttemptStatus,
  examMutations,
  examQueries,
  uploadToSignedUrl,
  type ExamAnswerInput,
  type ExamSectionType,
  type SectionSitting,
} from "@englow3/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { useAuth } from "@/features/auth";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { Page } from "@/shared/components/Page";
import { attemptResultPath } from "@/shared/constants/examNavigation";
import { DRAFT_SAVE_DELAY_MS } from "../../../constants/sectionSitting";
import { useExamTimer } from "../../../hooks/useExamTimer";
import { sectionErrorMessage } from "../../../sectionErrors";
import {
  sittingPollInterval,
  sittingStillChanging,
} from "../../../sectionResults";
import { SectionHub } from "../../blocks/SectionHub";
import { ExamAttemptResultSkeleton } from "../ExamAttemptResultView/ExamAttemptResultSkeleton";
import { SectionSittingSkeleton } from "./SectionSittingSkeleton";
import { SectionWorkspace } from "./SectionWorkspace";
/**
 * The sections of an attempt, read from the server every time it is asked: a
 * sitting changes under the learner (a clock runs out, a marking arrives), so
 * what an earlier read left in the cache is never the answer.
 */
function useSectionsReader(attemptId: string) {
  const client = useQueryClient();
  return useCallback(
    () =>
      client.fetchQuery({
        ...examQueries.sections(api, attemptId),
        staleTime: 0,
      }),
    [client, attemptId],
  );
}
/**
 * This page hands sections in, so it is for an open sitting only. Once the
 * sitting has closed (the last section handed in, or its deadline passed) the
 * learner is sent to the result page, which shows the answers and marks; the
 * hub reads only the draft and would show Listening and Reading without them.
 */
function useResultRedirect(attemptId: string, closed: boolean) {
  const router = useRouter();
  useEffect(() => {
    if (closed) router.replace(attemptResultPath(attemptId));
  }, [closed, attemptId, router]);
}

export function SectionSittingView({ attemptId }: { attemptId: string }) {
  const { isVi } = useLanguage();
  const readSections = useSectionsReader(attemptId);
  const [initial, setInitial] = useState<SectionSitting | null>(null),
    [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    readSections()
      .then((v) => {
        if (active) setInitial(v);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [readSections]);
  const closed =
    initial !== null && initial.status !== ExamAttemptStatus.IN_PROGRESS;
  useResultRedirect(attemptId, closed);
  if (initial && !closed) return <Loaded key={attemptId} initial={initial} />;
  return (
    <Page>
      {closed ? (
        // The page the learner is being sent to opens on this same skeleton.
        <ExamAttemptResultSkeleton />
      ) : error ? (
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
    [selected, setSelected] = useState<ExamSectionType | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<{ message: string; save: boolean } | null>(
      null,
    );
  const pending = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attemptId = data.attemptId;
  const closed = data.status !== ExamAttemptStatus.IN_PROGRESS;
  useResultRedirect(attemptId, closed);
  const readSections = useSectionsReader(attemptId);
  const { mutateAsync: saveSectionDraft } = useMutation(
    examMutations.saveSectionDraft(api),
  );
  const { mutateAsync: openSection } = useMutation(
    examMutations.openSection(api),
  );
  const { mutateAsync: submitSection } = useMutation(
    examMutations.submitSection(api),
  );
  const { mutateAsync: recordingTicket } = useMutation(
    examMutations.recordingTicket(api),
  );
  const { mutateAsync: sealRecording } = useMutation(
    examMutations.sealRecording(api),
  );
  const practice = data.mode === "PRACTICE";
  const untimed = practice && data.timeLimitSeconds == null;
  const [writer] = useState(() =>
    createSectionDraftWriter(initial.draftVersion, (type, revision, answers) =>
      saveSectionDraft({
        attemptId: initial.attemptId,
        section: type,
        version: revision,
        answers,
      }),
    ),
  );
  // Read afresh on every visit, and not kept after it: the links to the
  // paper's audio and images are signed and expire.
  const paper = useQuery({
    ...examQueries.paper(api, attemptId),
    gcTime: 0,
    // A closed sitting is read on the result page, which loads the paper itself.
    enabled: !closed,
  });
  const reload = () =>
    void readSections()
      .then(setData)
      .catch(() =>
        setError({
          message: tr(
            "Chưa cập nhật được trạng thái hết giờ. Thử tải lại.",
            "Could not refresh the expired section. Retry.",
          ),
          save: false,
        }),
      );
  const current = data.sections.find((s) => s.type === selected);
  // A sectioned paper carries the parts of opened sections only; the rest are bare outlines.
  const section = paper.data?.sections.find(
    (s) => s.sectionType === selected && s.parts.length > 0,
  );
  const clock = useExamTimer({
    expiresAt: current?.expiresAt ?? null,
    isActive: current?.status === "IN_PROGRESS" && !untimed,
    // An open sheet hands its answers in itself (handInAtExpiry); without one there is only the state to refresh.
    onExpire: () => {
      if (!section) reload();
    },
  });
  useVisiblePolling(
    async () => {
      if (!pending.current) setData(await readSections());
    },
    !closed && sittingStillChanging(data),
    sittingPollInterval(data),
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
  async function open(type: ExamSectionType) {
    if (data.sections.find((s) => s.type === type)?.status !== "NOT_STARTED") {
      setError(null);
      setSelected(type);
      // Opened on another device after the paper was read.
      if (
        !paper.data?.sections.some(
          (s) => s.sectionType === type && s.parts.length > 0,
        )
      )
        void paper.refetch();
      return;
    }
    await run(async () => {
      setData(await openSection({ attemptId, section: type }));
      setSelected(type);
      await paper.refetch();
    }, "open");
  }
  async function submit(type: ExamSectionType, answers: ExamAnswerInput[]) {
    await run(async () => {
      // At expiry the server finalizes its last accepted draft; a failed late save must not block reading that result.
      if (untimed || clock.remainingSeconds > 0) await flush();
      const sitting = await submitSection({
        attemptId,
        section: type,
        answers,
      });
      writer.close(type);
      setData(sitting);
      // Handed in: back to the sections, unless a written skill follows back to back, as in the real IELTS.
      setSelected(null);
      const next = nextWrittenSection(sitting, type);
      if (next && !sectionLock(sitting, next)) {
        setData(await openSection({ attemptId, section: next }));
        setSelected(next);
        await paper.refetch();
      }
    }, "save");
  }
  const expiredHandIn = useRef<ExamSectionType | null>(null);
  /** The clock ran out: hand in the answers on screen once, unsaved edits included, then show where the section stands. */
  async function handInAtExpiry(
    type: ExamSectionType,
    answers: ExamAnswerInput[],
  ) {
    if (pending.current || expiredHandIn.current === type) return;
    expiredHandIn.current = type;
    if (timer.current) clearTimeout(timer.current);
    writer.close(type);
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      await submitSection({ attemptId, section: type, answers });
    } catch (failure) {
      // Refused as closed: the server has already handed in its last draft.
      if (!closedBeforeHandIn(failure))
        setError({
          message: sectionErrorMessage(failure, isVi, "save"),
          save: false,
        });
    } finally {
      pending.current = false;
      setBusy(false);
    }
    reload();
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
      // A refused open usually means the sitting moved on (a deadline passed): show where it stands.
      if (context === "open")
        void readSections()
          .then(setData)
          .catch(() => undefined);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const changed = useCallback(
    (type: ExamSectionType, answers: ExamAnswerInput[]) => {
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
    const ticket = await recordingTicket({
      attemptId,
      questionId,
      contentLength: recording.size,
    });
    await uploadToSignedUrl(ticket.uploadUrl, recording, ticket.contentType);
    await sealRecording({ attemptId, uploadId: ticket.uploadId });
    return ticket.uploadId;
  }
  async function leave() {
    try {
      await flush();
      setSelected(null);
      // A mark may have come in while the sheet was open: show the sections as they stand now.
      void readSections()
        .then(setData)
        .catch(() => undefined);
    } catch (failure) {
      setError(explain(failure));
    }
  }

  // Closed under the learner (the last section went in, or the deadline passed): on its way to the result page.
  if (closed)
    return (
      <Page>
        <ExamAttemptResultSkeleton />
      </Page>
    );

  const awaiting = awaitingAnswers(data.answers, paper.data);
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
        paper={paper.data}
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
        onExpire={(answers) => void handInAtExpiry(current.type, answers)}
        onBusy={setBusy}
        onExit={() => void leave()}
      />
    );

  return (
    <Page>
      <SectionHub
        sitting={data}
        sectionLimits={Object.fromEntries(
          (paper.data?.sections ?? []).map((s) => [
            s.sectionType,
            s.timeLimitSeconds,
          ]),
        )}
        awaiting={awaiting}
        busy={
          busy ||
          (selected !== null && (!paper.data || (!section && paper.isFetching)))
        }
        alert={alert}
        onOpen={(type) => void open(type)}
      />
    </Page>
  );
}
