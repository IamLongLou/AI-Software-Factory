# ARCHITECTURE.md — Kiến trúc tổng thể hệ thống

Tài liệu này mô tả kiến trúc chốt ở **Bước 1** (đã hiệu chỉnh theo `docs/reports/QA_CORRECTIONS.md`) cho **Telegram Auto Backup – Desktop Edition**. Các sơ đồ Mermaid và đặc tả chi tiết được lưu trong `docs/architecture/` và `docs/database/`.

## 1. Phân tách 3 tầng & Chuẩn hóa Workspace

| Thành phần | Vị trí chuẩn duy nhất | Công nghệ | Trách nhiệm chính | Không được phép làm |
|---|---|---|---|---|
| **React Renderer** | `apps/desktop/renderer/` | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons | Giao diện 8 trang, Dark/Light mode, hiển thị progress/logs, gọi IPC qua `window.backupApi`. | Truy cập Node.js `fs`/`child_process`, lưu secret, kết nối Telegram hoặc SQLite. |
| **Electron Preload** | `apps/desktop/electron/preload/` | TypeScript, `contextBridge`, `ipcRenderer` | Expose API hẹp, có kiểm kiểu (`invoke`, `onEvent`) cho Renderer. | Chạy business logic, giữ token, gọi thẳng Java stdout. |
| **Electron Main** | `apps/desktop/electron/main/` | TypeScript, Electron, Electron Builder | Quản lý `BrowserWindow`, Windows System Tray, Windows Notifications, chọn thư mục native dialog, spawn/giám sát/tắt tiến trình Java, cầu nối JSON-RPC. | Quét file, tính SHA-256, upload Telegram, đọc/ghi SQLite trực tiếp. |
| **Java 21 Backend** | `backend/java/` | Java 21, Maven, SQLite JDBC, JNA, JUnit 5, TDLight Java (chờ Spike) | Toàn bộ nghiệp vụ lõi: Scanner, SHA-256 streaming, Versioning, Upload Queue, Rate Limiter, Retry, FloodWait, Crash Reconciliation, Restore & Verify, SQLite, Credential Protection, MTProto Client. | Tự mở GUI riêng hoặc ghi secret ra stdout/log. |

### Quy tắc Single Source of Truth cho Frontend & Tách biệt Dependency AI Studio
- **Frontend duy nhất:** Toàn bộ mã nguồn giao diện sản phẩm (8 trang, components, state, IPC client) đặt **duy nhất** tại `apps/desktop/renderer/src/`. Thư mục `/src/` ở gốc chỉ là template mặc định của môi trường Google AI Studio Build và **không** được phát triển thành một bản frontend thứ hai. Khi bắt đầu Giai đoạn 5, nếu cần preview trên AI Studio, root Vite config chỉ làm entry trỏ về `apps/desktop/renderer/`, không nhân đôi mã nguồn.
- **Tách biệt dependency AI Studio:** Các gói và biến môi trường mặc định của AI Studio tại root (`@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL`) **KHÔNG** thuộc về sản phẩm Telegram Auto Backup và bị loại hoàn toàn khỏi `apps/desktop/package.json` khi đóng gói desktop. Người dùng cuối không cần Gemini API Key.

