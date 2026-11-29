# AI_CONTEXT.md — Ngữ cảnh khởi đầu cho mọi phiên AI

Tài liệu này là điểm vào bắt buộc cho mọi trợ lý AI hoặc kỹ sư khi bắt đầu phiên làm việc mới trên dự án **TELEGRAM AUTO BACKUP – DESKTOP EDITION**.

## 1. Bản chất dự án
- **Tên sản phẩm:** Telegram Auto Backup – Desktop Edition
- **Nền tảng mục tiêu:** Ứng dụng Windows Desktop độc lập, hướng tới người dùng phổ thông/không chuyên.
- **Mục đích:** Sao lưu tự động hoặc thủ công các thư mục/tệp bất kỳ từ máy Windows lên Telegram Group bằng Bot Authentication, lưu phiên bản bất biến theo SHA-256 và `LastWriteTime`, và khôi phục an toàn có kiểm tra toàn vẹn.

## 2. Ranh giới trách nhiệm & Chuẩn hóa Workspace (KHÔNG ĐƯỢC VI PHẠM)
1. **Java 21 Backend (`backend/java/`) là bộ não nghiệp vụ duy nhất:**
   - Quét thư mục đệ quy, áp dụng quy tắc loại trừ, đọc `LastWriteTime`, tính `SHA-256` streaming.
   - Quản lý cơ sở dữ liệu `SQLite` (WAL mode), versioning, hàng đợi upload, retry, FloodWait, và **Crash Reconciliation** (`correlation_id`, `UPLOAD_UNCONFIRMED`).
   - Giao tiếp Telegram MTProto (Bot Authentication: Bot Token, API ID, API Hash, Group Chat ID).
   - Thực hiện download và verify `SHA-256` khi khôi phục.
   - Bảo vệ bí mật bằng Windows Credential Manager / DPAPI (không cần quyền Administrator).
2. **Electron (`apps/desktop/electron/`) CHỈ là Desktop Shell:**
   - Quản lý cửa sổ (`BrowserWindow`), Windows System Tray, Windows Notifications, và tiến trình con Java Backend qua **JSON-RPC 2.0 (NDJSON) trên `stdin`/`stdout`**.
   - **CẤM** viết logic quét file, tính hash, kết nối Telegram hay truy cập SQLite trực tiếp trong Node.js/Electron.
3. **React Renderer (`apps/desktop/renderer/`) là nguồn mã UI duy nhất:**
   - React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
   - Thư mục `/src/` ở root chỉ là khung template mặc định của AI Studio Build — **CẤM** tạo hai bản giao diện song song giữa `/src/` và `apps/desktop/renderer/src/`.
4. **Không đóng gói dependency của AI Studio:**
   - `@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL` chỉ thuộc sandbox AI Studio Build, **KHÔNG** dùng trong sản phẩm desktop. Người dùng cuối không cần Gemini API Key.

## 3. Quy tắc an toàn & bảo mật bắt buộc
- Chỉ dùng **Telegram Bot Authentication** (Bot Token, API ID, API Hash, Group Chat ID). Không yêu cầu đăng nhập tài khoản cá nhân, số điện thoại hay OTP.
- Không lưu token, API Hash hay session thật trong Git, log hoặc SQLite plaintext; không yêu cầu người dùng gửi token/API Hash qua hội thoại.
- `.gitignore` không bảo vệ tuyệt đối mọi bí mật -> luôn kiểm tra `git status` và `git diff --cached` trước khi commit/push.
- Không tự ý xóa bản sao lưu cũ trên Telegram hay ghi đè file người dùng khi Restore mà chưa có xác nhận rõ ràng.

## 4. Điểm chưa xác minh cần lưu ý (KHÔNG được khẳng định trước khi test)
- **TDLight Java trên Windows x64 + Java 21:** Chưa kiểm chứng thực tế native DLL, Bot Auth, quyền `getChatHistory` và giới hạn dung lượng tệp thực tế (không coi 2 GB là giới hạn đã xác minh).
- Mọi kết quả kiểm chứng phải được ghi nhận tại `TEST_REPORT.md` và `QA_CORRECTIONS.md`.


## 5. Quy trình phối hợp nhiều AI (BẮT BUỘC ĐỌC)
- Trước khi nhận nhiệm vụ, đọc `ai-coordination/README.md`, `ai-coordination/AI_WORKFLOW.md`, `ai-coordination/TASK_BOARD.md` và `ai-coordination/HANDOFF.md`.
- GitHub repository là nguồn dữ liệu chuẩn cho trạng thái và quyết định; không coi nội dung hội thoại riêng là trạng thái dự án nếu chưa ghi lại.
- Tuân thủ vai trò, branch, review và quy trình bàn giao trong `ai-coordination/AI_WORKFLOW.md`.
- Không tuyên bố chatbot khác đã được gọi hoặc tự động giao việc nếu không có tích hợp thực tế.
- Hiện tại việc chuyển prompt/kết quả giữa các chatbot là thủ công; mỗi AI cần được cấp quyền hoặc cung cấp đúng file/diff/commit.
