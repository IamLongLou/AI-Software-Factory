# AI Software Factory — Tầng 5 Paperclip, LangGraph & Functional Departments Blueprint

**Ngày thiết kế:** 2026-11-30  
**Vị trí kiến trúc:** TẦNG 5 — AI Organization Management & Orchestrated Product Factory. Tầng 4 chỉ chuẩn bị nền tảng để Tầng 5 hoạt động.  
**Trạng thái:** Product Owner đã chọn Paperclip + LangGraph làm kiến trúc Tầng 5; chưa triển khai, chưa có tích hợp được xác minh. Gateway và Agent Runtime phải PoC riêng.  
**Phạm vi:** Factory dùng chung cho nhiều sản phẩm; Telegram Auto Backup chỉ là project thử nghiệm đầu tiên.

> **Nguyên tắc tối thượng: Adopt → Adapt → Build → Own.** Paperclip quản lý tổ chức; LangGraph điều phối workflow; Runtime thực thi. Chỉ xây Integration Bridge mỏng sau khi kiểm tra interface thực tế. Không tự xây coding agent, task database hoặc workflow engine thứ ba khi chưa có khoảng trống được chứng minh.

> **Thứ tự năm tầng:** Tầng 1 ChatGPT Web + SRC Research; Tầng 2 AI Advisory Council; Tầng 3 Builder; Tầng 4 Local AI Engineering / Factory Platform Enablement; Tầng 5 AI Organization Management & Orchestrated Product Factory. Tầng 4 không hoàn thiện sản phẩm. NotebookLM và GitHub là dịch vụ/nền tảng hỗ trợ, không phải tầng.

## 1. Tóm tắt kiến trúc được chọn

Ranh giới năm tầng được định nghĩa tại [FACTORY_ARCHITECTURE.md](../../factory-architecture.md). Chi tiết Paperclip + LangGraph tại [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](architecture.md).

| Tầng / lớp | Thành phần | Trách nhiệm | Trạng thái |
|---|---|---|---|
| Tầng 1 — Idea & SRC Research | ChatGPT Web + NotebookLM | Hình thành ý tưởng, đề xuất/chọn nguồn SRC, nghiên cứu và tổng hợp | Quy trình được Product Owner mô tả; mức tự động hóa không giả định |
| Tầng 2 — AI Advisory Council | Product Owner + AI Conversation + AI Web tabs | Họp, phản biện, đánh giá, duyệt brief/decision | AI Conversation đã chọn; extension/provider connection cần kiểm chứng |
| Tầng 3 — Builder (optional) | Google AI Studio Build hoặc tương đương | Tạo scaffold/prototype/initial source khi hữu ích | Tùy dự án; đầu ra phải được review |
| Tầng 4 — Factory Platform Enablement | IntelliJ/VS Code, local setup agents, cài/configure Paperclip + LangGraph + Bridge + runtimes + security | Chuẩn bị và kiểm chứng môi trường/nền tảng để Tầng 5 vận hành; không làm sản phẩm | Định hướng/PoC; cài đặt, entitlement, quota, Gateway và quyền phải xác minh |
| Tầng 5 — AI Agent Organization & SDLC Execution | Paperclip + LangGraph + Agent Workforce + Runtime/AI Access + QA/Quality Gates + Product Delivery | Quản lý công ty/nhân sự AI, điều phối SDLC, truy cập AI/tools, đảm bảo chất lượng và nghiệm thu/phát hành | Khung kiến trúc đã hình thành; Paperclip + LangGraph đã chọn; các thành phần còn lại cần thiết kế/PoC |
| Execution Security | MEM-007 / Gateway / sandbox | Workspace isolation, Gateway-only execution, Restricted GUI, least privilege | Ràng buộc đã duyệt; Gateway chưa triển khai |

**Phân biệt hai luồng hội tụ tại Tầng 5:**
- Product Intake từ Tầng 1–3/GitHub: approved brief, scope, decisions, acceptance criteria, repo/project và Builder Artifact nếu có.
- Operational Readiness từ Tầng 4: môi trường, component manifest, runtime/provider/tool/security readiness, test evidence và runbook.

Tầng 4 không tạo Product Handover Package và không nhận backlog để hoàn thiện code sản phẩm.

## 2. Nguyên tắc thiết kế tổ chức: phòng ban chức năng + Project Squad ma trận

Không tổ chức theo kiểu mỗi phòng ban phải có một model hoặc một tiến trình agent thường trực. Dùng mô hình ma trận:

