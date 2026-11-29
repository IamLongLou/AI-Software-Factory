# TECHNICAL_DECISIONS.md — Tổng hợp quyết định kỹ thuật (ADRs)

Tài liệu này tóm tắt các quyết định kiến trúc đã hiệu chỉnh theo `QA_CORRECTIONS.md`. Chi tiết từng ADR nằm trong `docs/decisions/`.

| Mã ADR | Quyết định | Trạng thái | Cần user duyệt? | Tài liệu chi tiết |
|---|---|---|---|---|
| **ADR-001** | Kiến trúc 3 tầng tách biệt: React Renderer (`apps/desktop/renderer`) — Electron Shell — Java 21 Core | **Proposed** | Có | `docs/decisions/ADR-001-three-tier-architecture.md` |
| **ADR-002** | Giao tiếp Electron ↔ Java bằng JSON-RPC 2.0 (NDJSON) trên `stdin`/`stdout` | **Proposed** | Có | `docs/decisions/ADR-002-json-rpc-stdin-stdout.md` |
| **ADR-003** | Dùng SQLite (WAL) cục bộ + cơ chế Crash Reconciliation (`correlation_id`, `UPLOAD_UNCONFIRMED`) vì không có atomic transaction xuyên Telegram + SQLite | **Proposed (Đã hiệu chỉnh)** | Có | `docs/decisions/ADR-003-sqlite-wal-persistence.md` |
| **ADR-004** | Chọn **TDLight Java** làm ứng viên MTProto #1; chưa khóa version/native classifier và **chưa coi 2 GB là giới hạn đã xác minh** trước Spike | **Pending Verification** | Có | `docs/decisions/ADR-004-tdlight-java-mtproto.md` |
| **ADR-005** | Bảo vệ thông tin xác thực qua WinCred / DPAPI (JNA, không cần quyền Admin) + quy trình kiểm tra commit/push | **Proposed (Đã hiệu chỉnh)** | Có | `docs/decisions/ADR-005-windows-credential-protection.md` |
| **ADR-006** | Versioning bất biến theo SHA-256 & `LastWriteTime` (không ghi đè, không tự xóa) | **Proposed** | Có | `docs/decisions/ADR-006-sha256-immutable-versioning.md` |

## Quyết định bổ sung về Workspace & Dependencies (Hiệu chỉnh QA-03, QA-04)
- **Single Source of Truth cho UI:** Mã nguồn UI thật đặt duy nhất tại `apps/desktop/renderer/src/`. Không nhân đôi mã ở `/src/` gốc (AI Studio template).
- **Không dùng dependency AI Studio trong Desktop App:** `@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL` bị loại khỏi `apps/desktop/` khi đóng gói. Người dùng cuối không cần Gemini API Key.

## Các lựa chọn thiết kế cần người dùng phê duyệt trước khi chạy Spike / Giai đoạn 2
1. **Phê duyệt toàn bộ kiến trúc hiệu chỉnh (`QA_CORRECTIONS.md`, `ADR-001..006`) và kế hoạch Spike (`docs/development/technical-spike-plan.md`).**
2. **Chính sách đối với tệp vượt ngưỡng tối đa đã xác minh của MTProto Bot** (sau khi Spike đo được ngưỡng thực tế):
   - *Phương án A (Khuyến nghị v1):* Đánh dấu `SKIPPED_TOO_LARGE` kèm cảnh báo rõ trên UI/History.
   - *Phương án B (Mở rộng v2):* Chia nhỏ (chunking) thành nhiều part kèm manifest.
3. **Quy ước hậu tố phiên bản cùng ngày:** `YYYY-MM-DD` cho bản đầu tiên trong ngày (theo `LastWriteTime`), và `YYYY-MM-DD_v2`, `YYYY-MM-DD_v3` cho các bản tiếp theo trong cùng ngày.
