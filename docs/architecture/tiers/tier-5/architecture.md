# Tầng 5 — AI Agent Organization & SDLC Execution Architecture

**Ngày cập nhật:** 2026-11-30  
**Trạng thái:** Kiến trúc tổng thể Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết. Paperclip và LangGraph đã được chọn làm hai nền tảng lõi với trách nhiệm riêng. Agent cụ thể, Runtime, Provider/Model, Gateway/Router implementation, quota, Integration Bridge và SDLC workflow chi tiết vẫn cần khảo sát, thiết kế hoặc PoC. Chưa có xác nhận cài đặt/tích hợp/vận hành.  
**Phạm vi:** AI Organization Management & Orchestrated Product Factory dùng chung cho nhiều project.

## 1. Mục tiêu và nguyên tắc

Tầng 5 là tổ chức AI có khả năng tiếp nhận Product Intake, tổ chức nhân sự AI, phân công và điều phối công việc theo workflow SDLC được Product Owner phê duyệt, kiểm soát chất lượng và chuẩn bị bàn giao/phát hành sản phẩm.

Khung tổng thể gồm sáu nhóm thành phần:

1. **Paperclip — AI Company Management / Organization Control Plane.**
2. **LangGraph — SDLC Orchestration.**
3. **Agent Workforce — đội ngũ Agent chuyên môn.**
4. **Runtime & AI Access — Agent Runtime, Tools, Model Providers và năng lực Gateway/Router.**
5. **QA + Quality Gates — Quality Assurance & Governance xuyên suốt SDLC.**
6. **Product Delivery — nghiệm thu, phát hành và bàn giao.**

Ba năng lực áp dụng xuyên suốt là **Human-in-the-loop**, **Governance & Observability** và **Quota & Resource Management**.

Nguyên tắc thiết kế:
- Paperclip quản lý tổ chức và điều hành; LangGraph điều phối cách workflow chạy. Hai thành phần bổ sung, không thay thế nhau.
- Agent role, Agent instance, Provider, Model, Runtime, Tool và Workflow là các lớp khác nhau.
- Agent Workforce là pool năng lực được cấu hình theo vai trò; không cần tạo một Agent cố định cho mọi chức danh ngay từ đầu.
- Workflow SDLC cụ thể phải được nghiên cứu và Product Owner phê duyệt riêng. Chọn LangGraph không có nghĩa quy trình SDLC đã được chốt.
- QA/Security review phải đủ độc lập với Agent tạo đầu ra. Không để một Agent tự xác nhận duy nhất công việc của chính nó.
- Free-first và quota-resilient; không né giới hạn provider, không tự phát sinh API billing hoặc subscription.
- Adopt → Adapt → Build → Own; chỉ xây Integration Bridge/Gateway/Router riêng khi kiểm tra sản phẩm sẵn có và PoC cho thấy có khoảng trống.
- Evidence-based, least privilege, default deny; không auto-merge, auto-release hoặc auto-deploy.

## 2. Sơ đồ kiến trúc tổng thể

