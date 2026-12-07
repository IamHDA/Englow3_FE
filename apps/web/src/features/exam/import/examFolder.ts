import { z } from "zod";
import type {
  ExamAuthoringDocument,
  ExamPartDraft,
  ExamSectionDraft,
  ExamTaskType,
} from "@englow3/api";
import { examMediaType } from "@/features/content/api/examMedia";
import { normalizeExam, sumExamScores } from "@/features/content/examDocument";
import { validateAuthoring } from "@/features/content/api/authoringValidation";
import { ResponseTaskType } from "@/features/content/constants/examQuestionTypes";
import {
  MAX_SUBMISSION_WINDOW_SECONDS,
  MIN_SUBMISSION_WINDOW_SECONDS,
} from "@/features/content/constants/examSubmissionWindow";
import { ExamFolderError } from "./examImportError";
export { ExamFolderError } from "./examImportError";
import { readExamTables } from "./examTables";

const skill = z.enum(["LISTENING", "READING", "WRITING", "SPEAKING"]);
const text = z.string().max(50000).nullable().optional();
const question = z.object({
  questionType: z.enum([
    "SINGLE_CHOICE",
    "MULTIPLE_CHOICE",
    "TEXT_ENTRY",
    "MATCHING",
    "WRITTEN_RESPONSE",
    "SPOKEN_RESPONSE",
  ]),
  content: z.string().trim().min(1).max(20000),
  difficultyLevel: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
  skillType: skill.optional(),
  orderNo: z.number().int().optional(),
  maxRawScore: z.number().min(0.01).max(999999.99).multipleOf(0.01).default(1),
  explanation: text,
  questionCategory: z.string().max(100).nullable().optional(),
  options: z
    .array(
      z.object({
        label: z.string().max(10).optional(),
        content: z.string().trim().min(1).max(10000),
        correct: z.boolean().default(false),
        explanation: text,
        orderNo: z.number().int().optional(),
      }),
    )
    .max(30)
    .default([]),
  acceptedAnswers: z
    .array(
      z.object({
        text: z.string().trim().min(1).max(200),
        caseSensitive: z.boolean().default(false),
        orderNo: z.number().int().optional(),
      }),
    )
    .max(50)
    .default([]),
  matchingLabels: z.array(z.string().trim().min(1).max(10)).max(30).default([]),
  rubricNotes: text,
  sampleAnswer: text,
  minimumWords: z.number().int().min(1).max(1000).nullable().optional(),
  // Which task a written/spoken question is; the paper-level rules (required on
  // productive questions, the IELTS blueprint) are checked by validateAuthoring.
  taskType: z
    .enum(
      Object.values(ResponseTaskType) as [ExamTaskType, ...ExamTaskType[]],
      {
        error: "TASK_1 / TASK_2 / PART_1 / PART_2 / PART_3",
      },
    )
    .nullable()
    .optional(),
});
const mediaFields = {
  audioFile: z.string().min(1).optional(),
  imageFile: z.string().min(1).optional(),
  audioObjectKey: z.never().optional(),
  imageObjectKey: z.never().optional(),
  audioUrl: z.never().optional(),
  imageUrl: z.never().optional(),
};
const set = z.object({
  title: text,
  instruction: text,
  content: text,
  orderNo: z.number().int().optional(),
  ...mediaFields,
  questions: z.array(question).min(1).max(200),
  setOptions: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(10),
        content: text,
        orderNo: z.number().int().optional(),
      }),
    )
    .max(100)
    .default([]),
});
const part = z.object({
  title: z.string().trim().min(1).max(500),
  instruction: text,
  content: text,
  orderNo: z.number().int().optional(),
  ...mediaFields,
  questionSets: z.array(set).min(1).max(100),
});
const section = z.object({
  sectionType: skill,
  timeLimitSeconds: z.number().int().min(1).max(86400).nullable().optional(),
  orderNo: z.number().int().optional(),
  maxRawScore: z.number().optional(),
  scoredByCriteria: z.boolean().optional(),
  parts: z.array(part).min(1).max(100),
});
const manifest = z.object({
  formatVersion: z.literal(1),
  metadata: z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().min(1).max(10000),
    examType: z.enum(["MOCK", "PLACEMENT", "LEVEL_CHECK"]).default("MOCK"),
    certificateType: z.enum(["IELTS", "TOEIC"]).nullable().default(null),
    certificateVariant: z
      .enum(["ACADEMIC", "GENERAL", "LR"])
      .nullable()
      .default(null),
    targetLevel: z
      .enum(["A1", "A2", "B1", "B2", "C1", "C2"])
      .nullable()
      .default(null),
    durationSeconds: z.number().int().positive().max(86400),
    // Seconds a learner has to hand in every section; a paper with Writing or
    // Speaking needs one (validateAuthoring), 1 hour to 30 days as the backend.
    submissionWindowSeconds: z
      .number()
      .int()
      .min(MIN_SUBMISSION_WINDOW_SECONDS, {
        error: "3600-2592000 (1 giờ - 30 ngày / 1 hour - 30 days)",
      })
      .max(MAX_SUBMISSION_WINDOW_SECONDS, {
        error: "3600-2592000 (1 giờ - 30 ngày / 1 hour - 30 days)",
      })
      .nullable()
      .default(null),
    passScore: z
      .number()
      .nonnegative()
      .max(9999.9)
      .multipleOf(0.1)
      .nullable()
      .default(null),
  }),
  content: z.object({ sections: z.array(section).min(1).max(4) }),
});

