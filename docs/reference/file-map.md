# Bản đồ file và chức năng — AI Software Factory

**Mục đích của tài liệu:** giúp người đọc, người đóng góp và AI agent xác định đúng file cần đọc/sửa, hiểu file đó chịu trách nhiệm về nội dung gì và tránh tạo nội dung trùng lặp hoặc ghi trạng thái vào sai chỗ.

**Phạm vi:** 78 file Markdown theo cây repository hiện tại, cùng các file hỗ trợ khác. Bản đồ điều hướng tới nguồn chuẩn; không thay thế nội dung của chúng.

## 1. Cách đọc và nguyên tắc sử dụng

- Bắt đầu từ `README.md`; đọc `docs/overview/vision-and-direction.md` để hiểu ý đồ, rồi `AI_CONTEXT.md` và `docs/operations/factory-state.md` để hiểu quy tắc và trạng thái.
- Dùng bản đồ này để tìm đúng tài liệu. Khi cần sửa, sửa **file sở hữu nội dung đó**, không chép lại sang file khác.
- Mỗi tài liệu nên có một trách nhiệm chính. README của thư mục là trang điều hướng; không biến README thành bản sao toàn bộ nội dung của các tài liệu con.
- Nội dung đã được Product Owner phê duyệt phải nằm trong hồ sơ quyết định tương ứng. Ý tưởng, câu hỏi và ứng viên nghiên cứu không được ghi thành quyết định đã duyệt.
- Trạng thái hiện tại phải nằm trong file trạng thái tương ứng; changelog và hồ sơ archive chỉ ghi lịch sử.
- Mọi AI tuân [AI Rulebook](../governance/AI_RULEBOOK.md); [Writing Standard](../governance/writing-standard.md) hướng dẫn trình bày. Giữ nguyên evidence và lịch sử.
- Bản đồ này chỉ mô tả file Markdown. Chức năng source code được xác định bởi module, interface, test và tài liệu thiết kế.

## 2. Nguồn chuẩn theo loại thông tin

