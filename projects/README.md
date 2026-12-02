# Projects

Mỗi thư mục con là một project độc lập; source, dependency, build, task, tài liệu và state không đặt ở root hoặc trộn giữa các project.

## Danh mục
- [Multi-AI Chat Desktop](multi-ai-chat-desktop/README.md) — desktop workbench đa AI.
- [Telegram Auto Backup](telegram-auto-backup/README.md) — case study đầu tiên.

## Quy tắc
- Project ID ổn định, chữ thường, dấu gạch ngang: `projects/<project-id>/`.
- Mỗi project tự quản lý README, AI_CONTEXT, PROJECT_STATE, source, docs, test và task board.
- Policy/workflow dùng chung ở root và `docs/operations/ai-coordination/`; project chỉ giữ ràng buộc riêng và link tới rule chung.
- Không đặt file riêng của project trực tiếp trong `projects/` hoặc root.
- Xem [File Map](../docs/reference/file-map.md) để xác định nguồn chuẩn.