~~~mermaid
flowchart TB
  PO["Product Owner / Human Authority<br/>Mục tiêu · Scope · Quyết định · Phê duyệt"]
  IN["Product Intake<br/>Approved Brief · Decisions · Acceptance Criteria · Repo"]
  subgraph ORG["PAPERCLIP — AI COMPANY MANAGEMENT"]
    COMPANY["Company / Goals / Org Chart"]
    MGMT["CEO / Manager / Departments"]
    WORKFORCE["Agent Workforce Registry<br/>Role · Skills · Assignment · Runtime"]
    PROJECTS["Projects · Tasks · Delegation · Budget"]
    COMPANY --> MGMT --> WORKFORCE --> PROJECTS
  end
  subgraph FLOW["LANGGRAPH — SDLC ORCHESTRATION"]
    WF["Approved Workflow Graph + Version"]
    STATE["Workflow State / Checkpoint / Resume"]
    PLAN["Dependency · Branching · Parallel Work"]
    GATES["Quality Gates · Rework · Escalation"]
    WF --> STATE
    WF --> PLAN
    PLAN --> GATES
  end
  subgraph ACCESS["RUNTIME & AI ACCESS"]
    RUNTIME["Agent Runtime<br/>CLI · SDK · Adapter · Harness"]
    ROUTER["AI Gateway / Router capability<br/>Provider Selection · Quota · Fallback · Cost Policy"]
    PROVIDERS["Model Providers / Models<br/>Gemini · Qwen · DeepSeek · Kimi · ..."]
    TOOLS["Tools<br/>GitHub · Workspace · Build · Test · Connectors"]
    ROUTER --> PROVIDERS
    RUNTIME --> ROUTER
    RUNTIME --> TOOLS
  end
  QA["QA + QUALITY ASSURANCE<br/>Independent Review · Test Evidence · Security Checks"]
  DELIVERY["PRODUCT DELIVERY<br/>Acceptance · Release Readiness · Package · Handover"]
  SEC["Execution Security<br/>Gateway · Sandbox · Least Privilege · Approval"]
  PO --> IN --> ORG
  ORG <--> FLOW
  FLOW --> ACCESS
  ACCESS --> SEC
  SEC --> QA
  QA -->|"Pass / accepted evidence"| DELIVERY
  QA -->|"Fail / rework"| FLOW
  DELIVERY -->|"Approval required"| PO
  PO -->|"Approved next step"| DELIVERY
  HITL["HUMAN-IN-THE-LOOP — approval & intervention"]
  GOV["GOVERNANCE & OBSERVABILITY — policy · audit · logs · traces"]
  RES["QUOTA & RESOURCE MANAGEMENT — usage · budget · concurrency · limits"]
  HITL -.-> ORG
  HITL -.-> FLOW
  HITL -.-> DELIVERY
  GOV -.-> ORG
  GOV -.-> FLOW
  GOV -.-> ACCESS
  RES -.-> ORG
  RES -.-> ACCESS
~~~

Sơ đồ thể hiện **khung kiến trúc và ranh giới trách nhiệm**, không phải sơ đồ triển khai vật lý hay xác nhận đã có kết nối. QA/Quality Assurance và ba năng lực xuyên suốt không nhất thiết là các service độc lập; chúng có thể được tạo bởi policy, workflow nodes, công cụ và quy trình kết hợp.

## 3. Paperclip — AI Company Management

Paperclip là **AI Organization Control Plane**, chịu trách nhiệm tổ chức và điều hành công ty AI:

- Company/workspace, mục tiêu cấp tổ chức và org chart.
- Cấu trúc CEO/Executive, Manager, phòng ban, reporting line và cấp quản lý.
- Agent profile: chức danh, trách nhiệm, năng lực, manager, runtime/adapter được gán, trạng thái và cấu hình.
- Project, milestone, task/issue, người phụ trách, delegation, blocker và tiến độ.
- Ngân sách và approval ở các phạm vi mà Paperclip hỗ trợ/cấu hình được.
- Audit/history, yêu cầu thay đổi Agent, pause/stop và điều hành.
- Cung cấp góc nhìn quản lý tập trung cho Product Owner.

**Ranh giới:** Paperclip không tự tạo năng lực suy luận hoặc môi trường thực thi chỉ bằng cách tạo Agent profile. Mỗi Agent cần được gắn với Runtime, Provider/Model và Tool phù hợp. Khả năng budget/usage thực tế phải được kiểm chứng theo loại runtime và nguồn AI; không được giả định Paperclip nhìn thấy đầy đủ mọi quota của tài khoản Web/CLI.

## 4. LangGraph — SDLC Orchestration

LangGraph là **Workflow & Agent Orchestration**, điều phối cách công việc phát triển phần mềm được thực hiện theo workflow đã duyệt:

- Workflow graph và state schema có version.
- Node invocation tới Agent/Runtime/Tool.
- Dependency, conditional routing, tuần tự và parallel execution.
- Checkpoint/resume, retry có giới hạn, timeout và recovery.
- DoR/DoD, quality gate, review result, rework loop và escalation.
- Human interrupt/approval wait và tiếp tục sau khi có quyết định.
- Thu kết quả, trạng thái và evidence; trả kết quả về lớp điều hành.

LangGraph không thay Paperclip để quản lý công ty, org chart, chức danh, reporting hierarchy, tuyển/cấu hình Agent, portfolio hoặc ngân sách tổ chức. Các node/Agent vẫn phải được cấu hình và kết nối.

**SDLC chưa chốt:** LangGraph là nền tảng điều phối đã chọn; quy trình cụ thể (các phase, gate, artifact, vai trò, dependency, DoR/DoD, release flow) vẫn chờ nghiên cứu và Product Owner phê duyệt.

## 5. Agent Workforce — đội ngũ Agent chuyên môn

