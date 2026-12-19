"use client";

import {
  Alert,
  Badge,
  Group,
  List,
  ScrollArea,
  Stack,
  Table,
  Text,
} from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  hasVariants,
  trackOf,
  type ScorePreview,
  type ScoreTableSpec,
} from "../../../import/scoreTable";

/** Tall enough for a dozen rows; the rest scroll inside the table. */
const PREVIEW_MAX_HEIGHT = 420;

/** The table read from a file or JSON, row by row, with what is wrong with it. */
export function ScoreTablePreview({
  spec,
  preview,
}: {
  spec: ScoreTableSpec;
  preview: ScorePreview;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const badRows = preview.rows.filter((r) => r.errors.length).length;
  const count = (track: ScoreTableSpec["tracks"][number]) =>
    preview.rows.filter((r) => r.row && trackOf(spec, r.row) === track).length;
  const variants = hasVariants(spec);

  return (
    <Stack gap="sm">
      <Group gap="xs">
        <Text fw={600}>{tr("Xem trước", "Preview")}</Text>
        <Badge variant="light">
          {tr(
            `${preview.rows.length} dải điểm`,
            `${preview.rows.length} ranges`,
          )}
        </Badge>
        <Badge variant="light" color="gray">
          {spec.tracks.map((t) => `${t.label} ${count(t)}`).join(" · ")}
        </Badge>
        {preview.valid ? (
          <Badge color="teal">{tr("Hợp lệ", "Valid")}</Badge>
        ) : (
          <Badge color="red">
            {badRows
              ? tr(`${badRows} dòng lỗi`, `${badRows} rows with errors`)
              : tr("Chưa hợp lệ", "Not valid")}
          </Badge>
        )}
      </Group>
      {preview.tableErrors.length > 0 && (
        <Alert
          color="red"
          role="alert"
          title={tr("Bảng chưa hợp lệ", "The table is not valid")}
        >
          <List size="sm">
            {preview.tableErrors.map((e) => (
              <List.Item key={e}>{e}</List.Item>
            ))}
          </List>
        </Alert>
      )}
      <ScrollArea.Autosize mah={PREVIEW_MAX_HEIGHT}>
        <Table striped stickyHeader>
          <Table.Thead>
            <Table.Tr>
              {[
                tr("Dòng", "Row"),
                tr("Kỹ năng", "Skill"),
                ...(variants ? [tr("Biến thể", "Variant")] : []),
                tr("Câu đúng từ", "From"),
                tr("Câu đúng đến", "To"),
                tr("Điểm", "Score"),
                tr("Lỗi", "Problems"),
              ].map((s) => (
                <Table.Th key={s}>{s}</Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {preview.rows.map((r) => (
              <Table.Tr
                key={r.line}
                bg={
                  r.errors.length ? "var(--mantine-color-red-light)" : undefined
                }
              >
                <Table.Td>{r.line}</Table.Td>
                <Table.Td>{r.row?.sectionType ?? r.cells.sectionType}</Table.Td>
                {variants && (
                  <Table.Td>
                    {r.row?.certificateVariant ?? r.cells.certificateVariant}
                  </Table.Td>
                )}
                <Table.Td>{r.cells.rawScoreFrom}</Table.Td>
                <Table.Td>{r.cells.rawScoreTo}</Table.Td>
                <Table.Td>{r.cells.convertedScore}</Table.Td>
                <Table.Td>
                  {r.errors.length ? (
                    <Text size="sm" c="red">
                      {r.errors.join(" ")}
                    </Text>
                  ) : null}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </ScrollArea.Autosize>
    </Stack>
  );
}
