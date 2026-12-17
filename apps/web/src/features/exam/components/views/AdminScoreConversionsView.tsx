"use client";
import { ApiError, examKeys, examMutations, examQueries } from "@englow3/api";
import { requestErrorWords, type Words } from "@englow3/contracts";
import {
  Alert,
  Button,
  Card,
  FileInput,
  Group,
  SegmentedControl,
  Skeleton,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, FileSpreadsheet } from "lucide-react";
import { useRef, useState } from "react";
import { api } from "@/lib/api/client";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { ToeicTablePreview } from "../blocks/ToeicTablePreview";
import { ToeicTableVersions } from "../blocks/ToeicTableVersions";
import {
  previewToeicCells,
  previewToeicJson,
  readToeicTableFile,
  TOEIC_TEMPLATE_CSV,
  TOEIC_TEMPLATE_XLSX,
  ToeicTableError,
  type ToeicPreview,
} from "../../import/toeicScoreTable";
/** Lời riêng của màn này cho hai mã backend từ chối bảng quy đổi. */
const SCORE_CONVERSION_ERRORS: Record<string, Words> = {
  SCORE_TABLE_EXISTS: {
    vi: "Ngày này đã có bảng. Chọn ngày hiệu lực mới hơn.",
    en: "This date already has a table. Choose a later effective date.",
  },
  TOEIC_CONVERSION_INVALID: {
    vi: "Hai kỹ năng phải phủ đủ 0–100 câu đúng, không trùng dải; điểm tăng dần từ 5–495 theo bước 5.",
    en: "Both skills must cover 0–100 correct answers without overlap, with nondecreasing scores 5–495 in steps of five.",
  },
};

const SPREADSHEET_ACCEPT =
  ".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

const SPREADSHEET_TYPE: Record<string, string> = {
  csv: "text/csv",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};
const FILE_INVALID = "TOEIC_FILE_INVALID";

const extension = (file: File) =>
  file.name.split(".").pop()?.toLowerCase() ?? "";

type Source = "file" | "json";

