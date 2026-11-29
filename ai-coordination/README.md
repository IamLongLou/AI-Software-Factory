# Điều phối AI — AI Software Factory

## Mục đích

Thư mục này chứa hệ thống điều phối có thể tái sử dụng cho toàn Factory: quy tắc quy trình, giao thức/mẫu bàn giao, bộ nhớ vận hành AI Team và mẫu đánh giá dùng chung. Đây không phải nơi chứa mã nguồn hoặc task board riêng của một sản phẩm.

## Ranh giới repository

- Quy tắc Factory, mẫu dùng chung và bộ nhớ AI Team: root repository và \`ai-coordination/\`.
- Mã nguồn sản phẩm/thử nghiệm, manifest build, yêu cầu, kiến trúc, task board, kiểm thử và trạng thái: \`projects/<project-id>/\`.
- Bộ nhớ thảo luận ChatGPT: repository Private riêng, không cấp quyền cho Orchestrator hoặc Agent dự án.
- Repository hiện tại là Public; mọi tài liệu trong đó phải được rà soát như nội dung công khai.
- Mỗi task và handoff phải nêu Project ID. Agent dự án không được sửa project khác hoặc quy tắc Factory nếu task không cấp rõ quyền đó.

## Quy trình tiêu chuẩn

1. ChatGPT Web hỗ trợ người dùng nghiên cứu, phân tích và chuẩn bị Product/Experiment Brief; thảo luận riêng và prompt nội bộ được lưu trong bộ nhớ Private.
2. Người dùng duyệt phạm vi và các quyết định chính.
3. Google AI Studio Build có thể dựng scaffold/prototype ban đầu theo brief đã duyệt.
4. Gói bàn giao đi vào đích intake cô lập. Không giả định AI Studio có thể nhắm trực tiếp tới thư mục project lồng trong monorepo.
5. Orchestrator xác minh repository nguồn, branch, commit SHA, manifest, sai lệch kiến trúc, secret và xung đột.
6. Artifact project được chấp nhận sẽ được nhập dưới \`projects/<project-id>/\` trên branch/worktree cô lập.
7. Agent triển khai, review và kiểm thử trong phạm vi được giao.
8. Product Owner xem xét Pull Request và quyết định merge/release cuối cùng.

Xem [handoff/README.md](handoff/README.md) để biết quy trình chi tiết.

## Hai hệ thống bộ nhớ

- **Bộ nhớ thảo luận ChatGPT:** repository Private riêng. Lưu hội thoại theo phiên, phân tích riêng, phương án, ý tưởng, prompt nội bộ/thử nghiệm và câu hỏi còn mở. Chỉ người dùng và ChatGPT Web được truy cập.
- **Bộ nhớ vận hành AI Team:** thư mục \`memory/\` trong repository Public này. Chỉ lưu quyết định đã duyệt, trạng thái vận hành, artifact kỹ thuật và bridge record đã được làm sạch để chia sẻ.

Chỉ nội dung được người dùng chấp thuận rõ ràng và đã làm sạch mới được đưa vào bộ nhớ AI Team theo [BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md). Không sao chép transcript chat thô hoặc prompt nội bộ.

## Vai trò

- **Product Owner:** người dùng, Commander và người ra quyết định cuối cùng.
- **ChatGPT Web:** cố vấn chính về nghiên cứu, phân tích và thiết kế.
- **Google AI Studio Build:** công cụ dựng scaffold/prototype ban đầu sau khi được duyệt.
- **PowerShell Orchestrator:** lớp điều phối và kiểm soát thực thi được lên kế hoạch; chưa triển khai.
- **AI Planner / Coding Agents / Reviewers:** vai trò sẽ được cấu hình sau khi đánh giá năng lực model/runtime, quyền hạn và quota. OpenCode và các provider bổ sung vẫn là ứng viên, chưa phải tích hợp đang hoạt động.
- **GitHub:** nơi lưu artifact công khai đã duyệt, lịch sử thay đổi và review.

## Tài liệu dùng chung

- [AI_WORKFLOW.md](AI_WORKFLOW.md) — vai trò, vòng đời, Git, review, kiểm thử, bảo mật và tài nguyên.
- [handoff/README.md](handoff/README.md) — quy trình bàn giao ba giai đoạn.
- [handoff/templates/](handoff/templates/) — Product Brief, báo cáo bàn giao, manifest và mẫu tiếp nhận; prompt nội bộ không được lưu ở đây.
- [memory/README.md](memory/README.md) — chính sách bộ nhớ AI Team.
- [memory/SESSION_STATE.md](memory/SESSION_STATE.md) — trạng thái vận hành toàn Factory.
- [memory/APPROVED_DECISIONS.md](memory/APPROVED_DECISIONS.md) — quyết định đã được Product Owner chấp thuận.
- [memory/BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md) — quy tắc chuyển nội dung đã duyệt từ bộ nhớ riêng.
- [reports/AGENT_REVIEW_TEMPLATE.md](reports/AGENT_REVIEW_TEMPLATE.md) — mẫu đánh giá độc lập/ý kiến thứ hai.

Task board và trạng thái từng project nằm trong thư mục project tương ứng, không nằm ở cấp dùng chung.

## Bắt đầu một phiên AI mới

1. Đọc AI_CONTEXT.md, README.md, PROJECTS.md và FACTORY_STATE.md ở root.
2. Đọc AI_WORKFLOW.md, handoff/README.md và memory/README.md.
3. Đọc memory/SESSION_STATE.md và memory/APPROVED_DECISIONS.md.
4. Xác định Project ID được giao trong PROJECTS.md.
5. Với project đó, đọc README.md, AI_CONTEXT.md, PROJECT_STATE.md và ai-coordination/TASK_BOARD.md.
6. Đọc tài liệu kiến trúc/ADR/kiểm thử liên quan; sau đó xác minh branch, commit nền và phạm vi task trước khi sửa.

## An toàn và quyền quyết định

- Product Owner giữ quyền cuối cùng đối với phạm vi, thay đổi kiến trúc, chi phí, tác động bên ngoài, merge và release.
- Không ghi trực tiếp vào main, force-push, auto-merge hoặc deploy nếu chưa được duyệt.
- Không lưu secret, dữ liệu cá nhân, bản sao lưu thật hoặc Telegram session trên GitHub.
- Không thực hiện thao tác Telegram thật nếu chưa được cho phép rõ ràng.
- Không tắt antivirus/cơ chế bảo mật hoặc làm yếu Windows Security.
- Không chạy model cục bộ theo mặc định; ưu tiên suy luận từ xa và giới hạn tài nguyên máy.
- Không tuyên bố kiểm thử đã PASS nếu không có lệnh và bằng chứng.
