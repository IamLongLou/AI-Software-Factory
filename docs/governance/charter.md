# Điều lệ AI Software Factory

**Phiên bản định hướng:** 2026-11-30

## 1. Sứ mệnh

AI Software Factory là **workbench phát triển phần mềm đa AI do con người chỉ huy**. Factory phối hợp các AI cố vấn, coding agent và công cụ kỹ thuật để nghiên cứu, xây dựng, kiểm thử và hoàn thiện nhiều sản phẩm.

Factory không phải công ty AI tự trị và không nhằm thay thế quyền quyết định của con người.

**Học hỏi là ưu tiên tối thượng.** Factory theo đuổi hai đầu ra:
- **Learning Output:** hiểu biết kỹ thuật, phương pháp luận, kiến trúc, lý do lựa chọn, trade-off, cách kiểm chứng và bài học.
- **Product Output:** phần mềm, tính năng, prototype, mã nguồn, test, tài liệu và artifact kỹ thuật hữu ích.

Một thử nghiệm không tạo sản phẩm vẫn có giá trị nếu kiểm chứng được giả thuyết và tạo kiến thức có thể tái sử dụng.

## 2. Phạm vi học tập kỹ thuật phần mềm

Factory hỗ trợ thực hành toàn bộ vòng đời phát triển phần mềm, tùy nhu cầu từng dự án:
- Khám phá vấn đề, nghiên cứu, phân tích nghiệp vụ và yêu cầu.
- Mô hình hóa hệ thống, UX/UI, kiến trúc và Architecture Decision Record.
- Thiết kế cơ sở dữ liệu, schema, migration và tích hợp.
- Frontend, backend, API, desktop/mobile, sửa lỗi và tái cấu trúc.
- Unit, integration, API, E2E và kiểm thử phi chức năng phù hợp.
- Build, CI/CD, phát hành, đóng gói, DevOps, bảo mật và bảo trì.
- Tài liệu, quản lý tri thức và đánh giá kết quả.

Engineering Learning Output cần giải thích lý do lựa chọn, các phương án đã cân nhắc, trade-off và cách xác minh. Không chỉ giao mã nguồn mà bỏ qua việc giúp Product Owner hiểu công nghệ.

## 3. Nguyên tắc vận hành

1. **Human-led:** Product Owner là Commander và người quyết định cuối cùng về mục tiêu, phạm vi, ngân sách, quyền thực thi, thay đổi quan trọng, merge và release.
2. **Learning-first:** ưu tiên hiểu biết và năng lực kỹ thuật; sản phẩm là kết quả thực tiễn quan trọng nhưng không phải thước đo duy nhất.
3. **Adopt → Adapt → Build → Own:** tận dụng giải pháp có sẵn trước; tích hợp bằng cấu hình/adapter mỏng; chỉ tự xây phần thiếu; từng bước làm chủ thành phần cốt lõi.
4. **Free-first, quota-resilient:** ưu tiên dịch vụ miễn phí hoặc hạn mức hữu ích, nhưng tuân thủ quota, fair-use, rate limit và điều khoản provider.
5. **Cloud-first, local-light:** ưu tiên inference từ xa; không chạy model local theo mặc định.
6. **Task Continuity:** giữ trạng thái công việc có thể kiểm tra và tiếp tục khi agent/runtime bị gián đoạn. Đây là tiêu chí kỹ thuật ưu tiên hàng đầu khi lựa chọn Orchestrator.
7. **Controlled parallelism:** chạy song song các task độc lập trên worktree/workspace tách biệt; mỗi workspace/branch chỉ có một writer tại một thời điểm.
8. **Evidence-based:** xác minh bằng diff, commit, test, log và artifact; không xem lời tự báo cáo của AI là bằng chứng.
9. **Lean & practical:** ưu tiên dễ cài, dễ bảo trì, dễ vận hành, nhanh và ít thành phần chồng lấn.
10. **Human approval:** không tự ý đổi phạm vi, cấp thêm quyền, merge, release hoặc deploy.

Free-first phải phân biệt Chat AI Web, coding CLI/agent dùng account hoặc subscription và Provider API. Không coi quota của các phương thức này là có thể chuyển đổi; không xoay vòng tài khoản để né giới hạn.

> **Thứ tự vận hành hiện hành (MEM-015):** Tầng 1 là ChatGPT Web khởi tạo ý tưởng và nghiên cứu SRC; Tầng 2 là Ban tham mưu AI dùng AI Conversation; Tầng 3 là Google AI Studio Builder; Tầng 4 là Local AI Engineering; Tầng 5 là Orchestrated Product Factory đang thiết kế. NotebookLM và GitHub là dịch vụ/nền tảng hỗ trợ xuyên suốt, không phải tầng.

