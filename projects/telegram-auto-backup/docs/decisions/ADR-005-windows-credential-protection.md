# ADR-005: Bảo vệ Thông tin Xác thực trên Windows bằng WinCred / DPAPI

- **Trạng thái:** Proposed (Chờ người dùng phê duyệt)
- **Ngày:** 2026-11-29 (Cập nhật hiệu chỉnh QA-05)

## Bối cảnh
Ứng dụng phải lưu `Bot Token`, `API ID`, `API Hash`, và `Group Chat ID` trên máy người dùng Windows phổ thông một cách an toàn, **không yêu cầu quyền Administrator**, không lưu plaintext trong SQLite/file cấu hình và không làm rò rỉ ra log hay Git.

## Quyết định
1. Java Backend sử dụng **Windows Credential Manager (`CredWriteW`/`CredReadW` qua JNA `jna-platform`)** dưới quyền Standard User (`CurrentUser`), kèm fallback sang tệp mã hóa **Windows DPAPI (`CryptProtectData`)** nếu Credential Manager bị giới hạn bởi policy máy hoặc vượt giới hạn blob.
2. Áp dụng Log Redaction ở cả Java và Electron, kết hợp **quy trình kiểm tra `git diff --cached` trước khi commit/push** (vì `.gitignore` không bảo vệ tuyệt đối nếu thao tác nhầm).

## Hệ quả
- **Tích cực:** Hoạt động dưới tài khoản Windows chuẩn (không cần Admin/UAC), không bắt người dùng nhớ thêm master password.
- **Đánh đổi:** Gắn với nền tảng Windows và cần kiểm chứng thực tế trên Windows 10/11 trong Spike Giai đoạn 1.