export type MediaSlot = {
  section: number;
  part: number;
  set?: number;
  field: "audioObjectKey" | "imageObjectKey";
};
export type FolderAsset = {
  path: string;
  file: File;
  type: string;
  slots: MediaSlot[];
};
export type PreparedExamFolder = {
  document: ExamAuthoringDocument;
  assets: FolderAsset[];
  warnings: string[];
  questionCount: number;
};

export function folderPath(value: string) {
  const path = value.replaceAll("\\", "/").normalize("NFC");
  if (
    !path ||
    /[:\u0000-\u001f?#]/.test(path) ||
    path.split("/").some((p) => !p || p === "." || p === "..")
  )
    throw new ExamFolderError([
      `Đường dẫn không hợp lệ / Invalid relative path: ${value}`,
    ]);
  return path;
}
function parse<T>(
  schema: z.ZodType<T>,
  value: unknown,
  path: string,
  locations: Record<string, string> = {},
): T {
  const result = schema.safeParse(value);
  if (!result.success)
    throw new ExamFolderError(
      result.error.issues.slice(0, 30).map((i) => {
        const field = i.path
          .map((key, index) =>
            typeof key === "number"
              ? `[${key}]`
              : `${index ? "." : ""}${String(key)}`,
          )
          .join("");
        const source = Object.entries(locations)
          .sort((a, b) => b[0].length - a[0].length)
          .find(([prefix]) => field.startsWith(prefix))?.[1];
        return `${source ?? path} → ${field}: ${i.message}`;
      }),
    );
  return result.data;
}
/** Parse Excel/CSV locally; media stays as File handles until the author confirms the import. */
export async function prepareExamFolder(
  input: File[],
): Promise<PreparedExamFolder> {
  if (
    !input.length ||
    input.length > 500 ||
    input.reduce((n, f) => n + f.size, 0) > 500 * 1024 * 1024
  )
    throw new ExamFolderError([
      "Chọn 1–500 file, tổng tối đa 500 MiB / Select 1–500 files, at most 500 MiB total",
    ]);
  const paths = input.map((f) => folderPath(f.webkitRelativePath || f.name));
  const root = paths.every(
    (p) => p.includes("/") && p.split("/")[0] === paths[0].split("/")[0],
  )
    ? paths[0].split("/")[0] + "/"
    : "";
  const files = new Map<string, File>();
  input.forEach((file, i) => {
    const path = paths[i].slice(root.length);
    if (files.has(path))
      throw new ExamFolderError([
        `File trùng đường dẫn / Duplicate path: ${path}`,
      ]);
    files.set(path, file);
  });
  const tables = await readExamTables(files);
  const source = parse(
    manifest,
    tables.manifest,
    "Excel/CSV",
    tables.locations,
  );
  const used = new Set(tables.used),
    assets = new Map<string, FolderAsset>();
  function media(
    node: { audioFile?: string; imageFile?: string },
    slot: Omit<MediaSlot, "field">,
  ) {
    for (const field of ["audioFile", "imageFile"] as const) {
      if (!node[field]) continue;
      const path = folderPath(node[field]);
      const file = files.get(path);
      if (!file)
        throw new ExamFolderError([`Thiếu file / Missing file: ${path}`]);
      let type: string;
      try {
        type = examMediaType(file);
      } catch {
        throw new ExamFolderError([
          `${path}: MP3/WAV ≤50 MiB; JPG/PNG ≤10 MiB`,
        ]);
      }
      if (
        field === "audioFile"
          ? !type.startsWith("audio/")
          : !type.startsWith("image/")
      )
        throw new ExamFolderError([
          `Sai loại media / Wrong media type: ${path}`,
        ]);
      used.add(path);
      const asset = assets.get(path) ?? { path, file, type, slots: [] };
      asset.slots.push({
        ...slot,
        field: field === "audioFile" ? "audioObjectKey" : "imageObjectKey",
      });
      assets.set(path, asset);
    }
  }
  const sections: ExamSectionDraft[] = [];
  let count = 0;
  for (const [si, s] of source.content.sections.entries()) {
    if (sections.some((previous) => previous.sectionType === s.sectionType))
      throw new ExamFolderError([
        `Kỹ năng trùng / Duplicate section: ${s.sectionType}`,
      ]);
    const parts: ExamPartDraft[] = [];
    for (const [pi, p] of s.parts.entries()) {
      media(p, { section: si, part: pi });
      const questionSets = p.questionSets.map((group, gi) => {
        media(group, { section: si, part: pi, set: gi });
        return {
          title: group.title,
          content: group.content,
          instruction: group.instruction,
          orderNo: gi + 1,
          setOptions: group.setOptions.map((o, oi) => ({
            ...o,
            orderNo: oi + 1,
          })),
          questions: group.questions.map((q, qi) => {
            count++;
            return {
              ...q,
              skillType: s.sectionType,
              orderNo: qi + 1,
              options: q.options.map((o, oi) => ({
                content: o.content,
                correct: o.correct,
                explanation: o.explanation,
                orderNo: oi + 1,
              })),
              acceptedAnswers: q.acceptedAnswers.map((a, ai) => ({
                ...a,
                orderNo: ai + 1,
              })),
            };
          }),
        };
      });
      parts.push({
        title: p.title,
        content: p.content,
        instruction: p.instruction,
        orderNo: pi + 1,
        questionSets,
      });
    }
    sections.push({
      sectionType: s.sectionType,
      timeLimitSeconds: s.timeLimitSeconds,
      orderNo: si + 1,
      maxRawScore: 0,
      scoredByCriteria: ["WRITING", "SPEAKING"].includes(s.sectionType),
      parts,
    });
  }
  if (count > 500)
    throw new ExamFolderError([
      "Tối đa 500 câu mỗi đề / At most 500 questions per exam",
    ]);
  const normalized = normalizeExam(sections, source.metadata.certificateType);
  const document: ExamAuthoringDocument = {
    version: 0,
    metadata: {
      ...source.metadata,
      maxRawScore: sumExamScores(normalized.map((s) => s.maxRawScore)),
    },
    content: { sections: normalized },
  };
  const errors = validateAuthoring(document, true);
  if (Object.keys(errors).length)
    throw new ExamFolderError(
      Object.entries(errors).map(([field, error]) => {
        const location = Object.entries(tables.locations)
          .sort((a, b) => b[0].length - a[0].length)
          .find(([prefix]) => field.startsWith(prefix))?.[1];
        return `${location ?? field}: ${error}`;
      }),
    );
  if (new TextEncoder().encode(JSON.stringify(document)).length > 1800000)
    throw new ExamFolderError([
      "Nội dung JSON của đề quá lớn / Exam JSON is too large",
    ]);
  return {
    document,
    assets: [...assets.values()],
    questionCount: count,
    warnings: [...files.keys()]
      .filter(
        (p) =>
          !used.has(p) &&
          !/(^|\/)(\.|__MACOSX)|Thumbs\.db$|(^|\/)README\.(txt|md)$/i.test(p),
      )
      .map((p) => `File không được dùng / Unused file: ${p}`),
  };
}

export function attachFolderAsset(
  document: ExamAuthoringDocument,
  asset: FolderAsset,
  key: string,
) {
  for (const slot of asset.slots) {
    const part = document.content.sections[slot.section].parts[slot.part];
    const node = slot.set === undefined ? part : part.questionSets[slot.set];
    node[slot.field] = key;
  }
}