## 4. Vai trò phối hợp

- **Founder / Product Owner:** khởi tạo ý tưởng, chủ trì Ban tham mưu, phê duyệt brief/decision, kiểm tra Builder Artifact, phê duyệt chuẩn bị môi trường và giữ quyền quyết định cuối cùng ở Tầng 5.
- **Tầng 1 — Idea & SRC Research:** ChatGPT Web hỗ trợ làm rõ ý tưởng và đề xuất nguồn; Product Owner chọn/tải SRC; NotebookLM nghiên cứu và tổng hợp.
- **Tầng 2 — AI Advisory Council:** AI Conversation điều phối các AI Web participant; Product Owner chủ trì, đánh giá, phân xử bất đồng và duyệt.
- **Tầng 3 — Builder:** Google AI Studio Build hoặc công cụ tương đương tạo scaffold/prototype/initial source khi cần; Product Owner review.
- **Tầng 4 — Local AI Engineering / Factory Platform Enablement:** chuẩn bị host, môi trường, công cụ, Paperclip, LangGraph, Bridge, Runtime, Provider/Model, GitHub integration và Execution Security để Tầng 5 hoạt động. Tầng 4 không làm backlog, không sửa bug và không hoàn thiện sản phẩm.
- **Tầng 5 — AI Agent Organization & SDLC Execution:** Paperclip quản lý company/CEO/Manager/phòng ban/Agent workforce; LangGraph điều phối SDLC workflow; Runtime & AI Access kết nối Agent với Model Provider/Tools; QA + Quality Gates kiểm soát chất lượng xuyên SDLC; Product Delivery thực hiện acceptance/release readiness/handover. Tầng 5 chịu trách nhiệm vận hành SDLC và phát triển sản phẩm theo workflow được duyệt.
- **Paperclip:** AI Organization Control Plane; quản lý company/org chart, Agent profile, reporting hierarchy, delegation, budget, approval và audit.
- **LangGraph:** Workflow & Agent Orchestration; quản lý graph/state, Agent/node calls, dependency, parallelism, checkpoint, quality gate, rework và human-in-the-loop.
- **Agent Runtime:** môi trường thực thi; **Provider/Model:** nguồn suy luận; **Tool:** năng lực bên ngoài. Các khái niệm này không đồng nhất.
- **Integration Bridge:** thành phần kết nối Paperclip–LangGraph cần thiết kế/PoC; không giả định adapter native đã có.
- **Agent Workforce:** pool nhân sự AI chuyên môn theo Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE và Documentation/Delivery; role không đồng nghĩa Agent instance cố định.
- **AI Provider Access Gateway/Router:** năng lực định tuyến Provider/Model, fallback, usage/quota signal và cost policy khi access mode hỗ trợ; khác với Execution Gateway theo MEM-007.
- **QA + Quality Gates:** review, test, security/privacy/license checks, evidence, rework và escalation; reviewer phải độc lập đủ với Agent tạo output.
- **Product Delivery:** acceptance, release readiness, packaging, release notes, runbook, rollback và handover.
- **NotebookLM:** Knowledge & Memory Service xuyên tầng, hỗ trợ tri thức theo nguồn; không có quyền phê duyệt.
- **GitHub:** System of Record cho approved brief/decisions, source, branch, commit, PR và evidence. Mapping task với Paperclip phải được thiết kế để tránh nguồn trạng thái xung đột.

Ba năng lực xuyên suốt là Human-in-the-loop; Governance & Observability; Quota & Resource Management. Provider, model, role, agent instance, runtime, tool, workflow và control plane là các lớp riêng.

## 5. Luồng làm việc tham chiếu

1. Product Owner mở AI Conversation room, tự mở/đăng nhập các tab Web AI muốn tham gia và bind tab vào room.
2. Chọn participant đang khả dụng, mode (Direct/Broadcast/Sequential/Mention/Roundtable/Debate/Synthesis), context được phép và giới hạn lượt.
3. Manager chuyển prompt/context tới đúng tab; nhận phản hồi và gắn nguồn provider/tab.
4. Khi cần, Manager chuyển ý kiến của AI này sang tab khác để hỏi đáp hoặc phản biện; các tab không tự chia sẻ lịch sử.
5. Product Owner có thể tham gia, ngắt lời, pause hoặc stop bất kỳ lúc nào.
6. Synthesizer trình bày phương án, căn cứ, trade-off, rủi ro và bất đồng còn lại.
7. Product Owner duyệt brief/acceptance criteria; Builder và các execution agents được dùng ở tầng sau khi phù hợp.
8. Reviewer/Tester xác minh diff, commit, test evidence và Learning Output.
9. Product Owner duyệt PR và quyết định merge/release; không auto-merge.