| Loại thông tin | File chịu trách nhiệm chính | Không dùng thay thế bằng |
|---|---|---|
| Ý đồ, mục đích và hướng phát triển Factory | [VISION_AND_DIRECTION.md](../overview/vision-and-direction.md) | Changelog hoặc tài liệu phiên |
| Bộ quy tắc gốc cho mọi AI, chatbot, Agent, prompt và AI Conversation | [AI_RULEBOOK.md](../governance/AI_RULEBOOK.md) | Prompt đơn lẻ hoặc instruction provider |
| Bối cảnh, quyền hạn và quy trình riêng của Factory | [AI_CONTEXT.md](../../AI_CONTEXT.md), [AGENTS.md](../../AGENTS.md) | Bộ quy tắc gốc |
| Hướng dẫn trình bày chi tiết theo Tinh-gọn-mạnh | [Writing Standard](../governance/writing-standard.md) | Bản sao Global Instruction |
| Hướng dẫn trình bày chi tiết theo Tinh-gọn-mạnh | [Writing Standard](../governance/writing-standard.md) | Bản sao Global Instruction hoặc policy riêng |
| Quyết định đã được Product Owner phê duyệt | [APPROVED_DECISIONS.md](../operations/ai-coordination/memory/APPROVED_DECISIONS.md) | OPEN_TOPICS, đề xuất hoặc biên bản nghiên cứu |
| Trạng thái hiện tại toàn Factory | [docs/operations/factory-state.md](../operations/factory-state.md) | Changelog, session log hoặc PR chưa merge |
| Trạng thái hiện tại của một project | [PROJECT_STATE.md](../../projects/telegram-auto-backup/PROJECT_STATE.md) của project đó | Handoff archive hoặc ROADMAP |
| Task và portfolio cấp Factory | GitHub Issues / Projects (theo baseline Level 0–1) | Tạo task database riêng hoặc bản Markdown trùng lặp |
| Task board thủ công hiện có của Telegram | [TASK_BOARD.md](../../projects/telegram-auto-backup/ai-coordination/TASK_BOARD.md) | Trạng thái của toàn Factory |
| Kiến trúc tổng thể năm tầng: Tầng 1 Idea/SRC; Tầng 2 Advisory; Tầng 3 Builder; Tầng 4 chuẩn bị nền tảng; Tầng 5 AI Agent Organization & SDLC Execution gồm Paperclip, LangGraph, Workforce, Runtime/AI Access, QA và Delivery | [FACTORY_ARCHITECTURE.md](../architecture/factory-architecture.md) | Blueprint phòng ban hoặc tool shortlist |
| Thiết kế chi tiết Tầng 5: Paperclip, LangGraph, Agent Workforce, Runtime & AI Access/Gateway Router, QA/Quality Gates, Product Delivery và Human/Governance/Quota capabilities | [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](../architecture/tiers/tier-5/architecture.md) | Mô hình phòng ban hoặc danh mục công cụ |
| Tầng 1 — NotebookLM automation: API/MCP hiện có, giới hạn hỏi đáp, browser PoC, PO gate và fallback; manual-first vẫn là baseline | [tier-1-notebooklm-automation.md](../architecture/tiers/tier-1-notebooklm-automation.md) | Workflow Tầng 1–2 hiện hành; không dùng research proposal thay quyết định đã duyệt |
| Tầng 2 — Universal AI Connector: browser, ACP, IDE-native, API/MCP, connector contract, reuse và PoC | [tier-2-universal-ai-connectors.md](../research/ai-coordination/tier-2-universal-ai-connectors.md) | Tier 2 architecture baseline; không coi endpoint/connector chưa PoC là đã hỗ trợ |
| Đặc tả Tầng 2 AI Conversation Web-tab first, provider pool, room, context, quota, tab binding và modes | [docs/architecture/tiers/tier-2-ai-conversation.md](../architecture/tiers/tier-2-ai-conversation.md) | Kiến trúc tổng thể hoặc danh mục provider |
| Quy trình Tầng 1–2: tạo đồng thời P1 NotebookLM Evidence Discovery + P2 Council Debate; P1 chạy trước; SRC Pack được giao qua Message to agents ở Round 3; 4 rounds + Final Summary | [tier-1-2-research-council-workflow.md](../architecture/tiers/tier-1-2-research-council-workflow.md) | Workflow manual-first: Conversation Topic = P2; Message to agents = SRC Evidence Pack; Round 1–2 debate, Round 3 evidence review, Round 4 rebuttal, Gemini Summary. | Khi thay đổi trình tự hoặc hợp đồng đầu ra của luồng nghiên cứu/tham mưu. |
| Runbook Ban tham mưu: P1 NotebookLM → PO kiểm tra Evidence Pack → P2 ở Conversation Topic + Pack ở Message to agents (Round 3) → 4 rounds + Gemini Final Summary | [QUY_TRINH_BAN_THAM_MUU.md](../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md) | Hướng dẫn vận hành hai prompt, cấu hình UI, vai trò ChatGPT/DeepSeek/Grok/Qwen và Gemini Summarizer-only. | Khi thay đổi luồng nghiên cứu/họp hội đồng. |
| Kiến trúc/tổ chức Orchestrator và phòng ban | [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../architecture/tiers/tier-5/organization-and-departments.md) | Tool shortlist hoặc session checkpoint |
| Thiết kế pipeline hai prompt | [two-prompt-council-pipeline.md](../research/ai-coordination/two-prompt-council-pipeline.md) | Nghiên cứu/thiết kế P1 NotebookLM Evidence Pack, P2 Council Debate, Message delivery Round 3, roles, final summary và PoC. | Khi thay đổi mô hình liên thông hai prompt hoặc kết quả PoC. |
| [TWO_PROMPT_GENERATION_SPEC.md](../research/prompts/TWO_PROMPT_GENERATION_SPEC.md) | Chuẩn sinh đúng hai prompt: P1 SRC Evidence Discovery và P2 Council Debate & Evidence Review; ngưỡng P1, vai trò, vòng và output. | Khi thay đổi cấu trúc/độ dài/đầu ra hai prompt. |
| [AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md](../research/prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md) | Đặc tả P2 cũ, chỉ lưu để truy vết lịch sử; đã superseded bởi TWO_PROMPT_GENERATION_SPEC.md, không dùng làm prompt hiện hành. | Khi cần tra cứu thiết kế continuation cũ. |
| [TOOLING_LANDSCAPE.md](../research/tooling-landscape.md) | Suy đoán từ tên nhà cung cấp |
| Quy trình phối hợp và kiểm chứng AI | [AI_WORKFLOW.md](../operations/ai-coordination/AI_WORKFLOW.md) | Transcript chat |
| PoC Message to agents nhận SRC Evidence Pack | [scheduled-src-evidence-message-poc.md](../research/ai-coordination/scheduled-src-evidence-message-poc.md) | Kiểm chứng delivery đầu Round 3, 4 rounds và Final Summary riêng; không khẳng định đã đạt trước khi test. | Khi đánh giá hành vi extension. |
| Quy trình brief/handoff/continuity | [handoff/README.md](../operations/ai-coordination/handoff/README.md) | Template đơn lẻ |
| Kết quả kiểm thử Telegram | [TEST_REPORT.md](../../projects/telegram-auto-backup/docs/reports/TEST_REPORT.md) | Kế hoạch test hoặc báo cáo AI không có bằng chứng |
| Quyết định kỹ thuật riêng của Telegram | Các ADR trong [docs/decisions/](../../projects/telegram-auto-backup/docs/decisions/README.md) | ARCHITECTURE.md hoặc ROADMAP nếu cần biết quyết định gốc |
| Lịch sử di chuyển hoặc bàn giao cũ | docs/archive/migrations/migration-map.md và archive tương ứng | Trạng thái vận hành hiện tại |

## 3. Tài liệu cấp root — quản trị và định hướng Factory

