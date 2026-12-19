"use client";

import { useRef, useState } from "react";
import type { PersonalCardValues } from "../personalSetSchema";
import {
  cardsForFlashcardImport,
  FLASHCARD_IMPORT_MAX_CARDS,
  markExactDuplicates,
  parseQuizletPaste,
  readFlashcardImportFile,
  rowsFromFlashcardSource,
  validateFlashcardRows,
  type FlashcardImportPolicy,
  type FlashcardImportRow,
  type FlashcardImportSource,
  type QuizletPasteOptions,
} from "./flashcardImport";

export type FlashcardImportStep = "source" | "options" | "preview";
export type FlashcardImportMode = "create" | "append";
export interface FlashcardImportResult {
  importedCount: number;
  skippedCount: number;
}

export interface UseFlashcardImportOptions {
  mode: FlashcardImportMode;
  isVi: boolean;
  existingCards: Array<Pick<PersonalCardValues, "lemma" | "definitionVi">>;
  maxCards?: number;
  onConfirm: (
    cards: PersonalCardValues[],
    policy: FlashcardImportPolicy,
  ) => Promise<FlashcardImportResult>;
}

const DEFAULT_PASTE_OPTIONS: QuizletPasteOptions = {
  columnDelimiter: "\t",
  rowDelimiter: "newline",
};

export function useFlashcardImport({
  mode,
  isVi,
  existingCards,
  maxCards = FLASHCARD_IMPORT_MAX_CARDS,
  onConfirm,
}: UseFlashcardImportOptions) {
  const [source, setSource] = useState<FlashcardImportSource | null>(null);
  const [sheetName, setSheetName] = useState("");
  const [pasteOptions, setPasteOptions] = useState<QuizletPasteOptions>(
    DEFAULT_PASTE_OPTIONS,
  );
  const [hasHeader, setHasHeader] = useState(false);
  const [termColumn, setTermColumn] = useState(0);
  const [definitionColumn, setDefinitionColumn] = useState(1);
  const [rows, setRows] = useState<FlashcardImportRow[]>([]);
  const [step, setStep] = useState<FlashcardImportStep>("source");
  const [policy, setPolicy] = useState<FlashcardImportPolicy>("KEEP");
  const [skipInvalid, setSkipInvalid] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FlashcardImportResult | null>(null);
  const parseRequest = useRef(0);
  const savePending = useRef(false);

  const reset = () => {
    parseRequest.current++;
    setSource(null);
    setSheetName("");
    setPasteOptions(DEFAULT_PASTE_OPTIONS);
    setHasHeader(false);
    setTermColumn(0);
    setDefinitionColumn(1);
    setRows([]);
    setStep("source");
    setPolicy("KEEP");
    setSkipInvalid(false);
    setParsing(false);
    setSaving(false);
    setError(null);
    setResult(null);
    savePending.current = false;
  };

  const setSourceKind = () => {
    reset();
  };

  const selectFile = async (file: File | null) => {
    if (!file) return;
    const request = ++parseRequest.current;
    setParsing(true);
    setError(null);
    setResult(null);
    try {
      const parsed = await readFlashcardImportFile(file, isVi);
      if (request !== parseRequest.current) return;
      setSource(parsed);
      setSheetName(parsed.sheets[0]?.name ?? "");
      setHasHeader(false);
      setTermColumn(0);
      setDefinitionColumn(1);
      setRows([]);
      setSkipInvalid(false);
      setPolicy("KEEP");
      setStep("options");
    } catch (failure) {
      if (request === parseRequest.current)
        setError(
          failure instanceof Error
            ? failure.message
            : isVi
              ? "Không đọc được tệp."
              : "Could not read the file.",
        );
    } finally {
      if (request === parseRequest.current) setParsing(false);
    }
  };

  const parsePaste = (text: string) => {
    try {
      const data = parseQuizletPaste(text, pasteOptions, isVi);
      const pasted: FlashcardImportSource = {
        kind: "paste",
        name: isVi ? "Văn bản đã dán" : "Pasted text",
        sheets: [{ name: isVi ? "Dữ liệu đã dán" : "Pasted data", rows: data }],
      };
      parseRequest.current++;
      setSource(pasted);
      setSheetName(pasted.sheets[0].name);
      setHasHeader(false);
      setTermColumn(0);
      setDefinitionColumn(1);
      setRows([]);
      setSkipInvalid(false);
      setPolicy("KEEP");
      setError(null);
      setResult(null);
      setStep("options");
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : isVi
            ? "Không đọc được văn bản đã dán."
            : "Could not read the pasted text.",
      );
    }
  };

  const preview = () => {
    if (!source) return;
    try {
      const table = rowsFromFlashcardSource(source, sheetName);
      const validated = validateFlashcardRows(
        table,
        { hasHeader, termColumn, definitionColumn },
        isVi,
      );
      setRows(markExactDuplicates(validated, existingCards).rows);
      setSkipInvalid(false);
      setError(null);
      setResult(null);
      setStep("preview");
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : isVi
            ? "Không thể tạo bản xem trước."
            : "Could not create the preview.",
      );
    }
  };

  const confirm = async () => {
    if (savePending.current || result !== null || !rows.length) return;
    let cards: PersonalCardValues[];
    try {
      cards = cardsForFlashcardImport(
        rows,
        {
          skipInvalid,
          skipExactLocally: mode === "create" && policy === "SKIP_EXACT",
          maxCards,
        },
        isVi,
      );
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : isVi
            ? "Kiểm tra lại các dòng trước khi xác nhận."
            : "Review the rows before confirming.",
      );
      return;
    }

    savePending.current = true;
    setSaving(true);
    setError(null);
    try {
      const result = await onConfirm(cards, policy);
      setResult(
        mode === "create"
          ? {
              importedCount: cards.length,
              skippedCount: Math.max(0, rows.length - cards.length),
            }
          : result,
      );
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : isVi
            ? "Không nhập được thẻ. Hãy thử lại."
            : "Could not import the cards. Please retry.",
      );
    } finally {
      savePending.current = false;
      setSaving(false);
    }
  };

  const selectedRows = source ? rowsFromFlashcardSource(source, sheetName) : [];
  const columnCount = selectedRows.reduce(
    (count, row) => Math.max(count, row.length),
    0,
  );
  const invalidCount = rows.filter((row) => !row.card).length;
  const duplicateCount = rows.filter((row) => row.card && row.duplicate).length;
  const validCount = rows.filter((row) => !!row.card).length;
  const importableCount = Math.max(
    0,
    validCount - (policy === "SKIP_EXACT" ? duplicateCount : 0),
  );
  const submittedCount = Math.max(
    0,
    validCount -
      (mode === "create" && policy === "SKIP_EXACT" ? duplicateCount : 0),
  );

  return {
    source,
    sheetName,
    setSheetName,
    pasteOptions,
    setPasteOptions,
    hasHeader,
    setHasHeader,
    termColumn,
    setTermColumn,
    definitionColumn,
    setDefinitionColumn,
    rows,
    step,
    setStep,
    policy,
    setPolicy,
    skipInvalid,
    setSkipInvalid,
    parsing,
    saving,
    error,
    result,
    columnCount,
    invalidCount,
    duplicateCount,
    validCount,
    importableCount,
    submittedCount,
    tooMany: result === null && submittedCount > maxCards,
    maxCards,
    selectFile,
    setSourceKind,
    parsePaste,
    preview,
    confirm,
    reset,
  };
}