Agent Workforce là tập hợp các Agent instance có năng lực chuyên môn, được đăng ký và phân công qua Paperclip. Vai trò logic không đồng nghĩa phải có một Agent instance riêng cho từng vai trò.

| Nhóm chuyên môn | Vai trò/nhân sự AI điển hình | Trách nhiệm chính |
|---|---|---|
| Product / BA | Product Manager, Business Analyst, Requirements Analyst | Làm rõ Product Intake, yêu cầu, acceptance criteria, scope và traceability |
| Architecture | System Analyst, Solution Architect, Integration Architect, UX/UI Designer | Phân tích hệ thống, thiết kế kiến trúc, contract, ADR và interaction |
| Development | Tech Lead, Frontend/Backend Developer, Database/Integration Engineer | Thực hiện task kỹ thuật theo scope, contract, workspace và acceptance criteria |
| Testing / QA | QA Engineer, Test Engineer, Test Architect, Independent Reviewer | Lập test strategy/cases, thực thi test, phân loại defect và kiểm chứng độc lập |
| Security | Security Reviewer, Threat Model Analyst, Dependency/License Reviewer, Privacy Reviewer | Threat model, secure review, policy/data/license findings và xác minh remediation |
| DevOps / SRE | DevOps Engineer, CI/CD Engineer, Release Engineer, SRE | Build pipeline, môi trường sản phẩm, observability, reliability, release/rollback readiness |
| Documentation / Delivery | Technical Writer, Documentation Engineer, Release Coordinator | Tài liệu, release notes, package, handover và hướng dẫn vận hành |

Nguyên tắc quản lý lực lượng:
- Vai trò/chức danh định nghĩa trách nhiệm và năng lực; Agent instance là cấu hình một nhân sự AI cụ thể.
- Một Agent có thể đảm nhiệm nhiều vai trò khi năng lực đủ và không tạo xung đột kiểm soát.
- Một vai trò có thể có nhiều Agent để dự phòng hoặc xử lý tải.
- Tạo Project Squad theo nhu cầu của từng project/phase; không buộc mọi phòng ban tham gia mọi task.
- QA/Security/Acceptance reviewer phải có tính độc lập đủ với Agent tạo đầu ra.
- Việc tuyển/tạo Agent, đổi manager, runtime, model, tool permission hoặc ngân sách phải tuân theo policy và approval tương ứng.
- Không cho Agent tự cấp quyền hoặc tự sửa policy để mở rộng năng lực của chính nó.

## 6. Runtime & AI Access

### 6.1. Agent Runtime

Agent Runtime là môi trường/harness thực thi Agent và kết nối với tool, ví dụ CLI, SDK, adapter, process hoặc runtime được tích hợp. Runtime quản lý phiên thực thi, input/output, tool call, process/session, timeout và khả năng dừng/khôi phục ở mức runtime hỗ trợ.

Runtime không đồng nghĩa với:
- Agent role/chức danh.
- Provider/Model tạo suy luận.
- Workflow engine LangGraph.
- Công cụ thực thi bên ngoài như GitHub, shell, build/test.

Runtime cuối cùng cho từng vai trò chưa được chốt; Gemini CLI là ứng viên PoC, không bảo đảm quota hoặc quyền lợi giống Gemini Web.

### 6.2. Model Providers

Provider là nguồn cung cấp model; Model là model cụ thể được chọn. Các tên Gemini, Qwen, DeepSeek, Kimi và provider khác là **pool ứng viên/định hướng khảo sát**, không có nghĩa tất cả đã được chọn, kết nối hay xác minh quota.

Mỗi Provider/Model cần registry và bằng chứng:
- Model ID/version, capability, context window, tool support và modality.
- Authentication mode và loại entitlement: Web account, CLI/account subscription hay API.
- Quota/rate limit, concurrency, reset window, usage telemetry và fallback eligibility.
- Terms, data retention, training/data policy, region và phân loại dữ liệu được phép.
- Giá/chi phí nếu có, trial expiry và billing mode.
- Ngày xác minh, nguồn chính thức, benchmark và trạng thái availability.

Không coi quota Web, CLI/subscription và API là cùng một hạn mức. Không dùng account/tab rotation để né quota.

### 6.3. AI Gateway / Router — năng lực định tuyến truy cập AI

