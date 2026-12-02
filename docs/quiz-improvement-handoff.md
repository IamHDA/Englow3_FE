# Bàn giao: cải thiện Kiểm tra kiến thức

Cập nhật: 02/12/2026 — múi giờ Asia/Saigon.

## Chỉ dẫn bắt buộc khi tiếp tục

Khi tiếp tục những việc còn dở thì sử dụng subagent luna 6.0 xhigh, bạn chỉ là người review output từ các subagent

- Khi giao việc qua công cụ collaboration, dùng model `gpt-6-luna`, reasoning effort `xhigh`, `fork_turns: "none"`; gửi đủ yêu cầu, đường dẫn và tiêu chí nghiệm thu cho từng subagent.
- Mỗi khi một subagent bắt đầu một công việc, phải yêu cầu subagent cập nhật note này ngay: ghi tên/phần việc, trạng thái đang làm, việc cụ thể đang xử lý và bước tiếp theo dự kiến. Không để bắt đầu implement trước khi trạng thái đầu việc được ghi lại.
- Khi có tiến triển đáng kể hoặc trước khi kết thúc/bị ngắt, subagent cập nhật cùng mục: việc đã xong, file đã đổi, lệnh kiểm tra và kết quả, phần còn dở/blocker, bước tiếp theo có thể làm ngay. Nếu một agent nhận nhiều đầu việc tách biệt, tạo mục riêng cho từng đầu việc.
- Để tránh ghi đè note khi nhiều agent chạy đồng thời, điều phối viên yêu cầu từng agent gửi bản cập nhật note theo mục riêng và hợp nhất tuần tự vào file này; luôn ghi trạng thái bắt đầu trước khi agent sửa code.
- Agent chính điều phối và review output, đối chiếu yêu cầu, diff và kết quả kiểm tra. Yêu cầu subagent sửa các vấn đề còn lại trước khi đánh dấu hoàn thành.
- Chỉ giao song song những phần độc lập; tránh để nhiều subagent sửa cùng file hoặc cùng contract chưa thống nhất.
- Đây là ghi chú lưu trạng thái để đọc lại khi tiếp tục. Note không tự khôi phục quota hoặc bảo đảm một tiến trình sẽ tự chạy.

## Trạng thái hiện tại

- FE quiz/BFF đã được parent review và push lên FE `origin/testing`: `56aab03f8df7cd983d0aa7209ad5efc94980339e`. BE quiz core `08e4a54` và importer login follow-up `74118ce70253061c22274a07b990dcaa1e3f1f02` đã được parent review và push lên BE `origin/testing`.
- FE integration kiểm tra đạt: BFF 43 files / 455 tests; web 162 files / 1148 tests; `tsc --noEmit` cả hai app, ESLint tập trung, BFF/web codegen với Quiz+Dictation, Prettier generated outputs và `git diff --check`. Web suite có warning act/jsdom, không fail.
- BE formatter đạt; `mvn --batch-mode clean verify` đạt 1620 tests, 0 failures/errors, 3 skipped. Docker không khả dụng nên Testcontainers không khởi chạy; lần chạy integration test riêng build thành công nhưng thực thi 0 test. Fixture/import/login Node tests đạt 29/29; không chạy sign-in/import thật hoặc duyệt nội dung bằng người dùng.
- Fixture hiện có 100 câu / 400 lựa chọn / 100 giải thích. Importer hỗ trợ Supabase login qua frontend env file; chỉ chạy apply khi có tài khoản Staff/Admin hợp lệ và nội dung đã được review. Không ghi credential hay token vào repo.
- Không sửa schema/migration trong đợt này. Browser end-to-end, production build, mobile và live fixture import chưa được kiểm tra.
- Các thư mục/file untracked cá nhân `.idea/.name`, `.pnpm-store/`, `output/` vẫn ngoài phạm vi; không stage.

## Workspace

- FE/BFF/mobile: `C:\Users\huadu\.codex\worktrees\33c6\Englow3_FE`.
- Backend: `D:\FinalAssignment\Englow3_BE`.
- Dùng frontend worktree trên, không sửa bản frontend khác ngoài workspace được cấp quyền.
- Đọc `AGENTS.md`, `CONTRIBUTING.md` và skill áp dụng trước khi sửa từng phần. Mobile có hướng dẫn riêng tại `apps/mobile/AGENTS.md`.
- Những phát hiện kỹ thuật bên dưới đến từ lần rà soát trước. Đối chiếu lại mã nguồn hiện tại trước khi triển khai vì repo có thể đã thay đổi.

## Phạm vi đã chốt