| File | Mục đích và chức năng | Khi nào cập nhật |
|---|---|---|
| [README.md](../../README.md) | Cửa vào repository: giới thiệu Factory, nguyên tắc chính, cấu trúc và thứ tự bắt đầu đọc. Chỉ tóm tắt và dẫn link, không chứa toàn bộ đặc tả. | Khi thay đổi cấu trúc, project mới hoặc đường dẫn đọc chính. |
| [docs/reference/file-map.md](file-map.md) | Bản đồ điều hướng Markdown: phân loại mục đích, trách nhiệm, thời điểm cập nhật và nguồn chuẩn của từng tài liệu. Tự mô tả chính nó trong mục này. | Khi thêm, xóa, đổi tên hoặc chuyển file; kiểm tra lại toàn bộ danh mục và liên kết. |
| [AI_RULEBOOK.md](../governance/AI_RULEBOOK.md) | Bộ quy tắc gốc bắt buộc cho mọi AI, chatbot, Agent, prompt và AI Conversation trên toàn Factory. | Khi Product Owner duyệt quy tắc chung mới. |
| [AI_CONTEXT.md](../../AI_CONTEXT.md) | Bối cảnh, quyền quyết định, phạm vi repository, bảo mật, quota, Git và bằng chứng của Factory. | Khi thay đổi chính sách vận hành riêng của Factory. |
| [writing-standard.md](../governance/writing-standard.md) | Hướng dẫn triển khai cách trình bày Tinh-gọn-mạnh; kế thừa AI Rulebook. | Khi cần chi tiết hóa chuẩn viết. |
| [docs/operations/factory-state.md](../operations/factory-state.md) | Ảnh chụp trạng thái vận hành hiện tại: baseline được duyệt, stack, mức sẵn sàng, rủi ro và công việc tiếp theo. Đây là trang trạng thái ngắn gọn của Factory. | Sau quyết định, PoC, merge hoặc thay đổi trạng thái quan trọng. |
| [docs/operations/projects-index.md](../operations/projects-index.md) | Danh mục project: ID, tên, đường dẫn, vai trò và trạng thái tóm tắt. Không chứa backlog chi tiết của từng project. | Khi thêm/đổi tên/đóng project hoặc thay đổi trạng thái tổng quan. |
| [docs/archive/migrations/migration-map.md](../archive/migrations/migration-map.md) | Hồ sơ lịch sử ánh xạ đường dẫn cũ sang cấu trúc monorepo mới. Dùng để tra cứu lịch sử chuyển đổi, không dùng làm hướng dẫn cấu trúc hiện tại. | Chỉ bổ sung khi có đợt di chuyển cấu trúc mới. |
| [docs/architecture/tiers/tier-2-ai-conversation.md](../architecture/tiers/tier-2-ai-conversation.md) | Đặc tả Tầng 2 Web-tab first: participant/tab binding, modes, context, quota, security và PoC. Thiết kế không đồng nghĩa đã triển khai. | Khi thay đổi kiến trúc Tầng 2 hoặc có kết quả PoC. |
| [tier-1-2-research-council-workflow.md](../architecture/tiers/tier-1-2-research-council-workflow.md) | Đặc tả luồng manual-first: tạo đúng 2 prompt; SRC mở Giai đoạn 1 trên AI Conversation; chỉ gửi Prompt 2 sau khi Giai đoạn 1 kết thúc. | Khi thay đổi trình tự hoặc hợp đồng đầu ra của luồng nghiên cứu/tham mưu. |

## 4. Tài liệu Factory — mục đích, nguyên tắc và kiến trúc

