"use client";

import { type ScoreConversion } from "@englow3/api";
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

import {
  hasVariants,
  trackOf,
  type ScoreTableSpec,
} from "../../../import/scoreTable";

/** About fifteen bands; the rest scroll inside the version. */
const BANDS_MAX_HEIGHT = 440;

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
  /** One score per track of the spec, in its order; undefined where the version has none. */
  scores: Array<number | undefined>;
}

/**
 * One version per effective date, newest first, marked against today. A
 * version is in force while it is the newest on or before today for any of
 * its tracks: an IELTS version may replace only some of them.
 */
function versionsOf(
  spec: ScoreTableSpec,
  rows: ScoreConversion[],
  today: string,
): Version[] {
  const byDate = new Map<string, ScoreConversion[]>();
  for (const r of rows)
    byDate.set(r.effectiveFrom, [...(byDate.get(r.effectiveFrom) ?? []), r]);
  const dates = [...byDate.keys()].sort().reverse();
  const inForce = new Set(
    spec.tracks.flatMap((track) => {
      const date = dates.find(
        (d) =>
          d <= today && byDate.get(d)!.some((r) => trackOf(spec, r) === track),
      );
      return date ? [date] : [];
    }),
  );
  return dates.map((date) => ({
    effectiveFrom: date,
    sourceReference: byDate.get(date)![0].sourceReference,
    rows: byDate.get(date)!,
    status: date > today ? "upcoming" : inForce.has(date) ? "current" : "past",
  }));
}

/** The tracks side by side, consecutive counts with the same scores merged. */
function bandsOf(spec: ScoreTableSpec, rows: ScoreConversion[]): Band[] {
  const score = (track: ScoreTableSpec["tracks"][number], raw: number) =>
    rows.find(
      (r) =>
        trackOf(spec, r) === track &&
        (r.rawScoreFrom ?? 0) <= raw &&
        raw <= (r.rawScoreTo ?? 0),
    )?.convertedScore;
  const bands: Band[] = [];
  for (let raw = 0; raw <= spec.questions; raw++) {
    const scores = spec.tracks.map((t) => score(t, raw));
    const last = bands.at(-1);
    if (last && last.scores.every((s, i) => s === scores[i])) last.to = raw;
    else bands.push({ from: raw, to: raw, scores });
  }
  return bands;
}

/** The tracks a version holds: an IELTS version may publish only some of them. */
function tracksIn(spec: ScoreTableSpec, rows: ScoreConversion[]) {
  return spec.tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => rows.some((r) => trackOf(spec, r) === track));
}

/** The version as the CSV the import takes, to edit and upload again. */
function downloadCsv(spec: ScoreTableSpec, version: Version) {
  const variants = hasVariants(spec);
  const lines = [
    variants
      ? "sectionType,certificateVariant,rawScoreFrom,rawScoreTo,convertedScore"
      : "sectionType,rawScoreFrom,rawScoreTo,convertedScore",
    ...[...version.rows]
      .sort(
        (a, b) =>
          a.sectionType.localeCompare(b.sectionType) ||
          (a.certificateVariant ?? "").localeCompare(
            b.certificateVariant ?? "",
          ) ||
          (a.rawScoreFrom ?? 0) - (b.rawScoreFrom ?? 0),
      )
      .map((r) =>
        [
          r.sectionType,
          ...(variants ? [r.certificateVariant ?? ""] : []),
          r.rawScoreFrom,
          r.rawScoreTo,
          r.convertedScore,
        ].join(","),
      ),
  ];
  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + lines.join("\r\n") + "\r\n"], {
      type: "text/csv;charset=utf-8",
    }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `${spec.certificate.toLowerCase()}-score-conversion-${version.effectiveFrom}.csv`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function VersionBands({
  spec,
  version,
}: {
  spec: ScoreTableSpec;
  version: Version;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const shown = tracksIn(spec, version.rows);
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
          onClick={() => downloadCsv(spec, version)}
        >
          {tr("Tải CSV", "Download CSV")}
        </Button>
      </Group>
      <ScrollArea.Autosize mah={BANDS_MAX_HEIGHT}>
        {/* Full width with equal columns: the scores spread over the card
            instead of leaving its right half empty. */}
        <Table striped highlightOnHover stickyHeader layout="fixed">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>{tr("Số câu đúng", "Correct answers")}</Table.Th>
              {shown.map(({ track }) => (
                <Table.Th key={track.label} ta="center">
                  {track.label}
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {bandsOf(spec, version.rows).map((b) => (
              <Table.Tr key={b.from}>
                <Table.Td>
                  {b.from === b.to ? b.from : `${b.from}–${b.to}`}
                </Table.Td>
                {shown.map(({ track, index }) => (
                  <Table.Td key={track.label} ta="center">
                    {b.scores[index] ?? "—"}
                  </Table.Td>
                ))}
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </ScrollArea.Autosize>
    </Stack>
  );
}

/** Every published table of a certificate, one per effective date, the one in force first and open. */
export function ScoreTableVersions({
  spec,
  rows,
  today,
}: {
  spec: ScoreTableSpec;
  rows: ScoreConversion[];
  today: string;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const versions = versionsOf(spec, rows, today);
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
                <VersionBands spec={spec} version={v} />
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Paper>
    </Stack>
  );
}