- Giữ quiz, đổi tên hiển thị thành **Kiểm tra kiến thức**; đồng bộ các nhãn tiếng Việt/tiếng Anh liên quan.
- Ưu tiên hoàn thiện luồng: xem thông tin → làm bài → nộp → xem kết quả/giải thích → lịch sử → cập nhật tiến độ lộ trình.
- Người dùng yêu cầu bài có ít nhất 100 câu. Đợt đầu tạo **một bài hoàn chỉnh 100 câu**, thay cho đề xuất cũ về nhiều bài ngắn 5–10 câu.
- Câu mẫu là trắc nghiệm một đáp án đúng, bốn lựa chọn A–D, có giải thích bằng tiếng Việt.
- **Không thêm/sửa/xóa bảng hoặc cột, không tạo Flyway migration cho đợt cải thiện này.** Nếu gặp yêu cầu không thể đáp ứng bằng schema hiện có, ghi rõ vấn đề để review thay vì tự mở rộng schema.
- Tận dụng `quizzes`, `quiz_questions`, `quiz_question_options`, `quiz_question_tokens`, `quiz_question_pairs`, `quiz_attempts`, `quiz_attempt_answers` và dữ liệu lộ trình hiện có.
- Giữ tương thích các loại câu hỏi cũ. Không xóa bảng, enum hoặc handler chỉ vì bộ mẫu chỉ sử dụng MCQ.
- Không mở rộng sang Exam/Assessment, AI sinh đề, tự tái tạo toàn bộ lộ trình hoặc dọn schema trong task này.
- Flashcard và Dictation thuộc kế hoạch tổng quan nhưng không phải phần triển khai quiz đang bàn giao.

## Việc còn dở theo thứ tự triển khai

### 1. Backend: thống nhất contract và lưu kết quả đáng tin cậy

- [ ] Đối chiếu `quiz/service/impl/QuizServiceImpl.java`: lần rà soát trước thấy catalogue đang trả best score `null`, attempt count `0`. Thay bằng dữ liệu theo đúng user; gom aggregate cho cả trang, tránh truy vấn từng quiz. Đếm lượt đã nộp bằng attempt `SCORED`.
- [ ] Bổ sung API thông tin quiz an toàn và lịch sử lượt đã nộp nếu contract hiện tại chưa có: đề xuất `GET /api/quizzes/{quizId}` và `GET /api/quizzes/{quizId}/attempts?page=0&size=10`.
- [ ] Lịch sử chỉ của user hiện tại, có giới hạn page size, sắp xếp `submittedAt DESC, id DESC`. Trả summary gồm attempt ID, quiz ID, thời điểm, phần trăm điểm, số đúng/tổng câu và passed; không tải toàn bộ review vào từng dòng lịch sử.
- [ ] Trong `QuizAttemptServiceImpl`, làm submit idempotent: attempt đã `SCORED` trả lại kết quả đã lưu; không ghi trùng answers, chấm lại hoặc cộng XP lần nữa. Giữ khóa chống submit đồng thời và kiểm tra ownership.
- [ ] Giữ deadline phía server và grace period hiện có; không lấy đồng hồ frontend làm thẩm quyền chấm/nộp bài.
- [ ] Giữ khả năng resume attempt còn hiệu lực; kết quả cũ vẫn xem được theo quyền sở hữu, kể cả khi quiz không còn hiển thị trong catalogue.
- [ ] Phân biệt chưa trả lời và trả lời sai; review MCQ hiển thị nhãn lẫn nội dung đáp án.
- [ ] Bảo đảm nội dung mẫu có đúng một đáp án đúng/câu. Kiểm tra ảnh hưởng trước khi siết validation cho toàn bộ nội dung cũ.

File liên quan: `QuizAttemptRepository.java`, `QuizController.java`, `QuizAttemptController.java`, `QuizSummaryResult.java`, `QuizQuestionAuthoringServiceImpl.java`, cùng DTO/repository của module quiz.

### 2. BFF và GraphQL

- [ ] Sau khi chốt backend contract, bổ sung API client, types, schema và resolvers tại `apps/bff/src/modules/quiz/` cho thông tin quiz và lịch sử.
- [ ] Dùng result endpoint hiện có để xem lại attempt; BFF không tự chấm điểm hoặc tính nghiệp vụ lộ trình.
- [ ] Regenerate contract/types cho BFF, web và mobile khi cần; giữ tương thích các operation hiện có.
- [ ] Không để correct-answer flags/answer keys xuất hiện trong paper gửi xuống trước khi nộp.

### 3. Web: hoàn thiện trải nghiệm với 100 câu

- [ ] DailyPath/catalogue hiển thị **Kiểm tra kiến thức**, best score và lượt đã nộp thật. Nếu có lọc category, lọc phía server trước khi phân trang.
- [ ] Trang bắt đầu hiển thị metadata thật: tiêu đề, mô tả, số câu, thời lượng, ngưỡng đạt; không tạo attempt chỉ để đọc thông tin.
- [ ] Sửa restore draft trong `QuizSittingView`: khôi phục vị trí sau khi paper đã tải; tránh clamp chỉ số trên danh sách rỗng và mất câu đang làm.
- [ ] Giữ answers, câu đánh dấu và vị trí khi reload trong cùng phiên trình duyệt; thời gian vẫn dựa vào `expiresAt` phía server. Không hứa khôi phục draft offline/đa thiết bị nếu chưa có cơ chế đó.
- [ ] Chống bấm nộp nhiều lần; cho phép retry khi mất response và nhận đúng kết quả đã lưu. Chỉ hiển thị nộp thành công sau xác nhận backend.
- [ ] Có điều hướng đến câu 1/50/100, số câu chưa trả lời, xác nhận trước khi nộp và xử lý hết giờ rõ ràng; tránh render 100 bộ câu hỏi cùng lúc.
- [ ] Thêm trang kết quả truy cập lại theo attempt ID, đề xuất `/study/quiz/results/[attemptId]`, với loading/error phù hợp; reload không tạo attempt mới.
- [ ] Kết quả có đúng/sai/chưa trả lời, đáp án và giải thích; lọc câu sai/chưa trả lời để xem lại bài 100 câu thuận tiện.
- [ ] Kiểm tra caller của `useQuizEngine`; bỏ logic chấm điểm phía client còn dư nếu không còn dùng, giữ state điều hướng/timer và chấm điểm phía server.
- [ ] Refresh catalogue, lịch sử, DailyPath và roadmap liên quan sau submit thành công. Lỗi refresh không được biến một lần nộp đã lưu thành thông báo nộp thất bại.
- [ ] Kiểm tra mobile chịu được contract mới; không mở rộng thành đợt thiết kế lại mobile.

