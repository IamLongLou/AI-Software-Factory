# Điều phối AI — AI Software Factory

## Mục đích

Thư mục này chứa các tài liệu điều phối dùng chung cho toàn Factory: quy trình AI, hợp đồng brief/handoff, template, bộ nhớ vận hành đã được phép công bố, thiết kế provider và mẫu review. Đây không phải nơi chứa source code hoặc task board riêng của một sản phẩm. Tra `../../reference/file-map.md` để xem chức năng chính xác của từng file.

## Ranh giới repository

- Quy tắc Factory, mẫu dùng chung và bộ nhớ vận hành AI Team: root repository và `./`.
- Mã nguồn sản phẩm/thử nghiệm, manifest build, yêu cầu, kiến trúc, task board, kiểm thử và trạng thái riêng: `projects/<project-id>/`.
- Repository AI Software Factory là Public. Mọi nội dung được commit phải được xem là thông tin công khai.
- Chỉ công bố tài liệu kỹ thuật/vận hành, trạng thái, kết quả và artifact đã được Product Owner chấp thuận.
- Mỗi task và handoff phải nêu Project ID. Agent dự án không được sửa project khác hoặc quy tắc Factory nếu task không cấp rõ phạm vi đó.

## Quy trình nghiên cứu và tham mưu Tầng 1–2

Luồng chuẩn: **PO Problem → chatbot tạo đồng thời Prompt 1 + Prompt 2 → Prompt 1 chạy SRC Discovery → đưa SRC vào AI Conversation → thảo luận Giai đoạn 1 → gửi Prompt 2 → tiếp tục Giai đoạn 2 → DeepSeek tổng hợp → PO quyết định**.

- Prompt 1 dành cho Gemini Notebook (NotebookLM/NBLM) SRC Discovery.
- Prompt 2 dành cho AI Advisory Council Continuation; được tạo ngay từ đầu nhưng chỉ gửi sau khi Giai đoạn 1 đã hoàn tất.
- Giai đoạn 1 nhận vấn đề/Research Contract và toàn bộ SRC trong Conversation Topic/ngữ cảnh khởi tạo. Không gửi Prompt 2 trước.
- Prompt 2 không giả định biết SRC hoặc transcript; khi nhận, AI phải đọc history thực tế, lập Continuity Map và tiếp tục, không reset.
- Chuẩn độ dài: Prompt 1 NBLM tối đa 3.200 ký tự, mục tiêu 2.500–2.700; Prompt 2 AI Conversation không có trần kỹ thuật nhưng phải cô đọng, bỏ lặp và văn thừa.
- Chỉ xuất đúng hai khối prompt; không kèm Research Contract, command, handoff hoặc prompt thứ ba. Xem [đặc tả sinh hai prompt](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).
- Nếu extension không cho gửi tiếp sau final summary hoặc không cấp đủ history, dùng Continuation Packet có Research Contract, SRC, transcript giai đoạn 1, summary và Prompt 2 nguyên văn.
- Hội đồng hiện tại PO muốn dùng: ChatGPT (Lead Deep Researcher), Gemini/Gehihi (Independent Researcher/Challenger), DeepSeek (participant + Lead Synthesizer). Các user khác có thể chọn membership khác.
- DeepSeek phải vừa là participant vừa là Summarizer nếu muốn nó tranh luận và viết kết luận.

Xem [đặc tả luồng Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md), [nghiên cứu thiết kế hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md), [đặc tả tạo Prompt 2](../../research/prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md), [runbook](QUY_TRINH_BAN_THAM_MUU.md) và [hướng dẫn PO](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).


## Bộ nhớ vận hành AI Team

Thư mục `memory/` lưu các quyết định Factory đã duyệt, trạng thái vận hành, quy ước công bố thông tin và các hồ sơ kỹ thuật được phép chia sẻ. Đây là bộ nhớ vận hành của AI Team, tập trung vào quyết định, trạng thái và kết quả kỹ thuật đã được duyệt.

Các tệp chính:
- [memory/README.md](memory/README.md) — cấu trúc và quy tắc bộ nhớ vận hành.
- [memory/SESSION_STATE.md](memory/SESSION_STATE.md) — trạng thái vận hành hiện tại.
- [memory/APPROVED_DECISIONS.md](memory/APPROVED_DECISIONS.md) — quyết định đã được Product Owner chấp thuận.
- [memory/BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md) — quy trình xem xét và công bố thông tin đã được duyệt.

## Vai trò

