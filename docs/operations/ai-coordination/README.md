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

Luồng manual-first: **ChatGPT Web chuẩn bị SRC Discovery & Research Prompt + Council Prompt → NotebookLM/PO tìm, chọn và thêm SRC → NotebookLM nghiên cứu grounded → AI Conversation tranh biện với membership do PO chọn → ChatGPT phân tích sâu hơn → DeepSeek tổng hợp → PO phê duyệt**. Nếu Notebook trống, phải discovery nguồn trước; không yêu cầu báo cáo grounded khi chưa có SRC. Council Handoff mặc định 120–200 từ.

1. ChatGPT Web hoặc AI provider do PO chọn tạo bốn khối theo hợp đồng định dạng dùng chung: NotebookLM Research Prompt (5 mục), SRC Discovery Command, Research Command và AI Advisory Council Prompt.
2. Nếu Notebook chưa có SRC, PO yêu cầu NotebookLM tìm nguồn qua Discover sources/Web research nếu có; nếu không, dùng Search Brief/truy vấn để tìm ứng viên.
3. PO kiểm tra, chọn và tự thêm nguồn vào NotebookLM.
4. Sau khi có SRC, PO chạy Research Command; NotebookLM trả lời theo đúng năm mục và deliverables, nêu căn cứ/giới hạn/câu hỏi phản biện, Council Handoff 120–200 từ ở đầu.
5. PO ghép Council Handoff với Council Prompt và đưa vào AI Conversation; PO chọn membership theo từng phiên.
6. Các AI cùng đọc và phản biện lẫn nhau qua các vòng có giới hạn; ChatGPT phân tích sâu hơn, DeepSeek tổng hợp Summary cuối.
7. PO xem xét, yêu cầu làm rõ nếu cần và phê duyệt.

Lưu toàn bộ phản hồi gốc của NotebookLM và AI Council trong file làm việc riêng Note-thao-luan.md bên ngoài repository Public; không commit transcript thô hoặc nội dung chưa được duyệt.

Nếu ChatGPT hết phiên, DeepSeek có thể tổng hợp kết quả hiện có và phải ghi rõ phần phân tích sâu còn thiếu. Nếu DeepSeek không khả dụng, Product Owner chọn người tổng hợp thay thế. Không giả định NotebookLM và AI Conversation đã tích hợp tự động.

Xem [đặc tả luồng Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md), [hướng dẫn sử dụng](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md) và [runbook Ban tham mưu](QUY_TRINH_BAN_THAM_MUU.md).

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
- [HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md) — hướng dẫn tiếng Việt: ChatGPT tạo hai prompt, NotebookLM trả lời, sau đó mở Council.
- [QUY_TRINH_BAN_THAM_MUU.md](QUY_TRINH_BAN_THAM_MUU.md) — runbook chuẩn bị prompt, NotebookLM research, tranh biện đa AI; ChatGPT phân tích sâu hơn và DeepSeek tổng hợp Summary cuối.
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
