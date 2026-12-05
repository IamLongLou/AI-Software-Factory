# Repository File Map

Bản đồ điều hướng tài liệu cấp Factory. Mã nguồn và tài liệu riêng của từng project được quản lý độc lập dưới `projects/<project-id>/`.

## Tài liệu cấp repository

| File | Vai trò |
|---|---|
| [README.md](../../README.md) | Giới thiệu DevForge và repository |
| [AI_CONTEXT.md](../../AI_CONTEXT.md) | Bối cảnh, nguyên tắc làm việc và bảo toàn project |
| [DevForge Ecosystem Direction](../ecosystem-direction.md) | Định hướng và lộ trình các phân hệ |
| [Software Factory](../../projects/software-factory/README.md) | Phân hệ phát triển phần mềm |
| [Open Science](../../projects/open-science/README.md) | Phân hệ nghiên cứu khoa học mở |
| [Product Development Workflow](../product-development-workflow.md) | Workflow phát triển sản phẩm |
| [Factory State](../operations/factory-state.md) | Trạng thái và mức độ xác minh |
| [Projects Index](../operations/projects-index.md) | Danh mục project |
| [AI Coordination](../operations/ai-coordination/README.md) | Workflow, handoff, memory và tài liệu phối hợp |
| [Workbench Architecture](../architecture/multi-ai-chat-workbench.md) | Vai trò và ranh giới của workbench |
| [Factory Architecture](../architecture/factory-architecture.md) | Kiến trúc tổng quan |
| [System-wide Network Privacy](../architecture/system-wide-network-privacy.md) | VPN, Network Privacy Manager và bảo vệ mạng |
| [Tooling Landscape](../research/tooling-landscape.md) | Danh mục công cụ và candidate |
| [Browser Automation & Web Capture](../research/browser-automation-and-web-capture.md) | Ui.Vision, PrprprWarp, PoC, license và bảo mật |
| [Universal AI Connectors](../research/ai-coordination/tier-2-universal-ai-connectors.md) | Nghiên cứu connector và giao thức |
| [AI Roundtable Audit](../research/audits/ai-roundtable-requirements-and-openteam-audit.md) | Kết quả audit tham khảo |
| [Migration Map](../archive/migrations/migration-map.md) | Lịch sử di chuyển monorepo |

## Projects

Mỗi project nằm dưới `projects/<project-id>/` và tự quản lý source code, license, dependency, cấu hình, tài liệu kỹ thuật, test và trạng thái. Trước khi sửa project, đọc README.md, AI_CONTEXT.md và PROJECT_STATE.md của project đó.

## Nguyên tắc cập nhật

- Khi workflow thay đổi, cập nhật tài liệu workflow chuẩn và đồng bộ các trang điều hướng liên quan.
- Không tái lập mô hình kiến trúc đã bị thay thế hoặc duy trì tài liệu tổng quan mâu thuẫn.
- Không xóa hoặc di chuyển source code, license, dependency, cấu hình build/test hay tài liệu riêng trong `projects/` khi dọn tài liệu Factory.
- Giữ liên kết nội bộ hợp lệ sau khi thêm, xóa hoặc đổi tên tài liệu.
