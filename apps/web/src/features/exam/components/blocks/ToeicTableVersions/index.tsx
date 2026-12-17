"use client";

import { ExamSectionType, type ScoreConversion } from "@englow3/api";
import {
  Accordion,
  Badge,
  Button,
  Group,
  Paper,
  ScrollArea,
  Spoiler,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { Download } from "lucide-react";

import { useLanguage } from "@/shared/hooks/useLanguage";

const QUESTIONS_PER_SKILL = 100;
/** About fifteen bands; the rest scroll inside the version. */
const BANDS_MAX_HEIGHT = 440;
/** Three narrow columns read better close together than spread over the page. */
const TABLE_MAX_WIDTH = 560;

type Status = "current" | "upcoming" | "past";

interface Version {
  effectiveFrom: string;
  sourceReference: string;
  rows: ScoreConversion[];
  status: Status;
}

interface Band {
  from: number;
  to: number;
  listening?: number;
  reading?: number;
}

/** One version per effective date, newest first, marked against today. */
function versionsOf(rows: ScoreConversion[], today: string): Version[] {
  const byDate = new Map<string, ScoreConversion[]>();
  for (const r of rows)
    byDate.set(r.effectiveFrom, [...(byDate.get(r.effectiveFrom) ?? []), r]);
  const dates = [...byDate.keys()].sort().reverse();
  const current = dates.find((d) => d <= today);
  return dates.map((date) => ({
    effectiveFrom: date,
    sourceReference: byDate.get(date)![0].sourceReference,
    rows: byDate.get(date)!,
    status: date > today ? "upcoming" : date === current ? "current" : "past",
  }));
}

/** Listening and Reading side by side, consecutive counts with the same pair of scores merged. */
function bandsOf(rows: ScoreConversion[]): Band[] {
  const score = (skill: string, raw: number) =>
    rows.find(
      (r) =>
        r.sectionType === skill &&
        (r.rawScoreFrom ?? 0) <= raw &&
        raw <= (r.rawScoreTo ?? 0),
    )?.convertedScore;
  const bands: Band[] = [];
  for (let raw = 0; raw <= QUESTIONS_PER_SKILL; raw++) {
    const listening = score(ExamSectionType.LISTENING, raw);
    const reading = score(ExamSectionType.READING, raw);
    const last = bands.at(-1);
    if (last && last.listening === listening && last.reading === reading)
      last.to = raw;
    else bands.push({ from: raw, to: raw, listening, reading });
  }
  return bands;
}

/** The version as the CSV the import takes, to edit and upload again. */
function downloadCsv(version: Version) {
  const lines = [
    "sectionType,rawScoreFrom,rawScoreTo,convertedScore",
    ...[...version.rows]
      .sort(
        (a, b) =>
          a.sectionType.localeCompare(b.sectionType) ||
          (a.rawScoreFrom ?? 0) - (b.rawScoreFrom ?? 0),
      )
      .map(
        (r) =>
          `${r.sectionType},${r.rawScoreFrom},${r.rawScoreTo},${r.convertedScore}`,
      ),
  ];
  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + lines.join("\r\n") + "\r\n"], {
      type: "text/csv;charset=utf-8",
    }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `toeic-score-conversion-${version.effectiveFrom}.csv`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function VersionBands({ version }: { version: Version }) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Stack gap="sm">
      <Spoiler
        maxHeight={44}
        showLabel={tr("Xem thêm", "Show more")}
        hideLabel={tr("Thu gọn", "Show less")}
      >
        <Text size="sm" c="dimmed">
          {tr("Nguồn: ", "Reference: ")}
          {version.sourceReference}
        </Text>
      </Spoiler>
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          {tr(
            "Các số câu đúng liền nhau có cùng điểm được gộp thành một dòng.",
            "Consecutive correct counts with the same scores share one row.",
          )}
        </Text>
        <Button
          variant="subtle"
          size="xs"
          leftSection={<Download size={14} />}
          onClick={() => downloadCsv(version)}
        >
          {tr("Tải CSV", "Download CSV")}
        </Button>
      </Group>
      <ScrollArea.Autosize mah={BANDS_MAX_HEIGHT}>
        <Table striped highlightOnHover stickyHeader maw={TABLE_MAX_WIDTH}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>{tr("Số câu đúng", "Correct answers")}</Table.Th>
              <Table.Th ta="right">Listening</Table.Th>
              <Table.Th ta="right">Reading</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {bandsOf(version.rows).map((b) => (
              <Table.Tr key={b.from}>
                <Table.Td>
                  {b.from === b.to ? b.from : `${b.from}–${b.to}`}
                </Table.Td>
                <Table.Td ta="right">{b.listening ?? "—"}</Table.Td>
                <Table.Td ta="right">{b.reading ?? "—"}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </ScrollArea.Autosize>
    </Stack>
  );
}

/** Every published TOEIC table, one per effective date, the one in force first and open. */
export function ToeicTableVersions({
  rows,
  today,
}: {
  rows: ScoreConversion[];
  today: string;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const versions = versionsOf(rows, today);
  const label: Record<Status, { text: string; color: string }> = {
    current: { text: tr("Đang áp dụng", "In force"), color: "teal" },
    upcoming: { text: tr("Sắp áp dụng", "Upcoming"), color: "blue" },
    past: { text: tr("Đã thay thế", "Superseded"), color: "gray" },
  };
  const open = versions
    .filter((v) => v.status !== "past")
    .map((v) => v.effectiveFrom);

  return (
    <Stack gap="sm">
      <Title order={2} size="h4">
        {tr("Các phiên bản đã xuất bản", "Published versions")}
      </Title>
      <Paper withBorder>
        <Accordion multiple defaultValue={open} chevronPosition="left">
          {versions.map((v) => (
            <Accordion.Item key={v.effectiveFrom} value={v.effectiveFrom}>
              <Accordion.Control>
                <Group gap="sm" wrap="nowrap">
                  <Text fw={600} style={{ flex: "none" }}>
                    {tr("Từ ngày", "From")} {v.effectiveFrom}
                  </Text>
                  <Badge
                    color={label[v.status].color}
                    variant="light"
                    style={{ flex: "none" }}
                  >
                    {label[v.status].text}
                  </Badge>
                  <Text size="sm" c="dimmed" lineClamp={1}>
                    {v.sourceReference}
                  </Text>
                </Group>
              </Accordion.Control>
              <Accordion.Panel>
                <VersionBands version={v} />
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Paper>
    </Stack>
  );
}
