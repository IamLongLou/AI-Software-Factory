# AI Software Factory — Tầng 5 Orchestrator & Functional Departments Blueprint

**Ngày thiết kế:** 2026-11-30  
**Vị trí kiến trúc:** TẦNG 5 — blueprint đang thiết kế; Tầng 4 hiện tại là Local AI Engineering.  
**Trạng thái:** Kiến trúc năm tầng và baseline PoC Tầng 4 đã được Product Owner chấp thuận; Orchestrator/phòng ban vẫn là blueprint; Gateway và công cụ chưa triển khai.  
**Phạm vi:** Factory dùng chung cho nhiều sản phẩm; Telegram Auto Backup chỉ là project thử nghiệm đầu tiên.

> **Nguyên tắc tối thượng: Adopt → Adapt → Build → Own.** Tận dụng tối đa sản phẩm, framework, agent runtime, dịch vụ cloud và module đã có. Chỉ viết adapter/configuration mỏng khi cần kết nối. Chỉ tự xây thành phần mới khi PoC chứng minh có khoảng trống thực sự. Không tự xây coding agent, task database, CI server hoặc multi-agent platform ngay từ đầu.

> **Cập nhật thứ tự tầng:** Tài liệu này là blueprint của Tầng 5. Luồng vận hành mới được chốt tại MEM-015: Tầng 1 ChatGPT Web + nghiên cứu SRC; Tầng 2 Ban tham mưu AI; Tầng 3 Google AI Studio Builder; Tầng 4 Local AI Engineering; Tầng 5 Orchestrated Product Factory. NotebookLM và GitHub là dịch vụ/nền tảng hỗ trợ, không phải tầng.

## 1. Tóm tắt kiến trúc được chọn

Kiến trúc chuẩn năm tầng với ranh giới **Human-led Tầng 2–3 → Orchestrated Product Factory ở Tầng 5** được mô tả tại [FACTORY_ARCHITECTURE.md](FACTORY_ARCHITECTURE.md).

| Tầng / lớp | Thành phần | Trách nhiệm | Trạng thái |
|---|---|---|---|
| Tầng 2 — Ban tham mưu AI | Product Owner + AI Conversation + các AI Web tabs | Người dùng trực tiếp điều hành nghiên cứu, phản biện, tổng hợp và duyệt brief/decision | Thiết kế đã chốt; connector/tab automation chưa triển khai hoặc kiểm chứng |
| Tầng 3 — Builder (optional) | Google AI Studio Build hoặc tương đương | Product Owner chủ động dùng để tạo scaffold/prototype; tự kiểm tra và bàn giao | Tùy chọn |
| Tầng 4 — Local Engineering Execution | IntelliJ IDEA + Cline + Roo Code + Gemini Free; Copilot dự phòng | Product Owner trực tiếp quản lý coding agents, workspace, scope và approval; chuẩn bị sản phẩm bàn giao | PoC đã chốt; chưa cài/xác minh; Gateway chưa triển khai |
| Tầng 5 — Orchestrated Product Factory | Orchestrator + Functional Departments + Project Squad; GitHub Issues/Projects/PR/Actions | Tiếp nhận Product Handover Package, phân công agent/phòng ban, điều phối engineering, QA, security, docs, integration và release readiness | Kiến trúc mục tiêu; Orchestrator/phòng ban chưa triển khai |
| Execution Security | MEM-007 / Gateway | Workspace isolation, Gateway-only execution, Restricted GUI cho mọi hoạt động thực thi có liên quan | Ranh giới đã duyệt; Gateway chưa triển khai |

JetBrains Air không thuộc baseline bắt buộc Tầng 4 hiện tại. Không được hiểu lựa chọn công cụ là xác nhận đã cài, kết nối, có quota hoặc được quyền thực thi.

## 2. Nguyên tắc thiết kế tổ chức: phòng ban chức năng + Project Squad ma trận

Không tổ chức theo kiểu mỗi phòng ban phải có một model hoặc một tiến trình agent thường trực. Dùng mô hình ma trận:

- **Functional Departments:** định nghĩa năng lực, quy trình, tiêu chuẩn, artifact và reviewer chuyên môn.
- **Project Squad:** tập hợp các vai trò cần thiết cho một sản phẩm/task; quy mô thay đổi theo độ phức tạp.
- **Agent Registry:** ánh xạ vai trò logic → kỹ năng → runtime → provider/model đã kiểm chứng → quyền → chất lượng/quota.
- **Orchestrator (Tầng 5):** sau khi nhận handover đạt DoR, phân công agent/phòng ban, theo dõi dependency và kiểm soát luồng hoàn thiện sản phẩm; không thay thế Product Owner và không tự phán quyết nghiệp vụ.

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

