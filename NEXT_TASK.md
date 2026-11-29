# NEXT_TASK.md — Nhiệm vụ tiếp theo

## Trạng thái cổng chuyển bước (Gate)
**ĐANG CHỜ PHÊ DUYỆT CỦA NGƯỜI DÙNG** đối với kết quả **Bước 1 (Kiến trúc)** và **Bước 2 (Cấu trúc & Bộ nhớ Dự án)**.

## Nhiệm vụ tiếp theo ngay sau khi được duyệt: Giai đoạn 1 (Technical Spike)
1. **Khởi tạo Maven project tối thiểu** tại `backend/java/pom.xml` (Java 21, JUnit 5, SQLite JDBC, Jackson, JNA, TDLight Java BOM/artifacts).
2. **Thực hiện Spike 1 — TDLight Java Verification trên Windows x64 + Java 21:**
   - Kiểm tra nạp native libraries trên Windows.
   - Thử nghiệm Bot Authentication (`Bot Token`, `API ID`, `API Hash`) và gửi tin nhắn/tệp mẫu (> 50 MB) vào `Group Chat ID` test.
   - Thử nghiệm tải lại tệp đó và đối chiếu `SHA-256`.
   - Ghi nhận kết quả vào `TEST_REPORT.md` và cập nhật trạng thái `ADR-004`.
3. **Thực hiện Spike 2 — Windows Credential Protection POC:**
   - Kiểm chứng lưu/đọc/xóa secrets qua Windows Credential Manager và/hoặc DPAPI bằng Java JNA.
4. **Thực hiện Spike 3 — Electron ↔ Java JSON-RPC Bridge POC:**
   - Tạo tối thiểu `Electron Main` spawn `java -jar` với `--ipc=stdio`, nhận sự kiện `system.ready`, gửi `system.ping` và `system.shutdown`.
5. **Cập nhật bộ nhớ dự án:** Cập nhật `CURRENT_STATUS.md`, `TECHNICAL_DECISIONS.md`, `TEST_REPORT.md` và `NEXT_TASK.md` sau khi Spike kết thúc.