Vị trí chính: `apps/web/src/features/quiz/`, `apps/web/src/shared/constants/navigation.ts`, `graphql/quizzes.graphql` của feature và các file dịch vi/en.

### 4. Liên kết tiến độ lộ trình

- [ ] Tận dụng cách `ItemProgressQuery` đọc phần trăm cao nhất của attempt đã chấm cho đúng user và quiz.
- [ ] Chỉ quiz đã được xếp trong lộ trình hiện tại mới ảnh hưởng item tương ứng; không tự chèn mọi quiz vừa làm vào lộ trình.
- [ ] Phân biệt ngưỡng đạt của bài với `targetPercent` của item lộ trình; UI giải thích rõ nếu hai ngưỡng khác nhau.
- [ ] Kiểm tra target 80%: làm 60% còn thiếu; làm lại 90% hoàn thành; lần sau 50% vẫn giữ best 90%.
- [ ] Hoàn thành nội dung bắt buộc chỉ mở điều kiện milestone theo logic hiện có; không tự tăng CEFR/chuyển giai đoạn chỉ nhờ một lần làm quiz.

### 5. Dữ liệu mock được lưu qua backend thật

- [ ] Tạo fixture JSON có version cho **1 quiz / 100 câu / 400 lựa chọn / 100 giải thích không rỗng**, một điểm mỗi câu.
- [ ] Phân bổ nội dung dự kiến: 40 từ vựng bối cảnh công việc/đời sống/du lịch, 40 ngữ pháp, 20 đọc hiểu email/thông báo/đoạn ngắn. Đây là thiết kế bộ mẫu, không phải mô tả cấu trúc TOEIC chính thức.
- [ ] Tự soạn nội dung, kiểm tra câu hỏi rõ nghĩa, đáp án đúng duy nhất, distractor hợp lý và không trùng câu.
- [ ] Viết validator và chế độ dry-run; kiểm tra tổng câu, lựa chọn, đáp án, giải thích và metadata trước import.
- [ ] Import qua API/luồng authoring hợp lệ, kèm hướng dẫn quyền và review/publish; không dùng mảng giả ở frontend hoặc seed trong Flyway migration.
- [ ] Dùng slug ổn định và import có thể chạy lại an toàn: nếu đã tồn tại thì kiểm tra/báo trạng thái, không tạo bản sao hoặc tự ghi đè bài đã publish.
- [ ] `AddQuizQuestionsRequest` từng được kiểm tra có max 100 câu và submit max 200 answers: một bài 100 câu phù hợp giới hạn hiện có; đối chiếu lại trước khi chạy.
- [ ] Thời lượng 60 phút và ngưỡng đạt 70% mới là gợi ý cần chọn cấu hình khi làm bộ mẫu. Không quảng bá điểm phần trăm là điểm quy đổi TOEIC.

## Kiểm tra bắt buộc trước khi chốt

- [ ] Submit 70/100 câu đúng cho 70%; passed theo cấu hình; bỏ trống câu không gây lỗi.
- [ ] Submit lặp/đồng thời và retry sau mất response trả cùng kết quả, không trùng answers/XP.
- [ ] User khác không đọc/nộp paper hoặc kết quả không thuộc quyền; paper không lộ đáp án.
- [ ] Reload ở câu 50 giữ câu đang làm, đáp án đã chọn và deadline; hết giờ tuân thủ server.
- [ ] Lịch sử mở lại được từng kết quả, kể cả sau reload; catalogue phản ánh best score/lượt đã nộp của đúng user; chưa làm có best `null`, lượt `0`.
- [ ] Kiểm tra roadmap theo ví dụ 60 → 90 → 50 và quiz ngoài lộ trình.
- [ ] Chạy lại import bộ mẫu không tạo trùng; learner chỉ thấy bài đã publish.
- [ ] Test phù hợp tại backend: quiz service/attempt/grader/authoring và progress integration; tại FE: BFF resolvers, `useQuizEngine`, `QuizSittingView`, mobile draft nếu bị ảnh hưởng.
- [ ] Theo hướng dẫn repo, chạy formatter/checks phù hợp. Các lệnh dự kiến: `mvn formatter:validate`, `mvn --batch-mode clean verify`; FE dùng `pnpm --filter bff run generate:backend`, codegen của bff/web/mobile, test, typecheck và build các phần bị ảnh hưởng.
- [ ] Ghi rõ lệnh nào chạy thật, kết quả và lỗi môi trường; không coi checklist này là bằng chứng test đã pass. Không khởi động backend trỏ DB dùng chung với migration cục bộ chưa được kiểm soát.

## Nhật ký tiếp tục — cập nhật trước mỗi lần dừng

