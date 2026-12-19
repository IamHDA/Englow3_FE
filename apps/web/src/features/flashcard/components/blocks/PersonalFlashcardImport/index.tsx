"use client";

import {
  Alert,
  Button,
  Checkbox,
  Group,
  Modal,
  Pagination,
  Radio,
  SegmentedControl,
  Select,
  Stack,
  Stepper,
  Table,
  Text,
  Textarea,
} from "@mantine/core";
import { Download } from "lucide-react";
import { useState } from "react";
import { FileDropzone } from "@/shared/components/FileDropzone";
import { useLanguage } from "@/shared/hooks/useLanguage";
import type { PersonalCardValues } from "../../../personalSetSchema";
import {
  type FlashcardImportMode,
  type FlashcardImportResult,
  useFlashcardImport,
} from "../../../import/useFlashcardImport";

const PREVIEW_PAGE_SIZE = 20;
const SPREADSHEET_TYPES = {
  "text/csv": [".csv"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    ".xlsx",
  ],
};
const SAMPLE_CSV = "\uFEFFapple,táo\r\nbook,sách\r\n";

function withCount(template: string, count: number) {
  return template.replace("{count}", String(count));
}

function downloadSampleCsv() {
  const url = URL.createObjectURL(
    new Blob([SAMPLE_CSV], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "flashcard-import-sample.csv";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function PersonalFlashcardImport({
  mode,
  opened,
  existingCards,
  maxCards,
  onConfirm,
  onClose,
}: {
  mode: FlashcardImportMode;
  opened: boolean;
  existingCards: Array<Pick<PersonalCardValues, "lemma" | "definitionVi">>;
  maxCards?: number;
  onConfirm: (
    cards: PersonalCardValues[],
    policy: "KEEP" | "SKIP_EXACT",
  ) => Promise<FlashcardImportResult>;
  onClose: () => void;
}) {
  const { isVi, t } = useLanguage();
  const copy = t.flashcard.importer;
  const [inputMode, setInputMode] = useState<"file" | "paste">("file");
  const [file, setFile] = useState<File | null>(null);
  const [pasteText, setPasteText] = useState("");
  const [page, setPage] = useState(1);
  const importer = useFlashcardImport({
    mode,
    isVi,
    existingCards,
    maxCards,
    onConfirm: async (cards, policy) => {
      return onConfirm(cards, policy);
    },
  });
  const dataRows = importer.source
    ? (importer.source.sheets.find((sheet) => sheet.name === importer.sheetName)
        ?.rows ??
      importer.source.sheets[0]?.rows ??
      [])
    : [];
  const firstRow = importer.hasHeader
    ? dataRows.find((row) => row.some((cell) => String(cell ?? "").trim()))
    : undefined;
  const columns = Array.from({ length: importer.columnCount }, (_, index) => ({
    value: String(index),
    label:
      importer.hasHeader && firstRow?.[index]?.trim()
        ? `${firstRow[index].trim()} (${index + 1})`
        : `${isVi ? "Cột" : "Column"} ${index + 1}`,
  }));
  const pageCount = Math.max(
    1,
    Math.ceil(importer.rows.length / PREVIEW_PAGE_SIZE),
  );
  const pageRows = importer.rows.slice(
    (page - 1) * PREVIEW_PAGE_SIZE,
    page * PREVIEW_PAGE_SIZE,
  );
  const resultText = importer.result
    ? mode === "create"
      ? copy.prepared
          .replace("{imported}", String(importer.result.importedCount))
          .replace("{skipped}", String(importer.result.skippedCount))
      : `${withCount(copy.imported, importer.result.importedCount)}${
          importer.result.skippedCount
            ? ` ${withCount(copy.skipped, importer.result.skippedCount)}`
            : ""
        }`
    : null;

  const close = () => {
    if (importer.saving) return;
    importer.reset();
    setInputMode("file");
    setFile(null);
    setPasteText("");
    setPage(1);
    onClose();
  };

  const chooseFile = (next: File | null) => {
    setFile(next);
    if (next) void importer.selectFile(next);
    else {
      importer.reset();
      setPage(1);
    }
  };

  const changeInputMode = (next: string) => {
    setInputMode(next as "file" | "paste");
    setFile(null);
    setPasteText("");
    setPage(1);
    importer.setSourceKind();
  };

  return (
    <Modal
      opened={opened}
      onClose={close}
      title={copy.title}
      size="xl"
      withCloseButton={!importer.saving}
      closeOnEscape={!importer.saving}
      closeOnClickOutside={!importer.saving}
    >
      <Stack gap="md">
        <Stepper
          active={
            importer.step === "source" ? 0 : importer.step === "options" ? 1 : 2
          }
        >
          <Stepper.Step label={copy.stepSource} />
          <Stepper.Step label={copy.stepOptions} />
          <Stepper.Step label={copy.stepPreview} />
        </Stepper>

        {importer.step === "source" && (
          <Stack gap="md">
            <SegmentedControl
              fullWidth
              value={inputMode}
              disabled={importer.parsing || importer.saving}
              onChange={changeInputMode}
              data={[
                { value: "file", label: copy.sourceModeFile },
                { value: "paste", label: copy.sourceModePaste },
              ]}
            />
            {inputMode === "file" ? (
              <Stack gap="sm">
                <FileDropzone
                  label={copy.fileLabel}
                  description=".csv, .xlsx"
                  accept={SPREADSHEET_TYPES}
                  value={file}
                  disabled={importer.parsing || importer.saving}
                  loading={importer.parsing}
                  onFiles={(files) => chooseFile(files[0] ?? null)}
                  onClear={() => chooseFile(null)}
                />
                <Button
                  variant="subtle"
                  leftSection={<Download size={16} />}
                  onClick={downloadSampleCsv}
                >
                  {copy.downloadSample}
                </Button>
                {importer.parsing && (
                  <Text size="sm" c="dimmed">
                    {copy.reading}
                  </Text>
                )}
              </Stack>
            ) : (
              <Stack gap="sm">
                <Textarea
                  label={copy.pasteLabel}
                  description={copy.pasteHelp}
                  minRows={5}
                  autosize
                  value={pasteText}
                  disabled={importer.parsing || importer.saving}
                  onChange={(event) => setPasteText(event.currentTarget.value)}
                />
                <Select
                  label={copy.pasteColumnDelimiter}
                  data={[
                    { value: "\t", label: copy.tabDelimiter },
                    { value: ",", label: copy.commaDelimiter },
                    { value: "-", label: copy.dashDelimiter },
                    { value: " - ", label: copy.spacedDashDelimiter },
                  ]}
                  value={importer.pasteOptions.columnDelimiter}
                  disabled={importer.saving}
                  onChange={(value) => {
                    if (
                      value === "\t" ||
                      value === "," ||
                      value === "-" ||
                      value === " - "
                    )
                      importer.setPasteOptions((current) => ({
                        ...current,
                        columnDelimiter: value,
                      }));
                  }}
                />
                <Select
                  label={copy.pasteRowDelimiter}
                  data={[
                    { value: "newline", label: copy.newlineDelimiter },
                    { value: ";", label: copy.semicolonDelimiter },
                  ]}
                  value={importer.pasteOptions.rowDelimiter}
                  disabled={importer.saving}
                  onChange={(value) => {
                    if (value === "newline" || value === ";")
                      importer.setPasteOptions((current) => ({
                        ...current,
                        rowDelimiter: value,
                      }));
                  }}
                />
                <Button
                  variant="light"
                  disabled={!pasteText.trim() || importer.saving}
                  onClick={() => {
                    setPage(1);
                    importer.parsePaste(pasteText);
                  }}
                >
                  {copy.parsePaste}
                </Button>
              </Stack>
            )}
          </Stack>
        )}

        {importer.step === "options" && (
          <Stack gap="md">
            {importer.source?.kind === "xlsx" && (
              <Select
                label={copy.sheetLabel}
                data={importer.source.sheets.map((sheet) => ({
                  value: sheet.name,
                  label: sheet.name,
                }))}
                value={importer.sheetName}
                onChange={(value) => value && importer.setSheetName(value)}
              />
            )}
            <Checkbox
              label={copy.headerLabel}
              checked={importer.hasHeader}
              onChange={(event) =>
                importer.setHasHeader(event.currentTarget.checked)
              }
            />
            <Select
              label={copy.wordColumnLabel}
              data={columns}
              value={
                columns.some(
                  (column) => column.value === String(importer.termColumn),
                )
                  ? String(importer.termColumn)
                  : null
              }
              onChange={(value) =>
                value !== null && importer.setTermColumn(Number(value))
              }
              disabled={!columns.length}
            />
            <Select
              label={copy.meaningColumnLabel}
              data={columns}
              value={
                columns.some(
                  (column) =>
                    column.value === String(importer.definitionColumn),
                )
                  ? String(importer.definitionColumn)
                  : null
              }
              onChange={(value) =>
                value !== null && importer.setDefinitionColumn(Number(value))
              }
              disabled={!columns.length}
            />
            <Alert color="blue" variant="light">
              <Text size="sm">{copy.mappingNote}</Text>
            </Alert>
            <Group justify="space-between">
              <Button
                variant="default"
                onClick={() => importer.setStep("source")}
              >
                {copy.previous}
              </Button>
              <Button
                onClick={() => {
                  setPage(1);
                  importer.preview();
                }}
              >
                {copy.stepPreview}
              </Button>
            </Group>
          </Stack>
        )}

        {importer.step === "preview" && (
          <Stack gap="md">
            {importer.source && (
              <Text size="sm" c="dimmed">
                {importer.source.name} ·{" "}
                {withCount(copy.previewCount, importer.rows.length)}
              </Text>
            )}
            <Group gap="xs">
              <Text size="sm">
                {withCount(copy.validCount, importer.validCount)}
              </Text>
              <Text size="sm" c={importer.invalidCount ? "red" : "dimmed"}>
                {withCount(copy.invalidCount, importer.invalidCount)}
              </Text>
              <Text
                size="sm"
                c={importer.duplicateCount ? "orange.7" : "dimmed"}
              >
                {withCount(copy.duplicateCount, importer.duplicateCount)}
              </Text>
            </Group>
            {importer.invalidCount > 0 && (
              <Stack gap="xs">
                <Text size="xs" c="dimmed">
                  {copy.invalidRowsHelp}
                </Text>
                <Checkbox
                  checked={importer.skipInvalid}
                  disabled={importer.saving || importer.result !== null}
                  label={withCount(copy.skipInvalid, importer.invalidCount)}
                  onChange={(event) =>
                    importer.setSkipInvalid(event.currentTarget.checked)
                  }
                />
              </Stack>
            )}
            {importer.duplicateCount > 0 && (
              <Stack gap="xs">
                <Text size="xs" c="dimmed">
                  {copy.duplicatesHelp}
                </Text>
                <Radio.Group
                  value={importer.policy}
                  onChange={(value) =>
                    importer.setPolicy(value as "KEEP" | "SKIP_EXACT")
                  }
                  label={isVi ? "Thẻ trùng" : "Duplicates"}
                >
                  <Group mt="xs">
                    <Radio
                      value="KEEP"
                      label={copy.keepAllChoice}
                      disabled={importer.saving || importer.result !== null}
                    />
                    <Radio
                      value="SKIP_EXACT"
                      label={copy.skipExactChoice}
                      disabled={importer.saving || importer.result !== null}
                    />
                  </Group>
                </Radio.Group>
              </Stack>
            )}
            {importer.tooMany && (
              <Alert color="red" variant="light">
                <Text size="sm">
                  {withCount(copy.maxCards, importer.maxCards)}
                </Text>
              </Alert>
            )}
            {importer.rows.length === 0 ? (
              <Text size="sm" c="dimmed">
                {copy.noRows}
              </Text>
            ) : (
              <>
                <Table.ScrollContainer minWidth={650}>
                  <Table striped withTableBorder>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th>{copy.rowColumn}</Table.Th>
                        <Table.Th>{copy.wordColumn}</Table.Th>
                        <Table.Th>{copy.meaningColumn}</Table.Th>
                        <Table.Th>{copy.errorsColumn}</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {pageRows.map((row) => (
                        <Table.Tr key={row.sourceRow}>
                          <Table.Td>{row.sourceRow}</Table.Td>
                          <Table.Td>{row.lemma || "—"}</Table.Td>
                          <Table.Td>{row.definitionVi || "—"}</Table.Td>
                          <Table.Td>
                            {row.errors.length
                              ? row.errors.join(" ")
                              : row.duplicate
                                ? copy.duplicateRowStatus
                                : "—"}
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
                {pageCount > 1 && (
                  <Group justify="center">
                    <Pagination
                      value={page}
                      total={pageCount}
                      onChange={setPage}
                      getItemProps={(pageNumber) => ({
                        "aria-label": isVi
                          ? `Trang ${pageNumber}`
                          : `Page ${pageNumber}`,
                      })}
                    />
                  </Group>
                )}
              </>
            )}
            {importer.error && (
              <Alert color="red" variant="light" role="alert">
                <Stack gap={4}>
                  <Text size="sm">{importer.error}</Text>
                  {importer.source && (
                    <Text size="xs">{copy.sourceRetained}</Text>
                  )}
                </Stack>
              </Alert>
            )}
            {resultText && (
              <Alert color="teal" variant="light" role="status">
                <Text size="sm">{resultText}</Text>
              </Alert>
            )}
            <Group justify="space-between">
              <Group>
                <Button
                  variant="default"
                  disabled={importer.saving || importer.result !== null}
                  onClick={() => importer.setStep("options")}
                >
                  {copy.backToOptions}
                </Button>
                <Button
                  variant="subtle"
                  disabled={importer.saving}
                  onClick={close}
                >
                  {copy.cancel}
                </Button>
              </Group>
              <Button
                disabled={
                  importer.saving ||
                  importer.tooMany ||
                  !importer.rows.some((row) => !!row.card) ||
                  (importer.invalidCount > 0 && !importer.skipInvalid) ||
                  importer.result !== null
                }
                loading={importer.saving}
                onClick={() => void importer.confirm()}
              >
                {importer.saving
                  ? copy.saving
                  : mode === "create"
                    ? copy.confirmCreate
                    : copy.confirmAppend}
              </Button>
            </Group>
          </Stack>
        )}

        {importer.error && importer.step !== "preview" && (
          <Alert color="red" variant="light" role="alert">
            <Stack gap={4}>
              <Text size="sm">{importer.error}</Text>
              {importer.source && <Text size="xs">{copy.sourceRetained}</Text>}
            </Stack>
          </Alert>
        )}
      </Stack>
    </Modal>
  );
}
