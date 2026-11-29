# TECHNICAL_DECISIONS.md — Tổng hợp quyết định kỹ thuật (ADRs)

Tài liệu này tóm tắt các quyết định kiến trúc đã được đề xuất ở Bước 1. Chi tiết từng ADR nằm trong `docs/decisions/`.

| Mã ADR | Quyết định | Trạng thái | Cần user duyệt? | Tài liệu chi tiết |
|---|---|---|---|---|
| **ADR-001** | Kiến trúc 3 tầng tách biệt: React Renderer — Electron Shell — Java 21 Core Backend | **Đề xuất (Proposed)** | Có | `docs/decisions/ADR-001-three-tier-architecture.md` |
| **ADR-002** | Giao tiếp Electron ↔ Java bằng JSON-RPC 2.0 (NDJSON) trên `stdin`/`stdout` | **Đề xuất (Proposed)** | Có | `docs/decisions/ADR-002-json-rpc-stdin-stdout.md` |
| **ADR-003** | Dùng SQLite (WAL mode, `busy_timeout=5000`) làm DB cục bộ cho metadata, versioning & queue | **Đề xuất (Proposed)** | Có | `docs/decisions/ADR-003-sqlite-wal-persistence.md` |
| **ADR-004** | Chọn **TDLight Java** làm ứng viên MTProto ưu tiên cho Bot Auth (chờ Spike xác minh) | **Chờ Spike (Pending Verification)** | Có | `docs/decisions/ADR-004-tdlight-java-mtproto.md` |
| **ADR-005** | Bảo vệ thông tin xác thực bằng Windows Credential Manager / DPAPI qua JNA | **Đề xuất (Proposed)** | Có | `docs/decisions/ADR-005-windows-credential-protection.md` |
| **ADR-006** | Versioning bất biến theo SHA-256 & `LastWriteTime` (không ghi đè, không tự xóa) | **Đề xuất (Proposed)** | Có | `docs/decisions/ADR-006-sha256-immutable-versioning.md` |

## Các lựa chọn thiết kế cần người dùng xác nhận trước Bước 3
1. **Chính sách đối với tệp > 2 GB:** Telegram Bot qua MTProto giới hạn kích thước tệp tối đa 2,000 MB (2 GB).
   - *Phương án A (Khuyến nghị cho v1):* Đánh dấu `SKIPPED_TOO_LARGE` kèm cảnh báo rõ trên UI/History, giữ hệ thống đơn giản và khôi phục trực tiếp từng tệp.
   - *Phương án B (Mở rộng v2):* Chia nhỏ (chunking) file > 2 GB thành nhiều part < 2 GB kèm manifest JSON lưu trong DB/Telegram.
2. **Quy ước hậu tố phiên bản cùng ngày:** Đề xuất format nhãn phiên bản `YYYY-MM-DD` cho bản đầu tiên trong ngày (theo `LastWriteTime`), và `YYYY-MM-DD_v2`, `YYYY-MM-DD_v3` cho các phiên bản tiếp theo trong cùng ngày (theo múi giờ địa phương hoặc UTC chuẩn hóa).
3. **Cơ chế lưu bí mật mặc định:** Đề xuất **Windows Credential Manager** (qua JNA `Advapi32`) là phương án chính, fallback sang tệp mã hóa **Windows DPAPI** (`CryptProtectData`) nếu Credential Manager bị giới hạn bởi policy máy.
4. **Quyền xác nhận Spike TDLight Java:** Xác nhận thực hiện Bước 3 (Technical Spike) để kiểm chứng TDLight Java + Java 21 + Windows x64 trước khi code toàn bộ Backend.