Kiến trúc xác định nhu cầu về một lớp **Gateway/Router capability** để quản lý nguồn AI theo policy:
- Chọn Provider/Model theo capability, độ nhạy dữ liệu, task, availability và policy.
- Áp dụng allowlist, routing/fallback, giới hạn concurrency, retry và timeout.
- Theo dõi usage/cost metadata ở mức nguồn cung cấp có thể quan sát.
- Áp dụng budget cap, warning và hard-stop khi có usage/credit/budget signal đủ tin cậy.
- Ghi routing decision, provider/model, request/run correlation và lỗi để audit.
- Không tự chuyển sang route trả phí hay mở pay-as-you-go.

**Giới hạn cần giữ rõ:** Gateway/Router có thể route và đo lường API khi provider/API path được cho phép và hỗ trợ. Với Web account hoặc CLI đăng nhập tài khoản, quota/usage có thể do provider quản lý riêng và không nhất thiết expose API cho gateway; không giả định một router có thể gộp, đọc hoặc điều khiển mọi quota. Phải xác minh từng access mode và provider. Nếu không có usage signal đáng tin cậy, dùng cap thủ công/concurrency cap và hard-stop an toàn thay vì tuyên bố cost control chính xác.

Giải pháp Gateway/Router cụ thể chưa được chọn. Có thể tận dụng gateway sẵn có hoặc adapter mỏng sau khi xác minh; không bắt buộc tự xây một API gateway lớn.

### 6.4. Tools và Execution Security

Tools có thể gồm GitHub, filesystem/workspace, shell/terminal, package manager, build/test, browser và connector. Tool access phải đi qua execution policy:
- Workspace isolation, least privilege, per-task scope và single-writer.
- Gateway-only execution, Restricted GUI, command/tool allowlist.
- Approval theo rủi ro, audit, pause/stop/revoke và rollback.
- Không Administrator mặc định; không truy cập toàn ổ đĩa; không tự ý sửa/xóa file ngoài scope; không tắt Defender/Firewall/antivirus.
- Paperclip approval hoặc LangGraph interrupt không thay thế OS-level sandbox/Gateway.

## 7. QA + Quality Gates — Quality Assurance & Governance

QA là **năng lực bảo đảm chất lượng xuyên suốt SDLC**, không chỉ là một bước test sau khi Developer xong việc.

Phạm vi thiết kế:
- Quality planning: liên kết mục tiêu, requirement, risk và acceptance criteria với chiến lược kiểm thử.
- Review gates: kiểm tra yêu cầu, kiến trúc, code, dependency/license, security/privacy, tài liệu và release readiness.
- Test gates: unit, integration, API, E2E, regression, performance/accessibility/security tùy scope.
- Evidence: lưu test result, logs đã redaction, report, coverage phù hợp, finding, commit/PR và artifact reference.
- Rework loop: fail → defect/finding → assignment → sửa → retest/re-review; có max attempts/escalation để tránh vòng lặp vô hạn.
- Independent review: QA/Security/Acceptance reviewer không tự xác nhận duy nhất công việc do chính Agent đó tạo.
- DoR/DoD: điều kiện đầu vào và điều kiện hoàn thành phải được định nghĩa theo workflow được duyệt.
- Risk acceptance: finding không xử lý được phải chuyển Product Owner quyết định; Agent không tự bỏ qua gate.

**Quality Gate** có thể được thực hiện bởi LangGraph workflow, Paperclip review/approval stages, GitHub Actions/checks và reviewer; không mặc định một sản phẩm duy nhất thực hiện toàn bộ governance. Các gate cụ thể và tiêu chí PASS/FAIL vẫn phải thiết kế theo SDLC sau này.

## 8. Product Delivery — nghiệm thu, phát hành và bàn giao

Product Delivery là năng lực cuối chuỗi để chuyển kết quả kỹ thuật thành sản phẩm có thể nghiệm thu và vận hành:
- Tổng hợp integrated build/artifact, source revision, version và release candidate.
- Xác minh acceptance criteria, test/security evidence, known issues và release notes.
- Chuẩn bị package, deployment/handover instructions, user/admin documentation, runbook và rollback.
- Tổ chức nghiệm thu; ghi nhận defect/feedback và quay lại workflow khi không đạt.
- Chuẩn bị release readiness và đề xuất phát hành.
- Lưu liên kết commit/PR, artifact, test evidence, release metadata và handover trên GitHub theo policy.

**Quyền quyết định:** Product Owner/người có thẩm quyền duyệt nghiệm thu, merge, release, deploy và bàn giao production. Không auto-release/auto-deploy chỉ vì quality gate kỹ thuật đã PASS.