| File | Mục đích và chức năng | Khi nào cập nhật |
|---|---|---|
| [VISION_AND_DIRECTION.md](../overview/vision-and-direction.md) | Giải thích cho người mới vì sao Factory tồn tại, mục tiêu tối thượng, triết lý Adopt → Adapt → Build → Own và lộ trình phát triển. Đây là tài liệu onboarding về ý đồ, không phải trạng thái triển khai. | Khi định hướng chiến lược thay đổi được Product Owner chấp thuận. |
| [AI_RULEBOOK.md](../governance/AI_RULEBOOK.md) | Bộ quy tắc gốc điều chỉnh cách mọi AI suy nghĩ trong phạm vi nhiệm vụ, giao tiếp, tạo prompt, phản biện và tạo artifact; không thay thế platform safety hoặc quyền phê duyệt của con người. | Khi thay đổi chuẩn toàn cục dành cho AI. |
| [CHARTER.md](../governance/charter.md) | Điều lệ nền tảng: sứ mệnh, phạm vi, nguyên tắc quản trị, vai trò, quy trình chung và giới hạn quyền. | Khi thay đổi nguyên tắc/cam kết cấp Factory. |
| [OPERATING_MODEL.md](../operations/operating-model.md) | Mô tả cách con người, advisors, execution agents, reviewer và orchestration phối hợp trong vòng đời công việc. | Khi thay đổi cách vận hành hoặc ranh giới vai trò. |
| [FACTORY_ARCHITECTURE.md](../architecture/factory-architecture.md) | Kiến trúc chuẩn năm tầng: Tầng 1–3 tạo/duyệt đầu vào sản phẩm; Tầng 4 chuẩn bị nền tảng; Tầng 5 vận hành AI Agent Organization & SDLC Execution với Paperclip, LangGraph, Agent Workforce, Runtime/AI Access, QA/Quality Gates và Product Delivery. | Khi Product Owner chấp thuận thay đổi kiến trúc tầng hoặc có PoC làm thay đổi baseline. |
| [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](../architecture/tiers/tier-5/architecture.md) | Kiến trúc chi tiết Tầng 5: Paperclip Company Management, LangGraph SDLC Orchestration, Agent Workforce, Runtime/AI Access, Provider Gateway/Router, QA/Quality Gates, Product Delivery, ba năng lực xuyên suốt, status matrix và PoC. | Khi thay đổi cấu trúc, hợp đồng tích hợp hoặc kết quả PoC Tầng 5. |
| [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../architecture/tiers/tier-5/organization-and-departments.md) | Blueprint phòng ban/Project Squad, Paperclip + LangGraph, Workforce, Runtime/AI Access, QA, Delivery, DoR/DoD và PoC. Đây là thiết kế, không phải deployment. | Khi có quyết định kiến trúc mới hoặc kết quả PoC làm thay đổi blueprint. |
| [TOOLING_LANDSCAPE.md](../research/tooling-landscape.md) | Phân biệt công cụ đã chọn làm baseline, công cụ đang thử nghiệm và ứng viên nghiên cứu; ghi điều kiện, trade-off và link nguồn. | Khi xác minh/cập nhật phiên bản, quota, license, bảo mật hoặc kết quả PoC. |
| [tier-3-cloud-builder-research.md](../research/ai-product-builder/tier-3-cloud-builder-research.md) | Kết quả Council và kế hoạch PoC cho Cloud AI Product Builder Tầng 3; shortlist PROPOSED, ranh giới T3/T5, free-tier constraints, acceptance và unknowns. | Khi có xác minh nguồn, kết quả PoC hoặc quyết định PO về Builder. |
| [AI_ROUNDTABLE_REQUIREMENTS_AND_OPENTEAM_AUDIT.md](../research/audits/ai-roundtable-requirements-and-openteam-audit.md) | Hồ sơ lịch sử yêu cầu roundtable nhiều AI và đánh giá OpenTeam, gồm kết luận NO-GO và tiêu chí lựa chọn thay thế. Không phải blueprint hiện hành của Tầng 2. | Khi có đánh giá hồi cứu hoặc ứng viên liên quan; không thay thế docs/architecture/tiers/tier-2-ai-conversation.md. |

## 5. Điều phối AI dùng chung — workflow, handoff và mẫu biểu

| File | Mục đích và chức năng | Khi nào cập nhật |
|---|---|---|
| [docs/operations/ai-coordination/README.md](../operations/ai-coordination/README.md) | Trang điều hướng cho toàn bộ quy trình AI dùng chung, bộ nhớ, provider, handoff và báo cáo. Không phải task board của một project. | Khi thêm/bớt nhóm tài liệu hoặc thay quy trình đọc. |
| [AI_WORKFLOW.md](../operations/ai-coordination/AI_WORKFLOW.md) | Quy trình làm việc: vai trò, vòng đời task, Git, review, test, bảo mật, quota, handoff và quyền. Là hướng dẫn vận hành chi tiết. | Khi thay đổi workflow hoặc baseline công cụ được duyệt. |
| [HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md](../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md) | Hướng dẫn thao tác bằng tiếng Việt cho Product Owner; là tài liệu sử dụng thực tế, không thay thế đặc tả kiến trúc. | Khi thay đổi cách sử dụng chatbot chuẩn bị, NotebookLM hoặc AI Conversation. |
| [QUY_TRINH_BAN_THAM_MUU.md](../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md) | Runbook cô đọng: P1/NotebookLM → PO kiểm tra Evidence Pack → P2 ở Conversation Topic + SRC Evidence Pack ở Message to agents (Round 3) → 4 rounds + Gemini Final Summary → PO decision. | Khi thay đổi trình tự hoặc hợp đồng đầu ra của phiên tham mưu. |
| [CHANGELOG.md](../operations/ai-coordination/CHANGELOG.md) | Nhật ký thay đổi theo thời gian; ghi sự kiện, PR/commit và phạm vi cập nhật. Không phải nguồn trạng thái hiện tại. | Sau thay đổi đã merge hoặc mốc tài liệu/kỹ thuật quan trọng. |
| [handoff/README.md](../operations/ai-coordination/handoff/README.md) | Quy trình chuẩn chuyển brief/task giữa người, AI và công cụ; định nghĩa continuity, evidence, takeover và trạng thái công việc. | Khi thay đổi hợp đồng handoff hoặc cách tiếp nhận công việc. |
| [AI_STUDIO_BUILD_PROMPT.md](../operations/ai-coordination/handoff/templates/AI_STUDIO_BUILD_PROMPT.md) | Yêu cầu và ràng buộc đưa cho Google AI Studio Build khi quyết định dùng nó để tạo scaffold/prototype. Không phải prompt bắt buộc cho mọi task. | Khi thay đổi điều kiện sử dụng builder hoặc tiêu chí scaffold. |
| [AI_STUDIO_HANDOFF_TEMPLATE.md](../operations/ai-coordination/handoff/templates/AI_STUDIO_HANDOFF_TEMPLATE.md) | Mẫu báo cáo đầu ra từ AI Studio: cấu trúc, file thay đổi, build/test, dependency, bảo mật, finding và bàn giao. | Khi thay đổi thông tin cần kiểm tra ở đầu ra builder. |
| [ORCHESTRATOR_INTAKE_TEMPLATE.md](../operations/ai-coordination/handoff/templates/ORCHESTRATOR_INTAKE_TEMPLATE.md) | Mẫu biên nhận/kiểm tra gói handoff cho lớp điều phối tương lai; hiện là template tham chiếu, không chứng minh Orchestrator đã hoạt động. | Khi thiết kế intake được kiểm chứng hoặc triển khai. |
| [PRODUCT_BRIEF_TEMPLATE.md](../operations/ai-coordination/handoff/templates/PRODUCT_BRIEF_TEMPLATE.md) | Mẫu brief định nghĩa vấn đề, người dùng, mục tiêu, scope, yêu cầu, kiến trúc, bảo mật và tiêu chí chấp nhận trước khi giao việc. | Khi cải thiện hợp đồng đầu vào sản phẩm/thử nghiệm. |
| [AGENT_REVIEW_TEMPLATE.md](../operations/ai-coordination/reports/AGENT_REVIEW_TEMPLATE.md) | Mẫu đánh giá độc lập: bối cảnh revision, bằng chứng, finding, mức độ, rủi ro và khuyến nghị. | Khi thay đổi chuẩn review hoặc yêu cầu evidence. |