- **Functional Departments:** định nghĩa năng lực, quy trình, tiêu chuẩn, artifact và reviewer chuyên môn.
- **Project Squad:** tập hợp các vai trò cần thiết cho một sản phẩm/task; quy mô thay đổi theo độ phức tạp.
- **Agent Workforce / Registry:** ánh xạ vai trò logic → kỹ năng/capability → Agent instance → runtime → provider/model đã kiểm chứng → quyền → chất lượng/quota.
- **Bộ điều hành Tầng 5 (Paperclip + LangGraph):** Paperclip quản lý tổ chức, Agent, phân công và trạng thái điều hành; LangGraph triển khai workflow đã duyệt để điều phối luồng hoàn thiện sản phẩm. Chỉ tiếp nhận Product Intake đạt DoR và Operational Readiness hợp lệ; không thay thế Product Owner.

Một agent có thể đảm nhiệm nhiều vai trò nếu đủ năng lực và không tạo xung đột kiểm soát. Một vai trò có thể đổi provider/model mà không đổi quy trình. Với các bước cần độc lập (code review, security review, acceptance review), ưu tiên reviewer khác model/provider hoặc ít nhất khác phiên/context; không để agent tự xác nhận duy nhất sản phẩm do chính nó tạo.

## 3. Bản đồ phòng ban chức năng

### 3.1 Product Strategy & Discovery — Chiến lược sản phẩm và khám phá vấn đề
**Mục tiêu:** xác định đúng vấn đề cần giải quyết trước khi thiết kế hoặc code.

**Vai trò:** Product Owner (con người); Product Analyst/Strategist; Market/Competitor Researcher; Feasibility Analyst.

**Đầu vào:** ý tưởng, pain point, mục tiêu, phản hồi người dùng.  
**Đầu ra:** Problem Statement, Product Brief, mục tiêu đo lường, phạm vi sơ bộ, giả thuyết, build-vs-buy analysis.  
**Cổng chất lượng:** hiểu vấn đề, người dùng mục tiêu và tiêu chí thành công trước khi chuyển thành yêu cầu phát triển.

### 3.2 Requirements & Business Analysis — Phân tích nghiệp vụ và yêu cầu
**Mục tiêu:** biến ý tưởng thành yêu cầu rõ, kiểm chứng được và có thể chia task.

**Vai trò:** Business Analyst; Requirements Engineer; User Story/Use Case Analyst; Requirements Reviewer.

**Artifact:** BRD/SRS khi cần; user stories; use cases; business rules; functional/non-functional requirements; acceptance criteria; traceability matrix; assumptions/open questions.

**Definition of Ready:** mục tiêu, actor, hành vi mong muốn, phạm vi, ngoại lệ quan trọng và acceptance criteria đủ rõ; dependency và dữ liệu đầu vào được xác định.

### 3.3 UX/UI & Interaction Design — Thiết kế trải nghiệm và giao diện
**Vai trò:** UX Researcher; UX Designer; UI Designer; Interaction Designer; Accessibility Reviewer; UX Writer.

**Artifact:** user flow, information architecture, wireframe, prototype, design tokens, component inventory, responsive/accessibility notes, UI acceptance criteria.

**Cổng chất lượng:** mô tả luồng chính và trạng thái lỗi/empty/loading/permission; giao diện phải phù hợp yêu cầu và khả năng triển khai.

### 3.4 System Architecture & Technical Design — Kiến trúc hệ thống
**Vai trò:** Solution Architect; Application Architect; Integration Architect; Performance/Scalability Analyst; Architecture Reviewer.

**Artifact:** C4/context/container/component diagrams khi phù hợp; sequence/activity/state diagrams; interface contract; ADR; threat assumptions; deployment view; migration plan.

**Cổng chất lượng:** quyết định khó đảo ngược có ADR; boundary và contract đủ rõ để chia việc song song; không chọn công nghệ chỉ vì xu hướng.

### 3.5 Data & Database Engineering — Dữ liệu và cơ sở dữ liệu
**Vai trò:** Data Architect; Database Designer; Data Migration Engineer; Data Quality Reviewer.

**Artifact:** ERD, data dictionary, schema, constraints, indexes, migration/rollback plan, seed/test data, retention/backup assumptions.

**Cổng chất lượng:** schema đáp ứng use cases; migration có đường lui; dữ liệu nhạy cảm và quyền truy cập được phân loại.

### 3.6 Software Engineering — Phòng kỹ thuật/lập trình
Đây là nhóm thực thi có khối lượng công việc lớn nhất. Chia theo năng lực nhưng không cần dựng agent cố định cho từng nhánh.