Mỗi lần tiếp tục, đọc note này và kiểm tra trạng thái repo trước khi giao việc. Cập nhật ngay sau từng phần hoàn thành để giảm mất thông tin nếu phiên bị ngắt đột ngột.

Mỗi đầu việc subagent phải có mục nhật ký riêng và bắt đầu bằng trạng thái `ĐANG LÀM`. Điền phần đang xử lý và bước kế tiếp ngay khi giao việc; sau đó giữ mục này cập nhật khi có thay đổi trạng thái. Chỉ chuyển sang `HOÀN THÀNH` sau khi đã review output và ghi kết quả kiểm tra; nếu bị gián đoạn, để `CÒN DỞ` cùng blocker và bước tiếp theo.

Mẫu cho từng đầu việc:

```text
### [Tên subagent] — [Tên đầu việc] — ĐANG LÀM
- Đang xử lý:
- Bước tiếp theo:
- File đã đổi:
- Đã hoàn thành:
- Kiểm tra đã chạy và kết quả:
- Còn dở / blocker:
```

- **Đã hoàn thành:** FE commit `56aab03f` và BE commits `08e4a54` / `74118ce` đã được review/push trên testing tương ứng; codegen, FE checks, backend checks và fixture/login tests được ghi trong nhật ký mới nhất.
- **Đang làm:** không còn thay đổi code đang triển khai; chỉ hoàn tất docs-only handoff sync/push.
- **Còn dở:** live Supabase sign-in/import và review nội dung fixture cần credential người dùng hợp lệ cùng người duyệt; Testcontainers không chạy được trong môi trường hiện tại. Browser e2e, production build và mobile chưa chạy.
- **File đã sửa:** xem các mục nhật ký subagent bên dưới; file untracked cá nhân không được stage.
- **Kiểm tra đã chạy:** backend formatter + `mvn clean verify` (1620 tests, 0 failures/errors, 3 skipped; Testcontainers caveat) + 29 Node tests; FE BFF 455 tests, web 1148 tests, typecheck, focused ESLint, codegen, Prettier và `git diff --check` đạt.
- **Blocker đã xác nhận:** không có blocker cho code đã push. Live import chưa chạy vì chưa có credential đăng nhập; Docker/Testcontainers không khả dụng.
- **Bước tiếp theo:** nếu cần import thật, dùng CLI login command trong mục tổng kết cuối sau khi có tài khoản Staff/Admin và review nội dung; không cần rerun tests cho docs-only commit.
  Khi cập nhật nhật ký, ghi thêm: agent/phần việc, file đã đổi, quyết định contract, lệnh kiểm tra và kết quả, việc chưa xong, blocker cụ thể, cùng bước tiếp theo có thể thực hiện ngay. Đánh dấu checkbox chỉ khi đã có bằng chứng hoàn thành.

### Subagent `quiz_backend` — Backend quiz — HOÀN THÀNH

- Đang xử lý: đã hoàn thành implementation và parent đã review contract/diff; không còn phần backend quiz đang thực hiện trong đầu việc này.
- Bước tiếp theo: BFF dùng contract GET quiz summary và lịch sử mới; chạy kiểm tra tích hợp toàn luồng khi FE/BFF hoàn thiện.
- File đã đổi: `QuizAttemptRepository.java`, `QuizService.java`, `QuizServiceImpl.java`, `QuizAttemptService.java`, `QuizAttemptServiceImpl.java`, `QuizController.java`, `QuizAttemptHistoryResult.java`, `QuizAttemptHistoryResponse.java`, `QuizServiceTest.java`, `QuizAttemptServiceTest.java`, `QuizControllerTest.java`, `QuizAttemptReadRepositoryIntegrationTest.java`, `docs/quiz-improvement-handoff.md` (chỉ mục này).
- Đã hoàn thành: catalogue lấy question count và best score/SCORED count theo batch cho current user; GET `/api/quizzes/{id}` trả summary an toàn; GET `/api/quizzes/{id}/attempts` trả history compact chỉ thuộc user và SCORED, newest-first, page size tối đa 50; retry submit với attempt `SCORED` dựng review từ answers/score đã lưu trong khi vẫn giữ row lock/ownership/deadline cho lượt đầu.
- Kiểm tra đã chạy và kết quả: `mvn formatter:validate` pass với 1299 files; `mvn -Dtest=QuizServiceTest,QuizAttemptServiceTest,QuizControllerTest,QuizAttemptReadRepositoryIntegrationTest test` pass (24 tests, 0 failures), integration test chạy PostgreSQL 16 bằng Testcontainers.
- Còn dở / blocker: chờ parent review; chưa ghi nhận blocker kỹ thuật.

### Subagent `quiz_backend` — Nối BFF và web quiz — CÒN DỞ