AI Debate là mode bên trong AI Conversation. Số participant Web đang hoạt động phụ thuộc số tab đã bind và còn khả dụng; không giới hạn cứng ở 3 hoặc 5. Không gọi API hoặc phát sinh chi phí mặc định.

## 6. Task Continuity và kiểm soát thực thi

Task state phải có thể đối chiếu với repository, branch/worktree, commit SHA, filesystem, process, test evidence, artifact và lịch sử attempt. Handoff không chỉ là chuyển transcript hoặc prompt.

Trước takeover:
- Đối chiếu trạng thái được lưu với trạng thái thực tế.
- Không cấp writer mới khi tiến trình cũ còn khả năng ghi.
- Dùng lock/lease/fencing khi cần nhiều worker.
- Thiết kế retry idempotent; nếu side effect chưa rõ thì đối soát thay vì chạy lại mù quáng.
- Không hứa exactly-once cho mọi API hoặc thao tác filesystem.

Mọi hành động trên máy phải tuân theo các ranh giới đã được xác nhận: Workspace isolation, Gateway-only execution và Restricted GUI. Các ranh giới này chưa chứng minh Execution Gateway đã được triển khai.

## 7. Repository và công bố thông tin

- Root và `ai-coordination/`: điều lệ, quy tắc Factory, workflow, mẫu dùng chung, quyết định và trạng thái vận hành được phép công khai.
- `projects/<project-id>/`: mã nguồn, yêu cầu, kiến trúc, ADR, build, test, báo cáo và trạng thái riêng của project.
- Repository AI Software Factory là Public; mọi nội dung commit phải được xem là công khai.
- Không công khai credential, dữ liệu người dùng thật, file backup thật, thông tin cá nhân hoặc nội dung trao đổi chưa được phép.
- Mọi thay đổi vào `main` phải đi qua Pull Request và được Product Owner phê duyệt.

## 8. Trạng thái công nghệ

Ranh giới năm tầng hiện hành được quy định tại MEM-015, làm rõ bởi MEM-016 và bổ sung khung Tầng 5 ở MEM-017:
- Tầng 4 chỉ chuẩn bị, cài đặt, cấu hình và kiểm chứng nền tảng để Tầng 5 hoạt động; không phát triển sản phẩm.
- Khung tổng thể Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết (MEM-017); không cần tiếp tục tìm control plane khác chỉ để lấp chỗ trống.
- Paperclip là AI Company Management; LangGraph là SDLC Orchestration; Agent Workforce, Runtime/AI Access, QA/Quality Gates và Product Delivery đã được xác định ở cấp kiến trúc.
- Human-in-the-loop, Governance & Observability và Quota & Resource Management là năng lực xuyên suốt.
- Agent instance cụ thể, Runtime/Provider/Model, quota, AI Provider Access Gateway/Router implementation, Integration Bridge, GitHub task mapping và SDLC workflow còn cần thiết kế/PoC.
- Phân biệt AI Provider Access Gateway/Router với Execution Gateway theo MEM-007; hai chức năng không thay thế nhau. Execution Gateway chưa triển khai.
- Baseline Tầng 4 định hướng: IntelliJ IDEA, Cline/Roo Code hỗ trợ setup có kiểm soát, Gemini Free ưu tiên nếu entitlement/quota/terms được xác minh, Copilot dự phòng. Chưa có xác nhận cài đặt/quota/quyền.
- GitHub Issues/Projects/PR/Actions tiếp tục giữ vai trò system-of-record cho project/source/evidence theo policy; Paperclip giữ trạng thái tổ chức/điều hành; LangGraph giữ workflow run state.
- Gateway chưa triển khai. Không mở quyền L1–L3 trên máy thật trước khi có Gateway hoặc sandbox được kiểm chứng.
- Không tự chọn SDLC, tự bật billing, tạo API key, cấp quyền, auto-merge, auto-release hoặc auto-deploy.

Chi tiết ranh giới và thiết kế xem [FACTORY_ARCHITECTURE.md](../architecture/factory-architecture.md), [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](../architecture/tiers/tier-5/architecture.md), [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../architecture/tiers/tier-5/organization-and-departments.md) và [TOOLING_LANDSCAPE.md](../research/tooling-landscape.md).