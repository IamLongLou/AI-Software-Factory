# Thiết kế Cơ sở Dữ liệu SQLite

Tài liệu chi tiết cho **Bước 1 — Mục 4**. Xem sơ đồ quan hệ thực thể tại `database-erd.mmd`.

## 1. Cấu hình SQLite bắt buộc khi khởi tạo kết nối
```sql
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA temp_store = MEMORY;
```
- **Lý do dùng WAL Mode:** Cho phép giao diện đọc lịch sử/tiến độ đồng thời trong khi worker đang ghi trạng thái upload mà không bị `SQLITE_BUSY`.
- **Migration:** Dùng bảng `schema_migrations` (hoặc Flyway/custom SQL versioned scripts) để nâng cấp schema an toàn giữa các bản cập nhật phần mềm.

## 2. Danh sách bảng (7 bảng bắt buộc + 4 bảng mở rộng thiết yếu)

### 2.1. `watch_roots` *(Bảng mở rộng đề xuất)*
Lưu danh sách thư mục người dùng chọn để theo dõi sao lưu (hỗ trợ mọi ổ đĩa, không cố định C/D).
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `root_path` `TEXT NOT NULL UNIQUE` — Đường dẫn tuyệt đối chuẩn hóa trên Windows
- `display_name` `TEXT NOT NULL`
- `is_enabled` `INTEGER NOT NULL DEFAULT 1`
- `scan_subfolders` `INTEGER NOT NULL DEFAULT 1`
- `created_at` `TEXT NOT NULL` (ISO-8601 UTC)
- `updated_at` `TEXT NOT NULL`

### 2.2. `exclusion_rules` *(Bảng mở rộng đề xuất)*
Lưu các đường dẫn hoặc mẫu loại trừ do người dùng cấu hình (toàn cục hoặc gắn theo từng `watch_root`).
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `watch_root_id` `INTEGER NULL REFERENCES watch_roots(id) ON DELETE CASCADE` (NULL = áp dụng toàn cục)
- `rule_type` `TEXT NOT NULL` (`EXACT_PATH | SUBPATH_PREFIX | GLOB_PATTERN`)
- `pattern` `TEXT NOT NULL`
- `is_enabled` `INTEGER NOT NULL DEFAULT 1`
- `created_at` `TEXT NOT NULL`

### 2.3. `files` *(Bảng bắt buộc)*
Đại diện cho thực thể tệp logic trong một thư mục theo dõi. Không bao giờ xóa bản ghi nếu đã từng có bản sao lưu (chỉ đánh dấu `is_deleted_on_disk`).
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `watch_root_id` `INTEGER NOT NULL REFERENCES watch_roots(id) ON DELETE RESTRICT`
- `relative_path` `TEXT NOT NULL` — Đường dẫn tương đối tính từ `watch_root` (dùng `/` chuẩn hóa)
- `absolute_path` `TEXT NOT NULL` — Đường dẫn tuyệt đối hiện tại trên máy
- `file_name` `TEXT NOT NULL`
- `latest_version_id` `INTEGER NULL` — Tham chiếu nhanh tới phiên bản mới nhất đã sao lưu thành công
- `is_deleted_on_disk` `INTEGER NOT NULL DEFAULT 0`
- `first_seen_at` `TEXT NOT NULL`
- `last_seen_at` `TEXT NOT NULL`
- `UNIQUE(watch_root_id, relative_path)`

### 2.4. `file_versions` *(Bảng bắt buộc)*
Lưu lịch sử các phiên bản bất biến của từng tệp dựa trên `SHA-256` và `LastWriteTime` của tệp nguồn.
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `file_id` `INTEGER NOT NULL REFERENCES files(id) ON DELETE RESTRICT`
- `version_number` `INTEGER NOT NULL` — Thứ tự tăng dần trên toàn file (1, 2, 3...)
- `sha256` `TEXT NOT NULL` — Chuỗi hex 64 ký tự viết thường
- `file_size_bytes` `INTEGER NOT NULL`
- `source_last_write_time` `TEXT NOT NULL` — Timestamp gốc từ hệ thống tệp Windows (`LastWriteTime`)
- `version_date` `TEXT NOT NULL` — Ngày `YYYY-MM-DD` suy từ `source_last_write_time`
- `daily_sequence` `INTEGER NOT NULL` — Số thứ tự trong ngày (`1, 2, 3...`) để tránh trùng khi nhiều phiên bản phát sinh cùng ngày
- `version_label` `TEXT NOT NULL` — Ví dụ `2026-11-29` (nếu `daily_sequence = 1`) hoặc `2026-11-29_v2`
- `backup_job_id` `INTEGER NOT NULL REFERENCES backup_jobs(id)`
- `created_at` `TEXT NOT NULL`
- `UNIQUE(file_id, version_number)`
- `UNIQUE(file_id, version_date, daily_sequence)`

### 2.5. `telegram_message_references` *(Bảng bắt buộc)*
Lưu tham chiếu vật lý tới tin nhắn/tài liệu đã upload thành công trên Telegram Group.
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `file_version_id` `INTEGER NOT NULL REFERENCES file_versions(id) ON DELETE RESTRICT`
- `chat_id` `TEXT NOT NULL` — Group Chat ID (dạng chuỗi an toàn số âm lớn)
- `message_id` `INTEGER NOT NULL`
- `remote_file_id` `TEXT NOT NULL` — Persistent file identifier do Telegram/TDLib cấp
- `remote_unique_file_id` `TEXT NULL`
- `document_id` `INTEGER NULL`
- `access_hash` `INTEGER NULL`
- `remote_file_name` `TEXT NOT NULL`
- `part_index` `INTEGER NOT NULL DEFAULT 1` — Phục vụ mở rộng đa phần trong tương lai
- `total_parts` `INTEGER NOT NULL DEFAULT 1`
- `uploaded_at` `TEXT NOT NULL`
- `UNIQUE(file_version_id, part_index)`

