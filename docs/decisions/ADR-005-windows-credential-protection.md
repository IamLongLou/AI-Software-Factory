# ADR-005: Bảo vệ Thông tin Xác thực trên Windows bằng WinCred / DPAPI

- **Trạng thái:** Proposed (Chờ người dùng phê duyệt)
- **Ngày:** 2026-11-29

## Bối cảnh
Ứng dụng phải lưu `Bot Token`, `API ID`, `API Hash`, và `Group Chat ID` trên máy người dùng Windows một cách an toàn, không lưu plaintext trong SQLite/file cấu hình và không làm rò rỉ ra log hay Git.

## Quyết định
Java Backend sử dụng **Windows Credential Manager (`CredWriteW`/`CredReadW` qua JNA `jna-platform`)** làm nơi lưu trữ chính cho từng khóa bí mật dưới scope người dùng Windows hiện tại, kèm cơ chế fallback sang tệp mã hóa **Windows DPAPI (`CryptProtectData`)** nếu Credential Manager bị giới hạn bởi Group Policy. Kết hợp bộ lọc Log Redaction ở cả Java và Electron.

## Hệ quả
- **Tích cực:** Sử dụng chuẩn bảo mật gốc của Windows, không cần người dùng nhập master password mỗi lần mở máy, tương thích tốt với Windows Security.
- **Đánh đổi:** Gắn chặt với hệ điều hành Windows (phù hợp với mục tiêu Windows Desktop Edition) và phụ thuộc thư viện `jna-platform`.