## 6. Bộ nhớ vận hành AI Team — quyết định, trạng thái và công bố

| File | Mục đích và chức năng | Khi nào cập nhật |
|---|---|---|
| [memory/README.md](../operations/ai-coordination/memory/README.md) | Hướng dẫn cấu trúc, thứ tự khôi phục và quy tắc dùng bộ nhớ vận hành AI Team. | Khi thêm loại hồ sơ hoặc đổi quy trình phục hồi bối cảnh. |
| [APPROVED_DECISIONS.md](../operations/ai-coordination/memory/APPROVED_DECISIONS.md) | Sổ quyết định đã được Product Owner chấp thuận; ghi mã quyết định, hiệu lực và giới hạn phạm vi. Không đưa ý tưởng chưa duyệt vào đây. | Chỉ khi có quyết định mới hoặc làm rõ/phê duyệt lại quyết định cũ. |
| [BRIDGE_CONTRACT.md](../operations/ai-coordination/memory/BRIDGE_CONTRACT.md) | Hợp đồng lọc và chuyển thông tin từ trao đổi/nguồn riêng sang hồ sơ Factory public; bảo đảm có nguồn, trạng thái và kiểm soát dữ liệu. | Khi thay đổi quy tắc công bố hoặc luồng review. |
| [SESSION_STATE.md](../operations/ai-coordination/memory/SESSION_STATE.md) | Snapshot bàn giao phiên: kết quả đã xác minh, điểm dừng, việc đang tiếp diễn và bước resume. Chỉ trỏ về nguồn chuẩn thay vì sao chép baseline toàn Factory. | Khi có mốc bàn giao phiên; không sao chép FACTORY_STATE hoặc APPROVED_DECISIONS. |
| [SESSION_LOG_TEMPLATE.md](../operations/ai-coordination/memory/SESSION_LOG_TEMPLATE.md) | Mẫu ghi lại mục tiêu, context, thao tác, file, test, quyết định, rủi ro và điểm lưu của một phiên AI. | Khi cần thêm trường để truy vết session. |
| [BRG-2026-11-30-execution-gateway-boundaries.md](../operations/ai-coordination/memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md) | Hồ sơ nguồn ghi nhận Product Owner đã xác nhận ba ranh giới MEM-007: Workspace isolation, Gateway-only execution và Restricted GUI; phân biệt nội dung đã duyệt với phần thiết kế chưa duyệt. | Hồ sơ lịch sử; chỉ bổ sung khi có bridge record mới, không sửa nội dung gốc để đổi ý nghĩa. |
| [YANDEXGPT_ADVISOR_DESIGN.md](../operations/ai-coordination/providers/YANDEXGPT_ADVISOR_DESIGN.md) | Thiết kế YandexGPT như Independent API Reviewer qua GitHub: blind review, debate/counter-review, quyền và kiểm soát dữ liệu. Không phải thiết kế đầy đủ cho AI Advisor 02 dạng Web chat peer; API/workflow chưa hoạt động. | Khi có quyết định thiết kế hoặc PoC YandexGPT được phê duyệt. |

## 7. Project registry và tài liệu Telegram Auto Backup

### 7.1. Cấp thư mục project

