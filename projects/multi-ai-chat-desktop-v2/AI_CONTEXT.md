# AI Context — DevForge

**Phạm vi:** ràng buộc kỹ thuật và bảo mật riêng cho project. Hướng workflow chung nằm tại [Product Development Workflow](../../docs/product-development-workflow.md); bối cảnh repository tại [Factory AI Context](../../AI_CONTEXT.md).

## 1. Định danh và kiến trúc hiện có

DevForge hiện được phát triển trên codebase ứng dụng desktop Tauri 2, giao diện React/TypeScript và backend Rust. Các provider AI được hiển thị trong WebView riêng; adapter và workflow điều phối việc gửi prompt, thu nhận phản hồi và tổng hợp. Tên DevForge thể hiện định vị sản phẩm; tên package, project ID và nhãn giao diện hiện tại chưa mặc nhiên thay đổi.

| Thành phần | Vị trí chuẩn | Trách nhiệm |
|---|---|---|
| UI và logic giao diện | `src/` | Màn hình, cài đặt, workflow và trạng thái phiên |
| Desktop shell | `src-tauri/` | Tauri commands, cửa sổ, lưu trữ và quyền truy cập cục bộ |
| Provider adapters | `adapters/` | Metadata và cấu hình selector/URL có giới hạn |
| Hợp đồng dùng chung | `shared/` | Kiểu và hằng số dùng chung giữa thành phần |
| Kiểm thử | `src/__tests__/` và các thư mục test liên quan | Unit và integration checks |

## 2. Hướng phát triển

Phân biệt tính năng đã có với định hướng sản phẩm. Source hiện tại có sáu preset trên năm `ChatMode` và catalog 12 provider; các workflow đã phát hành được mô tả trong README, `docs/PLAN.md` và `src/workflow/graph/`.

Định hướng DevForge tập trung vào học tập, nghiên cứu công nghệ, phân tích mã nguồn, xây dựng ứng dụng và phát triển phần mềm mã nguồn mở. Các nhóm năng lực định hướng gồm Multi-AI Chat, Developer Workflows và Software Building. Website UI Clone hiện là workflow đề xuất, chưa được tích hợp. Đây là định hướng sản phẩm, không phải khẳng định các năng lực tương lai đã được triển khai.

Nền tảng kỹ thuật tiếp tục tận dụng codebase hiện có: Multi-AI Chat, WebView/providers, adapter và workflow. Không thay thế AI WebView/providers bằng API model mới; không tạo Builder, Factory Orchestrator hoặc IDE riêng. Tận dụng AI coding assistant có sẵn trong IDE cho phần triển khai code.

Không thay thế AI WebView/providers bằng API model mới; không tạo Builder, Factory Orchestrator hoặc IDE riêng. Tận dụng AI coding assistant có sẵn trong IDE cho phần triển khai code.

## 3. Bảo mật và dữ liệu

- Không commit password, API key, token, cookie, profile WebView, transcript thật, debug bundle hoặc dữ liệu người dùng.
- Không bypass đăng nhập, paywall, tuổi, rate limit, quota hoặc biện pháp bảo vệ của provider.
- Chỉ dùng synthetic data trong kiểm thử; giữ credential và browser profile cục bộ.
- Adapter chỉ được phép thay đổi trong phạm vi schema/URL đã duyệt; không mở rộng domain hoặc quyền Tauri tùy tiện.
- Giữ nguyên `LICENSE` và `NOTICE.md`; rà soát provenance và nội dung công khai trước khi thêm code hoặc tài liệu mới.
- Không đưa handover, ghi chú điều phối riêng, plan nội bộ hoặc file môi trường lên repository công khai.

## 4. Kiểm chứng

Các lệnh chuẩn nằm trong `package.json`: `pnpm test`, `pnpm lint`, `pnpm typecheck`, `node scripts/check-adapters.mjs` và `pnpm verify`. Chỉ ghi PASS khi lệnh đã thực sự chạy; phân biệt kết quả trước import với kết quả trên branch hiện tại.
