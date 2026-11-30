# Tầng 5 — Thiết kế tích hợp Paperclip + LangGraph

**Ngày cập nhật:** 2026-11-30  
**Trạng thái:** Product Owner đã chọn Paperclip + LangGraph làm kiến trúc Tầng 5. Đây là quyết định lựa chọn nền tảng/định hướng kiến trúc, không phải xác nhận đã cài đặt, tích hợp hoặc vận hành.  
**Phạm vi:** AI Organization Management & Orchestrated Product Factory dùng chung cho nhiều project.

## 1. Mục tiêu và nguyên tắc

Tầng 5 phải vận hành như một tổ chức AI có nhiều nhân sự, phòng ban, project và workflow; phân công công việc theo mục tiêu; phối hợp Agent; quản lý tiến độ, ngân sách, quyền, chất lượng, bằng chứng và khả năng phục hồi.

**Lựa chọn kiến trúc:**
- **Paperclip — AI Organization Control Plane:** quản lý công ty, org chart, vị trí/Agent, reporting hierarchy, project/task assignment, delegation, budget, approvals và audit.
- **LangGraph — Workflow & Agent Orchestration:** định nghĩa và thực thi các workflow có state, node/agent, dependency, branch, parallel execution, quality gate, rework loop, checkpoint và human-in-the-loop.
- **Integration Bridge — thành phần cần thiết kế/PoC:** kết nối Paperclip và LangGraph; ánh xạ danh tính task/agent/project, truyền lệnh, trạng thái, kết quả, approval và lỗi.
- **Agent Runtime — lớp thực thi:** runtime thực tế như Gemini CLI hoặc lựa chọn khác đã kiểm chứng.
- **Provider/Model — lớp suy luận:** model được runtime/workflow sử dụng, kèm xác thực, quota, terms, data policy và cost.
- **Tools — năng lực bên ngoài:** GitHub, filesystem, shell, build/test, browser hoặc connector cần thiết.
- **Execution Security — lớp bảo vệ xuyên suốt:** workspace isolation, Gateway-only execution, Restricted GUI, least privilege, allowlist và approval.

Không đồng nhất chức danh, Agent instance, model, runtime và tool. Một Agent có thể sử dụng runtime/model khác theo project/policy; một chức danh có thể được nhiều Agent thay thế hoặc dùng chung theo tải công việc.

## 2. Sơ đồ tổng thể

~~~mermaid
flowchart TB
  OWNER["Product Owner<br/>quyết định cuối cùng"]
  subgraph PC["PAPERCLIP — ORGANIZATION CONTROL PLANE"]
    ORG["Company / Org Chart"]
    PEOPLE["Agent Registry<br/>Role · Title · Manager · Runtime"]
    PM["Projects / Tasks / Delegation"]
    GOV["Budget · Approval · Audit · Status"]
    ORG --> PEOPLE
    PEOPLE --> PM
    PM --> GOV
  end
  BRIDGE["Integration Bridge<br/>ID mapping · API/events · idempotency · status sync"]
  subgraph LG["LANGGRAPH — WORKFLOW ORCHESTRATION"]
    GRAPH["Approved Workflow Graph"]
    STATE["State / Checkpoint / Resume"]
    ROUTE["Branch · Parallel · Dependency"]
    GATE["Quality Gate · Rework · Human Interrupt"]
    GRAPH --> STATE
    GRAPH --> ROUTE
    ROUTE --> GATE
  end
  subgraph RUN["EXECUTION LAYER"]
    RT["Agent Runtime / Harness"]
    MODEL["Provider / Model"]
    TOOL["Tools / GitHub / Build / Test"]
    RT --- MODEL
    RT --- TOOL
  end
  SEC["Execution Security<br/>Gateway · Sandbox · Least Privilege · Audit"]
  OWNER --> PC
  PC <--> BRIDGE
  BRIDGE <--> LG
  LG --> SEC --> RUN
  RUN --> LG
  LG --> BRIDGE
  BRIDGE --> PC
  PC --> OWNER
~~~

## 3. Paperclip làm gì?

Paperclip quản lý **tổ chức và điều hành**:
1. Company/workspace và mục tiêu cấp tổ chức.
2. Org chart: CEO/Executive, Manager, team/department và reporting line.
3. Agent profile: title, role, responsibilities, manager, adapter/runtime, capability và trạng thái.
4. Project, milestone, issue/task, assignment, delegation, blocker và status.
5. Budget/quota guard ở phạm vi hỗ trợ bởi Paperclip và cấu hình được kiểm chứng.
6. Approval cho các quyết định được cấu hình; audit/history; pause/stop/recovery.
7. Theo dõi yêu cầu tuyển/cấu hình Agent, thay đổi ngân sách hoặc policy và chuyển các yêu cầu nhạy cảm cho Product Owner.

