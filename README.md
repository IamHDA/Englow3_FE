# Englow3 Frontend (pnpm Monorepo)

Dự án Frontend cho hệ thống học tiếng Anh **Englow3**, được quản lý theo mô hình **pnpm monorepo** bao gồm ứng dụng Web, ứng dụng Mobile và package `@englow3/api` — client REST có kiểu mà cả hai ứng dụng dùng chung để gọi backend Spring Boot.

---

## 🌐 Live Environments & Deployment Links

| Environment    | Branch    | Web App (Next.js)                                                        |
| -------------- | --------- | ------------------------------------------------------------------------ |
| **Production** | `main`    | [https://englow3-web.vercel.app](https://englow3-web.vercel.app)         |
| **Staging**    | `dev`     | [https://englow3-web-dev.vercel.app](https://englow3-web-dev.vercel.app) |
| **Testing**    | `testing` | [https://englow3.duckdns.org](https://englow3.duckdns.org)               |

Backend Spring Boot nằm ở repo riêng; mỗi môi trường trỏ tới backend của mình qua `BACKEND_URL` (web) hoặc `EXPO_PUBLIC_API_URL` (mobile).

---

## 🏗️ Kiến trúc & cấu trúc Monorepo

```text
Englow3_FE/
├── apps/
│   ├── web/        # Next.js 16 (React 19, Mantine 9, TanStack Query)
│   └── mobile/     # Expo ~58 (React Native 0.88)
├── packages/
│   ├── api/        # @englow3/api: client REST có kiểu + TanStack Query factories
│   └── contracts/  # @englow3/contracts: logic thuần dùng chung (nháp bài thi, đọc báo cáo chấm, audio)
├── deploy/vps/     # Docker Compose + script deploy cho môi trường testing
└── .github/        # Workflow GitHub Actions CI/CD
```

Backend Spring Boot là server ứng dụng duy nhất. Không còn lớp GraphQL/Apollo (BFF) ở giữa.

```text
Trình duyệt  ──► /api/backend/**  (route của Next.js: CSRF, rate limit, giới hạn body, cookie → Bearer) ──► Spring
Server Comp. ──► apps/web/src/lib/api/server.ts (Bearer từ cookie Supabase) ───────────────────────────► Spring
Mobile       ──► EXPO_PUBLIC_API_URL (Bearer từ phiên Supabase) ────────────────────────────────────────► Spring
```

**`packages/api` (`@englow3/api`)** là nơi duy nhất mô tả API:

- `src/generated/backend.ts`: kiểu sinh từ OpenAPI của Spring (`/v3/api-docs`), không sửa tay.
- `createApiClient` (openapi-fetch) + `unwrap` (ném `ApiError` khi status không phải 2xx).
- Theo từng module (`friendship.ts`, `tutor.ts`, `support.ts`, ...): `xKeys`, `xQueries`, `xMutations` — factory trả về `queryOptions` / `mutationOptions` cho TanStack Query, kèm test (`x.test.ts`).
- `createQueryClient` (cấu hình cache chung của web và mobile), `ApiError`, và `filePart`/`jsonFile` để gửi `multipart/form-data` giống hệt nhau trên web và React Native.

**Web.** Trình duyệt chỉ gọi route `/api/backend/[...path]` của chính app: route kiểm tra CSRF, giới hạn tốc độ, giới hạn kích thước body theo từng endpoint (`apps/web/src/server/requestSize.ts`), đổi cookie phiên thành `Authorization: Bearer`, rồi chuyển tiếp nguyên trạng tới `BACKEND_URL`; phản hồi có `Server-Timing` (`auth`, `upstream`, `proxy`). Server Components dùng client riêng `apps/web/src/lib/api/server.ts` (gọi thẳng Spring, không qua proxy). File lớn không đi qua proxy: backend cấp URL ký sẵn và trình duyệt `PUT` thẳng lên storage.

**Trạng thái dịch vụ (web).** Server web tự hỏi `GET /actuator/health/readiness` của Spring (`BACKEND_URL`) và URL sức khoẻ của dịch vụ AI (`AI_HEALTH_URL`, tùy chọn) qua `GET /api/system/status`. Khi backend lỗi 5xx hoặc không phản hồi, `ServiceRecovery` thăm dò route này và, khi backend sẵn sàng lại, tự tải lại các truy vấn TanStack đang hiển thị lỗi dịch vụ (không bao giờ phát lại mutation). Xem [testing-service-recovery.md](apps/web/docs/testing-service-recovery.md).

**Mobile.** Gọi thẳng Spring tại `EXPO_PUBLIC_API_URL` bằng token Supabase, qua cùng `@englow3/api`; 401 sẽ đăng xuất.

---

## Chấm bài Viết/Nói (màn hình giáo viên)

AI chỉ **chấm nháp**; giáo viên (hoặc quản trị) là người chốt điểm, và người học chỉ thấy điểm sau khi giáo viên hoàn tất.

- Hàng chờ ("Chấm bài theo đề thi") xếp bài **mới nhất lên đầu**; mở một bài để xem đề, bài làm và chấm theo 4 tiêu chí.
- Nếu bài đã có bản nháp AI (`aiDraft`), form điền sẵn điểm, nhận xét và bản chép lời (bài Nói). Lý do/ghi chú luôn do giáo viên tự nhập.
- Bài chưa có bản nháp: **web** có nút "Nhờ AI chấm nháp" (gọi `gradingMutations.requestAiDraft`, rồi hỏi lại chi tiết mỗi vài giây, tối đa 2 phút). Bản nháp về sẽ tự điền, trừ khi giáo viên đã gõ dở thì giữ nguyên và chờ "Dùng bản nháp AI". Mobile chỉ điền sẵn từ bản nháp có sẵn.
- Mã: `apps/web/src/features/grading/` (view, editor, hook `useGradingReview`), `packages/api/src/grading.ts`, và `gradingForm` trong `@englow3/contracts`.
- Backend: cờ `GRADING_AI_REQUIRES_REVIEW` quyết định AI chốt hay chỉ nháp; xem README của backend.

---

## Quy tắc kiến trúc API cho Frontend

Ba quy tắc giữ toàn bộ contract với backend ở một chỗ. Chúng bắt buộc với code mới. Mỗi quy tắc ghi rõ
các ngoại lệ hẹp được phép; mọi chỗ khác làm trái quy tắc là lỗi cần sửa, **không** phải mẫu để làm theo. Phiên bản đầy đủ dành cho agent: skill
[`implement-english-learning-frontend`](.claude/skills/implement-english-learning-frontend/SKILL.md)
(mục _API layer rules_) và [`api-integration.md`](.claude/skills/implement-english-learning-frontend/references/api-integration.md)
(cách thêm và dùng một endpoint).

### 1. Không viết hàm bọc riêng cho từng endpoint

Endpoint chỉ được gọi bằng client có kiểu (`api.GET/POST/PUT/DELETE`) **bên trong** các factory
`xQueries`/`xMutations` của module trong `packages/api/src/<module>.ts`. Ứng dụng dùng factory đó với
`useQuery`/`useMutation` (hoặc `queryClient.fetchQuery` ngoài React). Không có `api.GET(...)` nào trong
`apps/`, và không export hàm kiểu `getExam(id)` cho từng endpoint.

_Vì sao:_ factory là nơi duy nhất ghi path, tham số, body, cách map lỗi, query key và hành vi cache của một
endpoint, được kiểm theo spec và có test — một lần cho cả web và mobile. Mỗi hàm bọc riêng là một bản sao
thứ hai: key riêng, không hủy được request, không map `ApiError`, không test, và dễ lệch giữa hai app.

_Ngoại lệ:_ không có với code ứng dụng. Hàm phụ **không export** mà `queryFn` của chính factory gọi
(ví dụ `readWall` trong `friendship.ts`) vẫn là một phần của factory. Thứ được theo dõi khi nó đang diễn ra,
không phải query cũng không phải mutation (luồng sự kiện của tutor), là một factory cùng loại:
`tutorStreams.replyEvents(api, ...)`, trả các frame dưới dạng async iterator.

### 2. Kiểu dữ liệu chỉ lấy từ `packages/api/src/generated/backend.ts`

Mọi kiểu của thứ backend gửi hoặc nhận là `components["schemas"][...]` / `paths[...]` của file sinh ra,
đi qua các kiểu mà `@englow3/api` export. Kiểu **dẫn xuất** từ file đó trong `packages/api` là hợp lệ:
alias, `Omit`/`With<T, {...}>` để thu hẹp một `string` thành tập giá trị cố định hoặc cho phép `null` khi
spec quá lỏng (kèm comment nêu lý do), `const` object cho tập giá trị cố định. App import các kiểu đó
(alias lại như `type FriendItem = Friend` cũng được). Không tự khai báo lại hình dạng của API, không `as`
sang một interface viết tay.

_Vì sao:_ kiểu viết tay là nguồn sự thật thứ hai — backend đổi thì trình biên dịch không báo. Kiểu dẫn xuất
từ spec biến thay đổi của backend thành lỗi biên dịch ngay ở module đọc nó, và file được sinh lại bằng
`pnpm --filter @englow3/api generate`.

_Ngoại lệ:_ những kiểu không phải hình dạng của API — view model và props của component, giá trị form suy ra
từ Zod, payload của các route riêng của app (`/api/auth/*`), kiểu của Supabase/SDK. Và frame của một luồng
sự kiện: spec chỉ ghi `SseEmitter`, không mô tả được frame mang gì, nên frame được khai báo một lần trong
`packages/api`, dẫn xuất từ kiểu sinh ra ở mọi chỗ có thể (`TutorStreamEvent`: lượt trả lời hoàn chỉnh là `TutorMessage`).

`@englow3/contracts` chỉ giữ logic dùng chung (nháp bài thi, đọc báo cáo chấm, audio) và không tự khai báo
hình dạng API nào: nó import kiểu từ `@englow3/api` (`SectionSitting`, `ExamAnswerInput`, `Grading`, ...).

### 3. Component không gọi `fetch` trực tiếp

Component, view, block, hook hay màn hình mobile không gọi `fetch` (hay `expo/fetch`, XHR, axios) để tới
backend; chúng dùng factory của `@englow3/api` với `useQuery`/`useMutation`.

_Vì sao:_ `fetch` trong component bỏ qua mọi thứ client làm cho mỗi lời gọi: base URL (proxy ở web, Spring ở
mobile), header CSRF, token, map `ApiError`, theo dõi request đang chờ/sự cố (thứ điều khiển thông báo
"backend chậm" và cơ chế tự phục hồi), deadline, cache và invalidation. Và không test được nếu không mock
`fetch` toàn cục.

_Ngoại lệ (chỉ hai):_

- **Upload lên storage bằng URL ký sẵn (presigned).** `PUT` byte tới `uploadUrl` mà một endpoint có kiểu vừa
  cấp là gửi tới object storage chứ không phải API của ta: không được gửi cookie, token hay header CSRF
  tới đó, và byte không được đi qua function của Vercel. Đây là `fetch` thuần, viết đúng một lần trong
  helper dùng chung **ngoài component**: `uploadToSignedUrl` ở `packages/api/src/storage.ts` (export từ
  `@englow3/api`). Helper chỉ gửi content type mà URL đã được ký, với `credentials: "omit"`, và ném
  `StorageUploadError` khi storage từ chối. Web gọi trực tiếp (`uploadExamMedia` ở
  `features/content/api/examMedia.ts` thêm bước kiểm tra media quanh nó); mobile gọi qua `lib/upload.ts`, nơi
  truyền `expo/fetch` vào. Bước "bắt đầu" và "hoàn tất" quanh nó vẫn là mutation của factory.
- **Các route riêng của app**, không phải dữ liệu backend: `/api/auth/*` (qua `features/auth/api/authClient.ts`),
  `/api/performance` (`PerformanceReporter`), `/api/system/status` (`shared/network/serviceAvailability.ts`).

Phần vận chuyển (transport) nằm ngoài quy tắc vì nó không gọi endpoint nào: `fetch` được truyền vào
`createApiClient` (`lib/api/client.ts`, `lib/api/server.ts`), proxy (`server/forward.ts`), thăm dò sức khoẻ
(`server/serviceStatus.ts`) và transport của Supabase SDK (`lib/supabase/availability.ts`).

---

## 🛠️ Lệnh khởi chạy & Kiểm thử (Local Commands)

### 1. Khởi chạy ứng dụng

Chạy backend Spring Boot trước (mặc định `http://localhost:8080`), sao chép file mẫu env rồi điền giá trị Supabase:

```bash
cp apps/web/.env.local.example apps/web/.env.local
cp apps/mobile/.env.local.example apps/mobile/.env.local
```

- **Web App**: `pnpm dev:web` (http://localhost:3000; gọi backend qua `BACKEND_URL`)
- **Mobile App**: `pnpm dev:mobile`

### 2. Validate Code & Typecheck

- **Toàn bộ Monorepo**:
  - `pnpm lint`
  - `pnpm typecheck`
  - `pnpm test`
- **Từng ứng dụng riêng lẻ**:
  - Web: `pnpm lint:web` | `pnpm typecheck:web`
  - Mobile: `pnpm lint:mobile` | `pnpm typecheck:mobile`
  - `@englow3/api`: `pnpm --filter @englow3/api exec tsc --noEmit` | `pnpm --filter @englow3/api test`

> `web` và `mobile` có script `lint` và `test`; package `@englow3/api` chỉ có `test` (CI chạy
> typecheck và test cho nó). CI dùng `--if-present`, nên một package thiếu script sẽ bị bỏ qua
> chứ không fail — xem mục "Quality gate" trong Job Summary của mỗi lần chạy để biết bước nào
> thực sự đã chạy.

### 3. Type của API (OpenAPI)

Kiểu dữ liệu của API được sinh từ OpenAPI của backend vào `packages/api/src/generated/backend.ts`.
Khi backend đổi contract (thêm/sửa endpoint hoặc DTO), **chạy backend** rồi sinh lại và **commit file sinh ra** — không sửa tay:

```bash
pnpm --filter @englow3/api generate
```

Backend phải bật OpenAPI (`API_DOCS_ENABLED=true`, mặc định tắt). Lệnh đọc `<BACKEND_URL>/v3/api-docs` (mặc định `http://localhost:8080`; đặt `BACKEND_URL` trong shell hoặc
trong `packages/api/.env` để trỏ tới backend khác). CI không kiểm tra file này có mới hay không, nên hãy
xem diff: contract đổi sẽ làm lỗi biên dịch ở module đang dùng kiểu đó. Nếu diff có thay đổi không liên quan tới endpoint bạn sửa (ví dụ tên schema `JsonNode` khác nhau tùy bản backend đang chạy), chỉ giữ phần thuộc thay đổi của bạn. Thêm endpoint mới: thêm factory
vào module tương ứng trong `packages/api/src/` kèm test, rồi dùng bằng `useQuery`/`useMutation` — xem
[Quy tắc kiến trúc API](#quy-tắc-kiến-trúc-api-cho-frontend).

### 4. Biến môi trường

| Biến                                                                                                                    | App    | Ghi chú                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`                                                      | web    | Bắt buộc; web không khởi động nếu thiếu                                                                                                                                                  |
| `BACKEND_URL`                                                                                                           | web    | URL của Spring theo góc nhìn của server web (mặc định `http://localhost:8080`). Chỉ server đọc; trình duyệt không gọi trực tiếp. `pnpm --filter @englow3/api generate` cũng đọc biến này |
| `AI_HEALTH_URL`                                                                                                         | web    | Tùy chọn: URL readiness của dịch vụ AI; để trống thì AI được báo là `unconfigured`                                                                                                       |
| `SERVICE_WARMUP_ENABLED`                                                                                                | web    | `true`: mỗi lần mở trang, server thăm dò Spring và AI ngầm (không chặn HTML)                                                                                                             |
| `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`                                                                                | web    | Tùy chọn: ngưỡng của `/api/backend` (mặc định 300 request / 60 giây mỗi địa chỉ)                                                                                                         |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_OPERATOR_NAME`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_PERFORMANCE_SAMPLE_RATE` | web    | Cấu hình công khai, đọc lúc build; xem `apps/web/.env.local.example`                                                                                                                     |
| `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`                                                      | mobile | Cùng project Supabase với web                                                                                                                                                            |
| `EXPO_PUBLIC_API_URL`                                                                                                   | mobile | URL của Spring, không có dấu `/` cuối; trên emulator Android, backend trên máy host là `http://10.0.2.2:8080`                                                                            |
| `EXPO_PUBLIC_WEB_URL`                                                                                                   | mobile | URL web, cho các liên kết mở bằng trình duyệt                                                                                                                                            |

Các biến đã bỏ cùng BFF, có thể xoá khỏi `.env`, Vercel và GitHub: `BFF_GRAPHQL_URL`,
`NEXT_PUBLIC_BFF_GRAPHQL_URL`, `BFF_PROXY_SECRET`, `EXPO_PUBLIC_BFF_URL`, `VERCEL_PROJECT_ID_BFF`.

### 5. Ứng dụng Mobile (Expo)

Expo SDK 58 (React Native 0.88), chạy trên Android và iOS. Học viên có đủ mọi tính năng
của web: đăng nhập (email, Google, Facebook), onboarding, lộ trình hằng ngày, thẻ từ, trắc
nghiệm, nghe chép, bài Nói/Viết (AI chấm nháp, giáo viên chốt điểm), đề thi (đề IELTS gồm 4 kỹ năng), gia
sư AI, blog, bạn bè, hồ sơ. Khu quản trị cũng đủ như web: soạn và duyệt nội dung học,
đề thi (kèm audio/ảnh), đề Nói/Viết, gia sư AI (báo cáo,
kho kiến thức, điều khiển), chấm bài (điền sẵn từ bản nháp AI) và phân công chấm, blog, người dùng, bảng
quy đổi điểm TOEIC.

```bash
cp apps/mobile/.env.local.example apps/mobile/.env.local   # điền Supabase, API URL (Spring), web URL
pnpm dev:mobile                                            # Expo Go hoặc development build
pnpm --filter mobile test                                  # Jest (jest-expo)
```

- Gọi thẳng Spring (`EXPO_PUBLIC_API_URL`) bằng `Authorization: Bearer` (phiên Supabase lưu
  mã hoá: khoá trong SecureStore, dữ liệu trong AsyncStorage), qua `@englow3/api`. Không có
  proxy ở giữa, nên mobile không chịu các giới hạn của route `/api/backend` của web
  (chỉ giới hạn của chính Spring); khi token hết hạn (401), app đăng xuất.
- Dùng **chung `@englow3/api` với web**: endpoint thêm ở `packages/api`, hai app dùng cùng
  factory (`useQuery(xQueries.foo(api))`). Không có bước sinh code riêng cho mobile.
- Ghi âm tạo WAV 16 kHz mono ngay trên máy (từ luồng PCM của `expo-audio`), vì mọi
  đường chấm giọng nói ở backend chỉ nhận `audio/wav` và Android không ghi được WAV.
- Supabase phải cho phép URL chuyển hướng `englow3://auth/callback` và
  `englow3://auth/reset` (Authentication → URL Configuration) để xác nhận email,
  đặt lại mật khẩu và OAuth hoạt động trên điện thoại.
- Nháp soạn nội dung được giữ trên máy (AsyncStorage, 24 giờ) cho tới khi lưu lên máy chủ,
  giống web giữ trong localStorage. Audio cho đề thi/nghe chép/thẻ từ chọn bằng
  `expo-document-picker` (MP3/WAV ≤ 12 MB).
- Kiểu route (`typedRoutes`) do Expo sinh vào `.expo/types` khi chạy `expo start`; chạy
  một lần sau khi thêm màn mới để `tsc` kiểm tra đường dẫn.
- Đóng gói bản cài: `eas build --profile preview` (APK nội bộ) hoặc `--profile production`
  (cần tài khoản Expo; cấu hình trong `apps/mobile/eas.json`).

---

## 🚀 CI/CD

Nhánh `testing` triển khai Docker lên VPS sau khi CI đạt; `dev` và `main` vẫn
dùng Vercel. Database, Auth và storage dùng Supabase. Xem
[hướng dẫn thiết lập VPS](deploy/vps/README.md) để cấu hình hostname, secrets và
Repository secrets/variables trước lần push đầu tiên.

CI xác thực code trước deploy. PR chạy CI nhưng không deploy; khi push lên branch,
`deploy.yml` gọi CI và chỉ tiếp tục nếu CI xanh.

| Branch / sự kiện     | Nơi deploy            | Địa chỉ                                           |
| -------------------- | --------------------- | ------------------------------------------------- |
| `push` vào `main`    | Vercel production     | domain production                                 |
| `push` vào `dev`     | Vercel preview        | `englow3-web-dev.vercel.app`                      |
| `push` vào `testing` | Docker trên VPS       | `https://englow3.duckdns.org`                     |
| `workflow_dispatch`  | theo branch được chọn | VPS nếu branch là `testing`, nếu không thì Vercel |

Vercel giữ hai môi trường `main`/`dev`; testing dùng Supabase và VPS theo
[hướng dẫn deploy](deploy/vps/README.md). Các cấu hình testing được đọc từ
Repository secrets/variables, không cần tạo GitHub Environment.

### Env vars cho Vercel

Web cần `BACKEND_URL` — URL công khai của Spring tương ứng với môi trường — và tùy chọn
`AI_HEALTH_URL` (URL readiness của dịch vụ AI; thiếu thì AI được báo là `unconfigured`).
Đặt chúng trong project Vercel của Web: Production cho `main`, Preview cho `dev`. Đây là
biến runtime của server (không phải `NEXT_PUBLIC_*`) và chỉ áp dụng cho deployment mới.
Deploy từ CI không có kết nối Git nên Vercel không scope được biến theo branch lúc chạy;
nếu một deployment cần URL riêng, truyền `runtime-env: BACKEND_URL=...` cho action
[`vercel-deploy`](.github/actions/vercel-deploy/action.yml). Cùng với `NEXT_PUBLIC_SUPABASE_*`
(bắt buộc, đọc lúc build) và `SERVICE_WARMUP_ENABLED` — xem bảng ở mục _Biến môi trường_.
Testing không đọc cấu hình Preview của Vercel: [`deploy/vps/compose.yaml`](deploy/vps/compose.yaml)
đặt `BACKEND_URL` và `AI_HEALTH_URL` cho container web; xem danh sách `TESTING_*` trong tài liệu VPS.

Chỉ còn một project Vercel (Web). Deploy testing build một Docker image (web) rồi cập nhật
Compose trên VPS.

### Secrets Vercel cho `main` và `dev`

| Secret                  | Bắt buộc | Ghi chú                         |
| ----------------------- | -------- | ------------------------------- |
| `VERCEL_TOKEN`          | ✅       |                                 |
| `VERCEL_ORG_ID`         | ✅       |                                 |
| `VERCEL_PROJECT_ID_WEB` | ✅       | fallback về `VERCEL_PROJECT_ID` |

`VERCEL_PROJECT_ID_BFF` không còn được đọc; có thể xoá cùng project Vercel của BFF.

### Cấu hình phía Vercel

CLI chạy từ **gốc repo**, nên Vercel project phải tự khai báo thư mục nguồn
trong dashboard — workflow không truyền đường dẫn:

- Project Web → **Root Directory** = `apps/web`

Sai setting này thì CI fail mà log không nói rõ nguyên nhân.

[`apps/web/vercel.json`](apps/web/vercel.json) đặt `git.deploymentEnabled: false` để Vercel không tự deploy
song song với GitHub Actions. Đừng bật lại.

### Ghi chú vận hành

- Muốn chặn deploy production bằng approval: vào **Settings → Environments →
  `production`** thêm required reviewers. Job `deploy-web` sẽ chờ duyệt.
- Vercel CLI được **pin cứng version** trong
  [`.github/actions/vercel-deploy/action.yml`](.github/actions/vercel-deploy/action.yml).
  Nâng version là một thay đổi có chủ đích, không dùng `@latest`.
- ⚠️ **Cần bật `CI / quality (web|mobile|api)` làm required check** cho `dev` và `main`
  trong Settings → Branches. Chưa bật thì deploy không chờ CI, mà merge cũng không
  chờ CI — tức là **không có cổng chặn tự động nào**. Đây là việc duy nhất còn lại
  phải làm trên giao diện GitHub.
- `ci.yml` **cố ý không có `paths-ignore`**: workflow bị skip thì không báo check nào,
  nên PR docs-only sẽ treo vĩnh viễn ở "Expected — Waiting for status to be reported"
  một khi `quality` là required check. Đừng thêm `paths-ignore` vào `ci.yml`.
- `paths-ignore` chỉ còn ở **1 chỗ** (`deploy.yml`, block `push`) — không cần đồng bộ
  với chỗ nào khác nữa.
- Không PR nào (kể cả từ fork) trigger deploy — `deploy.yml` không còn nghe
  `pull_request`, PR chỉ chạy `CI`.

### Ticket hỗ trợ / Báo lỗi

- Web: menu tài khoản → **Hỗ trợ / Báo lỗi** (`/support`); gửi tiêu đề, mô tả, một ảnh PNG/JPEG/WebP tùy chọn (tối đa 5 MB), xem trạng thái và phản hồi.
- Staff/Admin: **Ticket hỗ trợ** (`/admin/support`); lọc trạng thái, phản hồi người gửi và cập nhật xử lý. Đánh dấu đã giải quyết cần có phản hồi; cập nhật đồng thời yêu cầu tải lại dữ liệu.
- Cần triển khai backend cùng migration `V111__support_tickets.sql` trước khi dùng hai màn hình. Web gọi `/api/support/**` và `/api/admin/support/**` qua proxy `/api/backend`, mobile gọi thẳng Spring (đều qua `supportQueries`/`supportMutations` của `@englow3/api`); ảnh tải trực tiếp lên storage bằng URL được backend ký.
- Tạo bucket **private** `englow3-support` (hoặc đặt `STORAGE_SUPPORT_BUCKET` trên backend), cho phép PUT từ origin web bằng CORS và đặt lifecycle xóa `incoming/` sau một ngày. Docker Compose backend đã khai báo bucket/lifecycle local. Ảnh ticket được đọc qua URL có hạn mười phút; tải lại danh sách để lấy URL mới.
- Contract của hai màn hình nằm trong `packages/api/src/generated/backend.ts`. Khi backend đổi, chạy backend rồi `pnpm --filter @englow3/api generate` (xem mục _Type của API_) và commit file sinh ra.

---

## Tài liệu thêm

- [`apps/web/docs/design-system.md`](apps/web/docs/design-system.md): hệ thống thiết kế của web.
- [`apps/web/docs/testing-service-recovery.md`](apps/web/docs/testing-service-recovery.md): tự phục hồi khi backend chậm hoặc lỗi.
- [`apps/web/docs/loading-performance.md`](apps/web/docs/loading-performance.md): hiệu năng tải trang.
- [`apps/web/docs/exam-import.md`](apps/web/docs/exam-import.md): nhập đề thi.
- [`deploy/vps/README.md`](deploy/vps/README.md): thiết lập VPS cho môi trường testing.
