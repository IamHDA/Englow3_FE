"use client";
import {
  Alert,
  Anchor,
  Button,
  Card,
  Group,
  List,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FolderUp, ListPlus } from "lucide-react";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { ApiError } from "@englow3/api";
import {
  ExamFolderError,
  prepareExamFolder,
  type PreparedExamFolder,
} from "../../../import/examFolder";
import {
  importExamFolder,
  newFolderImportSession,
  type ImportProgress,
} from "../../../import/importExamFolder";
import { useExamImportSteps } from "../../../hooks/useExamImportSteps";
import {
  ADMIN_EXAM_ERROR_MESSAGES,
  requestErrorWords,
} from "@englow3/contracts";
import { FolderPreview } from "./FolderPreview";

export function ExamImportView() {
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  const input = useRef<HTMLInputElement>(null),
    errorSummary = useRef<HTMLDivElement>(null);
  const steps = useExamImportSteps();
  const session = useRef(newFolderImportSession());
  const lock = useRef(false);
  const [mode, setMode] = useState(false),
    [busy, setBusy] = useState(false),
    [reading, setReading] = useState(false);
  const [selection, setSelection] = useState(0);
  const [folder, setFolder] = useState<PreparedExamFolder | null>(null),
    [issues, setIssues] = useState<string[]>([]);
  const [progress, setProgress] = useState<ImportProgress | null>(null);
  const [sessionStatus, setSessionStatus] = useState<{
    draftId?: string;
    uncertain: boolean;
  }>({ uncertain: false });
  const done = progress?.stage === "done";
  const started = !!sessionStatus.draftId || sessionStatus.uncertain;
  useEffect(() => {
    if (issues.length) errorSummary.current?.focus();
  }, [issues]);
  function showErrors(errors: string[]) {
    setIssues(errors);
  }
  async function choose(files: File[]) {
    if (lock.current || started) return;
    setReading(true);
    setSelection((value) => value + 1);
    setFolder(null);
    setIssues([]);
    setProgress(null);
    session.current = newFolderImportSession();
    setSessionStatus({ uncertain: false });
    try {
      setFolder(await prepareExamFolder(files));
    } catch (error) {
      showErrors(
        error instanceof ExamFolderError
          ? error.issues
          : [
              t(
                "Không đọc được thư mục. Chọn thư mục theo mẫu.",
                "Could not read the folder. Use the sample structure.",
              ),
            ],
      );
    } finally {
      setReading(false);
    }
  }
  async function run() {
    if (!folder || lock.current || done || session.current.uncertain) return;
    lock.current = true;
    setBusy(true);
    setIssues([]);
    try {
      await importExamFolder(folder, session.current, setProgress, steps);
    } catch (error) {
      const expired =
        error instanceof ApiError && error.kind === "UNAUTHENTICATED";
      const refusal = requestErrorWords(error, ADMIN_EXAM_ERROR_MESSAGES);
      showErrors([
        expired
          ? t(
              "Phiên đăng nhập đã hết. Đăng nhập lại để tiếp tục với nháp này.",
              "Your session expired. Sign in again to continue this draft.",
            )
          : session.current.uncertain
            ? t(
                "Chưa xác nhận được kết quả lưu. Mở nháp hoặc kiểm tra danh sách đề trước khi nhập lại để tránh tạo trùng hoặc ghi đè thay đổi.",
                "The save result is uncertain. Check the draft or exam list before importing again to avoid duplicates or overwriting changes.",
              )
            : error instanceof ApiError
              ? t(
                  "Chưa nhập xong. Các file đã tải và nháp hiện tại được giữ để bạn tiếp tục. Mở nháp để sửa.",
                  "Import is incomplete. Uploaded files and the current draft are retained so you can continue. Open the draft to edit.",
                )
              : t(
                  "Chưa nhập xong. Các file đã tải và nháp hiện tại được giữ để bạn tiếp tục. Kiểm tra kết nối hoặc mở nháp để sửa.",
                  "Import is incomplete. Uploaded files and the current draft are retained so you can continue. Check the connection or open the draft to edit.",
                ),
        // The backend's own refusal (a missing submission window, a question
        // without its task type...), in words the author can act on.
        ...(error instanceof ApiError && !expired
          ? [
              `${ADMIN_EXAM_ERROR_MESSAGES[error.code] ? `${error.code}: ` : ""}${t(refusal.vi, refusal.en)}`,
            ]
          : []),
        ...(error instanceof ApiError
          ? Object.entries(error.fieldErrors).map(
              ([field, message]) => `${field}: ${message}`,
            )
          : []),
      ]);
    } finally {
      setSessionStatus({
        draftId: session.current.draft?.id,
        uncertain: !!session.current.uncertain,
      });
      lock.current = false;
      setBusy(false);
    }
  }
  const stage = progress
    ? {
        validate: t("Kiểm tra cấu trúc", "Validating structure"),
        create: t("Tạo nháp", "Creating draft"),
        upload: t("Tải media", "Uploading media"),
        save: t("Lưu nội dung đề", "Saving exam content"),
        done: t("Đã nhập thành công", "Import complete"),
      }[progress.stage]
    : "";
  return (
    <Page>
      <Stack gap="lg">
        <PageHeader title={t("Tạo / Nhập đề thi", "Create / Import exam")} />
        <Text c="dimmed">
          {t(
            "Chọn cách nhập. Cả hai cách đều lưu nháp để bạn kiểm tra, chỉnh sửa và gửi duyệt trước khi xuất bản.",
            "Choose how to enter the paper. Both methods save a draft for editing and review before publication.",
          )}
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          <Card withBorder>
            <Stack>
              <FolderUp aria-hidden="true" />
              <Title order={2} size="h3">
                {t("Nhập thư mục đã chuẩn bị", "Import a prepared folder")}
              </Title>
              <Text>
                {t(
                  "Dùng thư mục theo mẫu: file Excel/CSV khai báo đề, phần thi, câu hỏi và đường dẫn ảnh/audio. Có xem trước và báo lỗi trước khi nhập.",
                  "Use the sample folder with Excel/CSV exam tables, ordered parts, questions and linked images/audio. Preview and validate before importing.",
                )}
              </Text>
              <Button
                variant="light"
                disabled={busy}
                onClick={() => setMode(true)}
              >
                {t("Chọn cách nhập thư mục", "Use folder import")}
              </Button>
            </Stack>
          </Card>
          <Card withBorder>
            <Stack>
              <ListPlus aria-hidden="true" />
              <Title order={2} size="h3">
                {t("Nhập từng phần bằng form", "Enter each part manually")}
              </Title>
              <Text>
                {t(
                  "Tự thêm kỹ năng, phần thi, nhóm câu, câu hỏi và đáp án; upload ảnh/audio tại đúng phần hoặc nhóm câu.",
                  "Add sections, parts, question groups, questions and answers; upload images/audio to each part or group.",
                )}
              </Text>
              <Button
                component={Link}
                href="/admin/content/editor/EXAM/new"
                variant="default"
                disabled={busy}
              >
                {t("Mở form nhập đề", "Open exam editor")}
              </Button>
            </Stack>
          </Card>
        </SimpleGrid>
        {mode && (
          <Card withBorder>
            <Stack gap="md">
              <Group justify="space-between">
                <Title order={2} size="h3">
                  {t("Thư mục đề thi", "Exam folder")}
                </Title>
                <Button
                  component="a"
                  href="/templates/exam-folder-excel-v1.zip"
                  download
                  variant="default"
                >
                  {t("Tải mẫu Excel (.zip)", "Download Excel folder (.zip)")}
                </Button>
                <Button
                  component="a"
                  href="/templates/exam-folder-csv-v1.zip"
                  download
                  variant="default"
                >
                  {t("Tải mẫu CSV (.zip)", "Download CSV folder (.zip)")}
                </Button>
              </Group>
              <Text size="sm">
                {t(
                  "Giải nén mẫu trước khi chọn thư mục. Dùng một file Excel .xlsx với các sheet theo mẫu, hoặc các bảng CSV: exam, parts, groups, questions và matching_options (nếu có câu ghép). Audio MP3/WAV tối đa 50 MiB, ảnh JPG/PNG tối đa 10 MiB; tối đa 500 file và 500 MiB/thư mục.",
                  "Extract the sample before selecting its folder. Use one .xlsx workbook with the template sheets, or CSV tables: exam, parts, groups, questions and matching_options (for matching questions). MP3/WAV up to 50 MiB, JPG/PNG up to 10 MiB; at most 500 files and 500 MiB per folder.",
                )}
              </Text>
              <Anchor
                href="/templates/exam-folder-csv-v1/README.txt"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(
                  "Hướng dẫn sắp xếp thư mục và đáp án",
                  "Folder and answer format guide",
                )}
              </Anchor>
              <input
                ref={input}
                type="file"
                multiple
                hidden
                aria-label={t("Chọn thư mục đề", "Choose exam folder")}
                {...{ webkitdirectory: "", directory: "" }}
                disabled={busy || reading || started}
                onChange={(e) => {
                  const files = Array.from(e.currentTarget.files ?? []);
                  e.currentTarget.value = "";
                  if (files.length) void choose(files);
                }}
              />
              <Button
                variant="light"
                onClick={() => input.current?.click()}
                loading={reading}
                disabled={busy || started}
              >
                {folder
                  ? t("Chọn thư mục khác", "Choose another folder")
                  : t("Chọn thư mục đề", "Choose exam folder")}
              </Button>
              <Text size="sm" c="dimmed">
                {t(
                  "Nếu thiết bị không hỗ trợ chọn thư mục, dùng form nhập từng phần ở trên. Chưa xác nhận thì chưa upload hoặc tạo đề trên máy chủ.",
                  "If folder selection is unavailable on this device, use the manual editor above. Nothing is uploaded or created until you confirm.",
                )}
              </Text>
              {!!issues.length && (
                <Alert color="warn" role="alert">
                  <div ref={errorSummary} tabIndex={-1}>
                    <Title order={3} size="h4">
                      {t(
                        "Cần kiểm tra trước khi tiếp tục",
                        "Check before continuing",
                      )}
                    </Title>
                    <List>
                      {issues.map((issue, i) => (
                        <List.Item key={i}>{issue}</List.Item>
                      ))}
                    </List>
                  </div>
                </Alert>
              )}
              {folder && (
                <>
                  {!!folder.warnings.length && (
                    <Alert color="orange">
                      <List>
                        {folder.warnings.map((w) => (
                          <List.Item key={w}>{w}</List.Item>
                        ))}
                      </List>
                    </Alert>
                  )}
                  <FolderPreview key={selection} folder={folder} />
                  {progress && (
                    <Stack gap={4}>
                      <Text role="status" aria-live="polite">
                        {stage} {progress.file ? `· ${progress.file}` : ""}{" "}
                        {progress.total
                          ? `(${progress.current}/${progress.total})`
                          : ""}
                      </Text>
                      <Progress
                        aria-label={stage}
                        value={
                          done
                            ? 100
                            : progress.total
                              ? (progress.current / progress.total) * 90
                              : 10
                        }
                        animated={busy}
                      />
                    </Stack>
                  )}
                  {done && (
                    <Alert color="green">
                      {t(
                        "Đã nhập thành đề nháp. Mở form để kiểm tra media và nội dung trước khi gửi duyệt; đề chưa được xuất bản.",
                        "Imported as a draft. Review media and content in the editor before submitting for review; the exam is not published.",
                      )}
                    </Alert>
                  )}
                  <Group>
                    {!done && (
                      <Button
                        color="orange"
                        loading={busy}
                        disabled={reading || sessionStatus.uncertain}
                        onClick={() => void run()}
                      >
                        {started
                          ? t(
                              "Tiếp tục nhập vào nháp này",
                              "Continue this draft",
                            )
                          : t(
                              "Xác nhận nhập thành đề nháp",
                              "Confirm import as draft",
                            )}
                      </Button>
                    )}
                    {sessionStatus.draftId && (
                      <Button
                        component={Link}
                        variant="default"
                        disabled={busy}
                        href={`/admin/content/editor/EXAM/${sessionStatus.draftId}`}
                      >
                        {t("Mở nháp để chỉnh sửa", "Open draft editor")}
                      </Button>
                    )}
                  </Group>
                  {started && !done && (
                    <Text size="sm" c="dimmed">
                      {t(
                        "Giữ trang mở để tiếp tục với các file đã chọn. Nếu rời trang, đề nháp vẫn còn trong danh sách quản lý đề.",
                        "Keep this page open to resume with the selected files. If you leave, the draft remains in the exam list.",
                      )}
                    </Text>
                  )}
                </>
              )}
            </Stack>
          </Card>
        )}
        <Anchor component={Link} href="/admin/exams">
          {t("Về danh sách đề", "Back to exams")}
        </Anchor>
      </Stack>
    </Page>
  );
}
