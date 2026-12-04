# Projects

Mỗi thư mục con là một project độc lập; source, dependency, build, task, tài liệu và state không đặt ở root hoặc trộn giữa các project.

## Danh mục
- [MultiAiChat@LongLou](Du-an-mau/README.md) — project gốc, ID `multi-ai-chat-desktop`; thư mục được đổi tên nhưng giữ source lineage.
- [DevForge](multi-ai-chat-desktop-v2/README.md) — nền tảng phát triển phần mềm tích hợp AI; codebase V2 hiện tại, ID `multi-ai-chat-desktop-v2`.
- [Telegram Auto Backup](telegram-auto-backup/README.md) — case study đầu tiên.

## Quy tắc
- Project ID ổn định, chữ thường, dấu gạch ngang và được ghi trong `PROJECT_STATE.md`; thư mục thường theo `projects/<project-id>/`. Nếu thư mục được đổi tên, cập nhật danh mục và các liên kết liên quan; không suy ra ID từ tên thư mục.
- Mỗi project tự quản lý README, AI_CONTEXT, PROJECT_STATE, source, docs, test và task board.
- Policy/workflow dùng chung ở root và `docs/operations/ai-coordination/`; project chỉ giữ ràng buộc riêng và link tới rule chung.
- Không đặt file riêng của project trực tiếp trong `projects/` hoặc root.
- Xem [File Map](../docs/reference/file-map.md) để xác định nguồn chuẩn.