- Đang xử lý: đã bổ sung phân trang history UI cho các lượt cũ; backend/BFF vẫn giới hạn kết quả theo chủ sở hữu hiện tại.
- Bước tiếp theo: parent review thay đổi; khi registry/dependencies khả dụng thì chạy codegen, formatter, test và typecheck đã liệt kê bên dưới.
- File đã đổi: BFF `apps/bff/src/modules/quiz/quiz.api.ts`, `quiz.api.test.ts`, `quiz.resolvers.test.ts`, `quiz.resolvers.ts`, `quiz.typeDefs.ts`, `quiz.types.ts`; Web `apps/web/src/app/study/quiz/[quizId]/page.tsx`, `apps/web/src/app/study/quiz/results/[attemptId]/page.tsx`, `loading.tsx`, `apps/web/src/features/quiz/components/blocks/QuizCatalogue/index.tsx`, `QuizResultSummary/index.tsx`, `apps/web/src/features/quiz/components/views/DailyPathView/index.tsx`, `QuizResultView/index.tsx`, `QuizSittingView/index.tsx`, `apps/web/src/features/quiz/constants/dailyPath.ts`, `apps/web/src/features/quiz/graphql/quizzes.graphql`, `apps/web/src/features/quiz/hooks/useQuizEngine.test.ts`, `useQuizEngine.ts`, `apps/web/src/shared/constants/translations/en.ts`, `vi.ts`, `index.ts`, `apps/web/src/features/roadmap/constants/roadmap.ts`; và mục nhật ký này.
- Đã hoàn thành: BFF GET summary gọi backend `GET /api/quizzes/{id}`; GET history gọi `/api/quizzes/{id}/attempts?page&size`, yêu cầu xác thực, ép page không âm và size tối đa 50. Kiểu DTO history/page tạm bám chính xác `QuizAttemptHistoryResponse` và `shared.page.PageResponse` từ mã Java; không sửa file OpenAPI sinh sẵn. Web trước khi start tải summary an toàn và lịch sử của người dùng hiện tại; history có nút phân trang theo `totalPages`, mỗi trang 10 lượt; đổi `quizId` quay về trang đầu và khi chuyển trang chỉ hiển thị dữ liệu đúng page. Trang kết quả truy vấn `quizAttempt(id)` từ server, có `loading.tsx`; nộp thành công chuyển route sang `/study/quiz/results/{attemptId}`. Khi resume, tải paper rồi mới restore câu trả lời/cờ/vị trí; chỉ bật timer sau khi restore, tránh nộp rỗng khi attempt hết hạn. Bỏ chấm điểm client; `markSubmitted` chỉ chạy sau response thành công của server. Catalogue đổi nhãn thành “Kiểm tra kiến thức”, lọc category phía server trước phân trang, hiển thị best score và lượt SCORED. Review có bộ lọc tất cả/sai/chưa trả lời, giữ số thứ tự ban đầu và chỉ render 20 câu mỗi trang.
- Kiểm tra đã chạy và kết quả: xác nhận `QuizController`, `QuizSummaryResponse`, `QuizAttemptHistoryResponse`, `PageResponse` Java làm nguồn contract; `git diff --check` PASS và file `QuizSittingView/index.tsx` không có trailing whitespace. `pnpm --filter bff run test` trước đó chưa tới Vitest: pnpm bắt đầu tải 1594 package của workspace nhưng registry npm trả `EACCES`; đã hủy lệnh đang retry. Không sửa tay các file OpenAPI/GraphQL sinh sẵn.
- Còn dở / blocker: chưa chạy formatter/test/typecheck/codegen FE/BFF/mobile vì thiếu `node_modules` và registry trả `EACCES`; `pnpm --filter bff run generate:backend` trước đó cũng bị chặn, không có `BACKEND_URL`/backend local. Query Apollo mới và response types tạm được khai báo tại component; BFF history type lấy trực tiếp từ DTO Java. Cần sinh lại `backend-openapi.ts`, BFF resolver types, web docs/hooks/schemaTypes và kiểu operation mobile khi có môi trường. Việc làm mới catalogue/roadmap sau submit dựa trên các query sẵn có `cache-and-network` lúc mở lại view; chưa xác minh runtime.

### Subagent `quiz_mock_data` — Bộ dữ liệu mock 100 câu — HOÀN THÀNH ARTIFACT

