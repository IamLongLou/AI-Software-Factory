# CURRENT_STATUS.md — Trạng thái hiện tại của dự án

- **Cập nhật lần cuối:** 2026-11-29
- **Giai đoạn hiện tại:** Hoàn thành **Bước 1 (Phân tích & Chốt Kiến trúc)** và **Bước 2 (Tạo cấu trúc & Bộ nhớ Dự án)**.
- **Trạng thái chung:** Sẵn sàng chờ người dùng phê duyệt kiến trúc và các quyết định kỹ thuật để bước vào **Giai đoạn 1 (Technical Spike)**.

## 1. Những gì đã hoàn thành
- [x] Phân tích yêu cầu sản phẩm và phân tách domain/module (`docs/development/module-structure.md`).
- [x] Thiết kế kiến trúc 3 tầng: React Renderer ↔ Electron Main/Preload ↔ Java 21 Backend (`ARCHITECTURE.md`, `docs/architecture/system-architecture.mmd`).
- [x] Thiết kế giao thức JSON-RPC 2.0 trên `stdin/stdout` (`docs/architecture/ipc-json-rpc.md`, `docs/architecture/electron-java-ipc.mmd`).
- [x] Thiết kế cơ sở dữ liệu SQLite (WAL mode) và ERD (`docs/database/sqlite-schema.md`, `docs/database/database-erd.mmd`).
- [x] Thiết kế luồng sao lưu, khôi phục, queue, retry, FloodWait và crash recovery (`docs/architecture/backup-flow.mmd`, `docs/architecture/restore-flow.mmd`).
- [x] Phân tích & đánh giá thư viện MTProto Java (`docs/architecture/mtproto-evaluation.md`).
- [x] Thiết kế bảo vệ thông tin xác thực trên Windows & quản trị rủi ro (`docs/architecture/risks-and-security.md`).
- [x] Lập 6 Architecture Decision Records (`docs/decisions/ADR-001..006`) và `TECHNICAL_DECISIONS.md`.
- [x] Lập lộ trình phát triển 6 giai đoạn (`ROADMAP.md`).
- [x] Khởi tạo cây thư mục chuẩn và toàn bộ bộ nhớ dự án + `.gitignore`.

## 2. Những gì CHƯA thực hiện (theo giới hạn phạm vi Bước 1 & 2)
- [ ] Chưa khởi tạo `pom.xml` hay viết mã nguồn Java Backend hoàn chỉnh.
- [ ] Chưa viết mã nguồn Electron Main/Preload hoặc giao diện 8 trang React.
- [ ] Chưa chạy kiểm thử biên dịch Java/TDLight trên Windows x64 thực tế.
- [ ] Chưa thực hiện kết nối hay upload Telegram thật.

## 3. Các vấn đề chưa thể xác minh (Open Unverified Items)
1. **TDLight Java + Java 21 trên Windows x64:** Chưa kiểm chứng thực tế việc nạp native DLL (`tdjni.dll`), yêu cầu Visual C++ Redistributable, và tốc độ upload file > 50 MB bằng Bot Token.
2. **Giới hạn file > 2 GB:** Telegram Bot MTProto giới hạn tệp đơn lẻ tối đa 2,000 MB (2 GB). Cần người dùng phê duyệt chính sách cho file vượt quá 2 GB (từ chối kèm cảnh báo ở v1 hay chia nhỏ kèm manifest ở v2).
3. **Cách đóng gói JRE + Electron Builder trên Windows:** Cần kiểm chứng kích thước gói cài đặt với `jlink` và hành vi Windows SmartScreen/Defender khi chưa ký số Code Signing.
4. **Cơ chế lưu secret ưu tiên:** Đề xuất Windows Credential Manager (`CredWriteW`) kết hợp fallback DPAPI (`CryptProtectData`); cần kiểm chứng thư viện JNA trên phiên bản Java 21 mục tiêu.
