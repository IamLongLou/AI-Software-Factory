# Phân chia Domain & Cấu trúc Module Dự án

Tài liệu chi tiết cho **Bước 1 — Mục 1**.

## 1. Module Frontend (`apps/desktop/renderer/src/`)
- `app/` — Router/Navigation shell, ThemeProvider (Light/Dark Mode), ErrorBoundary.
- `ipc/` — Typed wrapper quanh `window.backupApi`, subscription quản lý real-time events (`task.progress`, `telegram.floodWait`, `restore.conflictPrompt`).
- `components/` — UI primitives (`shadcn/ui`), Layout (Sidebar gọn gàng, Header trạng thái kết nối), Progress cards, Data tables.
- `pages/` — 8 màn hình nghiệp vụ:
  1. `DashboardPage`
  2. `BackupPage`
  3. `TaskManagerPage`
  4. `HistoryPage`
  5. `RestorePage`
  6. `TelegramConfigPage`
  7. `SettingsPage`
  8. `LogsPage`

## 2. Module Electron Shell (`apps/desktop/electron/`)
- `main/app-lifecycle.ts` — Single-instance lock, cửa sổ gọn (`BrowserWindow`), đóng về System Tray.
- `main/tray-manager.ts` — Windows System Tray icon & context menu.
- `main/notification-service.ts` — Windows Notifications.
- `main/java-process-manager.ts` — Spawn, healthcheck, restart và graceful shutdown tiến trình Java.
- `main/json-rpc-bridge.ts` — NDJSON parser/serializer trên `stdin`/`stdout`, request correlation, timeouts.
- `main/ipc-handlers.ts` — Kết nối Preload IPC với `json-rpc-bridge` và native folder dialogs.
- `preload/index.ts` — `contextBridge.exposeInMainWorld('backupApi', ...)` với TypeScript declarations dùng chung.

## 3. Module Java 21 Backend (`backend/java/src/main/java/com/telegramautobackup/`)
- `bootstrap/` — Entry point (`Main.java`), parse CLI args (`--ipc=stdio`, `--data-dir`), wiring dependencies, shutdown hook.
- `ipc/` — `JsonRpcServer`, `RpcDispatcher`, DTOs Request/Response/Notification, ErrorCode mapper.
- `persistence/` — `SqliteConnectionFactory` (WAL), `MigrationRunner`, DAOs cho `watch_roots`, `exclusion_rules`, `files`, `file_versions`, `backup_jobs`, `backup_items`, `telegram_message_references`, `restore_jobs`, `restore_items`, `settings`, `operation_logs`.
- `security/` — `CredentialStore` interface, `WindowsCredentialManagerStore`, `WindowsDpapiFallbackStore`, `SecretRedactor`.
- `scanner/` — `FileScannerService`, `ExclusionMatcher`, `WindowsLongPathSupport`, `StreamingSha256Calculator`.
- `versioning/` — `VersioningService` (tính `version_date` từ `LastWriteTime`, `daily_sequence`, deduplication check).
- `backup/` — `BackupOrchestrator`, `CrashRecoveryService`, `SchedulerService`.
- `queue/` — `UploadQueueWorker`, `TokenBucketRateLimiter`, `RetryPolicy`, `FloodWaitController`.
- `telegram/` — `TelegramGateway` interface, `TdLightTelegramGateway` (ứng viên #1), `TelegramConfigValidator`.
- `restore/` — `RestoreOrchestrator`, `ConflictResolutionCoordinator`, `IntegrityVerifier`.
- `logging/` — `OperationLogService`, SLF4J/Logback custom redacting appender.

## 4. Danh sách Công nghệ & Lý do lựa chọn

| Tầng | Công nghệ | Lý do lựa chọn |
|---|---|---|
| UI | React + TypeScript + Vite | Hệ sinh thái mạnh, type-safe, build nhanh, mượt trên Electron Chromium |
| Styling | Tailwind CSS + shadcn/ui + Lucide | Giao diện desktop hiện đại, dễ hỗ trợ Dark/Light mode, component đồng bộ |
| Shell | Electron + TypeScript + Electron Builder | Đóng gói Windows `.exe`/`.msi`, System Tray, Notifications chuẩn Windows |
| Core | Java 21 + Maven | Hiệu năng I/O ổn định, đa luồng tốt, Virtual Threads / Executors cho queue, thư viện mature |
| Database | SQLite (WAL) | Nhẹ, nhúng trực tiếp không cần cài server, giao dịch ACID hỗ trợ crash recovery |
| Testing | JUnit 5 | Chuẩn unit/integration test Java, dễ kiểm chứng logic hash, versioning, queue |
| MTProto | TDLight Java (chờ Spike) | Dựa trên TDLib C++ chính chủ, hỗ trợ Bot Auth & upload file lớn tới 2 GB |
| Security | Windows Credential Manager / DPAPI (JNA) | Bảo vệ secret gắn với tài khoản Windows bản địa |