| File | Mục đích và chức năng | Khi nào cập nhật |
|---|---|---|
| [projects/README.md](../../projects/README.md) | Giới thiệu ranh giới thư mục project và quy ước đặt tên; dẫn tới từng project. | Khi thêm/đóng project hoặc đổi layout. |
| [telegram-auto-backup/README.md](../../projects/telegram-auto-backup/README.md) | Mô tả sản phẩm Telegram Auto Backup, người dùng, tính năng, công nghệ, cấu trúc và cổng hiện tại. Là trang giới thiệu sản phẩm. | Khi scope/feature/stack hoặc trạng thái tóm tắt thay đổi. |
| [telegram-auto-backup/AI_CONTEXT.md](../../projects/telegram-auto-backup/AI_CONTEXT.md) | Ràng buộc bắt buộc riêng cho agent làm Telegram: kiến trúc ba tầng, nguồn UI chuẩn, Bot Authentication, secrets và tài liệu cần đọc. | Khi Product Owner duyệt thay đổi ràng buộc riêng của project. |
| [telegram-auto-backup/PROJECT_STATE.md](../../projects/telegram-auto-backup/PROJECT_STATE.md) | Nguồn trạng thái hiện tại của Telegram: đã chuẩn bị gì, chưa kiểm chứng gì, approval gate và việc tiếp theo. | Sau mỗi lần thực thi, kiểm thử, quyết định hoặc thay đổi trạng thái. |
| [telegram-auto-backup/ARCHITECTURE.md](../../projects/telegram-auto-backup/ARCHITECTURE.md) | Tóm lược kiến trúc toàn hệ thống và trỏ tới các đặc tả chi tiết trong `docs/architecture/` và `docs/database/`. | Khi kiến trúc tổng thể thay đổi; nội dung chi tiết sửa ở tài liệu chuyên trách. |
| [TASK_BOARD.md](../../projects/telegram-auto-backup/ai-coordination/TASK_BOARD.md) | Bảng theo dõi thủ công các task của Telegram trong giai đoạn hiện tại. Khi GitHub Issues/Projects được cấu hình đầy đủ, tránh duy trì trạng thái song song không đồng bộ. | Khi task thay đổi; cần phản chiếu/đối chiếu với issue nếu có. |
| [electron/README.md](../../projects/telegram-auto-backup/apps/desktop/electron/README.md) | Mô tả trách nhiệm, ranh giới và công việc của Electron Main/Preload shell. Không định nghĩa nghiệp vụ Java. | Khi thay đổi trách nhiệm desktop shell hoặc IPC. |
| [renderer/README.md](../../projects/telegram-auto-backup/apps/desktop/renderer/README.md) | Xác định vị trí UI production duy nhất, stack frontend và các màn hình; ngăn phát triển giao diện thứ hai từ scaffold AI Studio. | Khi thay đổi cấu trúc hoặc stack UI đã duyệt. |
| [backend/java/README.md](../../projects/telegram-auto-backup/backend/java/README.md) | Mô tả stack, trách nhiệm nghiệp vụ và giới hạn của Java Core Backend. | Khi thay đổi module/backend scope hoặc công nghệ đã kiểm chứng. |
| [scripts/README.md](../../projects/telegram-auto-backup/scripts/README.md) | Chỉ mục cho script build, đóng gói và tạo custom runtime; không hàm ý script đã tồn tại/đã chạy nếu chưa có evidence. | Khi thêm script, command hoặc quy trình đóng gói. |
| [tests/README.md](../../projects/telegram-auto-backup/tests/README.md) | Kế hoạch và nhóm kiểm thử tích hợp/E2E; phân biệt test dự kiến với test đã chạy trong TEST_REPORT. | Khi thêm test scenario hoặc thay strategy. |

### 7.2. Đặc tả kiến trúc và dữ liệu Telegram

| File | Mục đích và chức năng |
|---|---|
| [system-architecture.md](../../projects/telegram-auto-backup/docs/architecture/system-architecture.md) | Đặc tả kiến trúc hệ thống chi tiết, các thành phần, quan hệ và các sơ đồ kiến trúc. |
| [ipc-json-rpc.md](../../projects/telegram-auto-backup/docs/architecture/ipc-json-rpc.md) | Hợp đồng giao tiếp Electron ↔ Java: JSON-RPC 2.0, NDJSON framing, message, timeout, error và lifecycle. |
| [mtproto-evaluation.md](../../projects/telegram-auto-backup/docs/architecture/mtproto-evaluation.md) | So sánh Telegram Bot API/MTProto và đánh giá thư viện Java ứng viên, giới hạn file và hạng mục cần Spike xác minh. |
| [risks-and-security.md](../../projects/telegram-auto-backup/docs/architecture/risks-and-security.md) | Threat/risk và biện pháp bảo vệ credential, backup integrity, retry, FloodWait, crash window và an toàn Windows. |
| [sqlite-schema.md](../../projects/telegram-auto-backup/docs/database/sqlite-schema.md) | Schema SQLite, bảng, khóa, ràng buộc, index và các quy tắc persistence/reconciliation. |

### 7.3. Architecture Decision Records (ADR)

