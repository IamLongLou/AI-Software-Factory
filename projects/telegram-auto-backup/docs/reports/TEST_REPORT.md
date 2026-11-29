# TEST_REPORT.md — Báo cáo & Theo dõi Kiểm thử

Tài liệu này theo dõi mọi kết quả kiểm thử (Technical Spike, JUnit 5, Integration, Security Audit và E2E) qua từng giai đoạn.

## 1. Tổng hợp trạng thái hiện tại
- **Giai đoạn hiện tại:** Hoàn tất Bước 1, Bước 2, Hiệu chỉnh QA (`docs/reports/QA_CORRECTIONS.md`) và Chuẩn bị kế hoạch Spike (`docs/development/technical-spike-plan.md`).
- **Tổng số test tự động đã chạy trên Windows x64:** `0` (chưa thực thi Spike trên Windows thực tế; không tuyên bố TDLight chạy thành công trên Windows khi chưa test).

## 2. Ma trận kiểm chứng kỹ thuật bắt buộc (Chưa thực thi — Thực hiện ở Giai đoạn 1+)

| ID | Hạng mục kiểm chứng | Giai đoạn | Công cụ / Môi trường | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| **SPK-01** | `mvn test` trên Java 21 (Windows x64) + xác minh tọa độ & native DLL của TDLight Java | Giai đoạn 1 (A) | Maven, JDK 21, Windows x64 | **CHƯA KIỂM THỬ** | Chưa khóa version/classifier TDLight |
| **SPK-02** | Bot Auth + Upload/Download file `> 50 MB` + Verify `SHA-256` 100% + Shutdown không crash JNI | Giai đoạn 1 (B) | TDLight Java + Bot/Group test cục bộ | **CHƯA KIỂM THỬ** | Secrets chỉ nạp cục bộ, không lưu repo |
| **SPK-03** | **Đo giới hạn kích thước tệp thực tế của TDLight Bot MTProto** (`50 MB`, `500 MB`, gần `2 GB`) | Giai đoạn 1 (B) | TDLight Java + Windows x64 | **CHƯA KIỂM THỬ** | Bắt buộc để chốt ngưỡng v1 (không mặc định 2 GB) |
| **SPK-04** | Kiểm chứng quyền `getChatHistory` của Bot trong Group cho **Crash Reconciliation** | Giai đoạn 1 (B) | TDLight Java + Test Group | **CHƯA KIỂM THỬ** | Xác định ảnh hưởng Privacy Mode |
| **SPK-05** | Electron spawn/shutdown Java JSON-RPC qua `stdin/stdout` (`system.ready`, `system.ping`, `system.shutdown`, timeout, EOF) | Giai đoạn 1 (C) | Electron + Node + Java 21 | **CHƯA KIỂM THỬ** | Kiểm tra không rò rỉ orphan process |
| **SPK-06** | Windows Credential Manager & DPAPI qua JNA dưới quyền **Standard User** (không Admin) | Giai đoạn 1 (D) | `jna-platform`, Java 21, Windows | **CHƯA KIỂM THỬ** | Kiểm tra cả giới hạn blob size |
| **UT-01** | File Scanner + Exclusion Rules + Long Paths (`> 260` chars) | Giai đoạn 2 | JUnit 5 | **CHƯA TRIỂN KHAI** | Không phụ thuộc Telegram |
| **UT-02** | SHA-256 streaming & Immutable Versioning theo `LastWriteTime` | Giai đoạn 2 | JUnit 5 | **CHƯA TRIỂN KHAI** | Test nhiều version cùng ngày |
| **IT-01** | Crash Reconciliation: giả lập tắt máy sau upload xong trước SQLite commit (khớp `correlation_id`, không upload trùng) | Giai đoạn 3 | JUnit 5 + SQLite | **CHƯA TRIỂN KHAI** | Test cả trường hợp tìm thấy và không tìm thấy trên Telegram |
| **IT-02** | FloodWait simulation & Rate Limiter | Giai đoạn 3 | JUnit 5 + Mock MTProto | **CHƯA TRIỂN KHAI** | Kiểm tra backoff & đếm ngược |
| **IT-03** | Restore toàn vẹn SHA-256 & bảo vệ chống ghi đè ngoài ý muốn | Giai đoạn 3 | JUnit 5 | **CHƯA TRIỂN KHAI** | Test mismatch hash & file conflict |
| **SEC-01** | Log Redaction + Pre-commit Secret Audit | Giai đoạn 2–6 | Automated Tests / Git diff check | **CHƯA TRIỂN KHAI** | Kiểm tra `operation_logs` và `stderr` |
