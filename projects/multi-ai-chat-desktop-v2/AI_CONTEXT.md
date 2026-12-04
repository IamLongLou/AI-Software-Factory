# AI Context — MultiAIChat

**Phạm vi:** ràng buộc kỹ thuật và bảo mật riêng cho project. Hướng workflow chung nằm tại [Product Development Workflow](../../docs/product-development-workflow.md); bối cảnh repository tại [Factory AI Context](../../AI_CONTEXT.md).

## 1. Định danh và kiến trúc hiện có

MultiAIChat là ứng dụng desktop Tauri 2 với giao diện React/TypeScript và backend Rust. Các provider AI được hiển thị trong WebView riêng; adapter và workflow điều phối việc gửi prompt, thu nhận phản hồi và tổng hợp.

| Thành phần | Vị trí chuẩn | Trách nhiệm |
|---|---|---|
| UI và logic giao diện | `src/` | Màn hình, cài đặt, workflow và trạng thái phiên |
| Desktop shell | `src-tauri/` | Tauri commands, cửa sổ, lưu trữ và quyền truy cập cục bộ |
| Provider adapters | `adapters/` | Metadata và cấu hình selector/URL có giới hạn |
| Hợp đồng dùng chung | `shared/` | Kiểu và hằng số dùng chung giữa thành phần |
| Kiểm thử | `src/__tests__/` và các thư mục test liên quan | Unit và integration checks |

## 2. Hướng phát triển

Phân biệt tính năng đã có với định hướng sản phẩm. Source hiện tại có sáu preset trên năm `ChatMode` và catalog 12 provider; các workflow đã phát hành được mô tả trong README, `docs/PLAN.md` và `src/workflow/graph/`.

Định hướng chung của repository là tiếp tục dùng MultiAIChat làm trung tâm: nhận yêu cầu, chọn AI, giao nhiệm vụ, thu thập phản hồi, tổng hợp tài liệu/artefact và bàn giao dự án sang local folder/GitHub để mở trong IntelliJ IDEA hoặc VS Code. Đây là hướng phát triển, không phải khẳng định các khả năng bàn giao, điều khiển IDE hay vòng lặp build/run/test đã được triển khai.

Không thay thế AI WebView/providers bằng API model mới; không tạo Builder, Factory Orchestrator hoặc IDE riêng. Tận dụng AI coding assistant có sẵn trong IDE cho phần triển khai code.

Video Downloader và Video Analysis hiện chỉ có tài liệu định hướng tại `docs/`; chưa có workflow xử lý media được triển khai trong source. Các kết nối filesystem, GitHub write, IDE launch/control, terminal và build/run/test phải được PoC trước khi tuyên bố đã hỗ trợ.

## 3. Bảo mật và dữ liệu

- Không commit password, API key, token, cookie, profile WebView, transcript thật, debug bundle hoặc dữ liệu người dùng.
- Không bypass đăng nhập, paywall, tuổi, rate limit, quota hoặc biện pháp bảo vệ của provider.
- Chỉ dùng synthetic data trong kiểm thử; giữ credential và browser profile cục bộ.
- Adapter chỉ được phép thay đổi trong phạm vi schema/URL đã duyệt; không mở rộng domain hoặc quyền Tauri tùy tiện.
- Giữ nguyên `LICENSE` và `NOTICE.md`; rà soát provenance và nội dung công khai trước khi thêm code hoặc tài liệu mới.
- Không đưa handover, ghi chú điều phối riêng, plan nội bộ hoặc file môi trường lên repository công khai.

## 4. Kiểm chứng

Các lệnh chuẩn nằm trong `package.json`: `pnpm test`, `pnpm lint`, `pnpm typecheck`, `node scripts/check-adapters.mjs` và `pnpm verify`. Chỉ ghi PASS khi lệnh đã thực sự chạy; phân biệt kết quả trước import với kết quả trên branch hiện tại.