**Các năng lực:** Frontend Engineer; Backend Engineer; Database Engineer; Integration/API Engineer; Desktop/Mobile Engineer; Refactoring & Maintenance Engineer; Build/Tooling Engineer.

**Artifact:** source changes, tests, API/schema changes, migration, technical notes, commit/PR.

**Quy tắc phân công:** mỗi task có phạm vi file/module, contract, base commit, branch/worktree, acceptance criteria và một writer duy nhất. Chạy song song chỉ khi dependency và vùng file không xung đột.

### 3.7 Quality Engineering & Testing — Kiểm thử và đảm bảo chất lượng
**Vai trò:** Test Architect; QA Analyst; Unit/Integration/API Tester; E2E/UI Tester; Performance/Load Tester khi cần; Regression Tester; Independent Test Reviewer.

**Artifact:** Test Strategy, Test Plan, test cases, automated tests, test data, execution report, defect report, coverage/evidence.

**Cổng chất lượng:** test gắn requirement/acceptance criteria; test thất bại phải được phân loại; không bỏ qua test chỉ để xanh CI.

### 3.8 Security, Privacy & Compliance — An toàn, riêng tư và tuân thủ
**Vai trò:** Security Architect; Secure Code Reviewer; Dependency/License Reviewer; Privacy Reviewer; Threat Model Analyst.

**Artifact:** threat model, permission matrix, secret/data classification, dependency/license report, security findings, mitigation plan.

Security reviewer có thể tạo finding nhưng không cấp quyền thực thi thay cho Policy/Gateway/Product Owner. Không tắt Defender, Firewall, antivirus; không tự nâng quyền; không đưa secret vào prompt, Git hoặc log.

### 3.9 Platform, DevOps & SRE — Nền tảng và vận hành sản phẩm ở Tầng 5

**Mục tiêu:** vận hành hạ tầng, pipeline, quan sát và độ tin cậy của từng sản phẩm do Tầng 5 quản lý; không nhầm với nhiệm vụ chuẩn bị/cài đặt nền tảng Factory ở Tầng 4.

**Vai trò:** DevOps Engineer; CI/CD Engineer; Release Engineer; Infrastructure/Cloud Engineer; SRE/Observability Engineer; Environment/Tooling Specialist theo từng project.

**Công việc ở cấp sản phẩm:** cấu hình build/test/release pipeline; triển khai môi trường project đã được duyệt; quản lý deployment configuration, observability, backup/recovery, reliability và incident runbook; phối hợp bảo mật và QA; chuẩn bị release evidence. Mọi triển khai production phải có approval riêng.

**Không thuộc phòng ban này:** cài đặt Paperclip/LangGraph và chuẩn bị máy chủ/host dùng chung để Tầng 5 khởi động. Việc đó thuộc Tầng 4 — Factory Platform Enablement.

**Artifact:** CI/CD workflow, deployment manifests, environment configuration (không chứa secret), monitoring/alert rules, SLO/SLI khi phù hợp, runbook, backup/restore evidence, release notes và rollback plan.

**Ranh giới quyền:** dùng workspace/runtime và cloud/project scope được duyệt; không tự cấp quyền hệ thống, không tự thay đổi billing, network policy hoặc production. Security/Privacy & Compliance review; Product Owner duyệt thay đổi rủi ro cao và production release.

**Công cụ ưu tiên:** GitHub Actions và dịch vụ hiện có; không dựng CI/CD server riêng khi GitHub Actions đáp ứng.

### 3.10 Technical Writing, Research & Knowledge — Tài liệu và tri thức
**Vai trò:** Technical Writer; Documentation Engineer; Research Librarian; Learning Analyst; Source Verifier.

**Artifact:** README, architecture guide, ADR, API docs, runbook, research note có nguồn, experiment report, glossary, lessons learned.

**NotebookLM/Gemini Notebook:** công cụ nghiên cứu/tổng hợp tài liệu theo nguồn. Không thay GitHub làm nguồn chuẩn của quyết định, source code, task state hoặc tài liệu được duyệt. Kết luận có giá trị phải được review rồi lưu đúng repository.

### 3.11 Project / Delivery Management — Quản lý dự án và bàn giao
**Vai trò:** Project Planner; Delivery Coordinator; Risk/Dependency Analyst; Release Coordinator.

**Artifact:** GitHub Issues, Project board, milestone, dependency links, status, risk register, release notes, handoff.