### 3.9 Local Environment & System Operations, Platform, DevOps & SRE

**Mục tiêu:** giúp coding agent làm việc được với môi trường phát triển thực tế trên Windows/IDE một cách có kiểm soát; giảm việc người dùng phải tự cài từng SDK, tự dò lỗi build và tự sửa cấu hình thủ công.

**Vai trò:** Local Environment Engineer; Developer Experience/Toolchain Engineer; Windows System Operations Engineer; Build Engineer; CI Engineer; Release Engineer; Infrastructure/Cloud Engineer; SRE/Observability Engineer.

**Công việc:** inventory JDK/Node/Python/Git/Maven/SDK và phiên bản; kiểm tra IntelliJ/VS Code/plugin; tạo setup plan; cài hoặc cấu hình dependency/SDK/IDE tool trong scope được duyệt; kiểm tra PATH/JAVA_HOME; chạy build/test; đọc log, chẩn đoán dependency/configuration error và đề xuất/sửa trong workspace; xác minh đến khi đạt acceptance criteria; ghi báo cáo mọi thay đổi.

**Artifact:** environment inventory; setup/install plan; nguồn tải, version và checksum khi phù hợp; dependency manifest; configuration diff; command/audit log đã lọc secret; build/test evidence; rollback plan; environment runbook.

**Ranh giới quyền:** L0 inspect; L1 workspace write; L2 allowlisted command execution; L3 system change. Cài JDK/IDE/plugin, sửa PATH/JAVA_HOME hoặc cài service phải có approval riêng theo từng scope. Không chạy Administrator mặc định, không tự gọi UAC, không tắt Defender/Firewall/antivirus, không truy cập/xóa dữ liệu ngoài workspace. Mọi local filesystem/CLI/Git/package manager/GUI action phải đi qua Gateway theo MEM-007; Gateway chưa triển khai nên L1–L3 trên máy thật vẫn đóng.

**Phối hợp:** Security/Privacy & Compliance kiểm tra rủi ro và policy; QA xác minh kết quả build/test; Product Owner phê duyệt thay đổi hệ thống. Đây là một nhóm năng lực thuộc blueprint chức năng, không phải chỉ thị tạo một service hoặc một Agent riêng cho từng vai trò.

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

## 5. Orchestrator: tổ chức chức năng và module kỹ thuật

Orchestrator không phải một “siêu AI” tự làm mọi việc. Nó là bộ điều phối của **Tầng 5**, ghép từ dịch vụ và module hiện có. Product Owner trực tiếp điều hành Tầng 2–3; Orchestrator không quản lý AI Conversation, Google AI Studio hoặc coding agents người dùng vận hành ở ba tầng đó. Orchestrator chỉ nhận quyền điều phối sau khi Product Owner bàn giao Product Handover Package từ Tầng 4 và gói này đạt DoR.

### 5.1 Logical modules
1. **Intake & Project Resolver:** nhận mục tiêu, xác định project/repo/branch và người yêu cầu.
2. **Requirements/DoR Gate:** kiểm tra brief, acceptance criteria, scope, rủi ro và thông tin thiếu.
3. **Planner:** đề xuất work breakdown structure, dependency graph, thứ tự và tiêu chí hoàn thành. LLM chỉ đề xuất; policy/code kiểm tra trước khi chạy.
4. **Task Scheduler:** chọn task có thể chạy song song, giới hạn concurrency và tránh conflict.
5. **Agent Registry:** vai trò, capability, runtime, tool permissions, readiness, lịch sử chất lượng.
6. **Provider/Model Registry:** endpoint/model, modality, context, tool calling, quota, rate limit, terms, price, status, last-verified date.
7. **Router/Policy Engine:** chọn runtime/provider theo capability, data classification, quota, availability và cost policy; mặc định deny khi chưa rõ.
8. **Context & Handoff Manager:** tiếp nhận Product Handover Package đã được Product Owner duyệt; quản lý Project Context, task context, Work State, checkpoint và handoff giữa các agent/phòng ban trong Tầng 5. Không điều khiển AI Conversation room/tab Web của Tầng 2; transcript riêng không được tự động chia sẻ.
9. **Workspace/Worktree Manager:** tạo/cô lập worktree, base SHA, file scope, single-writer và cleanup có phê duyệt.
10. **Execution Adapter / Gateway:** chuyển lệnh tới runtime được hỗ trợ; mọi local filesystem/CLI/Git/package/GUI action tuân thủ MEM-007.
11. **Quality Gate Manager:** thu kết quả Actions, test report, review findings và evidence.
12. **Quota/Cost Guard:** kiểm tra giới hạn trước request; hard-stop khi chạm quota/chi phí; không tự bật billing.
13. **State & Recovery Manager:** lưu trạng thái task, attempt, checkpoint, lease/fencing và reconcile Git/process/filesystem sau gián đoạn.
14. **Audit & Observability:** log sự kiện, quyết định routing, tool calls, trạng thái và lỗi; redaction secret.
15. **Approval & Emergency Control:** xin duyệt, pause, stop, revoke; không tự cấp quyền admin.
16. **Knowledge/Artifact Publisher:** lưu ADR, research note, test report, release note và lessons vào đúng nơi public/private. Transcript ChatGPT gốc thuộc repository Private; Factory Public chỉ nhận quyết định/tóm tắt đã làm sạch và được Product Owner cho phép.
17. **Reporting:** báo cáo trạng thái, blocker, quota/chi phí, evidence và quyết định cần Product Owner.

