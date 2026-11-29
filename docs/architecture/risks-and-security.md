# Bảo vệ thông tin xác thực, An toàn & Quản trị Rủi ro

Tài liệu chi tiết cho **Bước 1 — Mục 5, 7 & 8**.

## 1. Bảo vệ thông tin xác thực trên Windows

### 1.1. Danh sách bí mật cần bảo vệ
- `Bot Token` (ví dụ `123456:ABC-DEF...`)
- `API ID`
- `API Hash`
- `Group Chat ID` (nhạy cảm ở mức riêng tư cấu hình kênh lưu trữ)

### 1.2. Kiến trúc lưu trữ an toàn
- **Nguyên tắc:** Không lưu plaintext trong SQLite, file `.json`, `.env` phân phối, biến môi trường toàn cục, log, hay Git.
- **Phương án chính — Windows Credential Manager (`WinCred`):**
  - Java Backend sử dụng **JNA (`net.java.dev.jna:jna-platform`)** gọi `Advapi32` (`CredWriteW`, `CredReadW`, `CredDeleteW`) để lưu dưới scope `CRED_PERSIST_LOCAL_MACHINE` / `CRED_TYPE_GENERIC` với prefix `TelegramAutoBackup/*`.
  - Dữ liệu được Windows bảo vệ gắn liền với tài khoản Windows hiện tại.
- **Phương án bổ trợ/Fallback — Windows DPAPI (`CryptProtectData`):**
  - Nếu hệ thống bị policy doanh nghiệp khóa Credential Manager, Java sử dụng `Crypt32Util.cryptProtectData()` (DPAPI scope `CurrentUser`) mã hóa JSON secrets thành `%LOCALAPPDATA%\TelegramAutoBackup\secrets.dat`. Chỉ user Windows hiện tại trên chính máy đó mới giải mã được.
- **Che giấu trên giao diện (UI Masking):**
  - Trang `Telegram Configuration` chỉ nhận giá trị mới từ người dùng để lưu xuống backend; khi tải lại cấu hình để hiển thị, backend chỉ trả về trạng thái `isConfigured: true` và chuỗi che (ví dụ `1234***89AB`), không truyền lại toàn bộ `Bot Token` / `API Hash` lên Renderer nếu không thực sự cần.
- **Log Redaction Filter:**
  - Bộ lọc trung tâm trong Java (Logback converter) và Electron quét regex (`\d{8,12}:[A-Za-z0-9_-]{30,}`, `api_hash`, `bot_token`) và thay thế bằng `[REDACTED]` trước khi ghi xuống `operation_logs`, file log hay `stderr`.

### 1.3. Tôn trọng Antivirus & Windows Security
- Tuyệt đối không chèn mã tắt/ngoại lệ Windows Defender, không dùng packer/obfuscator gây nhận diện nhầm malware.
- Khuyến nghị ký số (Code Signing certificate) khi phát hành bản cài đặt chính thức để tránh cảnh báo Windows SmartScreen.

## 2. Xử lý File lớn, Upload Queue, Retry, FloodWait & Crash Recovery
1. **Streaming SHA-256:** Đọc từng khối `1 MB` qua `FileChannel` / `InputStream`, không nạp toàn bộ file vào heap JVM (`-Xmx` an toàn ở mức 512 MB – 1 GB).
2. **Hàng đợi SQLite & Rate Limiter:**
   - Mọi file cần upload đều được ghi thành `backup_items` trong SQLite trước khi gửi.
   - Worker pool mặc định **1–2 luồng upload đồng thời** + Token Bucket rate limiter để giảm xác suất bị Telegram phạt `FloodWait`.
3. **Retry có kiểm soát:**
   - Lỗi mạng tạm thời (`Timeout`, `IOException`, `5xx`): retry tối đa `N` lần (mặc định 5) với Exponential Backoff + Jitter (`5s -> 15s -> 45s -> 120s -> 300s`).
   - Lỗi vĩnh viễn (`FileNotFound`, `AccessDenied`, `InvalidChatId`): không retry vô ích, chuyển item sang `FAILED` và ghi rõ nguyên nhân cho người dùng.
4. **FloodWait:**
   - Khi nhận mã `420 FLOOD_WAIT_X`, tạm dừng toàn bộ queue worker ít nhất `X + 2` giây, lưu mốc `flood_wait_until` và phát notification `telegram.floodWait` lên UI để người dùng thấy đồng hồ đếm ngược.
5. **Crash Recovery (An toàn dữ liệu sau tắt đột ngột):**
   - Upload xong -> nhận `message_id` + `file_id` -> **1 Transaction SQLite duy nhất** ghi `telegram_message_references`, `file_versions` và `backup_items.status = UPLOADED`.
   - Không có chuyện đã cập nhật `UPLOADED` mà chưa có `message_id`.
   - Khi ứng dụng khởi động lại, mọi job `RUNNING` và item `HASHING`/`UPLOADING` còn kẹt từ phiên trước được tự động chuẩn hóa về trạng thái có thể tiếp tục (`INTERRUPTED` / `PENDING`) và đề xuất Resume trên Task Manager.

## 3. Danh sách Rủi ro kỹ thuật & Biện pháp giảm thiểu

| ID | Rủi ro | Mức độ | Biện pháp giảm thiểu |
|---|---|---|---|
| **R-01** | TDLight Java JNI lỗi trên Java 21 / Windows x64 hoặc thiếu VC++ Redist | **Cao** | Bắt buộc chạy Technical Spike ở Giai đoạn 1; chuẩn bị phương án dự phòng `telegram-bot-api` local server. |
| **R-02** | File > 2,000 MB (2 GB) vượt giới hạn Telegram Bot MTProto | **Cao** | Kiểm tra size trước khi hash/upload; đề xuất user chốt chính sách v1 (`SKIPPED_TOO_LARGE` + cảnh báo) vs v2 (chunking manifest). |
| **R-03** | File đang mở/bị khóa bởi ứng dụng khác trên Windows (Word, Outlook, DB) | **Trung bình** | Bắt `AccessDeniedException`/`IOException` khi đọc, retry nhẹ hoặc đánh dấu `FAILED_FILE_LOCKED` để không chặn cả job. |
| **R-04** | File bị người dùng sửa giữa lúc đang hash và lúc upload xong (TOCTOU) | **Trung bình** | Kiểm tra lại `size` và `LastWriteTime` ngay trước/sau upload; nếu đổi -> tính lại version mới thay vì gắn sai SHA-256. |
| **R-05** | Đường dẫn Windows vượt quá 260 ký tự (`MAX_PATH`) | **Trung bình** | Sử dụng Java NIO `Path`, hỗ trợ tiền tố `\\?\` khi cần và lưu đường dẫn chuẩn hóa UTF-8 trong SQLite. |
| **R-06** | Tiến trình Java trở thành zombie khi Electron crash | **Trung bình** | Java theo dõi luồng `stdin` EOF; nếu `stdin` đóng bất ngờ -> Java tự thực hiện graceful shutdown và thoát. |
| **R-07** | Telegram đổi/mất quyền Bot trong Group Chat hoặc user xóa nhầm tin nhắn trong Group | **Trung bình** | Kiểm tra quyền Bot trước mỗi job (`getChat` / `getChatMember`); báo lỗi rõ khi file bị mất trên Group lúc Restore. |
| **R-08** | Dung lượng gói cài đặt quá lớn khi đóng gói full JDK | **Thấp** | Dùng `jlink` tạo Custom JRE tối giản chỉ gồm các module Java thực sự dùng (~45–65 MB). |