**Quy tắc:** GitHub Issues là task record; GitHub Projects là view/portfolio. Không duy trì task database song song trong MVP.

### 3.12 AI Platform Operations — Quản trị năng lực AI
**Vai trò:** AI Capability Researcher; Provider Evaluator; Model Router Policy Analyst; Quota/Cost Monitor; Agent Registry Maintainer.

**Artifact:** Provider Registry, Agent Registry, capability matrix, quota snapshot, routing policy, evaluation results, fallback policy.

**Quy tắc:** provider/model là tài nguyên; agent role là chức năng; coding runtime là lớp cấp công cụ. Không nhầm ba khái niệm. Không gán model cố định cho chức danh nếu chưa benchmark.

### 3.13 Product Delivery & Release Readiness — Nghiệm thu và bàn giao sản phẩm

**Mục tiêu:** chuyển kết quả engineering đã qua quality gates thành product/release candidate có thể nghiệm thu, phát hành và bàn giao.

**Vai trò:** Product Delivery Coordinator; Release Manager; Packaging/Build Specialist; Technical Writer; Handover Coordinator.

**Artifact:** integrated build/package; version/release candidate; acceptance evidence; release notes; deployment/handover instructions; user/admin documentation; runbook; known issues; rollback/backup plan.

**Cổng chất lượng:** acceptance criteria đã được chứng minh; test/security findings được xử lý hoặc có risk acceptance của người có thẩm quyền; artifact/revision có thể truy vết; release/deploy approvals đã được ghi nhận. Product Owner/người được ủy quyền quyết định nghiệm thu và release; không auto-release/auto-deploy.

## 4. Project Squad — cách phòng ban phối hợp

Squad tối thiểu cho feature thông thường:
- Product/Requirements (có thể là một vai trò kết hợp).
- Architect/Tech Lead (có thể part-time).
- Developer (một hoặc nhiều chuyên môn).
- QA/Tester độc lập với người viết thay đổi.
- Security/DevOps/Documentation được gọi theo mức rủi ro và loại thay đổi.
- Product Owner phê duyệt phạm vi và kết quả.

Project lớn có thể tách Frontend, Backend, Data, Integration, QA thành workstream. Không tách khi khối lượng nhỏ vì overhead phối hợp có thể lớn hơn lợi ích. Với AI Advisor 02, reviewer độc lập và Security Reviewer, ưu tiên dùng 1–2 AI/model/provider khác biệt khi mức rủi ro yêu cầu; không gọi tất cả cho mọi task và không dùng biểu quyết đa số thay quyết định của Product Owner.

AI đề xuất và thực hiện trong quyền được cấp; người dùng phê duyệt scope, budget, quyền nhạy cảm, merge/release/deploy. Reviewer tạo finding; không tự bỏ qua policy gate.

## 5. Paperclip, LangGraph và Integration Bridge

Tầng 5 dùng ba lớp logic, không gộp chúng thành một “siêu Agent”:

- **Paperclip — AI Organization Control Plane:** company/org chart, position/Agent profile, reporting hierarchy, project/task assignment, delegation, budget, approval và audit.
- **LangGraph — Workflow & Agent Orchestration:** workflow graph/state, node invocation, dependency, branch/parallelism, quality gate, rework, checkpoint/resume và human-in-the-loop.
- **Integration Bridge — lớp tích hợp cần thiết kế/PoC:** chuyển yêu cầu giữa Paperclip và LangGraph, liên kết ID, truyền trạng thái/kết quả/approval, bảo đảm idempotency và audit.

Agent Runtime, Provider/Model và Tools là các lớp riêng bên dưới workflow. Hồ sơ Agent trong Paperclip không tự sinh ra một model hoặc runtime; các node LangGraph cũng phải được thiết kế/cấu hình. Không giả định có Paperclip–LangGraph adapter native; kiểm tra interface/adapter chính thức trong PoC trước khi quyết định bridge dùng HTTP, Process hay adapter mở rộng.

### 5.1 Logical modules

