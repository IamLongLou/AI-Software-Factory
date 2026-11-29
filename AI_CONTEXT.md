# AI_CONTEXT.md — Ngữ cảnh khởi đầu cho mọi phiên AI

Tài liệu này là điểm vào bắt buộc cho mọi trợ lý AI hoặc kỹ sư khi bắt đầu phiên làm việc mới trên dự án **TELEGRAM AUTO BACKUP – DESKTOP EDITION**.

## 1. Bản chất dự án
- **Tên sản phẩm:** Telegram Auto Backup – Desktop Edition
- **Nền tảng mục tiêu:** Ứng dụng Windows Desktop độc lập, hướng tới người dùng phổ thông/không chuyên.
- **Mục đích:** Sao lưu tự động hoặc thủ công các thư mục/tệp bất kỳ từ máy Windows lên Telegram Group bằng Bot Authentication, lưu phiên bản bất biến theo SHA-256 và `LastWriteTime`, và khôi phục an toàn có kiểm tra toàn vẹn.

## 2. Ranh giới trách nhiệm bất biến (KHÔNG ĐƯỢC VI PHẠM)
1. **Java 21 Backend (`backend/java/`) là bộ não nghiệp vụ duy nhất:**
   - Quét thư mục đệ quy, áp dụng quy tắc loại trừ, đọc `LastWriteTime`, tính `SHA-256` streaming.
   - Quản lý cơ sở dữ liệu `SQLite` (WAL mode), versioning, hàng đợi upload, retry, rate limit, FloodWait, crash recovery.
   - Giao tiếp Telegram MTProto (Bot Authentication: Bot Token, API ID, API Hash, Group Chat ID).
   - Thực hiện download và verify `SHA-256` khi khôi phục.
   - Bảo vệ bí mật bằng Windows Credential Manager / DPAPI.
2. **Electron (`apps/desktop/electron/`) CHỈ là Desktop Shell:**
   - Quản lý cửa sổ (`BrowserWindow`), Windows System Tray, Windows Notifications.
   - Khởi chạy, theo dõi sức khỏe và tắt tiến trình con Java Backend.
   - Cầu nối IPC giữa React Renderer (`contextBridge` trong Preload) và Java Backend thông qua **JSON-RPC 2.0 (NDJSON) trên `stdin`/`stdout`**.
   - **CẤM** viết logic quét file, tính hash, kết nối Telegram hay truy cập SQLite trực tiếp trong Node.js/Electron.
3. **React Renderer (`apps/desktop/renderer/`) CHỈ phụ trách UI/UX:**
   - React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
   - Hỗ trợ Light/Dark Mode, 8 trang (Dashboard, Backup, Task Manager, History, Restore, Telegram Configuration, Settings, Logs).
   - **CẤM** gọi trực tiếp Node.js APIs từ Renderer (`nodeIntegration: false`, `contextIsolation: true`).

## 3. Quy tắc an toàn & bảo mật bắt buộc
- Chỉ dùng **Telegram Bot Authentication** (Bot Token, API ID, API Hash, Group Chat ID). Không yêu cầu đăng nhập tài khoản cá nhân, số điện thoại hay OTP.
- Không lưu token, API Hash hay session thật trong Git, log hoặc SQLite plaintext.
- Không tự ý xóa bản sao lưu cũ trên Telegram hay ghi đè file người dùng khi Restore mà chưa có xác nhận rõ ràng.
- Không can thiệp hay vô hiệu hóa Windows Security / Antivirus.

## 4. Thứ tự đọc tài liệu khi bắt đầu phiên mới
1. `CURRENT_STATUS.md` — biết dự án đang ở giai đoạn nào và có blocker gì.
2. `NEXT_TASK.md` — biết chính xác việc cần làm tiếp theo.
3. `TECHNICAL_DECISIONS.md` — nắm các quyết định kiến trúc (ADR) đã chốt.
4. `ARCHITECTURE.md` & `docs/database/sqlite-schema.md` & `docs/architecture/ipc-json-rpc.md` — tra cứu chi tiết kỹ thuật.
5. `TEST_REPORT.md` — xem kết quả kiểm chứng và các điểm chưa xác minh.

## 5. Điểm chưa xác minh cần lưu ý
- **TDLight Java trên Windows x64 + Java 21:** Là ứng viên MTProto ưu tiên nhưng **CHƯA** được biên dịch và chạy spike kiểm chứng trong môi trường thực tế. Không được giả định tương thích 100% trước khi có kết quả ở `TEST_REPORT.md`.