- Đang xử lý: parent đã review cấu trúc fixture, importer, README và kiểm tra API giả lập; phần tạo artifact đã hoàn tất.
- Bước tiếp theo: import thật khi có API base URL và bearer token Staff/Admin hợp lệ; người duyệt nội dung cần kiểm tra ngữ nghĩa đáp án trước khi Admin approve/publish.
- File đã đổi: `D:\FinalAssignment\Englow3_BE\data_pipeline\quiz_mock\quiz-100-v1.json`, `validate_quiz_fixture.mjs`, `import_quiz_fixture.mjs`, `README.md`, `tests/quiz_fixture.test.mjs`, `tests/quiz_import.test.mjs`, `tests/quiz_import_api.test.mjs`; riêng mục nhật ký này trong handoff. Không sửa `tools/` untracked, backend quiz service/controller/repository/DTO, schema/Flyway hay FE/BFF.
- Đã hoàn thành: fixture gốc version 1 gồm 100 câu, 400 lựa chọn A-D, một answer key/câu, 100 lời giải tiếng Việt; 40 vocabulary work/travel/everyday (14/13/13), 40 grammar, 20 reading email/notice/message. Nội dung không tự nhận là đề TOEIC chính thức; metadata là B1, 60 phút, 70% đạt. Importer dùng DTO authoring thật: dò slug bằng `GET /api/admin/quizzes?title=...&page=...&size=...`, POST mới tại `/api/admin/quizzes/authoring` thành DRAFT; skip slug đã có ở mọi status và không gọi PUT; 409 được GET lại để xử lý cạnh tranh; `--submit-for-review` chỉ dùng transition review thật, không approve/publish tự động. Default dry-run offline; API dry-run chỉ GET.
- Kiểm tra đã chạy và kết quả: `node data_pipeline/quiz_mock/validate_quiz_fixture.mjs` PASS (100 câu/400 lựa chọn/100 giải thích; 40/40/20; contexts 14/13/13). `node --test data_pipeline/quiz_mock/tests/quiz_fixture.test.mjs data_pipeline/quiz_mock/tests/quiz_import.test.mjs data_pipeline/quiz_mock/tests/quiz_import_api.test.mjs` PASS 18/18; mocked API kiểm tra GET-only, skip published không ghi, create dùng đúng DTO, submit-for-review không approve/publish. `node data_pipeline/quiz_mock/import_quiz_fixture.mjs --dry-run` PASS offline và xác nhận không request/write. API dry-run thiếu token bị từ chối trước network (test PASS). Dùng Node v24.18.0; Python không cài khả dụng trong môi trường.
- Còn dở / blocker: chưa chạy API import thật vì không có credential/token hoặc endpoint được cung cấp. Validator kiểm tra cấu trúc/answer key/explanation language nhưng không tự suy luận ngữ nghĩa đúng-sai; cần người duyệt nội dung trước khi approve quiz.
- Bước tiếp theo dự kiến: parent review artifact và các lệnh test; xử lý review, rồi chốt trạng thái.

### Subagent `env_codegen` — Dependency, backend OpenAPI, BFF codegen and checks — HOÀN THÀNH

- Đang xử lý: đã khôi phục dependency worktree, xuất OpenAPI backend bằng test DB throwaway, regenerate types và hoàn tất BFF codegen/tests/typecheck; chờ parent review trước khi đóng mục.
- Bước tiếp theo: parent review các generated outputs và resolver typing; sửa nếu có finding, sau đó cập nhật trạng thái HOÀN THÀNH.
- File đã đổi: FE `apps/bff/src/generated/backend-openapi.ts`, `apps/bff/src/generated/graphql.ts`, `apps/bff/src/modules/quiz/quiz.types.ts`, `apps/bff/src/modules/quiz/quiz.resolvers.ts`; dependency links/.bin shims nằm dưới FE worktree (ignored); mục nhật ký này. Backend chỉ ghi `target/openapi.json` (ignored); không sửa Java source, schema hay migration.
- Đã hoàn thành: dùng root/BFF/web packages đã cài ở checkout nguồn với junctions tạo dưới worktree hiện tại; hash manifests/lockfile khớp. BFF summary/history types giờ derive từ paths OpenAPI mới; resolver args/context contextual từ generated `Resolvers` và object có `satisfies Resolvers`. Không sửa tay generated types.
- OpenAPI: `ApiSurfaceIntegrationTest` export fresh spec tại backend `target/openapi.json` sau khi Flyway chạy toàn bộ migrations trên PostgreSQL 16 Testcontainers disposable. Không có database URL override và không chạm shared DB. Lần chạy sandbox thường bị `AccessDeniedException` Docker pipe; test chỉ export được khi bật escalation đúng lệnh integration test. Maven dùng `MAVEN_OPTS=-Duser.home=C:\Users\huadu` để đọc local cache đã có vì default sandbox `.m2` trống.
- Kiểm tra đã chạy và kết quả: `ApiSurfaceIntegrationTest` PASS (1 test, 0 failures/errors/skips); `openapi-typescript 7.13.0` generate PASS từ file thật; BFF `graphql-codegen` PASS; `vitest run` PASS 42 files/452 tests; `tsc --noEmit` PASS; `eslint` cho `quiz.resolvers.ts`/`quiz.types.ts` PASS; Prettier `--check` hai files PASS; `git diff --check` các BFF files PASS. Direct smoke xác nhận BFF Vitest 4.1.12/Codegen 7.4.6, web TypeScript 5.9.3/Codegen 7.4.6 và Prettier 3.9.6. `pnpm` không dùng vì cố resolve 1594 package và registry EACCES.
- Còn dở / blocker: không còn blocker kỹ thuật trong phần env/codegen; parent đã review output và chấp nhận phần này ngày 02/12/2026.

### Subagent `web_finish` — Hoàn thiện web quiz — HOÀN THÀNH (2026-12-02)