1. **Organization & Agent Workforce Registry:** company, department, position, reporting line, Agent profile/instance, role, skill/capability, runtime binding và lifecycle.
2. **Project & Task Management:** project, task, milestone, blocker, assignment, delegation và external task ID.
3. **Provider/Model Registry:** endpoint/model, modality, context, tool calling, quota, rate limit, terms, price, status và last-verified date.
4. **Runtime & Tool Registry:** adapter/runtime, tool capabilities, version, health, permission profile và availability.
5. **Workflow Registry:** graph, workflow version, state schema, allowed inputs/outputs, owner và approval status.
6. **Planner:** đề xuất work breakdown, dependency và sequencing; LLM chỉ đề xuất, policy/PO phê duyệt khi tác động scope.
7. **Scheduler & Concurrency:** chọn task chạy song song, giới hạn concurrency, tránh file/worktree conflict.
8. **Integration Bridge:** mapping Paperclip task/Agent/project với LangGraph thread/run; idempotency, event delivery, timeout, reconciliation.
9. **Context & Handoff Manager:** Product Intake, task context, Work State, checkpoint và evidence; không tự chia sẻ transcript riêng.
10. **Workspace/Worktree Manager:** tạo/cô lập workspace, base SHA, file scope và single-writer.
11. **Execution Security Gateway / Adapter:** chuyển lệnh tới runtime được hỗ trợ; mọi local filesystem/CLI/Git/package/GUI action tuân thủ MEM-007. Đây là Gateway thực thi, khác với AI Provider Access Gateway/Router.
12. **Quality Gate Manager:** thu test result, review finding, CI result và evidence.
13. **Budget/Quota Guard:** kiểm tra giới hạn trước request; hard-stop khi chạm quota/chi phí; không tự bật billing.
14. **State & Recovery Manager:** task/run state, attempt, checkpoint, lease/fencing và reconcile sau gián đoạn.
15. **Audit & Observability:** correlation ID, event log, routing, tool calls, trạng thái và lỗi; redaction secret.
16. **Approval & Emergency Control:** xin duyệt, pause, stop, revoke; không tự cấp quyền admin.
17. **Knowledge/Artifact Publisher & Reporting:** lưu ADR, research note, test report, release note, lessons và báo cáo về đúng nơi public/private.
18. **AI Provider Access Gateway / Router:** policy routing, provider allowlist, fallback, quota/usage signal, concurrency và cost metadata cho các access mode thực sự hỗ trợ; không giả định kiểm soát được quota Web/CLI account.
19. **Product Delivery & Release Readiness:** integrated artifact, acceptance evidence, packaging, release notes, runbook, handover và approval routing.

Đây là logical modules, không phải chỉ thị tạo từng service hoặc từng Agent riêng. QA/Quality Gates là năng lực governance xuyên workflow, không chỉ một module hoặc một bước test. Product Delivery là năng lực chuyển integrated result thành release candidate/handover; không được tự phát hành. Paperclip sở hữu trạng thái tổ chức/điều hành; LangGraph sở hữu trạng thái workflow run; GitHub giữ source, approved decisions và bằng chứng kỹ thuật. Mapping task giữa các hệ thống phải được chốt trong PoC/ADR để tránh hai nguồn trạng thái xung đột.

### 5.2 Nguồn dữ liệu chuẩn, không tạo database song song

- GitHub: approved brief/decision, source, branch, commit, PR, issue references và evidence chính thức.
- Paperclip: org chart, Agent profile, reporting, delegation, budget và trạng thái điều hành.
- LangGraph: workflow version, run/thread, node state, checkpoint và execution history.
- Runtime: process/session và tool result thực tế.
- Bridge: mapping/correlation và delivery metadata tối thiểu; không trở thành business database.
- NotebookLM: bản tri thức hỗ trợ tra cứu, không thay thế nguồn chuẩn.

Canonical mapping Paperclip task ↔ GitHub Issue và quy tắc đồng bộ trạng thái vẫn là nội dung cần PoC/ADR; không để cùng trường trạng thái được sửa độc lập ở hai nơi.

### 5.3 Planner và Router tách biệt

Planner đề xuất kế hoạch và dependency; Router/Policy quyết định route theo capability, data classification, quota, availability, permission và budget đã duyệt. Khi thiếu thông tin hoặc không xác minh được quyền/chi phí, mặc định deny hoặc yêu cầu Product Owner, không tự chọn phương án rủi ro.

## 6. AI Provider Pool — chính sách và phân bổ vai trò cloud-first

Ưu tiên inference trên cloud để bảo vệ CPU/GPU/RAM; không mặc định self-host model. Cloud inference không đồng nghĩa cloud execution: coding agent vẫn cần workspace/runtime riêng và phải tuân thủ MEM-007.

**Nguồn chuẩn cho danh mục cụ thể:** [TOOLING_LANDSCAPE.md](../../../research/tooling-landscape.md) ghi provider/runtime đã từng dùng, ứng viên, trạng thái xác minh, quota/chi phí cần kiểm tra và nguồn tham khảo. Không duy trì một shortlist provider thứ hai trong blueprint này.

