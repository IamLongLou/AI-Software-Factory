# ARCHITECTURE.md — Kiến trúc tổng thể hệ thống

Tài liệu này mô tả kiến trúc chốt ở **Bước 1** cho **Telegram Auto Backup – Desktop Edition**. Các sơ đồ Mermaid và đặc tả chi tiết được lưu trong `docs/architecture/` và `docs/database/`.

## 1. Phân tách 3 tầng & Ranh giới trách nhiệm

| Thành phần | Công nghệ | Trách nhiệm chính | Không được phép làm |
|---|---|---|---|
| **React Renderer** (`apps/desktop/renderer/`) | React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons | Giao diện 8 trang, Dark/Light mode, hiển thị progress/logs, gọi IPC đã được expose qua `window.backupApi`. | Truy cập Node.js `fs`/`child_process`, lưu secret, kết nối Telegram hoặc SQLite. |
| **Electron Preload** (`apps/desktop/electron/preload`) | TypeScript, `contextBridge`, `ipcRenderer` | Expose API hẹp, có kiểm kiểu (`invoke`, `onEvent`) cho Renderer. | Chạy business logic, giữ token, gọi thẳng Java stdout. |
| **Electron Main** (`apps/desktop/electron/main`) | TypeScript, Electron, Electron Builder | Quản lý `BrowserWindow`, Windows System Tray, Windows Notifications, chọn thư mục native dialog, spawn/giám sát/tắt tiến trình Java, cầu nối JSON-RPC. | Quét file, tính SHA-256, upload Telegram, đọc/ghi SQLite trực tiếp. |
| **Java 21 Backend** (`backend/java/`) | Java 21, Maven, SQLite JDBC, JNA, JUnit 5, TDLight Java (ưu tiên) | Toàn bộ nghiệp vụ lõi: Scanner, SHA-256 streaming, Versioning, Upload Queue, Rate Limiter, Retry, FloodWait, Crash Recovery, Restore & Verify, SQLite, Credential Protection, MTProto Client. | Tự mở GUI riêng hoặc ghi secret ra stdout/log. |