## 2. Phân chia Domain / Module trong Java Backend
1. `ipc` — JSON-RPC 2.0 server trên `System.in` / `System.out` (NDJSON UTF-8), router lệnh, event emitter (`task.progress`, `task.stateChanged`, `telegram.floodWait`, `log.entry`).
2. `config` & `security` — Quản lý settings (SQLite) và bảo vệ bí mật (`Bot Token`, `API ID`, `API Hash`, `Group Chat ID`) qua Windows Credential Manager / DPAPI (không cần quyền Admin).
3. `scanner` — Duyệt cây thư mục đa ổ đĩa, chuẩn hóa đường dẫn dài Windows (`\\?\`), áp dụng `exclusion_rules`, đọc `LastWriteTime`, tính `SHA-256` streaming (1 MB buffer).
4. `versioning` — Đối chiếu `sha256` với phiên bản gần nhất của file; quyết định `SKIPPED` hoặc tạo `FileVersion` mới gắn `LastWriteTime` + hậu tố số cùng ngày.
5. `queue` & `backup` — Quản lý `BackupJob` & `BackupItem` bền vững trên SQLite, hàng đợi upload có thứ tự ưu tiên, worker pool kiểm soát concurrency, và **Crash Reconciliation**.
6. `telegram` — Giao tiếp MTProto Bot Auth, gửi tài liệu kích thước lớn, tải tài liệu theo `file_id`/`message_id`, xử lý `FloodWait` và đối soát tin nhắn gần nhất khi phục hồi crash.
7. `restore` — Khôi phục 1 file hoặc toàn bộ thư mục theo version, ghi file tạm `.tmp`, kiểm tra `SHA-256`, phát sự kiện xác nhận ghi đè khi file đích đã tồn tại.
8. `persistence` — Quản lý SQLite connection (WAL mode, `busy_timeout`), schema migration, DAOs/Repositories.
9. `logging` — Ghi `operation_logs` vào SQLite + file log xoay vòng đã redact toàn bộ thông tin nhạy cảm.

## 3. Sơ đồ kiến trúc tổng thể (Mermaid)
*(Bản độc lập: `docs/architecture/system-architecture.mmd`)*

```mermaid
flowchart TB
    subgraph WindowsDesktop["Windows Desktop App (Electron Shell)"]
        UI["React Renderer<br/>(apps/desktop/renderer - 8 Pages)"]
        Preload["Electron Preload<br/>(contextBridge IPC)"]
        Main["Electron Main<br/>(Window, Tray, Notifications, Java Lifecycle)"]
        UI <-->|"Typed IPC"| Preload
        Preload <-->|"ipcRenderer / ipcMain"| Main
    end

    subgraph JavaCore["Java 21 Core Backend (backend/java - Maven)"]
        RPC["JSON-RPC 2.0 Engine<br/>(stdin/stdout NDJSON)"]
        Scanner["File Scanner &<br/>SHA-256 Streaming"]
        Version["Versioning &<br/>Deduplication"]
        Queue["Upload Queue, Retry,<br/>FloodWait & Reconciliation"]
        Restore["Restore &<br/>SHA-256 Verifier"]
        Creds["Windows Security<br/>(WinCred / DPAPI via JNA)"]
        DBLayer["SQLite Persistence<br/>(WAL Mode)"]
        MTProto["Telegram MTProto Client<br/>(TDLight Java - Pending Spike)"]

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

    Main <-->|"NDJSON over stdin/stdout"| RPC
    Scanner <-->|"Read-Only Scan"| FS[("Windows File System<br/>(Any Drive/Folder)")]
    Restore -->|"Verify .tmp -> Atomic Replace"| FS
    DBLayer <-->|"JDBC"| SQLite[("Local SQLite DB<br/>+ Crash Recovery State")]
    Creds <-->|"CredWrite / CryptProtectData"| WinCred[("Windows Credential Manager<br/>/ DPAPI")]
    MTProto <-->|"Encrypted MTProto (Bot Auth)"| Telegram[("Telegram Cloud<br/>& Group Chat")]
```

## 4. Giao tiếp Electron ↔ Java (JSON-RPC 2.0 trên stdin/stdout)
Chi tiết đầy đủ xem tại `docs/architecture/ipc-json-rpc.md` và `docs/architecture/electron-java-ipc.mmd`.
- **Transport:** NDJSON (1 JSON object trên 1 dòng kết thúc bằng `\n`), UTF-8. `stdout` chỉ dành cho JSON-RPC; `stderr` dành cho diagnostic logs đã redact.
- **Lifecycle:** Electron spawn Java với `--ipc=stdio`, chờ `system.ready` (timeout 15s); gửi `system.shutdown` (timeout 5s) trước khi terminate fallback.

## 5. Tính nguyên tử giới hạn, File lớn, Upload Queue, FloodWait & Crash Reconciliation
- **Streaming SHA-256:** Đọc từng chunk `1 MB` qua `DigestInputStream`/`MessageDigest`, RAM ổn định.
- **Phân biệt giới hạn kích thước file Telegram (chưa coi 2 GB là kết quả đã xác minh):**
  - *HTTP Bot API mặc định:* 50 MB upload / 20 MB download.
  - *Bot API Local Server:* theo tài liệu chính thức hỗ trợ tới 2,000 MB (2 GB) qua HTTP local (phương án dự phòng).
  - *MTProto Bot qua TDLight Java:* theo kiến trúc TDLib có thể hỗ trợ tệp lớn (kỳ vọng tới ~2 GB), nhưng **giới hạn thực tế đối với Bot Auth qua TDLight Java trên Windows x64 CHƯA ĐƯỢC XÁC MINH** và là hạng mục đo kiểm bắt buộc ở Giai đoạn 1.
- **Bản chất không nguyên tử xuyên hệ thống (Telegram vs SQLite):**
  - Một giao dịch SQLite chỉ bảo đảm tính nguyên tử **bên trong SQLite**, **KHÔNG** bảo đảm giao dịch phân tán (2PC) xuyên qua Telegram Cloud và SQLite.
  - **Kịch bản lỗi thực tế (Crash Window):** File đã được upload thành công lên Telegram Group, nhưng máy tính tắt đột ngột hoặc tiến trình Java bị kill **trước khi** Java nhận xong phản hồi hoặc trước khi SQLite `COMMIT`. Khi đó file đã nằm trên Telegram nhưng SQLite chưa ghi nhận `telegram_message_references` / `file_versions`.
- **Cơ chế Reconciliation & Trạng thái Upload chưa xác nhận (Tránh upload trùng):**
  1. Trước khi upload một `backup_item`, Java sinh và lưu cố định một `correlation_id` (UUID) vào SQLite cùng trạng thái `UPLOADING` (và nâng lên `UPLOAD_UNCONFIRMED` ngay khi phát tín hiệu gửi tới TDLib/nhận tin nhắn tạm).
  2. Khi gửi tài liệu lên Telegram Group, Java đính kèm thẻ định danh nhẹ trong caption (ví dụ `[TAB-ID:<correlation_id>|SHA256:<8-char-prefix>]` — không chứa bí mật hay đường dẫn nhạy cảm).
  3. Khi upload hoàn tất bình thường, Java chạy 1 SQLite Transaction cập nhật đồng bộ `file_versions`, `telegram_message_references` và `backup_items.status = UPLOADED`.
  4. Nếu ứng dụng crash giữa chừng và khởi động lại, `CrashRecoveryService` tìm các item kẹt ở `UPLOADING` hoặc `UPLOAD_UNCONFIRMED`:
     - **Bước đối soát (`Reconciliation`):** Truy vấn lịch sử tin nhắn gần đây trong `Group Chat ID` (qua `getChatHistory`, nếu Bot có quyền đọc lịch sử Group) để tìm tin nhắn mang `correlation_id` tương ứng.
     - Nếu **tìm thấy**: khôi phục bản ghi `file_versions` + `telegram_message_references` và đánh dấu `UPLOADED` — **không upload trùng**.
     - Nếu **không tìm thấy**: đánh dấu `QUEUED` để upload lại an toàn.
     - Nếu Bot **không được quyền đọc lịch sử Group** (do Privacy Mode/cấu hình Group): hệ thống ghi log cảnh báo và fallback về `QUEUED` để đảm bảo an toàn dữ liệu thay vì bỏ sót file (cần kiểm chứng quyền đọc lịch sử của Bot trong Spike Giai đoạn 1).

## 6. Thiết kế Database SQLite
Chi tiết schema, cột, khóa ngoại, index và ERD xem tại `docs/database/sqlite-schema.md` và `docs/database/database-erd.mmd`.
Gồm 7 bảng lõi bắt buộc (`files`, `file_versions`, `backup_jobs`, `backup_items`, `telegram_message_references`, `settings`, `operation_logs`) cùng các bảng bổ trợ (`watch_roots`, `exclusion_rules`, `restore_jobs`, `restore_items`).
