# Englow3 Frontend (pnpm Monorepo)

Dự án Frontend cho hệ thống học tiếng Anh **Englow3**, được quản lý theo mô hình **pnpm monorepo** bao gồm ứng dụng Web, ứng dụng Mobile và lớp trung gian BFF (Backend-For-Frontend).

---

## 🌐 Live Environments & Deployment Links

| Environment    | Branch    | Web App (Next.js)                                                        | BFF GraphQL Server                                                                       |
| -------------- | --------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| **Production** | `main`    | [https://englow3-web.vercel.app](https://englow3-web.vercel.app)         | [https://englow3-bff.vercel.app/graphql](https://englow3-bff.vercel.app/graphql)         |
| **Staging**    | `dev`     | [https://englow3-web-dev.vercel.app](https://englow3-web-dev.vercel.app) | [https://englow3-bff-dev.vercel.app/graphql](https://englow3-bff-dev.vercel.app/graphql) |
| **Testing**    | `testing` | [https://englow3.duckdns.org](https://englow3.duckdns.org)               | BFF nội bộ Docker, truy cập qua web                                                      |

---

## 🏗️ Cấu trúc Monorepo

```text
Englow3_FE/
├── apps/
│   ├── web/        # Next.js 16 (React 19, Tailwind CSS v4)
│   ├── bff/        # Express + Apollo Server 4 (GraphQL BFF)
│   └── mobile/     # Expo ~57 (React Native 0.86)
├── packages/       # Thư viện & components chia sẻ dùng chung
└── .github/        # Workflow GitHub Actions CI/CD
```

---

## 🛠️ Lệnh khởi chạy & Kiểm thử (Local Commands)

### 1. Khởi chạy ứng dụng

- **Web App**: `pnpm dev:web`
- **BFF Server**: `pnpm dev:bff`
- **Mobile App**: `pnpm dev:mobile`

### 2. Validate Code & Typecheck

- **Toàn bộ Monorepo**:
  - `pnpm lint`
  - `pnpm typecheck`
  - `pnpm test`
- **Từng ứng dụng riêng lẻ**:
  - Web: `pnpm lint:web` | `pnpm typecheck:web`
  - BFF: `pnpm lint:bff` | `pnpm typecheck:bff`
  - Mobile: `pnpm lint:mobile` | `pnpm typecheck:mobile`

> Cả ba app (`web`, `bff`, `mobile`) đều có script `lint` và `test`. CI dùng
> `--if-present`, nên một app thiếu script sẽ bị bỏ qua chứ không fail — xem mục
> "Quality gate" trong Job Summary của mỗi lần chạy để biết bước nào thực sự đã chạy.

### 3. GraphQL types của BFF

Type của resolver được sinh từ SDL (`apps/bff/src/graphql/schema.ts`, `apps/bff/src/modules/**/*.typeDefs.ts`)
vào `apps/bff/src/generated/graphql.ts`. Sau khi sửa SDL, chạy lại rồi **commit file sinh ra** — không sửa tay:

```bash
pnpm --filter bff codegen
```

### 4. Ứng dụng Mobile (Expo)

Expo SDK 58 (React Native 0.88), chạy trên Android và iOS. Học viên có đủ mọi tính năng
của web: đăng nhập (email, Google, Facebook), onboarding, lộ trình hằng ngày, thẻ từ, trắc
nghiệm, nghe chép, phát âm, dịch, bài Nói/Viết có chấm AI, đề thi và IELTS Full Test, gia
sư AI, blog, chat, bạn bè, hồ sơ. Khu quản trị cũng đủ như web: soạn và duyệt nội dung học,
đề thi (kèm audio/ảnh), đề Nói/Viết, IELTS Full Test, tạo đề bằng AI, gia sư AI (báo cáo,
kho kiến thức, điều khiển), chấm bài và phân công chấm, blog, người dùng, gói Pro, trọng số
kiểm tra trình độ, bảng quy đổi điểm TOEIC.

```bash
cp apps/mobile/.env.local.example apps/mobile/.env.local   # điền Supabase, BFF, web URL
pnpm dev:mobile                                            # Expo Go hoặc development build
pnpm --filter mobile test                                  # Jest (jest-expo)
pnpm --filter mobile codegen                               # sinh lại hooks GraphQL
```

- Gọi thẳng BFF bằng `Authorization: Bearer` (phiên Supabase lưu mã hoá: khoá trong
  SecureStore, dữ liệu trong AsyncStorage). Không cần sửa BFF.
- GraphQL dùng **chung file `.graphql` của web** (`apps/web/src/features/**`), cộng
  file riêng trong `apps/mobile/src`. Sửa operation của web → chạy lại codegen mobile
  và commit; CI kiểm tra file sinh ra không bị lệch.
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
| `push` vào `dev`     | Vercel preview        | `englow3-web-dev.vercel.app` và BFF tương ứng     |
| `push` vào `testing` | Docker trên VPS       | `https://englow3.duckdns.org`                     |
| `workflow_dispatch`  | theo branch được chọn | VPS nếu branch là `testing`, nếu không thì Vercel |

Vercel giữ hai môi trường `main`/`dev`; testing dùng Supabase và VPS theo
[hướng dẫn deploy](deploy/vps/README.md). Các cấu hình testing được đọc từ
Repository secrets/variables, không cần tạo GitHub Environment.

### Env vars cho Vercel `dev`

Đặt `NEXT_PUBLIC_BFF_GRAPHQL_URL` trong Vercel Preview và scope theo branch `dev`:
`https://englow3-bff-dev.vercel.app/graphql`. Testing không đọc cấu hình Preview
của Vercel; xem danh sách `TESTING_*` trong tài liệu VPS.

Vercel deploy Web và BFF ở hai job riêng để mỗi project có thư mục `.vercel/`
độc lập. Deploy testing build cả hai Docker image rồi cập nhật Compose trên VPS.

### Secrets Vercel cho `main` và `dev`

| Secret                  | Bắt buộc | Ghi chú                                                                  |
| ----------------------- | -------- | ------------------------------------------------------------------------ |
| `VERCEL_TOKEN`          | ✅       |                                                                          |
| `VERCEL_ORG_ID`         | ✅       |                                                                          |
| `VERCEL_PROJECT_ID_WEB` | ✅       | fallback về `VERCEL_PROJECT_ID`                                          |
| `VERCEL_PROJECT_ID_BFF` | —        | thiếu thì job `deploy-bff` được bỏ qua (xem `has_bff` trong Job Summary) |

### Cấu hình phía Vercel

CLI chạy từ **gốc repo**, nên mỗi Vercel project phải tự khai báo thư mục nguồn
trong dashboard — workflow không truyền đường dẫn:

- Project Web → **Root Directory** = `apps/web`
- Project BFF → **Root Directory** = `apps/bff`

Sai setting này thì CI fail mà log không nói rõ nguyên nhân.

Cả hai `vercel.json` đều đặt `git.deploymentEnabled: false` để Vercel không tự deploy
song song với GitHub Actions. Đừng bật lại.

### Ghi chú vận hành

- Muốn chặn deploy production bằng approval: vào **Settings → Environments →
  `production`** thêm required reviewers. Job `deploy-web`/`deploy-bff` sẽ chờ duyệt.
- Vercel CLI được **pin cứng version** trong
  [`.github/actions/vercel-deploy/action.yml`](.github/actions/vercel-deploy/action.yml).
  Nâng version là một thay đổi có chủ đích, không dùng `@latest`.
- ⚠️ **Cần bật `CI / quality (web|bff|mobile)` làm required check** cho `dev` và `main`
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
- Cần triển khai backend cùng migration `V111__support_tickets.sql` trước khi dùng hai màn hình. Browser gọi GraphQL BFF; ảnh tải trực tiếp bằng URL được backend ký.
- Tạo bucket **private** `englow3-support` (hoặc đặt `STORAGE_SUPPORT_BUCKET` trên backend), cho phép PUT từ origin web bằng CORS và đặt lifecycle xóa `incoming/` sau một ngày. Docker Compose backend đã khai báo bucket/lifecycle local. Ảnh ticket được đọc qua URL có hạn mười phút; tải lại danh sách để lấy URL mới.
- Sinh lại contract riêng từ controller thật mà không kết nối database: trong repo BE chạy `mvn -Dtest=SupportOpenApiTest test`; tại `apps/bff` chạy `pnpm exec openapi-typescript ../../../Englow3_BE/target/support-openapi.json -o src/generated/support-openapi.ts`. Sau khi đổi SDL/operation, chạy codegen BFF, web (`GRAPHQL_SCHEMA_SOURCE=local`) và mobile như bình thường.
