# Telegram Auto Backup – Desktop Edition

**Vai trò của file:** Trang giới thiệu sản phẩm và điểm bắt đầu đọc cho project. File này mô tả mục tiêu, chức năng, công nghệ và cấu trúc; trạng thái thực thi chính xác lấy từ [PROJECT_STATE.md](PROJECT_STATE.md), ràng buộc cho AI lấy từ [AI_CONTEXT.md](AI_CONTEXT.md), còn kiến trúc chi tiết nằm trong `docs/`.

## Mục tiêu sản phẩm

Ứng dụng desktop Windows độc lập dành cho người dùng không chuyên, giúp sao lưu an toàn các thư mục/tệp được chọn lên Telegram, duy trì các phiên bản tệp bất biến và khôi phục dữ liệu kèm xác minh tính toàn vẹn.

## Người dùng mục tiêu và trải nghiệm

- Người dùng Windows không cần thao tác CLI hoặc cấu hình server phức tạp trong quá trình sử dụng thông thường.
- Cửa sổ desktop gọn, Windows System Tray, thông báo Windows và chế độ Sáng/Tối.
- Tám màn hình dự kiến: Dashboard, Backup, Task Manager, History, Restore, Telegram Configuration, Settings và Logs.

## Chức năng cốt lõi

- Theo dõi một hoặc nhiều thư mục trên nhiều ổ đĩa, quét đệ quy và áp dụng quy tắc loại trừ.
- Thực hiện sao lưu đầy đủ lần đầu, sau đó chỉ sao lưu tệp mới hoặc có nội dung thay đổi bằng SHA-256.
- Giữ nguyên tệp gốc và các phiên bản bất biến dựa trên LastWriteTime, bao gồm nhiều phiên bản trong cùng ngày.
- Khôi phục từng tệp hoặc thư mục, xác minh SHA-256 và không ghi đè tệp hiện có nếu chưa có xác nhận rõ ràng của người dùng.
- Dùng SQLite WAL cho lịch sử, hàng đợi, phiên bản và log; hỗ trợ Crash Reconciliation bằng correlation_id và UPLOAD_UNCONFIRMED.
- Áp dụng rate limiting, retry có kiểm soát và xử lý Telegram FloodWait; tuyệt đối không tự động xóa bản sao lưu cũ trên Telegram.
- Chỉ dùng Telegram Bot Authentication; bảo vệ credential bằng Windows Credential Manager / DPAPI. Sản phẩm desktop không yêu cầu Gemini API key hoặc dịch vụ AI bên ngoài.

## Công nghệ mục tiêu

- **Renderer:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui và Lucide Icons. Nguồn chuẩn của giao diện sản phẩm là `apps/desktop/renderer/`.
- **Desktop shell:** Electron Main/Preload, Electron Builder, Windows System Tray và Notifications.
- **Backend lõi:** Java 21, Maven, SQLite, JUnit 5, JNA và TDLight Java là ứng viên MTProto ưu tiên đang chờ xác minh trên Windows x64.

## Cấu trúc project

- `apps/desktop/renderer/` — nguồn UI sản phẩm duy nhất.
- `apps/desktop/electron/` — desktop shell và IPC.
- `backend/java/` — nghiệp vụ, lưu trữ, Telegram client và bảo mật.
- `docs/` — kiến trúc sản phẩm, cơ sở dữ liệu, ADR, kế hoạch phát triển và báo cáo.
- `src/`, `package.json`, `vite.config.ts`, `index.html` và `metadata.json` — scaffold Google AI Studio Build được giữ riêng cho project này; không phát triển UI sản phẩm thứ hai song song tại root.
- `ai-coordination/TASK_BOARD.md` — theo dõi công việc riêng của project.

## Tài liệu cần đọc theo mục đích

- [AI_CONTEXT.md](AI_CONTEXT.md) — ràng buộc bắt buộc riêng của project.
- [PROJECT_STATE.md](PROJECT_STATE.md) — trạng thái hiện tại, approval gate và việc tiếp theo.
- [ARCHITECTURE.md](ARCHITECTURE.md) — bản tóm lược kiến trúc tổng thể.
- [docs/decisions/README.md](docs/decisions/README.md) — mục lục các ADR và trạng thái quyết định kỹ thuật.
- [docs/development/ROADMAP.md](docs/development/ROADMAP.md) — các giai đoạn phát triển và tiêu chí nghiệm thu.
- [docs/reports/TEST_REPORT.md](docs/reports/TEST_REPORT.md) — bằng chứng kiểm thử thực tế.
- [ai-coordination/TASK_BOARD.md](ai-coordination/TASK_BOARD.md) — bảng task thủ công của project trong giai đoạn hiện tại.

## Cổng hiện tại

Theo hồ sơ project, phân tích và chuẩn bị ban đầu đã hoàn tất. Technical Spike chưa được thực hiện và vẫn ở trạng thái **WAITING_FOR_PRODUCT_OWNER_APPROVAL**. Xem `PROJECT_STATE.md`.

## Ràng buộc an toàn

- Không dùng Telegram personal login, số điện thoại hoặc OTP; chỉ dùng Bot Authentication.
- Không commit Bot Token, API ID/API Hash, credential, session, database thật hoặc dữ liệu backup thật.
- Không tuyên bố giới hạn kích thước tệp TDLight Java hoặc tương thích Windows khi chưa đo kiểm trên Windows x64 + Java 21.
- Không upload/download Telegram thật nếu chưa được Product Owner phê duyệt rõ ràng.