## 9. Ba năng lực xuyên suốt

### 9.1. Human-in-the-loop
- Product Owner quyết định mục tiêu, scope, priority và acceptance.
- Approval ở các mốc quan trọng: Product Intake/DoR, thay đổi scope/architecture, permission/budget/provider, exception/risk acceptance, merge, release và deploy.
- Có khả năng tham gia, yêu cầu giải thích, chỉnh sửa, pause, stop, resume hoặc reject.
- Agent/Manager AI có thể đề xuất và điều phối trong giới hạn; không thay thế quyết định cuối cùng của con người.

### 9.2. Governance & Observability
- Identity, role, permission, project boundary, data classification và policy.
- Audit trail: ai/Agent nào, task/run nào, dùng model/runtime/tool nào, thay đổi gì và bằng chứng nào.
- Logs, metrics, traces, workflow state, errors, latency, retry, quality result và system health.
- Redaction secret/private data; retention và access policy.
- Correlation ID xuyên Paperclip → LangGraph → Runtime/Tool → GitHub Evidence.
- Pause/stop/revoke và incident/recovery records.
- Dashboard thể hiện organization, project/task, agent availability, workflow, blockers, quality, quota/resource và approval queue.

### 9.3. Quota & Resource Management
- Registry quota/limit/usage theo provider, model, runtime/account và access mode.
- Budget policy ở company/project/Agent/task nếu hệ thống cung cấp đủ tín hiệu.
- Rate limit, concurrency, queue, token/request caps, timeout và retry budgets.
- Fallback chỉ sang nguồn đã allowlist và phù hợp data policy; hard-stop khi chạm cap hoặc trạng thái không rõ.
- Ưu tiên tác vụ theo giá trị/độ khó, bảo toàn quota khan hiếm và tránh gọi lặp vô ích.
- Theo dõi CPU/RAM/disk/network/process của runtime và workspace.
- Phân biệt chi phí phần mềm/license, hạ tầng self-host và model inference/API/subscription.

## 10. Luồng phối hợp và nguồn trạng thái

1. Product Owner phê duyệt Product Intake và giới hạn dự án.
2. Paperclip tổ chức Company/Department/Agent Workforce, phân công trách nhiệm và quản lý budget/approval.
3. Paperclip/Bridge yêu cầu LangGraph chạy workflow version đã được duyệt.
4. LangGraph điều phối node/Agent/Runtime/Tool; Runtime thực thi trong Security Boundary.
5. QA/Quality Gates kiểm chứng mỗi artifact/giai đoạn thích hợp; fail thì rework theo giới hạn.
6. Product Delivery tổng hợp candidate, kiểm tra acceptance và release readiness.
7. Product Owner quyết định nghiệm thu, merge/release/deploy.
8. Trạng thái/evidence được cập nhật về đúng nguồn chuẩn.

| Nguồn | Dữ liệu chuẩn |
|---|---|
| GitHub | Approved brief/decision, source, branch/commit, PR, code review, Issues/Project references và evidence/release artifacts chính thức |
| Paperclip | Company/org chart, Agent profiles, reporting, assignment/delegation, budget và trạng thái điều hành |
| LangGraph | Workflow definition/version, run/thread, node state, checkpoint, retry và execution history |
| Runtime | Process/session thực tế, tool call và execution result |
| Gateway/Router | Routing decision, provider/model usage signal, quota/cost metadata quan sát được |
| Integration Bridge | ID mapping, correlation và delivery state tối thiểu; không tạo business database song song |
| NotebookLM | Knowledge & Memory Service hỗ trợ tra cứu; không phải source of truth |

Mapping task giữa Paperclip và GitHub Issue, cũng như state sync chi tiết, phải được chốt trong PoC/ADR để tránh hai nguồn trạng thái xung đột.

## 11. Trạng thái kiến trúc: đã xác định và còn mở

