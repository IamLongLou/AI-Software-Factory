# Kế hoạch Kiểm thử (`tests/`)

Thư mục này chứa bộ kịch bản kiểm thử tích hợp liên tầng (Electron ↔ Java IPC) và kiểm thử End-to-End (E2E) ở **Giai đoạn 3–6**, bổ sung cho bộ unit test JUnit 5 nằm tại `backend/java/src/test/java/`.

## Các nhóm kịch bản kiểm thử dự kiến
1. **IPC Contract Tests:** Kiểm tra framing NDJSON `stdin/stdout`, timeout, error codes và shutdown sạch sẽ.
2. **Backup & Versioning E2E:** Sao lưu lần đầu, bỏ qua file không đổi, tạo version mới khi đổi nội dung, nhiều version cùng ngày.
3. **Crash Recovery Tests:** Ngắt đột ngột tiến trình Java khi đang upload và kiểm tra khả năng phục hồi hàng đợi từ SQLite.
4. **Restore Integrity Tests:** Kiểm tra đối chiếu SHA-256 trước khi commit và hộp thoại xác nhận ghi đè.
5. **Security & Redaction Tests:** Xác nhận không có Bot Token hay API Hash lọt ra `operation_logs`, `stderr` hoặc file DB plaintext.
