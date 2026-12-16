# Exam entry and folder import

Open **Admin → Exams → Create / Import** (`/admin/exams/import`). Staff and Admin
can prepare drafts; review/publication keeps the existing permissions and checks.

## Two entry methods

**Prepared folder:** extract either downloadable sample ZIP, edit its tables,
place images/audio at the referenced paths, then select the whole folder. Use
one `.xlsx` workbook or a collection of CSV tables. The application reads and
previews the data locally; confirmation is required before creating a draft or
uploading media. The folder picker requires browser directory selection support.
The manual editor remains available on devices without it.

**Manual entry:** open the existing exam editor, enter the metadata and save the
initial draft. Add skills, parts, groups and questions, and upload images/audio
at the part or group that uses them. Written/spoken question types, private
rubric notes, sample answers and written minimum-word settings are supported.
Every written or spoken question carries a task type (Task 1/2 for written, Part
1/2/3 for spoken), and every section carries its own time limit; the paper's
duration is their sum.
Changing a populated section's skill asks before converting answer types/keys.

Both methods use the same versioned authoring save and produce a **DRAFT**.
Import does not publish. A partial draft can be corrected in the editor before
it is submitted for review; certificate blueprint validation remains at review.

## Table contract

Headers are on row one. XLSX sheet names and CSV basenames are `exam`, `parts`,
`groups`, `questions`, and optionally `matching_options`. The sample folders
include a Vietnamese README with the complete column and answer-format guide.

- `exam`: exactly one data row with title and description; optional
  exam/certificate type, certificate variant, target level and pass score. The
  paper's duration is not entered: it is the sum of its section times. Older
  files with `duration_seconds` or `submission_window_seconds` still import;
  those columns are ignored.
- `parts`: section type + part number, title, instructions/passage, optional
  media paths and the section time in seconds (`section_time_seconds`, the same
  on each row that gives it). A section with no time, or a file without the
  column, takes the skill's default: Listening 1800, Reading 3600, Writing 3600,
  Speaking 720.
- `groups`: section type + part number + group number, shared stimulus and media.
  Multiple questions sharing a recording belong to the same group.
- `questions`: the same parent key plus question number and prompt; question
  type, points, difficulty, options A–H, correct labels, accepted spellings,
  matching answers and productive grading fields. `task_type` is required on
  WRITTEN_RESPONSE (`TASK_1` or `TASK_2`) and SPOKEN_RESPONSE (`PART_1`,
  `PART_2` or `PART_3`) and left empty on every other question.
- `matching_options`: parent group key, label and list-entry content.

CSV supports comma, semicolon or tab separators, UTF-8/BOM, escaped quotes and
multiline quoted cells. Numeric fields use ordinary numeric values, without
thousands separators; CSV decimals use a period. `|` separates multiple labels
or accepted spellings. Do not combine independent exams into one workbook.
Question points support two decimal places; total points cannot exceed 999999.99.
The optional passing score supports one decimal place, up to 9999.9 and no more
than the paper's total, matching the existing database without rounding it.

The preview applies the backend's Writing/Speaking publication rules, so a
problem is shown before the draft is created: a missing window, section time or
task type; no Writing/Speaking on a TOEIC paper; and for an IELTS mock Writing of
exactly 3600 seconds with one Task 1 and one Task 2, Speaking of 660-840 seconds
with at least one of each Part. Listening/Reading blueprint checks stay with the
backend at review.

Numeric part/group/question columns determine order. Skill order is Listening,
Reading, Writing, Speaking. TOEIC Reading gets parts 5–7; IELTS question numbers
restart by section. Totals and internal ordering are recomputed rather than
trusting a spreadsheet's declared score total. Duplicate parents, missing
references, invalid answers and incompatible question types are reported before
the create step, with table/sheet and row context where available.

## Limits and media flow

The client accepts up to 500 selected files, 500 questions and 500 MiB total.
XLSX is limited to 5 MiB and declared ZIP expansion to 20 MiB; encrypted/macro/
external workbook packages and excessive archive entries are rejected. Each CSV
is limited to 1 MiB and 2,000 data rows; serialized authoring JSON is bounded
below the 2 MiB the web app's `/api/backend` proxy accepts for the authoring
endpoints (`ALLOWANCES` in `src/server/requestSize.ts`). XLSX parsing is dynamically imported on selection;
its decompression worker is allowed by the explicit `worker-src 'self' blob:`
policy. Excel formulas are not evaluated by this application.

Media uses root-relative local paths, not remote URLs or existing storage keys.
Traversal and duplicate paths are refused. Only referenced media is uploaded;
multiple references to one file share one completed upload. MP3/WAV supports
up to 50 MiB per file; JPEG/PNG up to 10 MiB.

The backend calls below are the `authoringMutations` of `@englow3/api`
(`validateExam`, `save`, `startExamMediaUpload`, `completeExamMediaUpload`); the
page reaches them through the `/api/backend` proxy.

1. `POST /api/admin/exams/authoring/validate` checks metadata and content without
   creating a paper, writing rows or contacting storage.
2. The existing authoring API creates an empty draft using the checked metadata.
3. `POST /api/admin/exams/{id}/media/uploads` checks author ownership/editability
   and issues a size/type-bound presigned PUT for a temporary `incoming/` key.
4. Browser bytes go directly to storage (`uploadExamMedia` in
   `src/features/content/api/examMedia.ts`), avoiding Vercel's function body limit
   and the proxy. Storage CORS must permit the frontend origin to PUT with
   `Content-Type` and read media. No session cookie or Bearer token is sent to the
   storage host.
5. Completion copies the object to a different immutable key, checks the copy's
   metadata and bounded format header, and returns a preview URL/key. A late PUT
   cannot replace the validated copy. Incoming keys cannot be attached to a paper.
6. The existing versioned PUT atomically saves the complete content tree. The
   editor and ordinary review actions then remain available.

Uploads do not perform network I/O inside a database transaction. Temporary
source objects and rejected copies are deleted when completion runs. Configure
storage lifecycle/operations cleanup for abandoned `*/incoming/*` uploads and
unattached media; closing a tab before completion can otherwise leave an object.

## Recovery and release

During one open page, explicit resume reuses the draft and already finalized
uploads. No create, save or upload is automatically replayed. An uncertain create
or save requires checking the draft/list first; concurrent changes still get the
normal version conflict. Keep the page open to retain selected File handles.
If the page is closed, the draft remains on the server and can be opened in the
manual editor; the selected files/in-memory upload map do not survive a reload.

Deploy BE before web, since validation and direct-media routes are new. The
older multipart route stays available for existing clients. After backend
contract changes, regenerate `packages/api/src/generated/backend.ts` against a
running backend (`pnpm --filter @englow3/api generate`) and commit it.
Verify storage CORS and a real upload on the testing environment after release.
There is no schema migration for this feature.