Đây là logical modules; không phải chỉ thị tạo 17 service hoặc 17 agent. Orchestrator chỉ vận hành Tầng 5 sau handover từ Tầng 4. AI Conversation Web-tab first của Tầng 2 là công cụ do Product Owner trực tiếp điều hành, không phải worker pool do Orchestrator quản lý. Baseline Tầng 4 vẫn là IntelliJ, Cline, Roo Code, Gemini Free và Copilot dự phòng; hai phạm vi này không được gộp.

### 5.2 Nguồn dữ liệu chuẩn, không tạo database song song

| Dữ liệu | Nguồn chuẩn giai đoạn đầu |
|---|---|
| Product scope/decision được duyệt | Tài liệu Factory/project và PR đã review |
| Task, owner, status, priority | GitHub Issues |
| Portfolio, board, milestone | GitHub Projects |
| Source, branch, commit, PR, diff | Git |
| Build/test/quality result | GitHub Actions + PR checks |
| Provider/agent registry | Versioned YAML/Markdown trong repo; chưa cần database |
| Handoff/checkpoint | GitHub Issue/PR + artifact theo mẫu |
| Private conversation history | Private ChatGPT memory repository; không cấp cho agent thực thi |
| Research notebook | NotebookLM/Gemini Notebook hỗ trợ, không phải nguồn chuẩn cuối |

### 5.3 Planner và Router tách biệt
- Planner dùng AI để phân tích và đề xuất cách chia việc.
- Router là policy/config/code xác định model/runtime có được dùng không, dựa trên allowlist, capability, data classification, quota và budget.
- Không cho LLM tự tạo endpoint, tự chọn billing option hoặc tự tăng quyền.
- Plan phải có schema kiểm tra được; task không đạt DoR không được đưa vào execution queue.

## 6. AI Provider Pool — chính sách và phân bổ vai trò cloud-first

Ưu tiên inference trên cloud để bảo vệ CPU/GPU/RAM; không mặc định self-host model. Cloud inference không đồng nghĩa cloud execution: coding agent vẫn cần workspace/runtime riêng và phải tuân thủ MEM-007.

**Nguồn chuẩn cho danh mục cụ thể:** [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md) ghi provider/runtime đã từng dùng, ứng viên, trạng thái xác minh, quota/chi phí cần kiểm tra và nguồn tham khảo. Không duy trì một shortlist provider thứ hai trong blueprint này.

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

## 8. Tool stack — chọn công cụ sẵn có trước

### 8.1 Baseline đã chọn

- **IDE:** IntelliJ IDEA.
- **Coding agents PoC:** Cline và Roo Code; benchmark chung, workspace riêng, mỗi workspace một writer.
- **Model source:** Gemini Free; model ID, quota, terms và data policy cần xác minh; chưa tạo API key.
- **Fallback:** GitHub Copilot trong IntelliJ; entitlement/quota cần xác minh.
- **Work management:** GitHub Issues/Projects/PR; không tạo task database riêng.
- **Automation/quality:** GitHub Actions.
- **Builder/research:** Google AI Studio Build và NotebookLM/Gemini Notebook là bổ trợ.
- **Session/worktree:** Git worktree và handoff conventions; JetBrains Air không bắt buộc.

Chi tiết công cụ/provider xem [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md).

### 8.2 Controlled execution và điều kiện an toàn

Mục tiêu Tầng 4 là agent trực tiếp kiểm tra môi trường, lập kế hoạch, cài/cấu hình công cụ được giao, sửa file trong workspace, chạy PowerShell/terminal, build/test, đọc log, xử lý lỗi và báo cáo bằng chứng. Con người giám sát, quản lý và phê duyệt scope, quyền, chi phí và thay đổi hệ thống.

Phân quyền L0 Inspect, L1 Workspace write, L2 Execute lệnh allowlist, L3 System changes (ví dụ JDK 21, plugin, PATH/JAVA_HOME). L3 cần approval riêng, có nguồn/phiên bản/tác động/rollback.