## 2. Phân chia Domain / Module trong Java Backend
1. `ipc` — JSON-RPC 2.0 server trên `System.in` / `System.out` (NDJSON UTF-8), router lệnh, event emitter (`task.progress`, `task.stateChanged`, `telegram.floodWait`, `log.entry`).
2. `config` & `security` — Quản lý settings (SQLite) và bảo vệ bí mật (`Bot Token`, `API ID`, `API Hash`, `Group Chat ID`) qua Windows Credential Manager / DPAPI.
3. `scanner` — Duyệt cây thư mục đa ổ đĩa, chuẩn hóa đường dẫn dài Windows (`\\?\`), áp dụng `exclusion_rules`, đọc `LastWriteTime`, tính `SHA-256` streaming (1 MB buffer).
4. `versioning` — Đối chiếu `sha256` với phiên bản gần nhất của file; quyết định `SKIPPED_UNCHANGED` hoặc tạo `FileVersion` mới gắn `LastWriteTime` + hậu tố số cùng ngày.
5. `queue` & `backup` — Quản lý `BackupJob` & `BackupItem` bền vững trên SQLite, hàng đợi upload có thứ tự ưu tiên, worker pool kiểm soát concurrency, crash recovery khi khởi động.
6. `telegram` — Giao tiếp MTProto Bot Auth, gửi tài liệu kích thước lớn, tải tài liệu theo `file_id`/`message_id`, xử lý `FloodWait` và lỗi mạng.
7. `restore` — Khôi phục 1 file hoặc toàn bộ thư mục theo version, ghi file tạm `.tmp`, kiểm tra `SHA-256`, phát sự kiện xác nhận ghi đè khi file đích đã tồn tại.
8. `persistence` — Quản lý SQLite connection pool (WAL mode, `busy_timeout`), schema migration, DAOs/Repositories.
9. `logging` — Ghi `operation_logs` vào SQLite + file log xoay vòng đã redact toàn bộ thông tin nhạy cảm.

## 3. Sơ đồ kiến trúc tổng thể (Mermaid)
*(Bản độc lập: `docs/architecture/system-architecture.mmd`)*

```mermaid
flowchart TB
    subgraph WindowsDesktop["Windows Desktop App (Electron Shell)"]
        UI["React Renderer<br/>(8 Pages, Tailwind, shadcn/ui)"]
        Preload["Electron Preload<br/>(contextBridge IPC)"]
        Main["Electron Main<br/>(Window, System Tray, Notifications, Process Manager)"]
        UI <-->|"Typed IPC"| Preload
        Preload <-->|"ipcRenderer / ipcMain"| Main
    end

    subgraph JavaCore["Java 21 Core Backend (Maven)"]
        RPC["JSON-RPC 2.0 Engine<br/>(stdin/stdout NDJSON)"]
        Scanner["File Scanner &<br/>SHA-256 Streaming"]
        Version["Versioning &<br/>Deduplication"]
        Queue["Upload Queue, Retry,<br/>Rate Limiter & FloodWait"]
        Restore["Restore &<br/>SHA-256 Verifier"]
        Creds["Windows Security<br/>(DPAPI / WinCred via JNA)"]
        DBLayer["SQLite Persistence<br/>(WAL Mode)"]
        MTProto["Telegram MTProto Client<br/>(TDLight Java - Ứng viên #1)"]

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
    Scanner <-->|"Read Files & LastWriteTime"| FS[("Windows File System<br/>(C:, D:, External Drives)")]
    Restore -->|"Write .tmp -> Verify -> Commit"| FS
    DBLayer <-->|"JDBC"| SQLite[("Local SQLite DB<br/>+ Crash Recovery State")]
    Creds <-->|"CryptProtectData / CredWrite"| WinCred[("Windows Credential Manager<br/>/ DPAPI")]
    MTProto <-->|"Encrypted MTProto (Bot Auth)"| Telegram[("Telegram Cloud<br/>& Group Chat")]
```

## 4. Giao tiếp Electron ↔ Java (JSON-RPC 2.0 trên stdin/stdout)
Chi tiết đầy đủ xem tại `docs/architecture/ipc-json-rpc.md` và `docs/architecture/electron-java-ipc.mmd`.
- **Transport:** NDJSON (1 JSON object trên 1 dòng kết thúc bằng `\n`), UTF-8.
- **Kênh tách biệt:** `stdout` chỉ dành cho JSON-RPC; `stderr` dành cho diagnostic logs đã redact.
- **Request/Response:** Mỗi request có `id` duy nhất (UUID), timeout mặc định `30s` cho lệnh đồng bộ; các tác vụ dài (`backup.start`, `restore.start`) trả về `jobId` ngay lập tức và phát tiến độ qua Notification.
- **Events (Java → Electron):** `system.ready`, `task.stateChanged`, `task.progress`, `telegram.floodWait`, `restore.conflictPrompt`, `log.entry`.
- **Lifecycle:** Electron spawn Java với `--ipc=stdio`, chờ `system.ready` (timeout 15s); khi thoát app, gửi `system.shutdown` (timeout 5s) trước khi fallback terminate có kiểm soát.

## 5. Chiến lược File lớn, Upload Queue, Retry, FloodWait & Crash Recovery
- **Streaming SHA-256:** Đọc từng chunk `1 MB` qua `DigestInputStream`/`MessageDigest`, bộ nhớ RAM ổn định ngay cả với file hàng GB.
- **Giới hạn file MTProto Bot:** MTProto hỗ trợ bot gửi file tối đa **2,000 MB (2 GB)**. Các file > 2 GB được ghi nhận rõ trong danh sách rủi ro cần chốt chính sách (từ chối cảnh báo rõ ràng ở v1 hoặc chunking manifest ở v2).
- **Queue & Rate Limiter:** Hàng đợi lưu bền vững trong bảng `backup_items`; Token Bucket giới hạn tần suất gọi API Telegram; mặc định 1–2 worker đồng thời để bảo vệ độ ổn định Bot.
- **FloodWait:** Khi Telegram trả lỗi `FLOOD_WAIT_X` (HTTP/MTProto 420), worker đặt `paused_until = now + X + 2s`, dừng tất cả worker khác cùng token, phát `telegram.floodWait` kèm đếm ngược lên UI.
- **Crash Recovery & Atomic Commit:**
  1. Khi khởi động lại sau crash, Java quét `backup_jobs` ở trạng thái `RUNNING` và `backup_items` ở trạng thái `HASHING`/`UPLOADING` -> chuyển về trạng thái có thể phục hồi (`INTERRUPTED` / `PENDING`).
  2. Sau khi upload Telegram thành công và nhận được `message_id` + `file_id`, Java thực thi **1 SQLite Transaction duy nhất** để lưu `telegram_message_references`, cập nhật `file_versions`, và chuyển `backup_items.status = UPLOADED`. Nhờ đó không bao giờ mất dấu bản đã upload thành công.

## 6. Thiết kế Database SQLite
Chi tiết schema, cột, khóa ngoại, index và ERD xem tại `docs/database/sqlite-schema.md` và `docs/database/database-erd.mmd`.
Gồm 7 bảng lõi bắt buộc (`files`, `file_versions`, `backup_jobs`, `backup_items`, `telegram_message_references`, `settings`, `operation_logs`) cùng các bảng bổ trợ cần thiết (`watch_roots`, `exclusion_rules`, `restore_jobs`, `restore_items`).

## 7. Chi tiết kỹ thuật liên kết
- Sơ đồ luồng sao lưu: `docs/architecture/backup-flow.mmd`
- Sơ đồ luồng khôi phục: `docs/architecture/restore-flow.mmd`
- Đánh giá thư viện MTProto: `docs/architecture/mtproto-evaluation.md`
- Bảo mật & Rủi ro: `docs/architecture/risks-and-security.md`
- Cấu trúc module chi tiết: `docs/development/module-structure.md`