| Nội dung | Trạng thái | Ghi chú |
|---|---|---|
| Kiến trúc tổng thể Tầng 5 | **Đã hình thành** | Đủ để chuyển sang thiết kế chi tiết; không cần tìm một control plane khác chỉ để lấp chỗ trống |
| Vai trò Paperclip | **Đã phân định** | AI Company Management / Organization Control Plane |
| Vai trò LangGraph | **Đã phân định** | SDLC Workflow & Agent Orchestration |
| Agent Workforce | **Đã xác định mô hình** | Pool role/department; Agent instance cụ thể chưa chọn đủ |
| Runtime & AI Access | **Đã xác định hướng** | Runtime, Provider/Model, Tools và Gateway/Router là các lớp riêng |
| Tích hợp nhiều AI cloud | **Đã xác định hướng** | Cần adapter/routing theo access mode; provider/model và quota chưa chốt |
| Gateway / Router | **Đã xác định nhu cầu kiến trúc** | Giải pháp cụ thể, khả năng quan sát quota và API/account mode còn phải kiểm chứng |
| QA + Quality Gates | **Đã xác định năng lực** | Tiêu chí, artifact và gate sequence cụ thể chờ SDLC design |
| Product Delivery | **Đã xác định năng lực** | Acceptance, release readiness, packaging và handover; quy trình cụ thể chưa chốt |
| Human-in-the-loop | **Đã xác định nguyên tắc** | Mốc approval và escalation cần cụ thể hóa theo SDLC |
| Governance & Observability | **Đã xác định năng lực** | Schema audit, dashboard, metrics/traces và retention cần thiết kế |
| Quota & Resource Management | **Đã xác định hướng** | Quota thực tế, usage telemetry, hard-stop và accounting cần PoC |
| Chọn bộ Agent cụ thể | **Chưa khảo sát hết** | Role map đã có; runtime/agent instance cụ thể để giai đoạn sau |
| Chọn Provider/Model và quota | **Chưa chốt** | Gemini, Qwen, DeepSeek, Kimi là pool khảo sát, không phải cam kết tích hợp |
| Thiết kế tích hợp kỹ thuật | **Chưa thực hiện** | Paperclip–LangGraph Bridge, Gateway/Router, GitHub mapping và runtime wiring |
| SDLC cụ thể | **Chờ quyết định riêng** | Product Owner nghiên cứu và phê duyệt trước khi tự động hóa |

**Kết luận kiến trúc:** có thể xem khung tổng thể Tầng 5 đã hình thành và chuyển sang thiết kế chi tiết. Không cần tiếp tục tìm một phần mềm quản lý trung tâm khác chỉ để lấp chỗ trống trong mô hình. Các lựa chọn Agent, Runtime, Provider, Gateway/Router implementation, quota và SDLC sẽ được giải quyết bên trong khung này; chúng không tự động làm thay đổi vai trò Paperclip và LangGraph.

## 12. PoC và lộ trình thiết kế chi tiết

1. **Paperclip feasibility:** org chart, Agent lifecycle, delegation, project/task, budget/approval, audit, pause/stop và recovery.
2. **LangGraph workflow foundation:** versioning, state/checkpoint, branch/parallelism, interrupt/resume, retry, rework và quality-gate primitives; chưa triển khai SDLC thật.
3. **Agent Workforce model:** role catalog, skill/capability, independence rules, runtime binding, evaluation và lifecycle.
4. **Runtime & AI Access:** kiểm chứng Runtime, provider/model access, Gateway/Router, quota/usage signal, fallback, privacy và cost guard.
5. **QA/Quality Gate design:** requirement traceability, test evidence, review independence, rework limits và acceptance policy.
6. **Product Delivery design:** release candidate, acceptance package, release readiness, handover và human approval.
7. **Integration Bridge:** mapping ID/state, idempotency, event delivery, correlation audit và recovery.
8. **End-to-end pilot:** chỉ sau khi Product Owner phê duyệt SDLC workflow và Security Readiness; bắt đầu một project nhỏ bằng synthetic/public data.

Không cài đặt, tạo credential/API key, bật billing, mở quyền thực thi hoặc triển khai production chỉ bởi tài liệu kiến trúc này.

## 13. Tài liệu liên quan

- [Kiến trúc tổng thể năm tầng](../../factory-architecture.md)
- [Mô hình vận hành](../../../operations/operating-model.md)
- [Blueprint phòng ban và Project Squad](organization-and-departments.md)
- [Danh mục công cụ/provider và trạng thái xác minh](../../../research/tooling-landscape.md)
- [Quyết định được Product Owner duyệt](../../../../operations/ai-coordination/memory/APPROVED_DECISIONS.md)

**Ranh giới:** kiến trúc này đủ để chuyển sang thiết kế chi tiết nhưng không phải xác nhận cài đặt, tích hợp hoặc vận hành. Những bước đó cần kế hoạch, PoC, approval và evidence tương ứng.
