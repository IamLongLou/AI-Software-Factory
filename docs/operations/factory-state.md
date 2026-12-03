# Factory State

**Cập nhật:** 2026-12-03  
**Hướng hiện hành:** MultiAiChat@LongLou là trung tâm điều phối quá trình phát triển sản phẩm bằng nhiều AI.

## Baseline

Workflow hiện hành:

`User Input → AI Selection & Task Assignment → Multi-AI Execution → Response Collection → Consolidation → Document/Artifact Output → Local/GitHub Handoff → IDE Development → Build/Run/Test → Feedback Loop`

Chi tiết: [Product Development Workflow](../product-development-workflow.md).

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
| Handoff local/GitHub | Cần PoC |
| Mở project trong IntelliJ/VS Code | Cần PoC |
| Nhận build/run/test feedback | Cần PoC |

Không đánh dấu tính năng là hoàn thành khi chưa có bằng chứng chạy thực tế.

## Quy tắc bảo toàn

- Không thay đổi source code của project khi chỉ cập nhật tài liệu Factory.
- Không ghi trực tiếp lên main; dùng branch/PR.
- Không commit secret, private transcript hoặc dữ liệu người dùng thật vào repository public.
