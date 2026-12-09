"use client";
import { examKeys, examMutations, examQueries } from "@englow3/api";
import { requestErrorWords, type Words } from "@englow3/contracts";
import {
  Alert,
  Button,
  Group,
  Skeleton,
  Stack,
  Table,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "@/lib/api/client";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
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
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [source, setSource] = useState("");
  const [json, setJson] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function publish() {
    if (busy) return;
    setError(null);
    let rows: unknown;
    try {
      rows = JSON.parse(json);
    } catch {
      setError(tr("Mảng JSON chưa hợp lệ.", "Enter a valid JSON array."));
      return;
    }
    if (!Array.isArray(rows) || rows.length < 2 || rows.length > 202) {
      setError(
        tr(
          "Cần 2–202 dải điểm cho hai kỹ năng.",
          "Provide 2–202 score ranges for both skills.",
        ),
      );
      return;
    }
    setBusy(true);
    try {
      const result = await configure({
        effectiveFrom: date,
        sourceReference: source.trim(),
        rows,
      });
      // The answer is every row of every table: the list as it now stands.
      queryClient.setQueryData(examKeys.scoreConversions(), result);
      setJson("");
    } catch (failure) {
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
          value={source}
          onChange={(e) => setSource(e.currentTarget.value)}
          disabled={busy}
        />
        <Textarea
          label={tr("Các dải quy đổi (JSON)", "Conversion ranges (JSON)")}
          description="sectionType: LISTENING / READING · rawScoreFrom · rawScoreTo · convertedScore"
          minRows={7}
          maxLength={64000}
          value={json}
          onChange={(e) => setJson(e.currentTarget.value)}
          disabled={busy}
        />
        {error && (
          <Alert color="orange" role="alert">
            {error}
          </Alert>
        )}
        <Group>
          <Button
            loading={busy}
            disabled={!date || !source.trim() || !json.trim()}
            onClick={() => void publish()}
          >
            {tr("Xuất bản bảng quy đổi", "Publish conversion table")}
          </Button>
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
          <Table.ScrollContainer minWidth={600}>
            <Table>
              <Table.Thead>
                <Table.Tr>
                  {[
                    tr("Ngày", "Date"),
                    tr("Kỹ năng", "Skill"),
                    tr("Số câu đúng", "Correct count"),
                    tr("Điểm", "Score"),
                    tr("Nguồn", "Reference"),
                  ].map((s) => (
                    <Table.Th key={s}>{s}</Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {table.data.map((r) => (
                  <Table.Tr key={r.id}>
                    <Table.Td>{r.effectiveFrom}</Table.Td>
                    <Table.Td>{r.sectionType}</Table.Td>
                    <Table.Td>
                      {r.rawScoreFrom}–{r.rawScoreTo}
                    </Table.Td>
                    <Table.Td>{r.convertedScore}</Table.Td>
                    <Table.Td>{r.sourceReference}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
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
