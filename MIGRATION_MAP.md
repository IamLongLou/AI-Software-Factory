# Bản đồ hợp nhất Monorepo

**Branch lịch sử:** \`refactor/factory-monorepo-layout\`  
**Pull Request:** #4 — đã merge vào \`main\`  
**Merge commit:** \`4353e18fd59646e8c43b4d0796c4382c94582601\`

Tài liệu này ghi lại việc hợp nhất tài liệu và ranh giới project. Giữ lại để người dùng và Agent tìm được vị trí cũ/mới và kiểm tra lịch sử di chuyển.

## Các tệp Factory ở cấp root

| Đường dẫn trước đây | Đường dẫn mới | Thao tác |
|---|---|---|
| README.md | README.md | Viết lại thành phần giới thiệu và điều hướng Factory |
| AI_CONTEXT.md | AI_CONTEXT.md | Viết lại thành quy tắc chung cấp Factory |
| — | PROJECTS.md | Tạo danh mục project |
| — | FACTORY_STATE.md | Tạo trạng thái cấp Factory |
| — | projects/README.md | Tạo quy tắc cho thư mục project |

## Project Telegram

| Đường dẫn trước đây | Đường dẫn mới |
|---|---|
| AI_CONTEXT.md | projects/telegram-auto-backup/AI_CONTEXT.md |
| PROJECT_OVERVIEW.md | projects/telegram-auto-backup/README.md |
| CURRENT_STATUS.md + NEXT_TASK.md | projects/telegram-auto-backup/PROJECT_STATE.md |
| ARCHITECTURE.md | projects/telegram-auto-backup/ARCHITECTURE.md |
| ROADMAP.md | projects/telegram-auto-backup/docs/development/ROADMAP.md |
| TECHNICAL_DECISIONS.md | projects/telegram-auto-backup/docs/decisions/README.md |
| QA_CORRECTIONS.md | projects/telegram-auto-backup/docs/reports/QA_CORRECTIONS.md |
| TEST_REPORT.md | projects/telegram-auto-backup/docs/reports/TEST_REPORT.md |
| ai-coordination/TASK_BOARD.md | projects/telegram-auto-backup/ai-coordination/TASK_BOARD.md |
| ai-coordination/HANDOFF.md | projects/telegram-auto-backup/docs/reports/archive/INITIAL_HANDOFF_2026-11-29.md |
| apps/, backend/, docs/, scripts/, tests/ | projects/telegram-auto-backup/<same path> |
| src/, package.json, vite.config.ts, index.html, metadata.json, tsconfig.json, .env.example | projects/telegram-auto-backup/<same path> |

Các tệp riêng của project được gom vào cùng một thư mục. Scaffold Google AI Studio được giữ cùng dự án Telegram, không được coi là runtime cấp Factory.

## Tài nguyên Factory dùng chung được giữ ở root

- \`ai-coordination/AI_WORKFLOW.md\` và \`ai-coordination/README.md\`
- \`ai-coordination/handoff/\` và các mẫu bàn giao
- \`ai-coordination/memory/\` gồm quyết định đã duyệt và bridge record đã làm sạch
- \`ai-coordination/CHANGELOG.md\`
- \`ai-coordination/reports/AGENT_REVIEW_TEMPLATE.md\` (hợp nhất các mẫu báo cáo theo provider trước đây)

## Ghi chú an toàn và tương thích

- Mã nguồn project, manifest dependency, Maven configuration, tài liệu kiến trúc, ADR, sơ đồ, thiết kế cơ sở dữ liệu và tài liệu kiểm thử được di chuyển mà không chủ đích thay đổi nội dung kỹ thuật, trừ chỗ cần cập nhật đường dẫn tham chiếu.
- Báo cáo bàn giao ban đầu trước đây được giữ làm tư liệu lịch sử; các trạng thái PR cũ trong báo cáo không phải chỉ thị hiện tại.
- Không giả định Google AI Studio Build hỗ trợ ghi trực tiếp vào thư mục project lồng trong monorepo. Dùng đích intake cô lập; Orchestrator nhập gói bàn giao đã xác minh vào \`projects/<project-id>/\` trên branch/PR riêng.
- Không giữ các tệp build/package ở root như một ứng dụng độc lập. Scaffold AI Studio và manifest package của Telegram đã được chuyển theo project.
- PR #4 đã merge. Cấu trúc monorepo trong \`main\` là cấu trúc chuẩn hiện tại.