- **Product Owner:** người dùng, Commander và người ra quyết định cuối cùng.
- **AI Conversation:** không gian giao tiếp trung tâm Tầng 2, Web-tab first; pool khởi đầu ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Số participant active phụ thuộc số tab người dùng mở/bind và còn khả dụng.
- **AI Conversation Manager:** mục tiêu kiến trúc quản lý tab, room, context, lượt nói, status và lịch sử; chưa triển khai.
- **YandexGPT:** Independent API Reviewer theo MEM-009; không thay thế AI Conversation/Web Peer.
- **Google AI Studio Build:** công cụ dựng scaffold/prototype ban đầu sau khi được duyệt.
- **Điều phối:** Level 0 manual đã chọn; GitHub + IntelliJ + Cline/Roo Code + Gemini Free là baseline PoC, Copilot fallback. JetBrains Air không phải baseline. Orchestrator riêng chưa triển khai; script nhỏ chỉ xem xét khi có nhu cầu được đo.
- **AI Planner / Coding Agents / Reviewers:** vai trò sẽ được cấu hình sau khi đánh giá năng lực model/runtime, quyền hạn và quota.
- **GitHub:** nơi lưu artifact đã duyệt, lịch sử thay đổi và dấu vết review.

## Tài liệu dùng chung

- [AI_WORKFLOW.md](AI_WORKFLOW.md) — vai trò, vòng đời, Git, review, kiểm thử, bảo mật và tài nguyên.
- [HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md) — hướng dẫn tiếng Việt: chatbot tạo 2 prompt; NotebookLM tìm SRC; kết quả được chuyển vào AI Conversation.
- [QUY_TRINH_BAN_THAM_MUU.md](QUY_TRINH_BAN_THAM_MUU.md) — runbook chuẩn bị 2 prompt, SRC Discovery và tranh biện đa AI; ChatGPT phân tích sâu hơn và DeepSeek tổng hợp Summary cuối.
- [Đặc tả luồng nghiên cứu Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md) — nguồn chuẩn về hai đầu ra, trình tự chuyển nội dung và vòng đối chiếu.
- [../../reference/file-map.md](../../reference/file-map.md) — chức năng từng file Markdown và nguồn chuẩn theo loại thông tin.
- [handoff/README.md](handoff/README.md) — quy trình brief/handoff và Task Continuity.
- [handoff/templates/](handoff/templates/) — Product Brief, báo cáo bàn giao, manifest và mẫu tiếp nhận.
- [memory/README.md](memory/README.md) — chính sách bộ nhớ vận hành AI Team.
- [memory/SESSION_STATE.md](memory/SESSION_STATE.md) — trạng thái vận hành toàn Factory.
- [memory/APPROVED_DECISIONS.md](memory/APPROVED_DECISIONS.md) — quyết định đã được Product Owner chấp thuận.
- [memory/BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md) — quy trình xem xét và công bố thông tin.
- [reports/AGENT_REVIEW_TEMPLATE.md](reports/AGENT_REVIEW_TEMPLATE.md) — mẫu đánh giá độc lập/ý kiến thứ hai.
- [providers/YANDEXGPT_ADVISOR_DESIGN.md](providers/YANDEXGPT_ADVISOR_DESIGN.md) — kiến trúc cố vấn YandexGPT và tích hợp GitHub.

Task board và trạng thái từng project nằm trong thư mục project tương ứng, không nằm ở cấp dùng chung.

## Bắt đầu một phiên AI mới

1. Đọc ../../../AI_CONTEXT.md, README.md, ../projects-index.md và ../factory-state.md ở root.
2. Đọc AI_WORKFLOW.md, handoff/README.md và memory/README.md.
3. Đọc memory/SESSION_STATE.md và memory/APPROVED_DECISIONS.md.
4. Xác định Project ID được giao trong ../projects-index.md.
5. Với project đó, đọc README.md, ../../../AI_CONTEXT.md, PROJECT_STATE.md và ../../../projects/telegram-auto-backup/ai-coordination/TASK_BOARD.md.
6. Đọc tài liệu kiến trúc/ADR/kiểm thử liên quan; sau đó xác minh branch, commit nền và phạm vi task trước khi sửa.

## An toàn và quyền quyết định

- Product Owner giữ quyền cuối cùng đối với phạm vi, thay đổi kiến trúc, chi phí, tác động bên ngoài, merge và release.
- Không ghi trực tiếp vào main, force-push, auto-merge hoặc deploy nếu chưa được duyệt.
- Không lưu secret, dữ liệu cá nhân, bản sao lưu thật hoặc nội dung chưa được phép công bố trên GitHub.
- Không thực hiện thao tác Telegram thật nếu chưa được cho phép rõ ràng.
- Không tắt antivirus/cơ chế bảo mật hoặc làm yếu Windows Security.
- Không chạy model cục bộ theo mặc định; ưu tiên suy luận từ xa và giới hạn tài nguyên máy.
- Không tuyên bố kiểm thử đã PASS nếu không có lệnh và bằng chứng.