| File | Mục đích và chức năng |
|---|---|
| [decisions/README.md](../../projects/telegram-auto-backup/docs/decisions/README.md) | Mục lục ADR, trạng thái từng quyết định và link tới hồ sơ gốc. |
| [ADR-001](../../projects/telegram-auto-backup/docs/decisions/ADR-001-three-tier-architecture.md) | Ghi nhận lựa chọn/đề xuất kiến trúc ba tầng React Renderer, Electron Shell và Java Core. |
| [ADR-002](../../projects/telegram-auto-backup/docs/decisions/ADR-002-json-rpc-stdin-stdout.md) | Ghi nhận lựa chọn/đề xuất giao tiếp JSON-RPC 2.0 NDJSON qua stdin/stdout thay cho cổng mạng local. |
| [ADR-003](../../projects/telegram-auto-backup/docs/decisions/ADR-003-sqlite-wal-persistence.md) | Ghi nhận lựa chọn/đề xuất SQLite WAL cho persistence cục bộ và giới hạn transaction. |
| [ADR-004](../../projects/telegram-auto-backup/docs/decisions/ADR-004-tdlight-java-mtproto.md) | Ghi nhận TDLight Java là ứng viên MTProto ưu tiên; trạng thái chờ Technical Spike, không coi là đã xác minh. |
| [ADR-005](../../projects/telegram-auto-backup/docs/decisions/ADR-005-windows-credential-protection.md) | Ghi nhận phương án đề xuất WinCred/DPAPI để bảo vệ credential trên Windows. |
| [ADR-006](../../projects/telegram-auto-backup/docs/decisions/ADR-006-sha256-immutable-versioning.md) | Ghi nhận phương án SHA-256 và LastWriteTime để phát hiện thay đổi và tạo phiên bản bất biến. |

### 7.4. Kế hoạch, kiểm chứng và báo cáo Telegram

| File | Mục đích và chức năng |
|---|---|
| [ROADMAP.md](../../projects/telegram-auto-backup/docs/development/ROADMAP.md) | Lộ trình theo giai đoạn, thứ tự phụ thuộc và tiêu chí nghiệm thu cấp project. |
| [module-structure.md](../../projects/telegram-auto-backup/docs/development/module-structure.md) | Phân ranh giới module/domain, công nghệ và quy tắc tổ chức workspace/source. |
| [technical-spike-plan.md](../../projects/telegram-auto-backup/docs/development/technical-spike-plan.md) | Kế hoạch thực thi và tiêu chí PASS/FAIL cho Technical Spike; chỉ bắt đầu sau Product Owner phê duyệt. |
| [QA_CORRECTIONS.md](../../projects/telegram-auto-backup/docs/reports/QA_CORRECTIONS.md) | Hồ sơ lịch sử các finding QA độc lập và cách khắc phục; không dùng làm trạng thái project hiện tại. |
| [TEST_REPORT.md](../../projects/telegram-auto-backup/docs/reports/TEST_REPORT.md) | Sổ bằng chứng kiểm thử: commit, môi trường, lệnh, kết quả và các hạng mục còn NOT_RUN/UNVERIFIED. |
| [INITIAL_HANDOFF_2026-11-29.md](../../projects/telegram-auto-backup/docs/reports/archive/INITIAL_HANDOFF_2026-11-29.md) | Handoff lưu trữ lịch sử từ repository cũ; chỉ tra cứu bối cảnh tại thời điểm bàn giao, không dùng để giao việc hiện tại. |

## 8. Các file hỗ trợ ngoài Markdown

