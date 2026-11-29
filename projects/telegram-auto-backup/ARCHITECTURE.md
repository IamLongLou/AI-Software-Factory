# Kiến trúc tổng thể hệ thống — Telegram Auto Backup

Tài liệu này mô tả kiến trúc mục tiêu của **Telegram Auto Backup – Desktop Edition** sau khi hiệu chỉnh QA. Các sơ đồ Mermaid và đặc tả chi tiết được lưu trong \`docs/architecture/\` và \`docs/database/\`.

## 1. Phân tách ba tầng và chuẩn hóa Workspace

| Thành phần | Vị trí chuẩn duy nhất | Công nghệ | Trách nhiệm chính | Không được phép làm |
|---|---|---|---|---|
| **React Renderer** | \`apps/desktop/renderer/\` | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons | Giao diện 8 trang, chế độ Sáng/Tối, hiển thị tiến độ/nhật ký, gọi IPC qua \`window.backupApi\`. | Truy cập Node.js \`fs\`/\`child_process\`, lưu secret, kết nối Telegram hoặc SQLite. |
| **Electron Preload** | \`apps/desktop/electron/preload/\` | TypeScript, \`contextBridge\`, \`ipcRenderer\` | Cung cấp API phạm vi hẹp, có kiểm kiểu (\`invoke\`, \`onEvent\`) cho Renderer. | Chạy nghiệp vụ, giữ token, gọi trực tiếp Java stdout. |
| **Electron Main** | \`apps/desktop/electron/main/\` | TypeScript, Electron, Electron Builder | Quản lý \`BrowserWindow\`, Windows System Tray, Windows Notifications, hộp thoại chọn thư mục, vòng đời tiến trình Java và cầu nối JSON-RPC. | Quét tệp, tính SHA-256, upload Telegram, đọc/ghi SQLite trực tiếp. |
| **Java 21 Backend** | \`backend/java/\` | Java 21, Maven, SQLite JDBC, JNA, JUnit 5, TDLight Java (chờ Spike) | Toàn bộ nghiệp vụ lõi: quét tệp, SHA-256 streaming, quản lý phiên bản, hàng đợi upload, rate limiter, retry, FloodWait, Crash Reconciliation, khôi phục/xác minh, SQLite, bảo vệ credential và MTProto Client. | Tự mở GUI riêng hoặc ghi secret ra stdout/nhật ký. |

### Quy tắc Single Source of Truth cho Frontend và tách dependency AI Studio

- **Frontend duy nhất:** Toàn bộ mã nguồn giao diện sản phẩm (8 trang, components, state, IPC client) chỉ được đặt tại \`apps/desktop/renderer/src/\`. Thư mục \`/src/\` ở root project chỉ là template mặc định của Google AI Studio Build và không được phát triển thành frontend thứ hai. Khi bắt đầu Giai đoạn 5, nếu cần preview trên AI Studio, root Vite config chỉ làm entry trỏ về \`apps/desktop/renderer/\`, không nhân đôi mã nguồn.
- **Tách dependency AI Studio:** Các gói và biến môi trường mặc định của AI Studio tại root (\`@google/genai\`, \`express\`, \`dotenv\`, \`GEMINI_API_KEY\`, \`APP_URL\`) không thuộc sản phẩm desktop và phải bị loại khỏi \`apps/desktop/package.json\` khi đóng gói. Người dùng cuối không cần Gemini API Key.

## 2. Phân chia Domain / Module trong Java Backend

1. \`ipc\` — JSON-RPC 2.0 server trên \`System.in\` / \`System.out\` (NDJSON UTF-8), bộ định tuyến lệnh và event emitter (\`task.progress\`, \`task.stateChanged\`, \`telegram.floodWait\`, \`log.entry\`).
2. \`config\` và \`security\` — Quản lý settings (SQLite) và bảo vệ bí mật (\`Bot Token\`, \`API ID\`, \`API Hash\`, \`Group Chat ID\`) qua Windows Credential Manager / DPAPI, không cần quyền Administrator.
3. \`scanner\` — Duyệt cây thư mục trên nhiều ổ đĩa, chuẩn hóa đường dẫn dài Windows (\`\\\\?\\\`), áp dụng \`exclusion_rules\`, đọc \`LastWriteTime\`, tính SHA-256 streaming với buffer 1 MB.
4. \`versioning\` — Đối chiếu \`sha256\` với phiên bản gần nhất của tệp; quyết định \`SKIPPED\` hoặc tạo \`FileVersion\` mới gắn với \`LastWriteTime\` và hậu tố số trong ngày.
5. \`queue\` và \`backup\` — Quản lý \`BackupJob\` và \`BackupItem\` bền vững trên SQLite, hàng đợi upload có thứ tự ưu tiên, worker pool kiểm soát concurrency và Crash Reconciliation.
6. \`telegram\` — Giao tiếp MTProto Bot Auth, gửi tài liệu kích thước lớn, tải tài liệu theo \`file_id\`/\`message_id\`, xử lý \`FloodWait\` và đối soát tin nhắn gần nhất sau crash.
7. \`restore\` — Khôi phục một tệp hoặc toàn bộ thư mục theo version, ghi tệp tạm \`.tmp\`, kiểm tra SHA-256 và yêu cầu xác nhận ghi đè khi tệp đích đã tồn tại.
8. \`persistence\` — Quản lý kết nối SQLite (WAL mode, \`busy_timeout\`), schema migration, DAOs/Repositories.
9. \`logging\` — Ghi \`operation_logs\` vào SQLite và tệp nhật ký xoay vòng; redact toàn bộ thông tin nhạy cảm.

## 3. Sơ đồ kiến trúc tổng thể (Mermaid)

*(Bản độc lập: \`docs/architecture/system-architecture.mmd\`)*

\`\`\`mermaid
flowchart TB
    subgraph WindowsDesktop["Ứng dụng Desktop Windows (Electron Shell)"]
        UI["React Renderer<br/>(apps/desktop/renderer - 8 trang)"]
        Preload["Electron Preload<br/>(contextBridge IPC)"]
        Main["Electron Main<br/>(Cửa sổ, Tray, Notifications, vòng đời Java)"]
        UI <-->|"IPC có kiểm kiểu"| Preload
        Preload <-->|"ipcRenderer / ipcMain"| Main
    end

    subgraph JavaCore["Java 21 Core Backend (backend/java - Maven)"]
        RPC["Bộ máy JSON-RPC 2.0<br/>(stdin/stdout NDJSON)"]
        Scanner["Quét tệp và<br/>SHA-256 Streaming"]
        Version["Quản lý phiên bản và<br/>loại bỏ trùng lặp"]
        Queue["Hàng đợi Upload, Retry,<br/>FloodWait và đối soát"]
        Restore["Khôi phục và<br/>xác minh SHA-256"]
        Creds["Bảo mật Windows<br/>(WinCred / DPAPI qua JNA)"]
        DBLayer["Lưu trữ SQLite<br/>(WAL Mode)"]
        MTProto["Telegram MTProto Client<br/>(TDLight Java - chờ Spike)"]

        RPC --> Scanner
        RPC --> Queue
        RPC --> Restore
        RPC --> Creds
        Scanner --> Version
        Version --> DBLayer
        Queue --> DBLayer
        Queue --> MTProto
        Restore --> DBLayer
        Restore --> MTProto
        Creds --> MTProto
    end

    Main <-->|"NDJSON qua stdin/stdout"| RPC
    Scanner <-->|"Quét chỉ đọc"| FS[("Hệ thống tệp Windows<br/>(mọi ổ đĩa/thư mục)")]
    Restore -->|"Xác minh .tmp -> thay thế nguyên tử"| FS
    DBLayer <-->|"JDBC"| SQLite[("Cơ sở dữ liệu SQLite cục bộ<br/>+ trạng thái khôi phục sau crash")]
    Creds <-->|"CredWrite / CryptProtectData"| WinCred[("Windows Credential Manager<br/>/ DPAPI")]
    MTProto <-->|"MTProto mã hóa (Bot Auth)"| Telegram[("Telegram Cloud<br/>và Group Chat")]
\`\`\`

## 4. Giao tiếp Electron ↔ Java (JSON-RPC 2.0 trên stdin/stdout)

Chi tiết đầy đủ xem tại \`docs/architecture/ipc-json-rpc.md\` và \`docs/architecture/electron-java-ipc.mmd\`.

- **Transport:** NDJSON (mỗi dòng là một JSON object kết thúc bằng \`\\n\`), UTF-8. \`stdout\` chỉ dành cho JSON-RPC; \`stderr\` dành cho diagnostic log đã redact.
- **Lifecycle:** Electron khởi chạy Java với \`--ipc=stdio\`, chờ \`system.ready\` (timeout 15 giây); gửi \`system.shutdown\` (timeout 5 giây) trước khi dùng phương án terminate dự phòng.

## 5. Giới hạn nguyên tử, tệp lớn, Upload Queue, FloodWait và Crash Reconciliation

- **Streaming SHA-256:** Đọc từng chunk 1 MB qua \`DigestInputStream\`/\`MessageDigest\`, giữ mức sử dụng RAM ổn định.
- **Phân biệt giới hạn kích thước tệp Telegram (chưa coi 2 GB là kết quả đã xác minh):**
  - *HTTP Bot API mặc định:* upload tối đa 50 MB / download tối đa 20 MB.
  - *Bot API Local Server:* theo tài liệu chính thức hỗ trợ đến 2.000 MB (2 GB) qua HTTP local, là phương án dự phòng.
  - *MTProto Bot qua TDLight Java:* kiến trúc TDLib cho thấy có khả năng hỗ trợ tệp lớn (kỳ vọng tới khoảng 2 GB), nhưng giới hạn thực tế của Bot Auth qua TDLight Java trên Windows x64 chưa được xác minh và phải đo ở Technical Spike Giai đoạn 1.
- **Không có giao dịch nguyên tử xuyên hệ thống (Telegram và SQLite):**
  - Giao dịch SQLite chỉ bảo đảm tính nguyên tử bên trong SQLite, không bảo đảm giao dịch phân tán xuyên Telegram Cloud và SQLite.
  - **Kịch bản Crash Window:** tệp upload thành công lên Telegram Group, nhưng máy tắt hoặc tiến trình Java bị kill trước khi nhận xong phản hồi hoặc trước khi SQLite \`COMMIT\`. Khi đó Telegram đã có tệp nhưng SQLite chưa ghi nhận \`telegram_message_references\` / \`file_versions\`.
- **Cơ chế đối soát và trạng thái Upload chưa xác nhận (tránh upload trùng):**
  1. Trước khi upload một \`backup_item\`, Java sinh và lưu cố định \`correlation_id\` (UUID) vào SQLite cùng trạng thái \`UPLOADING\`; chuyển thành \`UPLOAD_UNCONFIRMED\` khi có tín hiệu gửi tới TDLib/nhận tin nhắn tạm.
  2. Khi gửi tài liệu lên Telegram Group, Java đính kèm thẻ định danh nhẹ trong caption (ví dụ \`[TAB-ID:<correlation_id>|SHA256:<8-char-prefix>]\`), không chứa bí mật hoặc đường dẫn nhạy cảm.
  3. Khi upload hoàn tất bình thường, Java chạy một SQLite Transaction cập nhật đồng bộ \`file_versions\`, \`telegram_message_references\` và \`backup_items.status = UPLOADED\`.
  4. Nếu ứng dụng crash và khởi động lại, \`CrashRecoveryService\` tìm các item còn ở trạng thái \`UPLOADING\` hoặc \`UPLOAD_UNCONFIRMED\`:
     - **Đối soát (\`Reconciliation\`):** truy vấn lịch sử tin nhắn gần đây trong \`Group Chat ID\` (qua \`getChatHistory\`, nếu Bot có quyền đọc lịch sử Group) để tìm tin nhắn mang \`correlation_id\` tương ứng.
     - Nếu **tìm thấy**: khôi phục bản ghi \`file_versions\` và \`telegram_message_references\`, đánh dấu \`UPLOADED\` — không upload trùng.
     - Nếu **không tìm thấy**: đánh dấu \`QUEUED\` để upload lại an toàn.
     - Nếu Bot không có quyền đọc lịch sử Group (do Privacy Mode/cấu hình Group): ghi cảnh báo và fallback về \`QUEUED\` để ưu tiên không bỏ sót bản sao lưu. Quyền đọc lịch sử cần được kiểm chứng trong Spike Giai đoạn 1.

## 6. Thiết kế cơ sở dữ liệu SQLite

Chi tiết schema, cột, khóa ngoại, index và ERD xem tại \`docs/database/sqlite-schema.md\` và \`docs/database/database-erd.mmd\`.

Gồm 7 bảng lõi bắt buộc (\`files\`, \`file_versions\`, \`backup_jobs\`, \`backup_items\`, \`telegram_message_references\`, \`settings\`, \`operation_logs\`) cùng các bảng bổ trợ (\`watch_roots\`, \`exclusion_rules\`, \`restore_jobs\`, \`restore_items\`).
