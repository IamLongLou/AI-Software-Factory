# Repository File Map

Bản đồ điều hướng hiện hành sau khi thay mô hình kiến trúc tầng bằng workflow phát triển sản phẩm thống nhất.

## Tài liệu cấp repository

| File | Vai trò |
|---|---|
| [README.md](../../README.md) | Giới thiệu repository và hướng phát triển hiện tại |
| [AI_CONTEXT.md](../../AI_CONTEXT.md) | Bối cảnh, nguyên tắc làm việc và bảo toàn project |
| [Product Development Workflow](../product-development-workflow.md) | Workflow chuẩn từ yêu cầu đến IDE, build/run/test |
| [Factory State](../operations/factory-state.md) | Trạng thái hiện hành và mức độ xác minh |
| [Projects Index](../operations/projects-index.md) | Danh mục project trong monorepo |
| [Product Workbench Architecture](../architecture/multi-ai-chat-workbench.md) | Vai trò MultiAiChat và các nhóm năng lực |
| [Factory Architecture](../architecture/factory-architecture.md) | Tóm tắt kiến trúc hiện hành |
| [Cloudflare Code Mode Integration](../architecture/cloudflare-code-mode-integration.md) | Quyết định Option B, MCP/connector boundary, executor, Gateway, bảo mật và POC |
| [System-wide Network Privacy](../architecture/system-wide-network-privacy.md) | VPN full-tunnel cấp Windows, Network Privacy Manager, Proton VPN Free và ranh giới bảo vệ mạng |
| [Technology and Architecture Overview](../guides/technology-handbook.md) | Danh mục công nghệ hiện có, đã chọn, ứng viên POC, phương án dự phòng, giải thích và lộ trình học |

## MultiAiChat@LongLou V2 — media workflows

| File | Vai trò |
|---|---|
| [Shared Media Processing Architecture](../../projects/multi-ai-chat-desktop-v2/docs/MEDIA_PROCESSING_ARCHITECTURE.md) | Kiến trúc media dùng chung: extraction, processing, job lifecycle, artifacts và security |
| [Video Downloader Workflow](../../projects/multi-ai-chat-desktop-v2/docs/VIDEO_DOWNLOADER_WORKFLOW.md) | Định hướng tải video/audio về local, định dạng và tiến trình |
| [Video Analysis Workflow](../../projects/multi-ai-chat-desktop-v2/docs/VIDEO_ANALYSIS_WORKFLOW.md) | Định hướng subtitles, transcript, ASR và phân tích video |

## Project

Mỗi project nằm dưới `projects/<project-id>/` và quản lý độc lập source code, tài liệu, kiến trúc, test và trạng thái. Trước khi sửa project, đọc README.md, AI_CONTEXT.md và PROJECT_STATE.md của project đó.

## Nguyên tắc cập nhật

- Khi thay đổi workflow, cập nhật `docs/product-development-workflow.md` trước; đồng bộ README, Factory State và tài liệu kiến trúc nếu cần.
- Không tạo tài liệu tầng/SDLC song song hoặc quy tắc round/model cố định.
- Không xóa hoặc di chuyển source code, license, dependency, cấu hình build/test của project khi dọn tài liệu Factory.
- Giữ liên kết nội bộ hợp lệ sau khi thêm, xóa hoặc đổi tên tài liệu.