- Đang xử lý: đã hoàn tất phần web quiz được giao; parent review diff/final checks.
- Bước tiếp theo: parent có thể nhận phần web này. Không còn blocker web.
- File đã đổi: `apps/web/src/app/study/quiz/[quizId]/page.tsx`; `apps/web/src/features/quiz/components/views/QuizSittingView/index.tsx` và `QuizSittingView.test.tsx`; `apps/web/src/features/quiz/components/views/QuizResultView/index.tsx`; `apps/web/src/features/quiz/hooks/useQuizEngine.ts` và `.test.ts`; `apps/web/src/lib/graphql/generated/schemaTypes.ts`, `documents.ts`, `hooks.ts`; `apps/web/src/shared/constants/translations/en.ts`, `vi.ts`, `index.ts`; riêng mục nhật ký này.
- Đã hoàn thành: chạy web GraphQL codegen từ SDL local BFF; sitting summary/history và result chuyển sang generated hooks/types, xóa query gql và response type tự viết; result route bỏ request cho attempt ID sai định dạng; trang dynamic dùng key quiz ID để reset view khi chuyển quiz. Khôi phục draft sau khi server paper tải xong, hiện thông báo khi server trả `resumed`; deadline lấy từ server và tính lại khi `focus`/`visibilitychange`. Sau submit server thành công, refetch active Apollo operations theo tên để giữ nguyên page/category variables; operation không active được warm-cache bằng network-only query. Cả reject bất đồng bộ lẫn lỗi đồng bộ lúc refresh đều không đổi submit success. History dùng phân trang server có sẵn; result review lọc sai/chưa trả lời và chia 20 câu/trang để xử lý bài 100 câu. Đã kiểm tra catalogue dùng `bestScorePercent`/`attemptCount`; backend `ItemProgressQuery` dùng best `SCORED` percentage của đúng user/quiz nên không đổi target scoring logic.
- Kiểm tra đã chạy và kết quả: codegen (PowerShell, cwd `apps/web`): `$env:GRAPHQL_SCHEMA_SOURCE='local'; & '.\node_modules\.bin\graphql-codegen.CMD' --config 'codegen.ts'` PASS; `node scripts/fixSuspenseOverload.mjs` PASS; Prettier direct `.CMD --write` trên các file đổi/generated PASS; ESLint direct `.CMD` trên 9 file web đổi PASS; Vitest direct `.CMD run src/features/quiz/hooks/useQuizEngine.test.ts src/features/quiz/components/views/QuizSittingView/QuizSittingView.test.tsx` PASS (2 files, 14 tests); `tsc.CMD --noEmit` PASS cho app web; `git diff --check` PASS. Test gồm timer sau clock jump/expiry callback-once, restore position, reload/resume, submit retry cả trước/sau deadline, và refresh failure sau submit.
- Còn dở / blocker: không có blocker web. Một lần thử `pnpm --filter web exec tsc --version` kích hoạt auto-resolve của workspace và registry npm trả `EACCES`; các lệnh còn lại chạy trực tiếp binary cài sẵn, không đổi manifests/lock/dependencies.

### Subagent `push_quiz_be` — Tích hợp backend quiz vào testing — ĐÃ PUSH

- Trạng thái: source commit `920c406` đã được tích hợp, parent review và push thành công lên `origin/testing` tại `08e4a54` (parent `f820595`). Local branch `testing` đã fast-forward và khớp remote. Source worktree vẫn giữ `.claude/settings.local.json`, `docs/database/`, `tools/` là untracked.
- File đã lên nhánh: đúng 19 file quiz: 9 file Java sửa, 3 file Java mới, 7 file `data_pipeline/quiz_mock/`; không gồm exam/flashcard history, schema/migration hay file ngoài phạm vi.
- Kiểm tra: `git diff --check` PASS; `mvn formatter:validate` PASS (1300 file); `mvn --batch-mode clean verify` PASS (1620 tests, 0 failures/errors, 3 skipped); fixture validator PASS (100 câu, 400 lựa chọn, 100 giải thích; distribution 40/40/20); Node pipeline tests PASS 18/18.
- Giới hạn kiểm tra: Docker environment không khả dụng kể cả khi chạy elevated; Testcontainers không khởi động. Chạy riêng `QuizAttemptReadRepositoryIntegrationTest` BUILD SUCCESS nhưng 0 tests thực thi; full verify vẫn hoàn tất.

### Subagent `push_quiz_be` — Đăng nhập Supabase cho quiz importer — ĐÃ PUSH

- Trạng thái: parent review/approval xong; follow-up commit `74118ce` đã push thành công lên `origin/testing`. Local branch `testing` fast-forward và khớp remote `74118ce`; checkpoint trước đó là `08e4a54`.
- File đã lên nhánh: `data_pipeline/quiz_mock/import_quiz_fixture.mjs`, `data_pipeline/quiz_mock/README.md`, `data_pipeline/quiz_mock/tests/quiz_import_login.test.mjs`; không thay đổi schema/backend Java.
- Đã làm: `--login --auth-env <frontend .env.local> --apply [--submit-for-review]`; prompt email bình thường/password ẩn, khôi phục raw/paused state và reject EOF/close; Supabase Auth `POST /auth/v1/token?grant_type=password` dùng publishable/legacy anon key, từ chối service-role/secret; access token chỉ ở memory, không in/lưu credential, session hay token. Auth lỗi dừng trước mọi backend read/write.
- Kiểm tra: Node fixture/import/login tests PASS 29/29; `node --check` hai JS files, fixture validator (100 câu/400 lựa chọn/100 giải thích), CLI `--dry-run`, `--help`, `git diff --check` đều PASS.
- Command trong PowerShell: `$authEnv = "<path-to-Englow3_FE/apps/web/.env.local>"`, sau đó `node data_pipeline/quiz_mock/import_quiz_fixture.mjs --login --auth-env $authEnv --apply --submit-for-review`. File cần `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` hoặc legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Giới hạn: không chạy live sign-in/import thật vì không có credential người dùng trong lượt này; các flow được kiểm tra với fake Auth/backend. File `.env.local` chưa có trong những vị trí FE phổ biến của worktree hiện tại; user cần trỏ tới file local thực tế. Supabase skill/changelog/Auth docs đã được đối chiếu.

