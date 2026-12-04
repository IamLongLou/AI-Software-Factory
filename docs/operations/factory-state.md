# Factory State

**Cập nhật:** 2026-12-04  
**Hướng hiện hành:** MultiAiChat@LongLou là trung tâm điều phối quá trình phát triển sản phẩm bằng nhiều AI. Code Mode được chọn làm hướng tích hợp tùy chọn phía sau workflow/connector boundary; chưa triển khai. VPN full-tunnel cấp Windows được chọn làm định hướng bảo vệ đường truyền dùng chung cho workflow local; Proton VPN Free là ứng viên khuyến nghị, còn Network Privacy Manager chưa triển khai.

## Baseline

Workflow hiện hành:

`User Input → AI Selection & Task Assignment → Multi-AI Execution → Optional Code Mode Tool Orchestration → Response Collection → Consolidation → Document/Artifact Output → Local/GitHub Handoff → IDE Development → Build/Run/Test → Feedback Loop`

Chi tiết: [Product Development Workflow](../product-development-workflow.md) · [System-wide Network Privacy](../architecture/system-wide-network-privacy.md).

## Project hiện có

- `multi-ai-chat-desktop`: source ứng dụng MultiAiChat@LongLou; giữ nguyên project và trạng thái riêng tại [PROJECT_STATE](../../projects/multi-ai-chat-desktop/PROJECT_STATE.md).
- Các project khác: xem [Projects Index](projects-index.md). Không xóa hoặc di chuyển source code trong đợt thay đổi định hướng này.

## Trạng thái năng lực

| Năng lực | Trạng thái |
|---|---|
| AI WebView/providers và workflow hiện có | Có trong project; xem project state |
| Giao nhiệm vụ riêng cho từng AI | Năng lực cần thiết kế/bổ sung |
| Thu thập phản hồi có traceability | Cần đánh giá và bổ sung |
| Tổng hợp kết quả thành tài liệu | Cần thiết kế/bổ sung |
| Xuất DOCX/Markdown/artefact | Cần xác minh implementation |
| Universal Tool Connector (MCP/API/agent adapters) | Định hướng; cần khảo sát và PoC |
| Cloudflare Code Mode SDK/runtime | Đã chọn làm hướng POC; chưa tích hợp |
| Cloudflare Dynamic Worker Executor | Ứng viên POC; cần xác minh API, bảo mật, giới hạn và chi phí |
| Execution Gateway | Ranh giới bảo mật bắt buộc; implementation/readiness cần đánh giá |
| GitHub read-only Code Mode POC | Chưa thực hiện |
| Local Agent / Windows / IntelliJ / CLI execution | Chưa bật; chặn bởi MEM-007 |
| System-wide VPN direction | Đã chọn; dùng VPN full-tunnel độc lập ở cấp Windows; chưa tích hợp vào ứng dụng |
| Proton VPN Free | VPN client khuyến nghị ban đầu; dịch vụ bên ngoài, không phải dependency bắt buộc |
| Network Privacy Manager | Định hướng; chưa triển khai; cần PoC read-only status/route và Privacy Preflight |
| Cloud executor network privacy | Chưa triển khai; phải có egress/privacy control riêng, không kế thừa VPN desktop |
| Handoff local/GitHub | Cần PoC |
| Mở project trong IntelliJ/VS Code | Cần PoC |
| Nhận build/run/test feedback | Cần PoC |

Không đánh dấu tính năng là hoàn thành khi chưa có bằng chứng chạy thực tế. System-wide VPN là lựa chọn vận hành bên ngoài; không tuyên bố Network Privacy Manager hay VPN integration đã được triển khai. Chi tiết quyết định và kế hoạch POC: [Cloudflare Code Mode Integration](../architecture/cloudflare-code-mode-integration.md).

## Quy tắc bảo toàn

- Không thay đổi source code của project khi chỉ cập nhật tài liệu Factory.
- Không ghi trực tiếp lên main; dùng branch/PR.
- Không commit secret, private transcript hoặc dữ liệu người dùng thật vào repository public.
- PO là người duy nhất phê duyệt/merge thay đổi sản phẩm; không auto-merge.
