# Testing: khởi động dịch vụ và tự phục hồi dữ liệu

## Luồng mới

Root layout xác thực phiên và trả giao diện trước; AccountProvider tải hồ sơ sau. Cache TanStack Query (`QueryProvider`) được tạo lại khi đổi user (root layout khoá nó theo `userId`), trong khi AuthProvider vẫn giữ trách nhiệm dọn draft của tài khoản cũ. Không dùng chung dữ liệu cá nhân giữa các phiên.

Khi `SERVICE_WARMUP_ENABLED=true`, document navigation kích hoạt `waitUntil` trong `src/proxy.ts` gọi `probeServices()` của chính server web (`src/server/serviceStatus.ts`). Nó hỏi readiness của Spring (`BACKEND_URL` + `/actuator/health/readiness`) và của AI (`AI_HEALTH_URL`) song song, mỗi probe tối đa 3 giây; các lời gọi trong vòng 2 giây dùng chung một kết quả. HTML không đợi kết quả. Probe không gọi LLM và không gửi token người dùng, và HTTP 200 chưa đủ: body phải báo `UP`.

Sau hydration, `ServiceRecovery` (một coordinator mỗi tab) gọi `GET /api/system/status` của web: route công khai, không cần cookie hay CSRF để vẫn gọi được khi phiên hoặc backend đang lỗi, giới hạn 60 request/phút mỗi địa chỉ, `no-store`; trả `{ backend, ai }` mỗi giá trị là `ready`, `unavailable` hoặc `unconfigured`. Client trình duyệt (`src/lib/api/client.ts`) báo sự cố khi một request tới `/api/backend` trả 5xx hoặc không nhận được phản hồi, và coordinator bắt đầu thăm dò ngay. Khi lỗi, nhịp chờ tăng 2/4/8/10 giây, có jitter, trong một ngân sách 6 phút (`RECOVERY_BUDGET_MS`).

Khi backend sẵn sàng trở lại, `refetchAfterRecovery` chỉ tải lại các query TanStack đang được quan sát (có observer bật) và đang lỗi do dịch vụ: 5xx (kể cả 502 của proxy khi Spring không với tới) hoặc request không nhận được phản hồi (mất mạng, timeout). Query khoẻ, query lỗi 4xx, query không ai xem và query bị tắt được để yên; AccountProvider phục hồi hồ sơ riêng. Mutation không được tự phát lại. Hết budget có nút kiểm tra lại; offline/ẩn tab giảm traffic. Tên trạng thái không khẳng định Render đang ngủ chỉ từ một timeout. Mobile không có cơ chế tự phục hồi này.

## Cấu hình testing cần có

- Web (biến runtime của server): `BACKEND_URL` là URL của Spring (ví dụ `https://englow3-backend-testing.onrender.com`), `AI_HEALTH_URL` là URL readiness của AI (ví dụ `https://<AI-testing-host>/health/ready`), `SERVICE_WARMUP_ENABLED=true` để bật warmup. Trên Vercel đặt chúng trong project Web. Trên VPS, `deploy/vps/compose.yaml` đã đặt `BACKEND_URL=http://englow3-testing-backend:8080` và `AI_HEALTH_URL=http://englow3-testing-ai:8000/health/ready` cho container web, và hiện đặt `SERVICE_WARMUP_ENABLED` là `"false"`. Không đặt key trong `NEXT_PUBLIC_*`.
- GitHub Variable `AI_TESTING_HEALTH_URL` (URL readiness AI) do workflow BE dùng để kiểm chứng release. Workflow FE không còn đọc biến này: web lấy `AI_HEALTH_URL` từ môi trường chạy của nó.
- GitHub Secret của BE: `RENDER_AI_TESTING_DEPLOY_HOOK_URL`. Hook riêng cho AI testing; không sử dụng hook dev/main. Thiếu secret/variable thì bước deploy testing báo lỗi rõ.
- Render BE: `AI_SERVICE_BASE_URL` trỏ đúng AI testing, các key nội bộ hiện có phải khớp. Giữ Flyway bật để áp dụng V055. Không bật bản BE mới với schema chưa có cột lease.
- Render health check: dùng liveness của ứng dụng cho restart, readiness để xác định phục vụ dữ liệu. Không đưa provider AI bên ngoài vào liveness BE.

Web trả `unconfigured` cho AI nếu thiếu `AI_HEALTH_URL`, không giả vờ AI đã sẵn sàng. FastAPI readiness hiện kiểm tra cấu hình, không thực hiện inference để chứng minh provider hoạt động.

## Đo và vận hành

Chạy từ gốc repo FE:

```sh
node scripts/benchmark-services.mjs --web http://localhost:3000 --backend http://localhost:8080 --rounds 30 --label local-warm
```

Script đo trang chủ web, `/api/system/status` của web và `/actuator/health/readiness` của Spring. Đo cold với `--rounds 1` sau một chu kỳ idle được xác nhận, lặp lại các chu kỳ độc lập; không gọi health trước lượt đo. Script đọc hết body và báo lỗi/timeout riêng, chỉ tính p95 khi có ít nhất 20 mẫu thành công. Số đo guest không chứng minh tốc độ trang đã đăng nhập; cần smoke ba role bằng browser.

Route `/api/backend` của web trả `Server-Timing` (`auth`, `upstream`, `proxy`) và request ID (`x-request-id`) cho API forward; BE log thời gian HTTP, worker log queue wait/attempt duration; FastAPI trả `Server-Timing: ai` và log route/duration. Không log nội dung bài, token hoặc audio. Backend image lưu `RELEASE_SHA`; CI so sánh `/actuator/info` và AI `/version` với commit build, không coi deploy hook 200 là đã cập nhật xong.

## Rollback

- Tắt `SERVICE_WARMUP_ENABLED` để ngừng warmup trên document. Coordinator vẫn hỗ trợ phục hồi dữ liệu khi có truy cập.
- Dừng worker bằng `AI_WORKER_ENABLED=false`, không cần tắt toàn bộ API AI. Drain công việc đang chạy trước khi đổi image; job chưa xong sẽ được reclaim sau lease.
- Migration V055 bổ sung cột/index; giữ lại khi rollback image. Không xóa job hoặc reset dữ liệu người học.
- Không chạy worker cũ claim toàn bộ job cùng worker mới mà vẫn kỳ vọng Tutor có tài nguyên riêng.

Render Free vẫn có thời gian khởi động sau idle. Warmup bắt đầu sớm và giúp trang tự hồi phục; không thay thế dịch vụ chạy liên tục. Chỉ thay đổi gói/region sau khi kiểm tra cấu hình và đo thực tế.
