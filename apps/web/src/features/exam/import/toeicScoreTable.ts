import {
  previewScoreCells,
  previewScoreJson,
  readScoreTableFile,
  TOEIC_TABLE,
} from "./scoreTable";

/** The TOEIC table: {@link TOEIC_TABLE} over the shared reader in `scoreTable`. */
export {
  ScoreTableError as ToeicTableError,
  type ScorePreview as ToeicPreview,
} from "./scoreTable";

export const TOEIC_TEMPLATE_XLSX = TOEIC_TABLE.templateXlsx;
export const TOEIC_TEMPLATE_CSV = TOEIC_TABLE.templateCsv;
export const readToeicTableFile = readScoreTableFile;
export const previewToeicCells = (cells: string[][], isVi: boolean) =>
  previewScoreCells(TOEIC_TABLE, cells, isVi);
export const previewToeicJson = (text: string, isVi: boolean) =>
  previewScoreJson(TOEIC_TABLE, text, isVi);
