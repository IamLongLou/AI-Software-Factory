# Kế hoạch kiểm thử (\`tests/\`)

Thư mục này chứa các kịch bản kiểm thử tích hợp liên tầng (Electron ↔ Java IPC) và kiểm thử End-to-End (E2E) trong Giai đoạn 3–6, bổ sung cho bộ unit test JUnit 5 tại \`backend/java/src/test/java/\`.

## Các nhóm kịch bản kiểm thử dự kiến

1. **IPC Contract Tests:** kiểm tra framing NDJSON trên \`stdin\`/\`stdout\`, timeout, error code và shutdown sạch sẽ.
2. **Backup & Versioning E2E:** sao lưu lần đầu, bỏ qua tệp không đổi, tạo version mới khi nội dung thay đổi và xử lý nhiều version trong cùng ngày.
3. **Crash Recovery Tests:** ngắt đột ngột tiến trình Java khi đang upload và kiểm tra khả năng khôi phục hàng đợi từ SQLite.
4. **Restore Integrity Tests:** kiểm tra đối chiếu SHA-256 trước khi commit và hộp thoại xác nhận ghi đè.
5. **Security & Redaction Tests:** xác nhận Bot Token hoặc API Hash không xuất hiện trong \`operation_logs\`, \`stderr\` hoặc tệp DB plaintext.
