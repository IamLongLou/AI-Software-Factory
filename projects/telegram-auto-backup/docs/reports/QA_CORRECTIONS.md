> Historical QA record. File paths below describe the repository layout at the time of the review (2026-11-29); see the root MIGRATION_MAP.md for current locations.

# QA_CORRECTIONS.md — Báo cáo Tiếp nhận & Khắc phục Phát hiện Đánh giá Độc lập

Tài liệu này ghi nhận đầy đủ các phát hiện từ đánh giá độc lập đối với repository **Telegram Auto Backup – Desktop Edition**, phương án chỉnh sửa kiến trúc/tài liệu đã thực hiện và trạng thái hiện tại.

---

## Tổng hợp 6 Phát hiện & Khắc phục (Phần 1)

| Mã | Phát hiện đánh giá độc lập | Cách khắc phục đã thực hiện | Tài liệu đã cập nhật | Trạng thái |
|---|---|---|---|---|
| **QA-01** | Tuyên bố sai lệch rằng một SQLite Transaction có thể bảo đảm tính nguyên tử xuyên qua cả Telegram và SQLite. Chưa mô tả trường hợp upload Telegram thành công nhưng máy tắt trước khi SQLite commit. | Loại bỏ hoàn toàn mọi khẳng định "atomic xuyên Telegram + SQLite". Bổ sung mô hình **Best-Effort Two-Phase Reconciliation**: gắn `correlation_id` + trạng thái `UPLOADING` / `UPLOAD_UNCONFIRMED`; mô tả rõ kịch bản crash window (tệp có trên Telegram nhưng DB chưa ghi nhận) và quy trình đối soát `getChatHistory` khi khởi động lại để tránh upload trùng (kèm lưu ý giới hạn quyền đọc lịch sử của Bot trong Group). | `ARCHITECTURE.md`, `docs/architecture/backup-flow.mmd`, `docs/architecture/risks-and-security.md`, `docs/database/sqlite-schema.md`, `docs/database/database-erd.mmd`, `docs/decisions/ADR-003-sqlite-wal-persistence.md` | **Đã sửa** |
| **QA-02** | Coi 2 GB là giới hạn đã xác minh của TDLight Java với Bot Authentication. Chưa phân biệt rành mạch 3 cơ chế Telegram API/MTProto. | Phân tách rõ: (1) Telegram HTTP Bot API mặc định (50 MB upload / 20 MB download), (2) Bot API Local Server (theo tài liệu hỗ trợ tới 2,000 MB qua HTTP local), (3) TDLight Java MTProto Bot (mới chỉ là kỳ vọng lý thuyết theo TDLib, **chưa xác minh thực tế** trên Windows x64 + Java 21). Đưa kiểm thử ngưỡng > 50 MB / 500 MB / gần 2 GB vào ma trận Spike ở `TEST_REPORT.md`. | `docs/architecture/mtproto-evaluation.md`, `ARCHITECTURE.md`, `docs/architecture/backup-flow.mmd`, `docs/architecture/risks-and-security.md`, `docs/decisions/ADR-004-tdlight-java-mtproto.md`, `TECHNICAL_DECISIONS.md`, `TEST_REPORT.md` | **Đã sửa** |
| **QA-03** | Trùng lặp cấu trúc frontend tiềm ẩn giữa `/src/` (template mặc định của Google AI Studio Build) và `/apps/desktop/renderer/` (kiến trúc mục tiêu). | Chốt quy tắc **Single Source of Truth**: toàn bộ mã nguồn UI sản phẩm sẽ nằm duy nhất tại `apps/desktop/renderer/src/`. Root `/src/` chỉ là template tối thiểu phục vụ sandbox AI Studio Build, nghiêm cấm phát triển song song 2 bộ UI; khi triển khai Giai đoạn 5 sẽ trỏ entry preview (nếu dùng) về `apps/desktop/renderer/` thay vì nhân đôi file. | `ARCHITECTURE.md`, `docs/development/module-structure.md`, `apps/desktop/renderer/README.md`, `AI_CONTEXT.md` | **Đã sửa** |
| **QA-04** | Chưa tách bạch các dependency & biến môi trường mặc định của Google AI Studio (`@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL`). | Khẳng định rõ ràng sản phẩm desktop **KHÔNG** sử dụng `@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY` hay `APP_URL`; người dùng cuối **không cần Gemini API Key**. Các mục ở root `package.json` / `.env.example` chỉ thuộc template AI Studio Build và bị cấm đưa vào `apps/desktop/package.json` khi đóng gói Electron Builder. | `PROJECT_OVERVIEW.md`, `AI_CONTEXT.md`, `TECHNICAL_DECISIONS.md`, `docs/development/module-structure.md`, `apps/desktop/electron/README.md`, `apps/desktop/renderer/README.md` | **Đã sửa** |
| **QA-05** | `.gitignore` và tài liệu bảo mật có thể tạo cảm giác an toàn tuyệt đối chỉ nhờ `.gitignore`. | Bổ sung khóa/chứng chỉ (`*.pfx`, `*.p12`, `*.pem`, `*.key`, `*secret*`, `tdlib-logs/`) vào `.gitignore`. Nêu rõ `.gitignore` **không** bảo vệ file đã lỡ `git add`, secret hardcode trong mã nguồn hay lịch sử commit. Bổ sung **Quy trình kiểm tra trước khi commit & push** và quy trình thu hồi token ngay với `@BotFather` nếu phát hiện rò rỉ. | `.gitignore`, `docs/architecture/risks-and-security.md`, `README.md`, `AI_CONTEXT.md` | **Đã sửa** |
| **QA-06** | Cần đồng bộ hóa nhất quán toàn bộ bộ nhớ dự án, ADR và sơ đồ Mermaid sau các chỉnh sửa trên. | Rà soát và cập nhật đồng bộ `AI_CONTEXT.md`, `PROJECT_OVERVIEW.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `CURRENT_STATUS.md`, `TECHNICAL_DECISIONS.md`, `NEXT_TASK.md`, `TEST_REPORT.md`, các ADR và sơ đồ Mermaid. | Toàn bộ tài liệu gốc và `docs/` | **Đã sửa** |

---

## Chuẩn bị Technical Spike (Phần 2)

| Hạng mục | Nội dung đã chuẩn bị | Trạng thái |
|---|---|---|
| **A. Java 21 + Maven** | Tạo cấu hình tối thiểu `backend/java/pom.xml` với Java 21, JUnit 5, `sqlite-jdbc`, `jackson-databind`, `jna-platform`. Không khóa version hay native classifier chưa kiểm chứng của TDLight Java. | **Đã chuẩn bị** |
| **B. TDLight Java Spike Plan** | Lập kịch bản POC Bot Auth, upload/download kiểm thử (> 50 MB và đo giới hạn thực tế), verify SHA-256, nạp secrets từ biến môi trường cục bộ/stdin khi test (không gửi qua chat, không lưu source code) tại `docs/development/technical-spike-plan.md`. | **Đã chuẩn bị** |
| **C. Electron ↔ Java IPC Plan** | Lập kịch bản POC spawn Java process, JSON-RPC 2.0 NDJSON trên `stdin`/`stdout` (`system.ready`, `system.ping`, `system.shutdown`), test timeout và graceful shutdown. | **Đã chuẩn bị** |
| **D. Windows Security POC Plan** | Lập kịch bản POC Windows Credential Manager (`CredWriteW`/`CredReadW`) + fallback DPAPI (`CryptProtectData`) không yêu cầu quyền Administrator. | **Đã chuẩn bị** |

---

## Ranh giới tuân thủ (Phần 3)
- Chưa viết mã nguồn ứng dụng đầy đủ hay giao diện 8 trang.
- Chưa chạy upload Telegram thật và không sử dụng token thật.
- Không tuyên bố TDLight Java tương thích hoặc đạt ngưỡng 2 GB trên Windows khi chưa chạy kiểm thử thực tế trên Windows x64.
- Đang dừng lại chờ người dùng phê duyệt trước khi bắt đầu chạy Spike thực tế.