export function AdminScoreConversionsView() {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const queryClient = useQueryClient();
  const table = useQuery(examQueries.scoreConversions(api));
  const loadWords = requestErrorWords(
    table.error,
    {},
    {
      vi: "Kiểm tra kết nối rồi thử lại.",
      en: "Check your connection and retry.",
    },
  );
  const { mutateAsync: configure } = useMutation(
    examMutations.configureToeicScores(api),
  );
  const { mutateAsync: importFile } = useMutation(
    examMutations.importToeicScores(api),
  );
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [reference, setReference] = useState("");
  const [source, setSource] = useState<Source>("file");
  const [file, setFile] = useState<File | null>(null);
  const [json, setJson] = useState("");
  const [preview, setPreview] = useState<ToeicPreview | null>(null);
  const [reading, setReading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [readError, setReadError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** Only the last file picked may set the preview. */
  const pick = useRef(0);

  function clearTable() {
    pick.current++;
    setPreview(null);
    setReadError(null);
    setError(null);
    setReading(false);
  }

  function explain(failure: unknown) {
    if (failure instanceof ToeicTableError) return failure.message;
    if (failure instanceof Error && failure.message) return failure.message;
    return tr("Không đọc được tệp.", "Could not read the file.");
  }

  async function chooseFile(next: File | null) {
    setFile(next);
    clearTable();
    if (!next) return;
    const ticket = pick.current;
    setReading(true);
    try {
      const cells = await readToeicTableFile(next, isVi);
      const result = previewToeicCells(cells, isVi);
      if (ticket === pick.current) setPreview(result);
    } catch (failure) {
      if (ticket === pick.current) setReadError(explain(failure));
    } finally {
      if (ticket === pick.current) setReading(false);
    }
  }

  function checkJson() {
    clearTable();
    try {
      setPreview(previewToeicJson(json, isVi));
    } catch (failure) {
      setReadError(explain(failure));
    }
  }

  function changeSource(next: string) {
    setSource(next as Source);
    setFile(null);
    setJson("");
    clearTable();
  }

  async function publish() {
    if (busy || !preview?.valid) return;
    setError(null);
    setBusy(true);
    try {
      // A file goes to the backend as it is, so it reads the same table the
      // preview showed; JSON goes as the rows it was checked into.
      const result =
        source === "file" && file
          ? await importFile({
              effectiveFrom: date,
              sourceReference: reference.trim(),
              file: {
                contentType: file.type || SPREADSHEET_TYPE[extension(file)],
                bytes: new Uint8Array(await file.arrayBuffer()),
              },
              filename: file.name,
            })
          : await configure({
              effectiveFrom: date,
              sourceReference: reference.trim(),
              rows: preview.valid,
            });
      // The answer is every row of every table: the list as it now stands.
      queryClient.setQueryData(examKeys.scoreConversions(), result);
      setFile(null);
      setJson("");
      setPreview(null);
    } catch (failure) {
      if (failure instanceof ApiError && failure.code === FILE_INVALID) {
        setError(
          tr(
            `Máy chủ không đọc được tệp: ${failure.serverMessage ?? ""}`,
            `The server could not read the file: ${failure.serverMessage ?? ""}`,
          ),
        );
        return;
      }
      const words = requestErrorWords(failure, SCORE_CONVERSION_ERRORS, {
        vi: "Không lưu được cấu hình. Kiểm tra nguồn, ngày hiệu lực và kết nối.",
        en: "Could not save. Check the reference, effective date and connection.",
      });
      setError(tr(words.vi, words.en));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Page>
      <PageHeader title={tr("Quy đổi điểm TOEIC", "TOEIC score conversion")} />
      <Stack gap="lg">
        <Alert>
          {tr(
            "Chỉ nhập bảng có nguồn đã được kiểm duyệt. Mỗi kỹ năng gồm 100 câu; tổng điểm chỉ có khi đủ Listening và Reading. Phiên bản mới áp dụng từ ngày hiệu lực; kết quả đã chấm được giữ nguyên.",
            "Only publish a reviewed reference table. Each skill has 100 questions; a total requires both Listening and Reading. New versions apply from their effective date and preserve recorded results.",
          )}
        </Alert>
        <TextInput
          type="date"
          label={tr("Ngày hiệu lực", "Effective date")}
          value={date}
          onChange={(e) => setDate(e.currentTarget.value)}
          disabled={busy}
        />
        <TextInput
          label={tr(
            "Nguồn / phiên bản tài liệu",
            "Reference / document version",
          )}
          maxLength={1000}
          value={reference}
          onChange={(e) => setReference(e.currentTarget.value)}
          disabled={busy}
        />
        <Card withBorder>
          <Stack gap="md">
            <Group justify="space-between">
              <Title order={2} size="h4">
                {tr("Bảng quy đổi", "Conversion table")}
              </Title>
              <SegmentedControl
                value={source}
                onChange={changeSource}
                disabled={busy}
                data={[
                  {
                    value: "file",
                    label: tr("Tệp Excel / CSV", "Excel / CSV file"),
                  },
                  { value: "json", label: "JSON" },
                ]}
              />
            </Group>
            {source === "file" ? (
              <Stack gap="sm">
                <Text size="sm">
                  {tr(
                    "Tải tệp mẫu, điền cột convertedScore cho từng số câu đúng 0–100 của Listening và Reading rồi chọn lại tệp. Có thể gộp các số câu đúng cùng điểm thành một dòng (ví dụ 0–6 → 5). Cột kỹ năng nhận LISTENING hoặc READING.",
                    "Download the template, fill in convertedScore for every correct count 0–100 of Listening and Reading, then choose the file. Counts with the same score can share one row (e.g. 0–6 → 5). The skill column takes LISTENING or READING.",
                  )}
                </Text>
                <Group gap="xs">
                  <Button
                    component="a"
                    href={TOEIC_TEMPLATE_XLSX}
                    download
                    variant="default"
                    size="xs"
                    leftSection={<Download size={14} />}
                  >
                    {tr("Tải mẫu Excel", "Excel template")}
                  </Button>
                  <Button
                    component="a"
                    href={TOEIC_TEMPLATE_CSV}
                    download
                    variant="default"
                    size="xs"
                    leftSection={<Download size={14} />}
                  >
                    {tr("Tải mẫu CSV", "CSV template")}
                  </Button>
                </Group>
                <FileInput
                  label={tr("Tệp bảng quy đổi", "Conversion table file")}
                  description={tr(
                    "Excel .xlsx (trang tính đầu tiên) hoặc CSV UTF-8",
                    "Excel .xlsx (first sheet) or UTF-8 CSV",
                  )}
                  placeholder={tr("Chọn tệp…", "Choose a file…")}
                  leftSection={<FileSpreadsheet size={16} />}
                  accept={SPREADSHEET_ACCEPT}
                  value={file}
                  onChange={(next) => void chooseFile(next)}
                  disabled={busy || reading}
                  clearable
                />
              </Stack>
            ) : (
              <Stack gap="sm">
                <Textarea
                  label={tr(
                    "Các dải quy đổi (JSON)",
                    "Conversion ranges (JSON)",
                  )}
                  description="sectionType: LISTENING / READING · rawScoreFrom · rawScoreTo · convertedScore"
                  minRows={7}
                  maxLength={64000}
                  value={json}
                  onChange={(e) => {
                    setJson(e.currentTarget.value);
                    clearTable();
                  }}
                  disabled={busy}
                />
                <Group>
                  <Button
                    variant="light"
                    disabled={busy || !json.trim()}
                    onClick={checkJson}
                  >
                    {tr("Kiểm tra và xem trước", "Check and preview")}
                  </Button>
                </Group>
              </Stack>
            )}
            {reading && (
              <Text size="sm" c="dimmed">
                {tr("Đang đọc tệp…", "Reading the file…")}
              </Text>
            )}
            {readError && (
              <Alert color="red" role="alert">
                {readError}
              </Alert>
            )}
            {preview && <ToeicTablePreview preview={preview} />}
          </Stack>
        </Card>
        {error && (
          <Alert color="orange" role="alert">
            {error}
          </Alert>
        )}
        <Group>
          <Button
            loading={busy}
            disabled={!date || !reference.trim() || !preview?.valid}
            onClick={() => void publish()}
          >
            {tr("Xuất bản bảng quy đổi", "Publish conversion table")}
          </Button>
          {!preview?.valid && (
            <Text size="sm" c="dimmed">
              {tr(
                "Chọn tệp hoặc nhập JSON hợp lệ để xuất bản.",
                "Choose a valid file or JSON to publish.",
              )}
            </Text>
          )}
        </Group>
        {table.isPending ? (
          <Skeleton height={120} />
        ) : table.isError ? (
          <Alert color="orange" role="alert">
            <Group justify="space-between">
              {tr(
                `Không tải được cấu hình. ${loadWords.vi}`,
                `Could not load configuration. ${loadWords.en}`,
              )}
              <Button
                size="xs"
                variant="light"
                onClick={() => void table.refetch()}
              >
                {tr("Thử lại", "Retry")}
              </Button>
            </Group>
          </Alert>
        ) : table.data.length ? (
          <ToeicTableVersions rows={table.data} today={today} />
        ) : (
          <Text>
            {tr(
              "Chưa có bảng TOEIC. Các kết quả hiện chỉ có điểm bài tập.",
              "No TOEIC table is configured. Results currently show exercise points only.",
            )}
          </Text>
        )}
      </Stack>
    </Page>
  );
}
