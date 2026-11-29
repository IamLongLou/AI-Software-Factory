# NEXT_TASK.md — Nhiệm vụ tiếp theo

## Trạng thái cổng chuyển bước (Gate)
**ĐANG CHỜ NGƯỜI DÙNG DUYỆT** báo cáo `QA_CORRECTIONS.md`, kiến trúc đã hiệu chỉnh và kế hoạch Technical Spike (`docs/development/technical-spike-plan.md`).

## Nhiệm vụ tiếp theo ngay sau khi được duyệt: Thực thi Giai đoạn 1 (Technical Spike trên Windows x64)
1. **Phần A — Java 21 + Maven & TDLight Research:**
   - Xác minh `backend/java/pom.xml` chạy `mvn test` với Java 21, JUnit 5, SQLite JDBC, Jackson, JNA.
   - Xác định tọa độ Maven chính thức và artifact native Windows x64 của TDLight Java (không khóa trước khi xác minh).
2. **Phần B — TDLight Java POC (Không đưa token thật vào chat hay source code):**
   - Nạp cấu hình test cục bộ trên máy Windows (env var / credential test).
   - Chạy POC Bot Authentication, upload/download file `> 50 MB`, **đo đạc giới hạn kích thước thực tế**, kiểm tra `SHA-256`, kiểm tra `getChatHistory` cho Reconciliation.
3. **Phần C — Electron ↔ Java JSON-RPC POC:**
   - Spawn Java với `--ipc=stdio`, test `system.ready`, `system.ping`, request timeout, `system.shutdown` và `stdin` EOF cleanup.
4. **Phần D — Windows Security POC:**
   - Test `WinCred` (`Advapi32`) và `DPAPI` (`Crypt32Util`) bằng JNA dưới tài khoản Standard User (không cần Administrator).
5. **Cập nhật kết quả vào `TEST_REPORT.md`, `ADR-004`, `ADR-005` và `CURRENT_STATUS.md`.**