## Nhật ký riêng push_quiz_fe

- **Trạng thái:** HOÀN THÀNH — FE core và docs-only handoff đã được push sau khi BE auth follow-up hoàn tất.
- **Đã hoàn thành:** source commit `98592e0a6992f40acd03cad3ea8e84e5d7336ec7` được tích hợp thành `56aab03f8df7cd983d0aa7209ad5efc94980339e`; parent review/authorize push, fetch xác nhận FE `origin/testing`. BFF/web codegen và full test/typecheck/lint pass.
- **Bước tiếp theo:** không còn việc FE; live import/review fixture chỉ khi có auth hợp lệ và người duyệt nội dung.
- **Mốc FE 1:** hướng dẫn FE/BFF đã đọc; không có `AGENTS.md` hoặc `CONTRIBUTING.md` áp dụng ở root/apps. Fetch `origin testing` hoàn tất sau khi cần quyền ghi Git metadata dùng chung; `FETCH_HEAD` là `4acf9d39` (nhánh `origin/testing`). Quiz source có overlap khi cherry-pick với dictation tại BFF `generated/graphql.ts`, web generated `documents.ts`/`hooks.ts`/`schemaTypes.ts`, và bản dịch `en.ts`/`vi.ts`; cần giữ cả hai bộ operation/nhãn.
- **Bước tiếp theo:** rà contract/diff và cập nhật file merge an toàn; tạo source commit chỉ với phạm vi quiz, sau đó cherry-pick lên `4acf9d39` và kiểm tra lại.

- **Mốc FE 3 (02/12):** source commit `98592e0a6992f40acd03cad3ea8e84e5d7336ec7` đã cherry-pick lên `origin/testing` base `4acf9d39`, kết quả `56aab03f`; không có conflict. BFF và web codegen đã chạy trên schema gộp Quiz+Dictation; Prettier cho outputs đạt. BFF full suite: 43 file / 455 test đạt; BFF `tsc --noEmit` và ESLint tập trung đạt. Web `tsc --noEmit` và ESLint tập trung đạt. Web full suite đạt 162 file / 1148 test; chỉ có warning act/jsdom, không fail.
- **Đã hoàn thành:** web Vitest kết thúc với 162 files / 1148 tests đạt; generated Quiz+Dictation đã xác nhận không drift sau codegen.
- **Bước tiếp theo:** không còn việc code/test FE; handoff final được đồng bộ và push bằng docs-only commit.

- **Mốc FE cuối (02/12):** đã được parent review và push FE core không force lên `origin/testing`. Trước push fetch thấy target `4acf9d39` và fast-forward ready; sau push refetched xác nhận `origin/testing = 56aab03f8df7cd983d0aa7209ad5efc94980339e`. Commit: `56aab03 feat(quiz): improve learner flow and results`.
- **Kiểm tra cuối:** BFF 43 file / 455 test đạt; web 162 file / 1148 test đạt; `tsc --noEmit` cả BFF/web đạt; ESLint tập trung đạt; BFF/web codegen trên schema gộp Dictation+Quiz đạt; Prettier generated outputs và `git diff --check` đạt. Web suite có warning act/jsdom, không fail.
- **Còn dở / blocker:** không có blocker code FE. BE core/login follow-up đã hoàn tất; handoff đồng bộ từ base và commit riêng docs-only. File untracked cá nhân `.idea/.name`, `.pnpm-store/`, `output/` không stage/push.
- **Bước tiếp theo:** không còn code/test work FE; live import/review fixture chỉ khi có auth hợp lệ và người duyệt nội dung.

## Tổng kết cuối — FE và BE quiz trên testing (02/12/2026)

- FE core đã được parent review và push lên FE `origin/testing`: `56aab03f8df7cd983d0aa7209ad5efc94980339e` (`feat(quiz): improve learner flow and results`). BE quiz core và importer login follow-up đã được parent review, push lên BE `origin/testing`: `08e4a54` và `74118ce70253061c22274a07b990dcaa1e3f1f02`.
- FE checks: BFF 43 files / 455 tests; web 162 files / 1148 tests; `tsc --noEmit` cả hai app, ESLint tập trung, BFF/web codegen với Quiz+Dictation, Prettier generated outputs và `git diff --check` đều đạt. Web suite có warning act/jsdom, không fail.
- BE checks: `mvn formatter:validate` 1300 files đạt; `mvn --batch-mode clean verify` đạt 1620 tests, 0 failures/errors, 3 skipped. Docker không khả dụng nên Testcontainers không khởi chạy; integration test riêng build thành công nhưng thực thi 0 test. Fixture validator và Node fixture/import/login tests đạt 29/29; CLI dry-run/help và `git diff --check` đạt. Login/import thật và review nội dung bởi người dùng chưa chạy.
- CLI login/apply khi có tài khoản Staff/Admin hợp lệ và file frontend env cục bộ (không ghi credential/token vào repo):

  ```powershell
  $authEnv = "<path-to-Englow3_FE/apps/web/.env.local>"
  node data_pipeline/quiz_mock/import_quiz_fixture.mjs --login --auth-env $authEnv --apply --submit-for-review
  ```

- Đây là docs-only commit; không chạy lại tests cho tài liệu.