### 6.1 Vai trò trong provider pool

- **AI Conversation Tầng 2:** Web-tab first; provider pool khởi đầu gồm ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Số participant active phụ thuộc số tab do người dùng mở/bind và còn khả dụng.
- **API channel:** chỉ là bổ sung tùy chọn; phải có connector, credential, quota/billing và data policy được xác minh/duyệt riêng.
- **Participant roles:** Primary, Web Peer, Researcher, Architect, Critic, Independent Reviewer, Security Reviewer và Synthesizer có thể đổi provider; không gắn role với một hãng cố định.
- **YandexGPT:** Independent API Reviewer theo MEM-009, không thay thế AI Conversation/Web Peer.
- **Coding:** model code-capable phải đi cùng coding-agent runtime; một model chat không tự trở thành coding agent.
- **QA/test design:** model có thể đề xuất test; test execution phải do test runner thật thực hiện.
- **Retrieval:** chỉ thêm embedding/reranking/RAG khi có corpus và use case rõ.

### 6.2 Free-first, quota và chi phí

- Ưu tiên free tier/trial hợp lệ nhưng không giả định miễn phí vô hạn.
- Tách quota Web subscription, coding CLI/subscription và Provider API.
- Không xoay tài khoản né quota hoặc vi phạm fair-use.
- Hết quota thì dừng hoặc chuyển sang lựa chọn miễn phí đã allowlist; không tự bật pay-as-you-go.
- Provider chỉ được dùng làm dependency sau khi xác minh model, terms, data policy, quota, cost và chất lượng trên task đại diện.
## 7. Knowledge Management — NotebookLM/Gemini Notebook và GitHub

NotebookLM (đổi tên thành Gemini Notebook trong năm 2026) phù hợp như research notebook/source-grounded knowledge assistant: gom tài liệu, hỏi đáp theo nguồn, so sánh tài liệu và tạo research summary/learning material.

Quy trình:
1. Tạo notebook theo domain/project/research topic.
2. Nạp tài liệu được phép chia sẻ: docs, PDFs, markdown, URL và nguồn công khai.
3. Ghi rõ nguồn, ngày, phiên bản và phạm vi.
4. Dùng notebook để nghiên cứu/đối chiếu, không dùng làm task manager hoặc source of truth.
5. Kết luận, ADR, quyết định, test report và tài liệu chính thức phải được review rồi lưu GitHub.
6. Không nạp private ChatGPT conversation hoặc secret vào notebook chia sẻ/agent khác nếu chưa được phép.

GitHub lưu bản có version, review và truy vết. Notebook hỗ trợ nghiên cứu; không thay Git.

## 8. Tool stack Tầng 4–5

### 8.1 Lựa chọn nền tảng Tầng 5 đã được Product Owner chốt

- **Paperclip:** AI Organization Control Plane.
- **LangGraph:** Workflow & Agent Orchestration.
- **Integration Bridge:** cần thiết kế/PoC; chưa giả định có adapter native.
- **Agent Runtime:** chưa chốt cuối cùng; Gemini CLI là ứng viên đầu tiên để kiểm chứng account login, quota, session resume và khả năng sandbox.
- **Provider/Model:** phải tách rõ web account, CLI/account entitlement và Provider API; không mặc định quota tương đương hoặc vô hạn.
- **Work/code/evidence:** GitHub Issues/Projects/PR/Actions theo source-of-record và mapping sẽ được chốt bằng PoC.
- **Builder/Knowledge:** Google AI Studio Build và NotebookLM là công cụ hỗ trợ ở tầng tương ứng.

Chi tiết xác minh/version/license/quota xem [TOOLING_LANDSCAPE.md](../../../research/tooling-landscape.md) và [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](architecture.md).

### 8.2 Phạm vi Tầng 4 — Factory Platform Enablement

Tầng 4 chuẩn bị host/OS, IDE/tooling, Paperclip, LangGraph, Bridge, runtimes, Provider/Model access, GitHub integration, storage/logging, Gateway/sandbox và security controls. Agent ở Tầng 4 có thể inventory, lập plan, cài/configure và chạy readiness test sau approval. **Không sửa source hoặc hoàn thiện backlog của sản phẩm.**

Phân quyền L0 Inspect, L1 Workspace write, L2 Execute lệnh allowlist, L3 System changes. L3 cần approval riêng, có nguồn/phiên bản/tác động/rollback. MEM-007 bắt buộc Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa triển khai; không mở L1–L3 trên máy thật trước khi có Gateway hoặc sandbox được kiểm chứng. Không tắt Defender/Firewall/antivirus, tự nâng quyền hoặc truy cập toàn ổ đĩa.

