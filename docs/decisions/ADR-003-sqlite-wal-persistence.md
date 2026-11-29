# ADR-003: Dùng SQLite (WAL Mode) làm Cơ sở Dữ liệu Cục bộ

- **Trạng thái:** Proposed (Chờ người dùng phê duyệt)
- **Ngày:** 2026-11-29

## Bối cảnh
Ứng dụng desktop chạy cục bộ trên Windows, cần lưu danh mục file, lịch sử phiên bản SHA-256, tham chiếu message Telegram, hàng đợi upload bền vững và nhật ký hoạt động, đồng thời chịu được tình huống tắt đột ngột.

## Quyết định
Sử dụng **SQLite** kết nối từ Java 21 (qua `sqlite-jdbc`) với cấu hình bắt buộc:
- `PRAGMA journal_mode = WAL;`
- `PRAGMA synchronous = NORMAL;`
- `PRAGMA foreign_keys = ON;`
- `PRAGMA busy_timeout = 5000;`

## Hệ quả
- **Tích cực:** Không cần cài đặt DBMS ngoài, sao lưu DB dễ dàng, giao dịch ACID đảm bảo `telegram_message_references` + `file_versions` + `backup_items` được commit nguyên tử sau khi upload thành công, và hỗ trợ đọc đồng thời trong khi đang upload.
- **Đánh đổi:** Chỉ tiến trình Java Backend được quyền mở ghi file SQLite; Electron/React không đọc trực tiếp file `.db`.
