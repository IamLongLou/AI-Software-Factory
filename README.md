# AI Software Factory

**AI Software Factory là repository định hướng và lưu trữ các dự án; DevForge là nền tảng phát triển phần mềm tích hợp AI đang được phát triển trong repository.**

## Hướng phát triển hiện tại

DevForge phát triển từ codebase Multi-AI Chat hiện có, đồng thời mở rộng theo các nhóm năng lực học tập, nghiên cứu, Developer Workflows và Software Building. Luồng phối hợp AI hiện có:

1. Người dùng nhập yêu cầu và dữ liệu dự án.
2. Chọn các AI WebView/provider đã tích hợp.
3. Phân công nhiệm vụ riêng cho từng AI.
4. Phân hệ Multi-AI Chat của DevForge điều phối, thu thập phản hồi và tổng hợp.
5. Tạo tài liệu/artefact như DOCX, Markdown, đặc tả, thiết kế, kế hoạch và file dự án.
6. Người dùng chọn nơi bàn giao: thư mục local hoặc repository GitHub.
7. Mở dự án/tài liệu bằng IntelliJ IDEA hoặc VS Code; tiếp tục phát triển với AI coding assistant có sẵn trong IDE.
8. Build, run, test và đưa kết quả trở lại DevForge để cải tiến.

**Không còn mô hình kiến trúc 5 tầng. Không xây Builder/Orchestrator tách rời hoặc IDE riêng.** Tận dụng ứng dụng và workflow hiện có; chỉ phát triển các chức năng còn thiếu.

**Quyền riêng tư mạng:** định hướng dùng VPN full-tunnel ở cấp Windows để bảo vệ đường truyền cho mọi workflow chạy cục bộ. Proton VPN Free là lựa chọn khuyến nghị ban đầu, không phải dependency bắt buộc; Network Privacy Manager trong ứng dụng chỉ đọc trạng thái và cảnh báo, không quản lý VPN. VPN không thay thế MEM-007 và không bao phủ dịch vụ hoặc tiến trình chạy trên hạ tầng từ xa. Xem [System-wide Network Privacy](docs/architecture/system-wide-network-privacy.md).

Chi tiết: [Multi-AI Product Development Workflow](docs/product-development-workflow.md).

## Repository

| Đường dẫn | Vai trò |
|---|---|
| `projects/` | Source code và tài liệu của các dự án hiện có |
| `docs/product-development-workflow.md` | Workflow phát triển sản phẩm mới |
| `docs/architecture/system-wide-network-privacy.md` | Định hướng VPN toàn hệ thống, Network Privacy Manager và ranh giới bảo vệ mạng |
| `docs/operations/` | Chỉ dẫn vận hành còn hiệu lực và danh mục dự án |

## Các phân hệ

- [Software Factory](projects/software-factory/README.md) — nghiên cứu, phân tích, tái tạo và phát triển phần mềm; **MultiAiChat@LongLou** là sản phẩm hiện có thuộc phân hệ này.
- [Open Science](projects/open-science/README.md) — định hướng thư viện và workflow nghiên cứu khoa học mở; hiện ở giai đoạn định hướng, chưa có implementation được xác minh.
- [Định hướng hệ sinh thái](docs/ecosystem-direction.md) — lộ trình phát triển độc lập và kết nối hai phân hệ.

Source MultiAiChat hiện có hai bản trong repository: `projects/software-factory/multi-ai-chat-desktop-v2/` và `projects/software-factory/telegram-auto-backup/`; bản import cũ `projects/Du-an-mau/` vẫn đang chờ đối chiếu. Chưa di chuyển/xóa bản nào trong thay đổi tài liệu này; cần đối chiếu và xác nhận bản chuẩn trước khi hợp nhất.

Các project độc lập khác được giữ nguyên; xem [Projects Index](docs/operations/projects-index.md).

## Nguyên tắc thay đổi

- Giữ nguyên source code, lịch sử Git, cấu hình build và kiểm thử của các project.
- Không ghi trực tiếp lên `main`; thay đổi được đưa qua branch/PR.
- Repository public không chứa credential, cookie, token, session, dữ liệu cá nhân hoặc transcript riêng.
- Không tuyên bố tích hợp IDE/GitHub automation đã hoạt động nếu chưa kiểm chứng.
