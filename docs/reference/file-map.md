# Bản đồ tệp trong kho mã nguồn

Bản đồ điều hướng tài liệu cấp Factory. Mã nguồn và tài liệu riêng của từng dự án được quản lý độc lập dưới `projects/<project-id>/`.

## Tài liệu cấp kho mã nguồn

| Tệp | Vai trò |
|---|---|
| [README.md](../../README.md) | Giới thiệu DevForge và kho mã nguồn |
| [AI_CONTEXT.md](../../AI_CONTEXT.md) | Bối cảnh, nguyên tắc làm việc và bảo toàn dự án |
| [Định hướng hệ sinh thái DevForge](../ecosystem-direction.md) | Định hướng và lộ trình các phân hệ |
| [Software Factory](../../projects/software-factory/README.md) | Phân hệ phát triển phần mềm |
| [Open Science](../../projects/open-science/README.md) | Phân hệ khoa học mở |
| [Quy trình phát triển sản phẩm](../product-development-workflow.md) | Quy trình phát triển sản phẩm |
| [Trạng thái Factory](../operations/factory-state.md) | Trạng thái và mức độ xác minh |
| [Danh mục dự án](../operations/projects-index.md) | Danh sách dự án |
| [Điều phối AI](../operations/ai-coordination/README.md) | Quy trình, bàn giao, bộ nhớ và tài liệu phối hợp |
| [Kiến trúc Workbench](../architecture/multi-ai-chat-workbench.md) | Vai trò và ranh giới của không gian làm việc |
| [Kiến trúc Factory](../architecture/factory-architecture.md) | Kiến trúc tổng quan |
| [Bảo vệ quyền riêng tư mạng toàn hệ thống](../architecture/system-wide-network-privacy.md) | VPN, Network Privacy Manager và bảo vệ mạng |
| [Bức tranh công cụ](../research/tooling-landscape.md) | Danh mục công cụ và lựa chọn tiềm năng |
| [Tự động hóa trình duyệt và thu thập dữ liệu web](../research/browser-automation-and-web-capture.md) | Ui.Vision, PrprprWarp, thử nghiệm mẫu, giấy phép và bảo mật |
| [Bộ kết nối AI dùng chung](../research/ai-coordination/tier-2-universal-ai-connectors.md) | Nghiên cứu bộ kết nối và giao thức |
| [Đánh giá AI Roundtable](../research/audits/ai-roundtable-requirements-and-openteam-audit.md) | Kết quả đánh giá tham khảo |
| [Bản đồ di chuyển](../archive/migrations/migration-map.md) | Lịch sử di chuyển kho mã nguồn nhiều dự án |

## Các dự án

Mỗi dự án nằm dưới `projects/<project-id>/` và tự quản lý mã nguồn, giấy phép, thư viện phụ thuộc, cấu hình, tài liệu kỹ thuật, kiểm thử và trạng thái. Trước khi sửa một dự án, cần đọc README.md, AI_CONTEXT.md và PROJECT_STATE.md của chính dự án đó.

## Nguyên tắc cập nhật

- Khi quy trình thay đổi, cập nhật tài liệu quy trình chuẩn và đồng bộ các trang điều hướng liên quan.
- Không khôi phục mô hình kiến trúc đã bị thay thế hoặc duy trì các tài liệu tổng quan mâu thuẫn.
- Không xóa hoặc di chuyển mã nguồn, giấy phép, thư viện phụ thuộc, cấu hình biên dịch/kiểm thử hay tài liệu riêng trong `projects/` khi dọn dẹp tài liệu Factory.
- Giữ các liên kết nội bộ hợp lệ sau khi thêm, xóa hoặc đổi tên tài liệu.
