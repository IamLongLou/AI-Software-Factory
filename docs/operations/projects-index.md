# Projects Index

Mọi sản phẩm, prototype và thử nghiệm nằm dưới `projects/<project-id>/`; mỗi project tự quản lý source, yêu cầu, kiến trúc, ADR, test, task và state.

## Danh mục

| Project ID | Tên | Vai trò | Trạng thái |
|---|---|---|---|
| `multi-ai-chat-desktop` | Multi-AI Chat Desktop | Desktop workbench đa AI của Factory | Source import merged; UI được cập nhật theo hướng IDE; xem [PROJECT_STATE](../../projects/multi-ai-chat-desktop/PROJECT_STATE.md) |
| `telegram-auto-backup` | Telegram Auto Backup – Desktop Edition | Case study đầu tiên | Technical Spike chờ PO approval; xem [PROJECT_STATE](../../projects/telegram-auto-backup/PROJECT_STATE.md) |

## Cấu trúc khuyến nghị

| File/thư mục | Chức năng |
|---|---|
| `README.md` | Mục đích, scope, công nghệ, điểm bắt đầu |
| `AI_CONTEXT.md` | Ràng buộc riêng của AI/Agent |
| `PROJECT_STATE.md` | State chuẩn, blockers, next action, approval gate |
| `ai-coordination/` | Task board/handoff riêng |
| `docs/` | Architecture, database, ADR, roadmap, reports |
| Source/test/scripts | Triển khai và kiểm chứng project |

Dùng Project ID ổn định, chữ thường, dấu gạch ngang. Không sao chép toàn bộ policy Factory vào project; chỉ tham chiếu và nêu ngoại lệ/ràng buộc riêng.

## Thêm project

1. Tạo `projects/<project-id>/` trên branch riêng.
2. Thêm README, AI_CONTEXT và PROJECT_STATE.
3. Tạo docs/source/test phù hợp.
4. Đăng ký trong file này.
5. Review path boundary, build commands, secrets và destination trước khi nhận artifact từ Builder/Orchestrator.