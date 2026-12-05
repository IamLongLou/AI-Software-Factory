# AI Context — Multi-AI Chat Desktop

**Phạm vi:** ràng buộc kỹ thuật và bảo mật riêng cho agent làm trong project này. Tuân theo [Factory AI Context](../../AI_CONTEXT.md), [AI Workflow](../../docs/operations/ai-coordination/AI_WORKFLOW.md) và [Approved Decisions](../../docs/operations/ai-coordination/memory/APPROVED_DECISIONS.md). Trạng thái: [PROJECT_STATE](PROJECT_STATE.md).

## 1. Định danh và kiến trúc

Multi-AI Chat Desktop là ứng dụng desktop Tauri 2 với giao diện React/TypeScript và backend Rust. Các provider được hiển thị trong WebView riêng; adapter và workflow điều phối việc gửi prompt, thu nhận phản hồi và tổng hợp.

| Thành phần | Vị trí chuẩn | Trách nhiệm |
|---|---|---|
| UI và logic giao diện | `src/` | Màn hình, cài đặt, workflow và trạng thái phiên |
| Desktop shell | `src-tauri/` | Tauri commands, cửa sổ, lưu trữ và quyền truy cập cục bộ |
| Provider adapters | `adapters/` | Metadata và cấu hình selector/URL có giới hạn |
| Hợp đồng dùng chung | `shared/` | Kiểu và hằng số dùng chung giữa thành phần |
| Kiểm thử | `src/__tests__/` và các thư mục test liên quan | Unit và integration checks |

## 2. Bảo mật và dữ liệu

- Không commit password, API key, token, cookie, profile WebView, transcript thật, debug bundle hoặc dữ liệu người dùng.
- Không bypass đăng nhập, paywall, tuổi, rate limit, quota hoặc biện pháp bảo vệ của provider.
- Chỉ dùng synthetic data trong kiểm thử; giữ credential và browser profile cục bộ.
- Adapter chỉ được phép thay đổi trong phạm vi schema/URL đã duyệt; không mở rộng domain hoặc quyền Tauri tùy tiện.
- Giữ nguyên `LICENSE` và `NOTICE.md`; rà soát provenance và nội dung công khai trước khi thêm code hoặc tài liệu mới.
- Không đưa handover, ghi chú điều phối riêng, plan nội bộ hoặc file môi trường lên repository công khai.

## 3. Kiểm chứng

Các lệnh chuẩn nằm trong `package.json`: `pnpm test`, `pnpm lint`, `pnpm typecheck`, `node scripts/check-adapters.mjs` và `pnpm verify`. Chỉ ghi PASS khi lệnh đã thực sự chạy; phân biệt kết quả trước import với kết quả trên branch hiện tại.