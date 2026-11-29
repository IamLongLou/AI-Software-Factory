# ROADMAP.md — Lộ trình phát triển & Tiêu chí nghiệm thu

Lộ trình chia thành 6 giai đoạn tuần tự, mỗi giai đoạn đều có tiêu chí nghiệm thu định lượng trước khi chuyển bước.

## Giai đoạn 0 (Bước 1 & 2): Phân tích, Kiến trúc & Bộ nhớ Dự án — **ĐÃ HOÀN THÀNH**
- **Phạm vi:** Chốt kiến trúc 3 tầng, thiết kế SQLite, giao thức JSON-RPC stdin/stdout, đánh giá MTProto, ADR, tạo cây thư mục và bộ tài liệu dự án.
- **Tiêu chí nghiệm thu:**
  - Có đầy đủ tài liệu kiến trúc, ERD, sơ đồ Mermaid, ADR và phân chia module.
  - Cây thư mục phân tách rõ `apps/desktop/electron`, `apps/desktop/renderer`, `backend/java`, `docs`, `scripts`, `tests`.
  - `.gitignore` chặn tuyệt đối secrets, DB cục bộ, TDLib sessions và build artifacts.

## Giai đoạn 1 (Bước 3): Technical Spike & Kiểm chứng nền tảng
- **Phạm vi:**
  - Khởi tạo dự án Maven Java 21 tối thiểu để kiểm thử **TDLight Java** trên Windows x64 + Java 21.
  - Kiểm thử Bot Authentication (Bot Token, API ID, API Hash, Group Chat ID) và upload/download thử file mẫu (bao gồm file lớn > 50 MB).
  - Kiểm chứng JNA với Windows Credential Manager / DPAPI.
  - POC cầu nối Electron ↔ Java JSON-RPC 2.0 `stdin/stdout` (`system.ready`, `system.ping`, `system.shutdown`).
- **Tiêu chí nghiệm thu:**
  - Java 21 chạy ổn định TDLight Java (hoặc có quyết định chuyển phương án dự phòng nếu lỗi JNI).
  - Upload và download thành công file > 50 MB qua Bot MTProto, kiểm khớp SHA-256.
  - Electron spawn và tắt Java process sạch sẽ, không rò rỉ tiến trình zombie.

## Giai đoạn 2 (Bước 4): Java Core Engine (Storage, Scanner, Versioning, Security)
- **Phạm vi:**
  - Triển khai SQLite schema & migration runner (WAL mode).
  - Triển khai `WatchRoot`, `ExclusionRule`, `FileScanner` (hỗ trợ đường dẫn dài Windows, mọi ổ đĩa).
  - Triển khai `Sha256Service` streaming & `VersioningService` (dựa trên `LastWriteTime` + hậu tố cùng ngày).
  - Triển khai `CredentialService` (DPAPI/WinCred) và `LogRedactor`.
  - Viết bộ unit test JUnit 5 cho toàn bộ logic cốt lõi.
- **Tiêu chí nghiệm thu:**
  - 100% unit test JUnit 5 đạt chuẩn cho: deduplication, versioning cùng ngày/khác ngày, exclusion rules, crash-state normalization, secret redaction.
  - Không thay đổi hoặc xóa tệp gốc trong thư mục nguồn.

## Giai đoạn 3 (Bước 5): Backup Queue, FloodWait & Restore Engine
- **Phạm vi:**
  - Triển khai `BackupOrchestrator`, `UploadQueue`, `RateLimiter`, `RetryPolicy`, xử lý `FloodWait`.
  - Đảm bảo Atomic DB Commit sau khi Telegram trả `message_id`/`file_id`.
  - Triển khai `RestoreService` (1 file hoặc cả thư mục, ghi `.tmp`, verify SHA-256, prompt xác nhận trước khi ghi đè).
  - Triển khai `SchedulerService` cho sao lưu tự động định kỳ.
  - Bổ sung JSON-RPC endpoints đầy đủ cho mọi nghiệp vụ.
- **Tiêu chí nghiệm thu:**
  - Tắt đột ngột tiến trình Java giữa lúc upload -> khởi động lại phục hồi đúng trạng thái và tiếp tục các file còn lại.
  - Giả lập `FloodWait` -> queue tự tạm dừng đúng thời gian và không crash.
  - Restore kiểm tra sai SHA-256 phải từ chối ghi đè file đích và báo lỗi rõ ràng.

## Giai đoạn 4 (Bước 6): Electron Desktop Shell & IPC Integration
- **Phạm vi:**
  - Xây dựng Electron Main & Preload bằng TypeScript (`contextIsolation: true`, `nodeIntegration: false`).
  - Triển khai Windows System Tray (menu nhanh: Mở ứng dụng, Chạy Backup ngay, Tạm dừng, Thoát hoàn toàn).
  - Triển khai Windows Notifications cho sự kiện hoàn tất backup, lỗi nghiêm trọng, FloodWait.
  - Triển khai Native Folder Picker & Save/Overwrite confirmation bridge.
- **Tiêu chí nghiệm thu:**
  - Đóng cửa sổ chính thu nhỏ xuống System Tray; thoát từ Tray sẽ shutdown tiến trình Java an toàn.
  - Toàn bộ RPC calls và streaming events chạy thông suốt qua Preload typed API.

## Giai đoạn 5 (Bước 7): React UI (8 Pages) & Trải nghiệm người dùng
- **Phạm vi:**
  - Xây dựng 8 màn hình bằng React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
  - Hỗ trợ Light Mode / Dark Mode, responsive trong cửa sổ desktop gọn gàng.
  - Tích hợp real-time progress bar ở Task Manager, chọn phiên bản ở Restore, kiểm tra kết nối ở Telegram Configuration.
- **Tiêu chí nghiệm thu:**
  - Đầy đủ 8 trang hoạt động với dữ liệu thật từ Java Backend qua Electron IPC.
  - Không hiển thị bí mật ở dạng plaintext mặc định; UX dễ hiểu với người dùng phổ thông.

## Giai đoạn 6 (Bước 8): Kiểm thử tích hợp, Đóng gói Windows & Phát hành nội bộ
- **Phạm vi:**
  - Tích hợp end-to-end toàn hệ thống trên Windows 10/11 sạch.
  - Đóng gói JRE tối giản bằng `jlink` và đóng gói installer bằng Electron Builder (NSIS/MSI).
  - Kiểm tra tương thích Windows Defender/Security (không chỉnh sửa/tắt antivirus) và hoàn tất `TEST_REPORT.md`.
- **Tiêu chí nghiệm thu:**
  - Bộ cài đặt chạy độc lập trên máy Windows chưa cài sẵn Java/Node.
  - Vượt qua toàn bộ test case trong `tests/` (backup, deduplication, versioning, restore, crash recovery).