### 8.3 Không thêm framework điều phối thứ ba theo mặc định

Paperclip + LangGraph là lựa chọn đã chốt. Temporal, CrewAI, Flowise, OpenHands SDK, Armada hoặc framework khác chỉ được xem xét nếu PoC chứng minh có yêu cầu cụ thể chưa được hai thành phần đã chọn đáp ứng. Không triển khai chồng lấn chỉ vì có tính năng tương tự.

## 9. GitHub-first workflow và quality gates

### 9.1 Task lifecycle
1. Issue được tạo với mục tiêu, scope, acceptance criteria, risk, project, priority.
2. Planner đề xuất task breakdown và dependency.
3. Product Owner duyệt scope/plan khi có tác động.
4. Agent nhận task trong worktree/branch riêng; Issue liên kết branch/PR.
5. Agent cập nhật trạng thái và cung cấp artifact, commit, test.
6. GitHub Actions chạy build/test/lint/security checks đã cấu hình.
7. Reviewer/QA kiểm tra diff và evidence.
8. Product Owner quyết định merge; không auto-merge.
9. Release/deploy chỉ sau phê duyệt riêng.
10. Learning artifacts và decision được cập nhật.

### 9.2 Issue template tối thiểu
Problem/Goal; Project ID; Scope in/out; requirements/acceptance criteria; dependencies/blockers; files/modules; data sensitivity/security risk; suggested department roles; allowed runtime/provider; budget/quota policy; test/evidence; approvals; handoff/rollback notes.

### 9.3 Definition of Ready
Goal/scope rõ; acceptance criteria kiểm chứng được; dependency và base SHA/workspace xác định; quyền file/tool/provider allowlist; dữ liệu/rủi ro phân loại; test/evidence nêu rõ; chi phí nằm trong chính sách được duyệt.

### 9.4 Definition of Done
Thay đổi đúng scope; diff/commit reviewable; build/test phù hợp đã chạy; finding nghiêm trọng được xử lý hoặc chấp thuận rủi ro; docs/ADR/migration cập nhật khi cần; không lộ secret; PR được review; merge/release chỉ do người có quyền; handoff và learning note cập nhật.

## 10. Lộ trình áp dụng Paperclip + LangGraph

### Stage 0 — Factory Operational Readiness
Tầng 4 kiểm kê và chuẩn bị môi trường, cài/configure thành phần được duyệt, runtime/provider, GitHub integration và Gateway/sandbox. Bàn giao Operational Readiness Package với evidence; chưa xử lý task sản phẩm.

### Stage 1 — Paperclip feasibility PoC
Một company, vài Agent role, manager/reporting, project/task, delegation, budget, approval, pause/stop, audit và recovery. Kiểm tra Adapter/Runtime thực tế; không giả định hồ sơ Agent tự có runtime.

### Stage 2 — LangGraph workflow PoC
Một graph synthetic nhỏ với state schema/version, tuần tự, conditional branch, parallelism, checkpoint/resume, retry, human interrupt, quality gate và rework loop.

### Stage 3 — Integration Bridge PoC
Liên kết Paperclip task/Agent/project với LangGraph workflow/run/thread; đồng bộ status/output/approval; thử event trùng, timeout, bridge restart, network loss, runtime crash, pause/stop và retry. Phải idempotent, audit được và không tạo duplicate run.

### Stage 4 — First controlled product pilot
Chỉ sau khi Product Owner duyệt riêng SDLC workflow và security readiness. Một project thử nghiệm, synthetic/public data, scope nhỏ, QA độc lập và approval gates; không auto-merge/release/deploy.

### Nguyên tắc mở rộng
Chỉ thêm phòng ban, Agent, provider/runtime và automation khi workload chứng minh nhu cầu. Chỉ xem xét Temporal hoặc framework bổ sung khi có bottleneck cụ thể mà Paperclip + LangGraph không đáp ứng. Không tự thay đổi SDLC, ngân sách, quyền hay kiến trúc.

## 11. Task Continuity và recovery

Task Continuity là khả năng tiếp tục công việc có thể kiểm chứng, không phải chuyển suy nghĩ ẩn giữa model.

Task/handoff cần: Task ID, goal, scope, acceptance criteria, dependencies; repo, branch/worktree, base SHA/current commit; assigned role/runtime/provider/model nếu được phép ghi; current step/status/attempt/heartbeat; files changed/diff; test/build results; errors/side effects/artifacts/log đã redaction; checkpoint/next action/blockers/approval.