MEM-007 bắt buộc Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa triển khai; không cho agent dùng shell/filesystem/Git/package manager/GUI trực tiếp để bypass. Trước khi mở L1–L3 phải kiểm chứng đường qua Gateway; nếu không thể, tắt tool trực tiếp hoặc dùng disposable sandbox có ranh giới kỹ thuật. Không tắt Defender/Firewall/antivirus, tự nâng quyền hoặc truy cập toàn ổ đĩa.

Gemini Free cần xác minh model ID, quota, terms và data policy; PoC mặc định dùng synthetic/public data. Không tạo API key hoặc bật billing nếu chưa được duyệt. Copilot chỉ là fallback và cũng phải tuân thủ Gateway.

### 8.3 Framework chưa chọn

Paperclip, Armada, OpenHands SDK, LangGraph, Temporal, MetaGPT, ChatDev, LiteLLM và OmniRoute chỉ là shortlist nghiên cứu Level 3. Không cài công cụ chồng lấn trước khi có bottleneck được chứng minh.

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

## 10. Khi nào GitHub + Tầng 4 agents đã đủ, khi nào cần Orchestrator script/CLI?

### Level 0 — Manual orchestration (điểm bắt đầu)
GitHub Issues/Projects/PR + IntelliJ, Cline/Roo Code và Copilot dự phòng; Product Owner điều phối/phê duyệt.

Đủ khi số task song song ít và quản lý được; người dùng trực tiếp giao việc/duyệt quyền; agent thao tác trong workspace qua Gateway; task khôi phục được từ Issue/branch/PR/handoff; Actions đáp ứng kiểm tra tự động. Không cần script Orchestrator lúc này.

### Level 1 — Configuration-first
Thêm Issue templates, labels, Project fields/views, AGENTS.md, workflow GitHub Actions và file YAML/Markdown versioned cho provider/agent capability. Đây vẫn là cấu hình, không phải platform riêng.

### Level 2 — Thin Orchestrator CLI/script
Chỉ xây khi có bằng chứng lặp lại:
- Copy/paste handoff gây mất context hoặc sai trạng thái.
- Phải kiểm tra nhiều provider/quota bằng tay cho mỗi task.
- Cần validate plan/dependency và tự tạo Issue/branch/worktree.
- Cần theo dõi session/worker, retry, checkpoint và recovery.
- Cần tổng hợp kết quả từ nhiều agent/Actions.
- Chi phí thao tác thủ công vượt chi phí duy trì script.

MVP có thể là PowerShell hoặc Node.js CLI, dùng GitHub Issues/Projects API và adapter được hỗ trợ chính thức. Không có database riêng; GitHub giữ task state. Script chỉ lưu run metadata tối thiểu nếu GitHub không đáp ứng.

### Level 3 — Framework/workflow engine
Chỉ cân nhắc Paperclip/Armada/OpenHands/LangGraph/Temporal hoặc giải pháp tương tự khi PoC chứng minh Level 0–2 không đáp ứng.

**Không triển khai Paperclip, Armada, LangGraph hoặc Temporal ở giai đoạn hiện tại.** Chúng là ứng viên nghiên cứu, không phải stack bắt buộc.

**Quy tắc:** Không xây vì “sau này có thể cần”. Chỉ xây khi có pain point đo được, test case tái hiện, giải pháp có sẵn đã được kiểm tra và ước lượng chi phí vòng đời.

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

1. **Environment inventory:** agent kiểm tra cấu hình Windows, IntelliJ, JDK, Git, build tools và plugin; chưa cài ở bước này.
2. **Cline/Roo provenance & compatibility:** xác minh publisher, nguồn phát hành, quyền, IntelliJ compatibility và khả năng Gateway-only execution.
3. **Gemini Free readiness:** xác minh model ID, quota, auth, terms và data policy; tạo API key cần approval riêng.
4. **Gateway/sandbox:** kiểm chứng workspace isolation, command/file mediation, Restricted GUI, audit, pause/stop/revoke và không có đường bypass.
5. **Controlled engineering benchmark:** Cline/Roo Code làm cùng task trên synthetic project trong workspace riêng; inspect, plan, sửa, chạy build/test và báo cáo.
6. **Environment setup task:** sau approval L3, agent cài/cấu hình công cụ còn thiếu (ví dụ JDK 21), xác minh và ghi rollback/evidence.
7. **Fallback decision:** đánh giá Copilot khi Cline/Roo Code hoặc Gemini Free không đáp ứng; dựa trên chất lượng, quota, recovery, can thiệp, thời gian, an toàn và Learning Output.

Mọi thao tác L1–L3 chờ Gateway/sandbox được kiểm chứng và approval theo scope. Không bắt đầu Telegram Technical Spike chỉ bởi PoC Factory.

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