Paperclip không tự cung cấp năng lực suy luận hay runtime chỉ bằng cách tạo một hồ sơ Agent. Agent cần được gắn với adapter/runtime, model/provider và quyền cần thiết; runtime/dependency/credential cần được cài và cấu hình riêng.

## 4. LangGraph làm gì?

LangGraph quản lý **cách công việc được thực thi theo quy trình**:
1. Định nghĩa graph/state schema cho từng workflow đã được duyệt.
2. Chạy node tương ứng với các bước BA, Architecture, Development, QA, Security, Documentation...
3. Điều phối tuần tự/song song, conditional routing và dependency.
4. Quản lý checkpoint/resume, giới hạn retry/attempt và recovery.
5. Triển khai quality gate, rework loop, escalation và human interrupt.
6. Thu kết quả/evidence từ node và trả trạng thái về lớp điều hành.

LangGraph không phải phần mềm quản trị công ty AI hoàn chỉnh: không thay Paperclip về org chart, reporting hierarchy, nhân sự, quản lý ngân sách và màn hình quản trị tổ chức. Những Agent/node được dùng trong workflow phải được lập trình/cấu hình; chúng không tự xuất hiện như đội ngũ nhân viên dựng sẵn.

## 5. Integration Bridge — hợp đồng cần xây dựng

Không giả định có sẵn adapter Paperclip ↔ LangGraph. Cần kiểm tra interface/API/adapter thực tế trong PoC rồi chọn cách ghép mỏng nhất.

Bridge cần tối thiểu:
- Nhận event/yêu cầu đã xác thực từ Paperclip và kiểm tra scope/policy.
- Ánh xạ company ID, project ID, Paperclip Agent ID, Paperclip task ID sang workflow/version, LangGraph thread ID và run ID.
- Khởi chạy, tạm dừng, tiếp tục, hủy hoặc truy vấn workflow theo state transition hợp lệ.
- Đồng bộ status, progress, output summary, blocker, approval request, usage/cost metadata và artifact references.
- Idempotency key, retry có kiểm soát, timeout, dead-letter/reconciliation và tránh tạo run trùng.
- Ghi audit correlation ID xuyên Paperclip → Bridge → LangGraph → Runtime.
- Không truyền secret trong task text/log; không để Bridge cấp quyền rộng hơn policy.
- Fail closed khi không xác định được project, agent, runtime, budget, permission hoặc workflow version.

**Nguồn trạng thái cần phân định:**
- Paperclip: org chart, Agent profile, assignment/delegation, org/project budget và trạng thái điều hành.
- LangGraph: workflow run state, node/step, checkpoint, retry và graph execution.
- GitHub: approved scope/decision, source, branch/commit, PR, code review, issue references và test/release evidence chính thức.
- Runtime: trạng thái process/session thực tế và tool execution result.
- Bridge: chỉ giữ mapping/correlation và delivery state tối thiểu; không tạo business database song song.

Task identity cần một external ID liên kết ổn định. Quy tắc đồng bộ giữa Paperclip task và GitHub Issue phải được chốt trong PoC/ADR; không để cùng một trường trạng thái bị sửa độc lập ở hai nơi.

## 6. Mô hình tổ chức khởi đầu

Product Owner là người đứng đầu thực tế và nắm quyền phê duyệt cuối cùng. AI Executive/COO có thể điều phối mục tiêu và báo cáo nhưng không có quyền vô hạn.

| Nhóm chức năng | Vai trò khởi đầu (logical roles) |
|---|---|
| Product & Business | Product Manager, Business Analyst |
| Architecture & Design | System Analyst, Solution Architect, UX/UI Designer |
| Engineering | Engineering Manager/Tech Lead, Developer, Integrator |
| Quality & Security | QA Engineer, Test Engineer, Security Reviewer |
| Platform & Operations | DevOps Engineer, SRE, Environment/Tooling Specialist |
| Documentation & Delivery | Technical Writer, Release Coordinator |

Không tạo Agent riêng cho mọi chức danh ngay từ đầu. Khởi đầu bằng Executive/Coordinator, BA/Architect, Developer và QA/Reviewer; mở rộng theo tải và rủi ro. QA/Security cần độc lập đủ với agent tạo sản phẩm. Một Agent có thể đảm nhiệm nhiều role nếu không xung đột kiểm soát.

## 7. Một workflow minh họa (chưa phải SDLC đã được chọn)

Đây chỉ là ví dụ để giải thích năng lực LangGraph, không phải workflow sản phẩm đã được Product Owner duyệt.

