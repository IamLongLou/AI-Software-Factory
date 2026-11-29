# TEST_REPORT.md — Báo cáo & Theo dõi Kiểm thử

Tài liệu này theo dõi mọi kết quả kiểm thử (JUnit 5, Technical Spike, Integration, Security Audit và E2E) qua từng giai đoạn.

## 1. Tổng hợp trạng thái hiện tại
- **Giai đoạn hiện tại:** Bước 1 & Bước 2 (Kiến trúc & Tài liệu).
- **Tổng số test tự động đã chạy:** `0` (chưa đến giai đoạn viết mã thực thi).
- **Trạng thái kiểm chứng tài liệu Bước 1 & 2:** Đã đối chiếu cấu trúc thư mục, tính nhất quán giữa kiến trúc, sơ đồ Mermaid, schema SQLite, đặc tả JSON-RPC và các ADR.

## 2. Ma trận kiểm chứng kỹ thuật bắt buộc (Chưa thực thi — Sẽ chạy ở Giai đoạn 1+)

| ID | Hạng mục kiểm chứng | Giai đoạn | Công cụ / Môi trường | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| **SPK-01** | TDLight Java load native DLL trên Java 21 + Windows x64 | Giai đoạn 1 | Maven, Java 21, Windows 10/11 | **CHƯA KIỂM THỬ** | Bắt buộc trước khi chốt vĩnh viễn ADR-004 |
| **SPK-02** | Bot Auth + Upload file > 50 MB + Download & SHA-256 match | Giai đoạn 1 | TDLight Java + Test Bot/Group | **CHƯA KIỂM THỬ** | Xác minh vượt giới hạn 50 MB của HTTP Bot API |
| **SPK-03** | Windows DPAPI / Credential Manager qua Java JNA | Giai đoạn 1 | JNA `jna-platform`, Java 21 | **CHƯA KIỂM THỬ** | Xác minh không yêu cầu quyền Admin |
| **SPK-04** | Electron spawn/shutdown Java JSON-RPC qua `stdin/stdout` | Giai đoạn 1 | Electron + Node + Java 21 | **CHƯA KIỂM THỬ** | Kiểm tra không treo buffer & không zombie process |
| **UT-01** | File Scanner + Exclusion Rules + Long Paths (`> 260` chars) | Giai đoạn 2 | JUnit 5 | **CHƯA TRIỂN KHAI** | Không phụ thuộc Telegram |
| **UT-02** | SHA-256 streaming & Immutable Versioning theo `LastWriteTime` | Giai đoạn 2 | JUnit 5 | **CHƯA TRIỂN KHAI** | Test nhiều version cùng ngày |
| **IT-01** | Crash Recovery khi kill tiến trình Java giữa lúc upload | Giai đoạn 3 | JUnit 5 + SQLite | **CHƯA TRIỂN KHAI** | Kiểm tra Atomic Commit |
| **IT-02** | FloodWait simulation & Rate Limiter | Giai đoạn 3 | JUnit 5 + Mock MTProto | **CHƯA TRIỂN KHAI** | Kiểm tra backoff & đếm ngược |
| **IT-03** | Restore toàn vẹn SHA-256 & bảo vệ chống ghi đè ngoài ý muốn | Giai đoạn 3 | JUnit 5 | **CHƯA TRIỂN KHAI** | Test cả mismatch hash và file conflict |
| **SEC-01** | Audit log redaction (không rò rỉ Bot Token / API Hash) | Giai đoạn 2–6 | Automated Scanner / Tests | **CHƯA TRIỂN KHAI** | Kiểm tra cả `operation_logs` và `stderr` |
