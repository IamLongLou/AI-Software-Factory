# AI Software Factory — Ý đồ, mục đích và hướng phát triển

**Phiên bản:** 1.0  
**Ngày:** 2026-11-30  
**Đối tượng:** Người mới tìm hiểu, cộng tác viên, AI agent và bất kỳ ai cần hiểu Factory trước khi tham gia.  
**Trạng thái:** Tuyên ngôn định hướng đã được Product Owner chấp thuận; các công nghệ và cách triển khai cụ thể vẫn phải tuân thủ trạng thái trong `../operations/factory-state.md`.

## Đọc trong 3 phút

AI Software Factory là một **xưởng/workbench phát triển phần mềm do con người chỉ huy**, nơi nhiều công cụ và AI có thể phối hợp để nghiên cứu, thiết kế, xây dựng, kiểm thử và cải tiến nhiều sản phẩm khác nhau.

Đây không phải một chatbot, một dự án phần mềm đơn lẻ, một nền tảng AI tự trị hay mục tiêu xây thật nhiều agent cho đẹp. Factory là lớp tổ chức dùng chung; mỗi sản phẩm có không gian, tài liệu, mã nguồn, kiểm thử và trạng thái riêng bên dưới `projects/<project-id>/`.

**Mục tiêu tối thượng là học hỏi và tích lũy năng lực.** Factory đồng thời tạo ra sản phẩm có ích. Mỗi công việc quan trọng nên giúp chúng ta hiểu rõ hơn vấn đề, công nghệ, cách lựa chọn, trade-off và cách kiểm chứng. Không phải thử nghiệm nào cũng cần kết thúc bằng một sản phẩm hoàn chỉnh.

## 1. Vì sao xây dựng Factory?

Khi phát triển phần mềm với nhiều AI và công cụ khác nhau, công việc dễ bị phân tán: bối cảnh nằm trong các phiên chat, code nằm ở Git, task ở nhiều nơi, mỗi agent có giới hạn/quyền riêng, và khi phiên làm việc kết thúc thì rất khó tiếp tục chính xác.

Factory được xây dựng để giải quyết những vấn đề đó:

- **Tập trung điều phối:** biết mục tiêu, project, task, người/agent phụ trách, trạng thái và bước tiếp theo.
- **Tận dụng AI đúng việc:** dùng cố vấn để nghiên cứu/phản biện; dùng coding agent để thao tác code; dùng reviewer/tester để kiểm chứng.
- **Liên tục công việc:** có thể tiếp tục sau khi phiên chat, model, agent hoặc máy chạy bị gián đoạn mà không phải đoán xem việc gì đã xảy ra.
- **Kiểm soát được:** con người kiểm soát phạm vi, quyền, dữ liệu, chi phí, thay đổi và quyết định cuối cùng.
- **Học được từ quá trình:** giữ lại lý do, bằng chứng, bài học và kiến thức có thể tái sử dụng cho dự án sau.
- **Không khóa vào một nhà cung cấp:** có thể thay công cụ/model mà không mất task state, tài liệu hay lịch sử quyết định.

## 2. Nguyên tắc tối thượng: Adopt → Adapt → Build → Own

Thứ tự này là bộ lọc cho mọi quyết định công nghệ:

1. **Adopt — Tận dụng:** ưu tiên phần mềm, framework, coding agent, dịch vụ cloud và module có sẵn, đã giải quyết đúng vấn đề.
2. **Adapt — Thích nghi/tích hợp:** cấu hình, plugin, workflow hoặc adapter mỏng để công cụ phối hợp với nhau.
3. **Build — Tự xây phần còn thiếu:** chỉ xây khi có khoảng trống thực tế được chứng minh, hoặc giải pháp có sẵn không đáp ứng yêu cầu về bảo mật, kiểm soát, tích hợp hay chi phí vòng đời.
4. **Own — Từng bước làm chủ:** làm chủ dữ liệu, task state, policy, interface, artifact và khả năng thay thế/tự vận hành thành phần cốt lõi.

Tự chủ không có nghĩa tự viết lại mọi framework, tự huấn luyện model nền hay self-host tất cả. Không xây một hệ thống phức tạp chỉ vì có thể xây. Thời gian tiết kiệm được phải dành cho sản phẩm, nghiên cứu và học hỏi.

## 3. Con người, AI và quyền quyết định