### 2.6. `backup_jobs` *(Bảng bắt buộc)*
Quản lý mỗi phiên chạy sao lưu (thủ công hoặc theo lịch tự động).
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `trigger_type` `TEXT NOT NULL` (`MANUAL | SCHEDULED | RESUMED`)
- `status` `TEXT NOT NULL` (`PENDING | RUNNING | PAUSED | COMPLETED | COMPLETED_WITH_ERRORS | FAILED | INTERRUPTED | CANCELLED`)
- `total_files_scanned` `INTEGER NOT NULL DEFAULT 0`
- `new_or_changed_files` `INTEGER NOT NULL DEFAULT 0`
- `skipped_unchanged_files` `INTEGER NOT NULL DEFAULT 0`
- `uploaded_files` `INTEGER NOT NULL DEFAULT 0`
- `failed_files` `INTEGER NOT NULL DEFAULT 0`
- `total_bytes_to_upload` `INTEGER NOT NULL DEFAULT 0`
- `bytes_uploaded` `INTEGER NOT NULL DEFAULT 0`
- `started_at` `TEXT NOT NULL`
- `finished_at` `TEXT NULL`
- `error_summary` `TEXT NULL`

### 2.7. `backup_items` *(Bảng bắt buộc)*
Hàng đợi bền vững cấp từng tệp trong một `backup_job`, cho phép pause/resume và crash recovery chính xác.
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `backup_job_id` `INTEGER NOT NULL REFERENCES backup_jobs(id) ON DELETE CASCADE`
- `file_id` `INTEGER NOT NULL REFERENCES files(id) ON DELETE RESTRICT`
- `source_path` `TEXT NOT NULL`
- `file_size_bytes` `INTEGER NOT NULL`
- `source_last_write_time` `TEXT NOT NULL`
- `computed_sha256` `TEXT NULL`
- `action` `TEXT NOT NULL` (`PENDING_DECISION | UPLOAD | SKIP_UNCHANGED | SKIP_TOO_LARGE`)
- `status` `TEXT NOT NULL` (`PENDING | HASHING | QUEUED | UPLOADING | UPLOADED | SKIPPED | FAILED | CANCELLED`)
- `file_version_id` `INTEGER NULL REFERENCES file_versions(id)`
- `retry_count` `INTEGER NOT NULL DEFAULT 0`
- `next_retry_at` `TEXT NULL`
- `error_code` `TEXT NULL`
- `error_message` `TEXT NULL`
- `updated_at` `TEXT NOT NULL`

### 2.8. `restore_jobs` & `restore_items` *(Bảng mở rộng đề xuất)*
Theo dõi và hỗ trợ khôi phục an toàn (1 file hoặc toàn bộ thư mục) kèm ghi nhận xung đột file và xác minh SHA-256.
- `restore_jobs`: `id`, `target_directory`, `conflict_policy` (`ASK | OVERWRITE | RENAME | SKIP`), `status`, `total_items`, `completed_items`, `failed_items`, `started_at`, `finished_at`.
- `restore_items`: `id`, `restore_job_id`, `file_version_id`, `target_path`, `status` (`PENDING | WAITING_CONFLICT_DECISION | DOWNLOADING | VERIFYING | COMPLETED | SKIPPED | FAILED_HASH_MISMATCH | FAILED`), `verified_sha256`, `error_message`, `updated_at`.

### 2.9. `settings` *(Bảng bắt buộc)*
Lưu các cấu hình không nhạy cảm của ứng dụng. *(Tuyệt đối KHÔNG lưu Bot Token, API Hash vào bảng này).*
- `key` `TEXT PRIMARY KEY`
- `value` `TEXT NOT NULL`
- `value_type` `TEXT NOT NULL` (`STRING | INTEGER | BOOLEAN | JSON`)
- `updated_at` `TEXT NOT NULL`

Các key mặc định dự kiến: `ui.theme` (`system|light|dark`), `app.minimizeToTray`, `app.startWithWindows`, `backup.scheduleEnabled`, `backup.scheduleCron`, `telegram.maxConcurrentUploads` (`1`), `telegram.rateLimitPerMinute` (`15`), `restore.tempDir`.

### 2.10. `operation_logs` *(Bảng bắt buộc)*
Nhật ký hoạt động phục vụ trang Logs trong UI (đã qua bộ lọc che bí mật).
- `id` `INTEGER PRIMARY KEY AUTOINCREMENT`
- `level` `TEXT NOT NULL` (`INFO | WARN | ERROR`)
- `module` `TEXT NOT NULL` (`SCANNER | VERSIONING | QUEUE | TELEGRAM | RESTORE | SECURITY | SYSTEM`)
- `job_type` `TEXT NULL` (`BACKUP | RESTORE`)
- `job_id` `INTEGER NULL`
- `message` `TEXT NOT NULL`
- `details_json` `TEXT NULL`
- `created_at` `TEXT NOT NULL`

## 3. Chỉ mục (Indexes) quan trọng
```sql
CREATE INDEX idx_files_watch_root ON files(watch_root_id);
CREATE INDEX idx_file_versions_file_id ON file_versions(file_id, version_number DESC);
CREATE INDEX idx_file_versions_sha256 ON file_versions(sha256);
CREATE INDEX idx_backup_items_job_status ON backup_items(backup_job_id, status);
CREATE INDEX idx_backup_items_retry ON backup_items(status, next_retry_at);
CREATE INDEX idx_tg_refs_version ON telegram_message_references(file_version_id);
CREATE INDEX idx_logs_created_level ON operation_logs(created_at DESC, level);
```