| File | Mục đích và chức năng | Phạm vi / lưu ý |
|---|---|---|
| [\.gitignore](../../.gitignore) | Quy định các file/thư mục Git cần bỏ qua khi stage/commit. | Không phải cơ chế bảo vệ secret duy nhất; vẫn phải kiểm tra staged diff và secret scan. |
| [HANDOFF_MANIFEST_TEMPLATE.json](../operations/ai-coordination/handoff/templates/HANDOFF_MANIFEST_TEMPLATE.json) | Mẫu manifest máy đọc được cho một gói handoff: project, source revision, trạng thái, deliverables, verification và security. | Template tham chiếu cho luồng builder/intake; không phải trạng thái thật của một lần chạy. |
| [\.env.example](../../projects/telegram-auto-backup/.env.example) | Mẫu biến môi trường placeholder cho scaffold Google AI Studio trong project Telegram. | Không chứa credential thật; không dùng hoặc đóng gói vào ứng dụng desktop production. |
| [pom.xml](../../projects/telegram-auto-backup/backend/java/pom.xml) | Maven project descriptor cho Java Core Backend: tọa độ artifact, dependency, compiler/test plugin và build lifecycle. | Cấu hình hiện có chưa chứng minh build/test Windows đã chạy. |
| [package-info.java — main](../../projects/telegram-auto-backup/backend/java/src/main/java/com/telegramautobackup/package-info.java) | Mô tả namespace gốc của Java Core Backend và các ranh giới package dự kiến. | Tên package/module dự kiến không đồng nghĩa module đã được triển khai. |
| [package-info.java — test](../../projects/telegram-auto-backup/backend/java/src/test/java/com/telegramautobackup/package-info.java) | Mô tả namespace gốc cho JUnit 5 test của Java Core Backend. | Không phải bằng chứng đã có test hoặc đã thực thi test. |
| [backup-flow.mmd](../../projects/telegram-auto-backup/docs/architecture/backup-flow.mmd) | Sơ đồ luồng sao lưu từ chọn thư mục/quét tệp đến versioning, queue và upload. | Sơ đồ trực quan bổ trợ; đặc tả nghiệp vụ chi tiết ở tài liệu kiến trúc tương ứng. |
| [electron-java-ipc.mmd](../../projects/telegram-auto-backup/docs/architecture/electron-java-ipc.mmd) | Sơ đồ tuần tự giao tiếp Electron ↔ Java qua JSON-RPC/NDJSON. | Đọc cùng `ipc-json-rpc.md`; sơ đồ không thay thế contract. |
| [restore-flow.mmd](../../projects/telegram-auto-backup/docs/architecture/restore-flow.mmd) | Sơ đồ luồng khôi phục, chọn version, tải, xác minh hash và ghi file đích. | Bổ trợ cho thiết kế restore và integrity. |
| [system-architecture.mmd](../../projects/telegram-auto-backup/docs/architecture/system-architecture.mmd) | Sơ đồ kiến trúc tổng quan các thành phần và ranh giới của desktop application. | Đọc cùng `system-architecture.md`. |
| [database-erd.mmd](../../projects/telegram-auto-backup/docs/database/database-erd.mmd) | Sơ đồ ERD quan hệ bảng SQLite. | Đọc cùng `sqlite-schema.md`; schema text là đặc tả chi tiết. |
| [index.html](../../projects/telegram-auto-backup/index.html) | HTML host/entry document cho scaffold React chạy trong môi trường Vite/AI Studio. | Không phải cửa sổ hay renderer production của Electron. |
| [metadata.json](../../projects/telegram-auto-backup/metadata.json) | Metadata của scaffold Google AI Studio (ví dụ tên/mô tả/thiết lập builder). | Không phải cấu hình runtime hoặc manifest của ứng dụng desktop phát hành. |
| [package.json](../../projects/telegram-auto-backup/package.json) | NPM manifest cho scaffold AI Studio: scripts, dependency và devDependency phục vụ preview/build mẫu. | Không phải manifest dependency chuẩn của desktop production; xem project README/AI_CONTEXT trước khi thêm package. |
| [App.tsx](../../projects/telegram-auto-backup/src/App.tsx) | Component React gốc của scaffold AI Studio. | Scaffold hiện chỉ là placeholder; UI production duy nhất nằm ở `apps/desktop/renderer/`. |
| [index.css](../../projects/telegram-auto-backup/src/index.css) | CSS entrypoint của scaffold React, hiện nạp Tailwind CSS. | Không phải stylesheet nguồn chuẩn của UI production. |
| [main.tsx](../../projects/telegram-auto-backup/src/main.tsx) | Entry point khởi tạo React root và mount component App cho scaffold. | Không khởi chạy Electron hoặc Java backend. |
| [tsconfig.json](../../projects/telegram-auto-backup/tsconfig.json) | TypeScript compiler configuration cho scaffold AI Studio. | Phạm vi của scaffold; không tự suy ra cấu hình TypeScript ở renderer production. |
| [vite.config.ts](../../projects/telegram-auto-backup/vite.config.ts) | Cấu hình Vite cho preview/build của scaffold, gồm plugin React/Tailwind, alias, HMR và copy asset. | Không phải cấu hình build của `apps/desktop/renderer/`; các workaround cần được giữ hoặc thay thế có kiểm chứng. |

## 9. Quy tắc viết comment và mô tả trong source code

Comment trong source code phải giải thích **ý định, lý do hoặc ràng buộc mà người đọc khó suy ra chỉ từ dòng code**, không diễn giải lại từng lệnh.

- Ở đầu module/package/file quan trọng: nêu trách nhiệm chính và ranh giới (module làm gì, không làm gì).
- Ở public class/function/API: mô tả mục đích, input/output, lỗi/exception và side effect đáng chú ý.
- Với thuật toán hoặc xử lý phức tạp: giải thích lý do chọn cách làm, invariant, thứ tự xử lý và các trường hợp biên.
- Với bảo mật, retry, concurrency, persistence, IPC và dữ liệu: nói rõ giả định, giới hạn và điều kiện an toàn.
- Không viết comment kiểu `// increment i` nếu code đã nói rõ điều đó; ưu tiên tên biến/hàm có nghĩa.
- Không để comment cũ mâu thuẫn với code. Khi hành vi thay đổi, sửa/xóa comment liên quan và cập nhật test/docs.
- Không ghi secret, dữ liệu cá nhân hoặc nội dung nội bộ nhạy cảm vào comment.
- Comment không thay thế API contract, ADR, README module hay test. Các tài liệu đó vẫn là nơi mô tả đầy đủ.

## 10. Quy tắc duy trì bản đồ file

Khi thêm, xóa, đổi tên hoặc chuyển file Markdown:
1. Cập nhật bản đồ này và link tương ứng trong README gần nhất.
2. Ghi rõ file mới là nguồn chuẩn, chỉ mục, template, trạng thái hay hồ sơ lịch sử.
3. Kiểm tra link tương đối và loại bỏ mô tả đã lỗi thời.
4. Không tạo hai file cùng chịu trách nhiệm cập nhật một loại trạng thái.
