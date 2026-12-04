# AI Software Factory

**AI Software Factory là repository định hướng và lưu trữ các dự án; MultiAiChat là công cụ chính để phối hợp AI và khởi động quy trình phát triển sản phẩm.**

## Hướng phát triển hiện tại

Dùng chính MultiAiChat làm trung tâm:

1. Người dùng nhập yêu cầu và dữ liệu dự án.
2. Chọn các AI WebView/provider đã tích hợp.
3. Phân công nhiệm vụ riêng cho từng AI.
4. MultiAiChat điều phối, thu thập phản hồi và tổng hợp.
5. Tạo tài liệu/artefact như DOCX, Markdown, đặc tả, thiết kế, kế hoạch và file dự án.
6. Người dùng chọn nơi bàn giao: thư mục local hoặc repository GitHub.
7. Mở dự án/tài liệu bằng IntelliJ IDEA hoặc VS Code; tiếp tục phát triển với AI coding assistant có sẵn trong IDE.
8. Build, run, test và đưa kết quả trở lại MultiAiChat để cải tiến.

**Code Mode (định hướng chọn: SDK/runtime tích hợp phía sau workflow và connector boundary)** là năng lực tùy chọn để AI phối hợp nhiều thao tác công cụ bằng code. MCP vẫn được hỗ trợ; Code Mode không thay thế MCP, không tạo workflow engine/Factory Orchestrator riêng. Cloudflare Dynamic Workers là executor ứng viên cho POC, chưa phải phụ thuộc production.

**Không còn mô hình kiến trúc 5 tầng. Không xây Builder/Orchestrator tách rời hoặc IDE riêng.** Tận dụng ứng dụng và workflow hiện có; chỉ phát triển các chức năng còn thiếu.

**Quyền riêng tư mạng:** định hướng dùng VPN full-tunnel ở cấp Windows để bảo vệ đường truyền cho mọi workflow chạy cục bộ. Proton VPN Free là lựa chọn khuyến nghị ban đầu, không phải dependency bắt buộc; Network Privacy Manager trong ứng dụng chỉ đọc trạng thái và cảnh báo, không quản lý VPN. VPN không thay thế Egress Gateway/MEM-007 và không bao phủ executor chạy trên cloud. Xem [System-wide Network Privacy](docs/architecture/system-wide-network-privacy.md).

Chi tiết: [Multi-AI Product Development Workflow](docs/product-development-workflow.md) · [Cloudflare Code Mode Integration](docs/architecture/cloudflare-code-mode-integration.md) · [Tổng quan công nghệ và kiến trúc](docs/guides/technology-handbook.md).

## Repository

| Đường dẫn | Vai trò |
|---|---|
| `projects/` | Source code và tài liệu của các dự án hiện có |
| `docs/product-development-workflow.md` | Workflow phát triển sản phẩm mới |
| `docs/guides/technology-handbook.md` | Sổ tay công nghệ: công nghệ đang có, định hướng, POC, phương án dự phòng và lộ trình học |
| `docs/architecture/cloudflare-code-mode-integration.md` | Định hướng tích hợp Code Mode, connector, executor và Gateway |
| `docs/architecture/system-wide-network-privacy.md` | Định hướng VPN toàn hệ thống, Network Privacy Manager và ranh giới bảo vệ mạng |
| `docs/operations/` | Chỉ dẫn vận hành còn hiệu lực và danh mục dự án |

## Project hiện có

- [MultiAiChat@LongLou](projects/Du-an-mau/README.md) — ứng dụng desktop Tauri 2, React/TypeScript, Rust; các AI provider được tích hợp qua WebView.
- [MultiAIChat Desktop V2](projects/multi-ai-chat-desktop-v2/README.md) — bản V2 riêng, gồm source ứng dụng và tài liệu định hướng Video Downloader/Video Analysis.
- Các project khác được giữ nguyên trong `projects/`; xem [Projects Index](docs/operations/projects-index.md).

## Nguyên tắc thay đổi

- Giữ nguyên source code, lịch sử Git, cấu hình build và kiểm thử của các project.
- Không ghi trực tiếp lên `main`; thay đổi được đưa qua branch/PR.
- Repository public không chứa credential, cookie, token, session, dữ liệu cá nhân hoặc transcript riêng.
- Không tuyên bố tích hợp IDE/GitHub automation/Code Mode đã hoạt động nếu chưa kiểm chứng.