~~~mermaid
flowchart TD
  IN["Product Intake"]
  DOR{"DoR đạt?"}
  BA["BA / Requirements"]
  ARCH["Architecture & Design"]
  DEV["Development"]
  QA["QA / Test"]
  GATE{"Quality Gate"}
  FIX["Rework"]
  HUMAN["Product Owner Approval"]
  DONE["Release Readiness"]

  IN --> DOR
  DOR -- "No" --> IN
  DOR -- "Yes" --> BA --> ARCH --> DEV --> QA --> GATE
  GATE -- "Fail" --> FIX --> DEV
  GATE -- "Pass" --> HUMAN --> DONE
~~~

Workflow thật phải được nghiên cứu riêng: input/output từng bước, dependency, parallelism, approval gate, rework, DoR/DoD, evidence, timeout, retry, recovery và người chịu trách nhiệm. Không tự chọn SDLC thay Product Owner.

## 8. Security, approval và ngân sách

- Paperclip approval và LangGraph human interrupt là control logic; không thay sandbox/Gateway hoặc OS permission.
- Runtime chỉ được cấp workspace/tool allowlist cho task cụ thể; deny-by-default.
- Không Administrator mặc định, không toàn ổ đĩa, không tự đổi Defender/Firewall/antivirus, không tự tạo credential, không tự cấp quyền.
- Các thao tác destructive/system-level, thay đổi scope/architecture, cấp quyền, tăng budget, merge/release/deploy cần approval tương ứng.
- Hard-stop khi quota/budget không rõ hoặc vượt ngưỡng; không tự bật pay-as-you-go hay dùng API tính phí.
- Log phải redaction secret/private data; dữ liệu chỉ đi tới provider/tool được duyệt.
- Khi runtime hoặc agent không dừng được, phải có cơ chế revoke/terminate ở lớp thực thi, không dựa riêng vào nút pause trên UI.

## 9. PoC và tiêu chí chấp nhận

### PoC A — Paperclip
- Tạo một company và một org chart nhỏ.
- Tạo/đổi cấu hình Agent, manager, adapter/runtime; giao task và delegate.
- Kiểm tra project/task status, budget warning/hard-stop, approval, pause/stop và audit/history.
- Kiểm tra auth, telemetry/privacy settings, backup/restore và recovery.
- Kết quả: capability matrix, gaps, config và operational risks.

### PoC B — LangGraph
- Xây workflow synthetic nhỏ có state schema và version.
- Kiểm tra tuần tự, nhánh điều kiện, parallel tasks, checkpoint/resume, retry, interrupt/resume, rework và giới hạn vòng.
- Kiểm tra idempotency, timeout, failure propagation và evidence.
- Kết quả: graph design, state contract, test report và giới hạn.

### PoC C — Integration Bridge
- Kích hoạt run từ Paperclip; liên kết Paperclip task với LangGraph run/thread.
- Đồng bộ running/blocked/needs-approval/failed/completed và output/evidence.
- Thử event trùng, timeout, restart Bridge, mất mạng, runtime crash, pause/stop và retry.
- Không nhân đôi task/run; audit correlation xuyên suốt.

### PoC D — Secure end-to-end pilot
- Một project thử nghiệm, synthetic/public data, một workflow nhỏ được Product Owner duyệt.
- Runtime trong sandbox/Gateway đã kiểm chứng; không có quyền hệ thống ngoài scope.
- QA độc lập và approval gate; không auto-merge/release/deploy.
- Chỉ mở rộng khi quality, recovery, quota, chi phí và vận hành đạt tiêu chí.

## 10. Những điểm chưa quyết định

- SDLC/process framework và workflow graph cụ thể.
- Agent Runtime cuối cùng cho từng role; Gemini CLI là ứng viên PoC, không bảo đảm quota web tương đương.
- Cách Paperclip gọi LangGraph: adapter, HTTP service hay Process bridge; chưa xác nhận có connector native.
- Canonical mapping chi tiết giữa Paperclip task và GitHub Issue.
- Chiến lược lưu trữ state/checkpoint, backup, retention và disaster recovery.
- Gateway/sandbox cụ thể, permission mapping và cách pause/stop/revoke được thực thi.
- Budget accounting khi runtime dùng web/account-based quota thay vì API billing.
- Cách xử lý telemetry và data egress cho từng runtime/provider.

## 11. Tài liệu liên quan

- [Kiến trúc tổng thể năm tầng](FACTORY_ARCHITECTURE.md)
- [Mô hình vận hành](OPERATING_MODEL.md)
- [Blueprint phòng ban và Project Squad](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md)
- [Danh mục công cụ/provider và trạng thái xác minh](TOOLING_LANDSCAPE.md)
- [Quyết định được Product Owner duyệt](../../ai-coordination/memory/APPROVED_DECISIONS.md)

**Ranh giới:** thiết kế này không cho phép cài đặt, triển khai, tạo credential, bật billing hoặc mở quyền thực thi. Các bước đó cần phê duyệt/PoC riêng và bằng chứng tương ứng.