- **Founder / Product Owner:** khởi tạo ý tưởng, chủ trì AI Advisory Council, phê duyệt brief/decision, kiểm tra Builder Artifact, duyệt setup ở Tầng 4 và quyết định cuối cùng về mục tiêu, scope, quyền, chi phí và release ở Tầng 5.
- **Tầng 1 — Idea & SRC Research:** ChatGPT Web hỗ trợ ý tưởng và đề xuất nguồn; Product Owner lựa chọn SRC; NotebookLM nghiên cứu.
- **Tầng 2 — AI Advisory Council:** AI Conversation điều phối các AI Web participant; Product Owner chủ trì và phê duyệt.
- **Tầng 3 — Builder:** Google AI Studio Build tạo scaffold/prototype/initial source khi cần.
- **Tầng 4 — Factory Platform Enablement:** Local AI Engineering chuẩn bị host, công cụ, Paperclip, LangGraph, Bridge, Runtime, Provider/Model, GitHub integration và security controls. Không làm tính năng, sửa bug hoặc hoàn thiện sản phẩm.
- **Tầng 5 — AI Agent Organization & SDLC Execution:** Paperclip quản lý công ty/nhân sự AI; LangGraph điều phối SDLC; Agent Workforce đảm nhiệm vai trò chuyên môn; Runtime & AI Access kết nối model/tools; QA + Quality Gates kiểm tra xuyên SDLC; Product Delivery chuẩn bị nghiệm thu/phát hành/bàn giao.
- **NotebookLM:** Knowledge & Memory Service xuyên tầng, không có quyền phê duyệt.
- **GitHub:** System of Record cho brief/decision đã duyệt, source, branch, commit, PR và evidence.
- **Execution Security:** policy xuyên suốt mọi hoạt động thực thi; không phải một tầng.

Ba năng lực xuyên suốt là Human-in-the-loop, Governance & Observability, và Quota & Resource Management. Agent role, Agent instance, Provider, Model, Runtime, Tool, Workflow và Control Plane là các lớp riêng. Paperclip không tự cung cấp model/runtime chỉ bằng cách tạo hồ sơ Agent; LangGraph không thay thế chức năng quản trị tổ chức của Paperclip.

## 4. Factory và các project

Factory là lớp dùng chung cho nhiều dự án:

- Root repository: sứ mệnh, quy tắc, kiến trúc, trạng thái Factory và danh mục project.
- `operations/ai-coordination/`: quy trình, mẫu handoff, registry và vận hành AI dùng chung.
- `projects/<project-id>/`: từng sản phẩm/thử nghiệm độc lập, gồm README, yêu cầu, kiến trúc, mã nguồn, test, tài liệu và trạng thái riêng.

**Telegram Auto Backup là project đầu tiên/case study**, không phải mục đích duy nhất của Factory. Các project tương lai sẽ được đưa vào cùng cấu trúc mà không trộn code hoặc trạng thái sản phẩm với lớp dùng chung.

## 5. Hướng triển khai hiện tại

Năm tầng vận hành theo hai luồng hội tụ ở Tầng 5:
- **Luồng sản phẩm:** Tầng 1 research → Tầng 2 advisory/approval → GitHub → Tầng 3 Builder nếu cần → Product Intake của Tầng 5.
- **Luồng nền tảng:** Tầng 4 kiểm kê, cài/configure và kiểm chứng Paperclip, LangGraph, Integration Bridge, Agent Runtime, Provider/Model, GitHub integration và Execution Security → Operational Readiness Handover cho Tầng 5.

**Tầng 4 không hoàn thiện sản phẩm.** Nó chuẩn bị môi trường và công cụ để Tầng 5 có thể hoạt động an toàn, ổn định. Đầu ra Tầng 4 là Factory Operational Readiness Package, không phải Product Handover Package.

**Khung tổng thể Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết (MEM-017):**
- Paperclip: AI Company Management / Organization Control Plane.
- LangGraph: SDLC Workflow & Agent Orchestration.
- Agent Workforce: nhân sự AI theo Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE và Documentation/Delivery.
- Runtime & AI Access: CLI/SDK/adapters/tools, Model Providers và nhu cầu AI Provider Access Gateway/Router.
- QA + Quality Gates: Quality Assurance xuyên SDLC.
- Product Delivery: acceptance, release readiness, packaging và handover.
- Human-in-the-loop, Governance & Observability và Quota & Resource Management là năng lực xuyên suốt.
- Integration Bridge, Runtime, Provider/Model, Gateway/Router implementation và quota cần khảo sát/PoC. Không giả định có adapter native hoặc có thể hợp nhất quota Web/CLI/API.
- SDLC workflow cụ thể vẫn cần Product Owner nghiên cứu và phê duyệt riêng.

Các thành phần ở Tầng 4–5 chưa mặc nhiên được cài đặt hoặc tích hợp. Mọi thao tác local phải tuân thủ MEM-007; Gateway chưa triển khai. Không bypass Gateway, tắt Defender/Firewall/antivirus, tự nâng quyền hoặc mở billing ngoài phê duyệt.