Trước takeover: reconcile Git, filesystem, process và test evidence. Không cấp writer mới khi worker cũ còn khả năng ghi. Retry phải idempotent; side effect không rõ phải đối soát. Không cam kết exactly-once khi hệ thống ngoài không hỗ trợ.

## 12. Security, privacy và chi phí

- MEM-007 có hiệu lực: Workspace isolation, Gateway-only execution, Restricted GUI.
- Không agent nào tự có quyền admin; cài đặt hệ thống phải có preview và approval riêng.
- Không tắt Defender/Firewall/antivirus; không làm yếu bảo mật.
- Không truy cập tự do toàn ổ đĩa; không đọc private ChatGPT memory ngoài phạm vi.
- Không tự tạo API key, GitHub secret, billing hoặc subscription.
- Mặc định deny chi phí API ngoài phê duyệt; hard-stop khi quota/budget không rõ hoặc vượt giới hạn.
- Không auto-merge/release/deploy.
- Public repository không chứa private transcript, credentials, personal data hoặc log nhạy cảm.
- Dùng cloud inference để giảm tải model local; giữ local components nhẹ. Build/test local vẫn phải giới hạn theo Gateway và tài nguyên máy.

## 13. PoC theo thứ tự

1. **Environment inventory / security readiness:** kiểm kê host/OS/IDE/SDK/Git; lập plan; thiết kế Gateway/sandbox, isolation, allowlist, audit, pause/stop/revoke. Không cài đặt hoặc mở quyền trước approval.
2. **Paperclip PoC:** org chart, Agent profile, manager/delegation, project/task, budget, approval, pause/stop, audit và recovery.
3. **LangGraph PoC:** workflow synthetic có state/checkpoint, conditional branch, parallelism, rework, human approval và giới hạn retry.
4. **Runtime/provider PoC:** kiểm tra auth, model, quota, session resume, cost, data terms và sandbox. Gemini CLI là ứng viên, không đồng nhất quota CLI với Gemini Web.
5. **Integration Bridge PoC:** ID mapping, idempotency, status sync, error/retry, pause/stop, correlation audit và evidence.
6. **Product Intake/DoR test:** approved brief + GitHub project/repository + Builder Artifact (nếu có), kiểm tra thiếu thông tin và quyền.
7. **End-to-end pilot:** một dự án nhỏ, SDLC workflow đã được Product Owner duyệt, synthetic/public data, reviewer độc lập và approval.
8. **Decision gate:** chỉ mở rộng sau khi chất lượng, recovery, quota/chi phí, security và effort vận hành đạt tiêu chí.

Không giả định công cụ đã cài, entitlement miễn phí, credential, quyền thực thi hoặc tích hợp hoạt động chỉ vì xuất hiện trong tài liệu. Tầng 4 chuẩn bị nền tảng; Tầng 5 mới xử lý backlog sản phẩm.

## 14. Chỉ số đánh giá

Lead time Issue Ready → PR ready; tỷ lệ đạt acceptance criteria vòng đầu; defect escape rate/severity; test pass rate/coverage; rework; task blocked do context/quota/tool; recovery success; chi phí tiền mặt/quota/request failure; thời gian điều phối thủ công; usefulness của learning artifacts; CPU/RAM/process local; setup/maintenance effort.

Không tối ưu số agent hay số request. Tối ưu chất lượng đầu ra, thời gian, tính liên tục, chi phí và kiến thức tích lũy.

## 15. Nguồn tham khảo và ghi chú xác minh

- JetBrains Air: https://www.jetbrains.com/help/air/about-air.html
- Air sessions/worktrees: https://www.jetbrains.com/help/air/air-in-ides-start-a-session.html
- GitHub Copilot in Air: https://github.blog/changelog/2026-11-03-github-copilot-is-now-available-in-jetbrains-air/
- GitHub Copilot plans: https://github.com/features/copilot/plans
- GitHub Actions: https://docs.github.com/actions
- GitHub Projects: https://docs.github.com/issues/planning-and-tracking-with-projects
- Gemini Notebook (formerly NotebookLM): https://workspace.google.com/products/gemini-notebook/
- Google AI Studio: https://aistudio.google.com/

Tài liệu này là blueprint tổ chức và kỹ thuật, không phải security audit, benchmark provider, phê duyệt billing hoặc giấy phép cài đặt. Provider/model/free tier phải được xác minh trực tiếp từ nguồn chính thức tại thời điểm PoC.
