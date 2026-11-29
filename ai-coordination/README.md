# AI Coordination System — AI Software Factory

## Mục đích

Thư mục này quản lý các quy trình dùng chung giữa Product Owner, ChatGPT Web, Google AI Studio Build, PowerShell Orchestrator và các AI Agent/provider trong toàn bộ AI Software Factory.

GitHub là **nguồn dữ liệu chuẩn** cho toàn Factory. Root và ai-coordination/ chứa chính sách/tài nguyên dùng chung; mỗi project có mã nguồn, trạng thái, task và tài liệu riêng trong projects/<project-id>/. Staging/intake chỉ là nơi tiếp nhận, không phải nguồn chuẩn cuối cùng.

## Quy trình chính: chỉ ba hành động của Product Owner

1. **ChatGPT Web:** trao đổi để xác định sản phẩm, kiến trúc và yêu cầu; nhận Product Brief cùng một prompt hoàn chỉnh để dán vào Google AI Studio.
2. **Google AI Studio Build:** tạo nền tảng ban đầu, ghi báo cáo/manifest và đồng bộ handoff package lên GitHub intake.
3. **PowerShell Orchestrator:** mở Orchestrator, nêu mục tiêu phát triển tiếp theo. Orchestrator xác minh handoff, chia task, chọn model, quản lý worktree, theo dõi, kiểm thử và tạo PR.

Quy trình chi tiết và mẫu bàn giao: [handoff/README.md](handoff/README.md).

## Hai bộ nhớ độc lập

- **ChatGPT Web Memory:** repository Private riêng `IamLongLou/ChatGPT-Web-Memory-SaoLuuTelegram`, chỉ dành cho ChatGPT Web và người dùng. Lưu lịch sử thảo luận có cấu trúc, bối cảnh, phương án, câu hỏi mở và checkpoint. Không cấp quyền cho Orchestrator hay các AI thực thi.
- **AI Team Memory:** thư mục [memory/](memory/README.md) trong repository Private này. Lưu quyết định đã duyệt, trạng thái sản phẩm, task, handoff, code/test evidence và nhật ký vận hành.

Chỉ các quyết định và yêu cầu đã được người dùng phê duyệt, sau khi loại bỏ thông tin nhạy cảm, mới được chuyển qua [Bridge Contract](memory/BRIDGE_CONTRACT.md). Không mirror toàn bộ chat transcript.

Tài liệu:
- [Current team memory checkpoint](memory/SESSION_STATE.md)
- [Approved decisions](memory/APPROVED_DECISIONS.md)
- [Session log template](memory/SESSION_LOG_TEMPLATE.md)
- [Memory policy](memory/README.md)
- [Latest approved bridge: Execution Gateway boundaries (MEM-007)](memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md)

## Vai trò mặc định

- **Product Owner:** tổng chỉ huy; duyệt phạm vi, quyết định sản phẩm, merge và deploy.
- **ChatGPT Web:** cố vấn chính; phân tích, thiết kế, kiến trúc, Product Brief và prompt cho AI Studio.
- **Google AI Studio Build:** tạo cấu trúc/project foundation ban đầu và bàn giao qua GitHub.
- **PowerShell Orchestrator:** bộ điều phối trung tâm; intake, AI Planner, Model Router, Agent Manager, Quality Control, Usage Manager.
- **AI Planner:** model được cấu hình, ban đầu có thể dùng Gehihi 01; nhiệm vụ là chia mục tiêu thành các task có cấu trúc.
- **Coding Agents:** OpenCode/CLI/API kết nối Z.ai, Qwen, Mistral, Groq, Cerebras và các provider phù hợp.
- **Codex 01/02/08:** tài nguyên chuyên gia/review cho việc phù hợp; không dùng quota Codex cho mọi tác vụ thường ngày.
- **GitHub:** bộ nhớ và nguồn dữ liệu chung; không tự làm các chatbot chia sẻ lịch sử hội thoại.

## Tài liệu điều phối

- `AI_WORKFLOW.md`: vai trò, quyền, vòng đời task, review, test và bảo mật.
- Project task boards: `projects/<project-id>/ai-coordination/TASK_BOARD.md`.
- Project state/handoff: `projects/<project-id>/PROJECT_STATE.md` và hồ sơ bàn giao theo project.
- `handoff/README.md`: quy trình ba giai đoạn.
- `handoff/templates/`: mẫu Product Brief, AI Studio prompt/report, manifest và Orchestrator intake receipt.
- `memory/`: bộ nhớ vận hành của toàn đội AI.
- `reports/AGENT_REVIEW_TEMPLATE.md`: mẫu review chung cho mọi provider/Agent.

## Bắt đầu một phiên AI mới

1. Đọc root `AI_CONTEXT.md`, `PROJECTS.md` và `FACTORY_STATE.md`.
2. Đọc `AI_WORKFLOW.md`, `handoff/README.md` và `memory/README.md`.
3. Đọc `memory/SESSION_STATE.md` và `memory/APPROVED_DECISIONS.md`.
4. Khi được giao project, đọc `projects/<project-id>/README.md`, `AI_CONTEXT.md`, `PROJECT_STATE.md` và `ai-coordination/TASK_BOARD.md` của project.
5. Đọc kiến trúc và ADR trong thư mục project được giao.
5. Xác nhận repository, branch và commit trước khi nhận việc.

## Nguyên tắc an toàn

- Không đưa Bot Token, API Hash, session, mật khẩu, file database thật hay dữ liệu cá nhân vào GitHub hoặc báo cáo AI.
- Không chạy upload Telegram thật nếu chưa có môi trường thử nghiệm và phê duyệt rõ.
- Không tuyên bố kiểm thử thành công khi chưa có lệnh và bằng chứng thực tế.
- Không cho hai AI cùng ghi lên một branch.
- Không force-push, auto-merge hoặc ghi trực tiếp vào `main`.
- Không chạy local model mặc định; ưu tiên API từ xa để giảm tải CPU/GPU/RAM.


## Ranh giới monorepo

Không đặt source code, package manifest hoặc tài liệu sản phẩm trực tiếp tại root. Mọi project mới phải nằm dưới projects/<project-id>/ và được đăng ký trong PROJECTS.md. Các AI Agent chỉ được sửa project được giao, trừ khi task ghi rõ phạm vi Factory-wide.