## 6. Quản lý task và tính liên tục

Giai đoạn đầu không tạo database task riêng:

- GitHub Issues: task, trạng thái, owner, priority, dependency và handoff.
- GitHub Projects: portfolio/board và góc nhìn tiến độ.
- Git: source, branch, commit, diff và PR.
- GitHub Actions/PR checks: build, test và quality evidence.
- Markdown/YAML trong repo: cấu hình, registry, quyết định và quy trình.

Task Continuity có nghĩa là **công việc có thể tiếp tục dựa trên bằng chứng**, không phải chuyển suy nghĩ nội bộ của model này sang model khác. Khi tiếp quản, agent mới phải đối chiếu Issue, branch/commit, diff, test và artifact; không tin mù quáng bản tóm tắt hoặc tự chạy lại thao tác có side effect chưa rõ.

## 7. AI, quota, dữ liệu và chi phí

Phân biệt ba loại tài nguyên: Chat AI trên web, coding CLI/agent dùng subscription và Provider API. Chúng có phương thức xác thực, quota, điều khoản và billing riêng; không coi quota của loại này là credit của loại khác.

Ưu tiên miễn phí hoặc quota rộng **trong giới hạn hợp lệ**; không giả định miễn phí vô hạn, không xoay tài khoản để né quota và không phát sinh API billing/chi phí ngoài phê duyệt. Ưu tiên cloud inference để giảm tải CPU/GPU/RAM máy người dùng; cloud inference không đồng nghĩa cloud execution.

Không đưa secret, credential, dữ liệu cá nhân hoặc nội dung private conversation vào public repository hay provider bên ngoài khi chưa được phép. Repository Private `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT` hiện lưu transcript ChatGPT trong `conversations/chatgpt/telegram-backup/05.md` đến `20.md`; đây là nguồn context tham chiếu theo yêu cầu của Product Owner, không phải bộ nhớ tự động mà mọi agent được quyền đọc. Chỉ dùng context pack/tài liệu đã được cấp quyền rõ ràng và chỉ chuyển nội dung đã làm sạch, được duyệt sang Factory Public.

## 8. Thế nào là thành công?

Factory tiến bộ khi:
- Một ý tưởng có thể đi thành task rõ ràng, có acceptance criteria và người chịu trách nhiệm.
- Nhiều agent/công cụ có thể hỗ trợ đúng việc mà không mất quyền kiểm soát.
- Công việc tiếp tục được sau gián đoạn dựa trên trạng thái và bằng chứng.
- Chất lượng được xác minh bằng test/review/artifact, không chỉ bằng lời AI.
- Công cụ có thể thay thế mà không mất dữ liệu và quy trình cốt lõi.
- Thời gian dành cho việc lặp lại giảm; thời gian dành cho phát triển sản phẩm và học hỏi tăng.
- Factory không phình to hơn nhu cầu thực tế.

## 9. Đọc tiếp ở đâu?

- [TIER_2_AI_CONVERSATION.md](../architecture/tiers/tier-2-ai-conversation.md) — thiết kế Tầng 2 Web-tab first.

| Muốn hiểu | Tài liệu |
|---|---|
| Ý đồ và mục đích tổng thể | Tài liệu này |
| Chức năng từng file, nơi lưu từng loại thông tin | [FILE_MAP.md](../reference/file-map.md) |
| Trạng thái thực tế, quyết định đã duyệt và bước tiếp theo | [FACTORY_STATE.md](../operations/factory-state.md) |
| Quy tắc bắt buộc cho AI làm việc trong repo | [AI_CONTEXT.md](../../AI_CONTEXT.md) |
| Mô hình vận hành và vai trò | [OPERATING_MODEL.md](../operations/operating-model.md) |
| Kiến trúc Orchestrator, phòng ban và lộ trình Level 0–3 | [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../architecture/tiers/tier-5/organization-and-departments.md) |
| Công cụ được chọn và các ứng viên nghiên cứu | [TOOLING_LANDSCAPE.md](../research/tooling-landscape.md) |
| Danh mục các project | [PROJECTS.md](../operations/projects-index.md) |

**Quy tắc cho người/agent mới:** đọc tài liệu này trước để hiểu *vì sao* Factory tồn tại; sau đó đọc `AI_CONTEXT.md`, `../operations/factory-state.md` và tài liệu của project được giao để biết *được phép làm gì, hiện đang ở đâu và bước tiếp theo là gì*. Nếu tài liệu mâu thuẫn, không tự đoán: nêu mâu thuẫn và yêu cầu Product Owner xác nhận.
