# Kiến trúc tổng thể AI Software Factory — mô hình năm tầng

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Ranh giới năm tầng và lựa chọn kiến trúc Tầng 5 (Paperclip + LangGraph) đã được Product Owner chấp thuận. Tầng 4 và Tầng 5 chưa được triển khai đầy đủ; cài đặt, kết nối, quota, Gateway và quyền thực thi phải được kiểm chứng riêng.  
**Phạm vi:** Kiến trúc dùng chung cho toàn Factory, không gắn riêng với Telegram Auto Backup.

## 1. Nguyên tắc tổng thể

Factory vận hành theo năm tầng có ranh giới trách nhiệm riêng. Tầng 1–3 tạo và duyệt ý tưởng/đầu vào sản phẩm; Tầng 4 chuẩn bị nền tảng kỹ thuật để Tầng 5 hoạt động; Tầng 5 quản lý tổ chức AI và vận hành quy trình phát triển/hoàn thiện sản phẩm.

- Product Owner giữ quyền quyết định về mục tiêu, scope, quyết định sản phẩm, quyền thực thi, dữ liệu, rủi ro, chi phí, kiến trúc trọng yếu, merge/release/deploy.
- AI chỉ tư vấn hoặc thực thi trong phạm vi được giao; không tự đổi mục tiêu, scope, policy, cấp quyền hay vượt approval gate.
- Paperclip + LangGraph là lựa chọn kiến trúc Tầng 5: Paperclip quản lý tổ chức/nhân sự AI và hoạt động điều hành; LangGraph điều phối workflow/agent execution.
- Paperclip không thay thế LangGraph; LangGraph không thay thế chức năng quản trị tổ chức của Paperclip.
- Agent role, Agent instance, Provider, Model, Runtime và Tool là các lớp khác nhau; không đồng nhất chức danh với model hoặc runtime.
- Free-first, quota-resilient; tuân thủ quota, fair-use, rate limit và điều khoản provider; không tự tạo API key, bật billing hoặc dùng API trả phí khi chưa được duyệt.
- Adopt → Adapt → Build → Own; ưu tiên tận dụng sản phẩm có sẵn, chỉ xây cầu nối/phần còn thiếu khi cần.
- Evidence-based: xác minh bằng nguồn, tài liệu, diff, commit, test và artifact; không xem lời tự báo cáo của AI là bằng chứng.
- Không auto-merge, auto-release hoặc auto-deploy.

## 2. Sơ đồ luồng tổng thể

~~~mermaid
flowchart TB
  PO["PRODUCT OWNER — khởi tạo, điều hành, phê duyệt"]
  PREP["KHU VỰC / TAB 1 — Chatbot chuẩn bị<br/>Một yêu cầu nghiên cứu"]
  A["A. NotebookLM Research Prompt"]
  B["B. AI Advisory Council Brief"]
  N["NOTEBOOKLM<br/>SRC · Research Notes · Evidence Review"]
  C["KHU VỰC / TAB 2 — AI ADVISORY COUNCIL<br/>AI Conversation"]
  T["Council Transcript — nội dung cần kiểm định"]
  V{"Product Owner xem xét<br/>kết quả đối chiếu"}
  G["GITHUB — System of Record<br/>Approved brief/decisions · source · issues/PR · evidence"]
  L3["TẦNG 3 — BUILDER (tùy chọn)<br/>Google AI Studio Build → scaffold/prototype/initial source"]
  L4["TẦNG 4 — LOCAL AI ENGINEERING<br/>Chuẩn bị môi trường và nền tảng Tầng 5"]
  R["OPERATIONAL READINESS HANDOVER<br/>Environment · runtimes · tools · security · evidence"]
  L5["TẦNG 5 — AI AGENT ORGANIZATION & SDLC EXECUTION<br/>Paperclip · LangGraph · Agent Workforce<br/>Runtime/AI Access · QA/Quality Gates · Product Delivery"]
  OUT["Sản phẩm được phát triển, kiểm thử<br/>và chuẩn bị Release Readiness"]
  PO --> PREP
  PREP --> A
  PREP --> B
  A -->|"PO sao chép/dán"| N
  B -->|"PO sao chép/dán"| C
  N -. "PO chuyển ghi chú/SRC phù hợp khi cần" .-> C
  C --> T
  T -->|"PO sao chép/dán"| N
  N --> V
  V -- "Cần làm rõ" --> C
  V -- "Cần bổ sung SRC" --> N
  V -- "PO duyệt" --> G
  G --> L3
  L3 --> G
  L3 -. "Builder output nếu có" .-> L5
  G --> L5
  L4 --> R --> L5
  L5 --> OUT
~~~

Luồng sản phẩm và luồng chuẩn bị nền tảng là hai luồng hội tụ tại Tầng 5:

- **Luồng sản phẩm:** Tầng 1 → Tầng 2 → GitHub → Tầng 3 (nếu cần) → Tầng 5.
- **Luồng nền tảng:** Tầng 4 chuẩn bị và kiểm chứng môi trường, sau đó bàn giao Operational Readiness cho Tầng 5.

Trong luồng Tầng 1–2, chatbot chuẩn bị tạo hai đầu ra cho cùng một yêu cầu; Product Owner tự chuyển từng đầu ra tới NotebookLM và AI Conversation. NotebookLM và AI Conversation không có tích hợp trực tiếp trong quy trình hiện tại. Chi tiết xem [Đặc tả luồng nghiên cứu và tham mưu thủ công](tiers/tier-1-2-research-council-workflow.md) và [Hướng dẫn sử dụng](../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).

**Thứ tự bắt đầu là Tầng 1 — chatbot chuẩn bị, không phải NotebookLM.** NotebookLM và GitHub là dịch vụ hỗ trợ xuyên tầng, không phải tầng riêng. Product Owner giữ quyền phê duyệt cuối cùng.

## 3. Tầng 1 — Khởi tạo ý tưởng và nghiên cứu nguồn SRC

**Công cụ đầu mối:** Chatbot Web do Product Owner lựa chọn và NotebookLM.

1. Product Owner nêu yêu cầu nghiên cứu cho chatbot chuẩn bị.
2. Chatbot phân tích yêu cầu và tạo đồng thời hai đầu ra tách biệt: (A) NotebookLM Research Prompt để tìm kiếm/tiếp nhận và nghiên cứu SRC; (B) AI Advisory Council Brief để chuẩn bị nội dung thảo luận ở Tầng 2.
3. Hai đầu ra phải dùng chung mục tiêu, phạm vi và mốc thời gian; các câu hỏi của Council cần có hướng tìm bằng chứng tương ứng trong Research Prompt.
4. Product Owner tự sao chép/dán phần A vào NotebookLM; tự chọn, tải hoặc bổ sung SRC theo nhu cầu và kết quả thực tế.
5. Product Owner tự sao chép/dán phần B sang AI Conversation ở Tầng 2. Hai luồng có thể được triển khai song song khi phù hợp.
6. NotebookLM nghiên cứu/tổng hợp SRC; Product Owner có thể chuyển Research Notes hoặc SRC phù hợp sang Council khi cần.

**Đầu ra:** NotebookLM Research Prompt, AI Advisory Council Brief, bộ SRC do Product Owner chọn và Research Notes có trích dẫn. Chatbot chỉ chuẩn bị prompt/brief; không được coi nguồn đề xuất là nguồn đã xác minh.

Quy trình thao tác chi tiết nằm trong [Đặc tả luồng nghiên cứu và tham mưu thủ công](tiers/tier-1-2-research-council-workflow.md).

## 4. Tầng 2 — Ban tham mưu AI

**Công cụ:** AI Conversation với các AI Web participant do Product Owner mở/chọn, ví dụ ChatGPT, Gemini, DeepSeek và provider phù hợp khác.

1. Product Owner đưa AI Advisory Council Brief từ Tầng 1 vào AI Conversation và chủ trì thảo luận.
2. Các AI phân tích, tranh luận, phản biện và đánh giá các giả thuyết; Product Owner có thể chuyển thêm Research Notes/SRC từ NotebookLM khi cần.
3. Product Owner lưu hoặc sao chép transcript cần thiết, bao gồm kết luận, lập luận, bất đồng và nguồn được viện dẫn.
4. Product Owner đưa transcript sang NotebookLM để đối chiếu với SRC gốc. Transcript là nội dung cần kiểm định, không phải bằng chứng tự xác nhận kết luận.
5. Nếu phát hiện điểm thiếu căn cứ, mâu thuẫn hoặc chưa rõ, Product Owner chuyển đúng finding trở lại AI Conversation để Ban tham mưu thảo luận bổ sung; nếu thiếu SRC, Product Owner bổ sung nguồn phù hợp.
6. Khi kết quả đối chiếu đủ vững và Product Owner duyệt, chốt brief/decision. NotebookLM hỗ trợ đánh giá, không có quyền phê duyệt cuối cùng.
7. Raw transcript, advisory report và approved decision là các loại nội dung khác nhau. Chỉ brief/decision đã được làm sạch và được phép công bố mới được đưa lên GitHub Public.

**Đầu ra:** Advisory Report, danh sách nguồn/bằng chứng và bất đồng còn lại, cùng Approved Product Brief/Decision sau khi Product Owner duyệt. Tầng 3 chỉ tiếp nhận kết quả đã được PO chấp thuận.

## 5. Tầng 3 — Builder (tùy chọn)

**Công cụ ưu tiên:** Google AI Studio Build hoặc công cụ tương đương đã được Product Owner chấp thuận.

- Đọc brief và quyết định đã được phê duyệt.
- Tạo scaffold, prototype, initial source hoặc minh họa kỹ thuật khi hữu ích.
- Không bắt buộc dùng Builder nếu dự án không cần.
- Product Owner review source, cấu trúc, dependency, license, secret, kiến trúc và khả năng build/test.
- Đưa đầu ra đã review lên GitHub theo branch/commit; không ghi thẳng vào main.

**Đầu ra:** Builder Artifact (có thể là scaffold/prototype/source ban đầu) hoặc không có artifact nếu dự án bỏ qua Builder. Đây là đầu vào tùy chọn cho Tầng 5, không phải sản phẩm đã hoàn thiện.

## 6. Tầng 4 — Local AI Engineering / Factory Platform Enablement

**Mục tiêu duy nhất:** chuẩn bị, cài đặt, cấu hình và kiểm chứng môi trường/công cụ/hạ tầng cần thiết để Tầng 5 hoạt động. Tầng 4 **không chịu trách nhiệm phát triển hoặc hoàn thiện sản phẩm**.

**Công cụ và môi trường định hướng:** IntelliJ IDEA ưu tiên; VS Code có thể dùng khi phù hợp; Cline/Roo Code và các công cụ local được đánh giá để hỗ trợ thao tác setup có kiểm soát. Gemini Free ưu tiên nếu xác minh được entitlement, model, quota, terms và data policy; GitHub Copilot dự phòng. Đây là baseline định hướng/PoC, không phải xác nhận đã cài hoặc có quyền thực thi.

**Phạm vi công việc:**
1. Kiểm kê máy, OS, IDE, JDK/SDK, Git, package/build tools, container/VM và dependency.
2. Lập setup plan, nêu nguồn tải, phiên bản, checksum khi phù hợp, quyền cần dùng, side effect và rollback.
3. Cài/configure Paperclip, LangGraph, Integration Bridge và dependency phục vụ Tầng 5 theo thiết kế được duyệt.
4. Cài/configure Agent Runtime, Provider/Model access, tool adapters và các công cụ phát triển cần thiết.
5. Cấu hình tích hợp GitHub, workspace/project locations, log/audit và lưu trữ state theo kiến trúc được duyệt.
6. Thiết lập workspace isolation, Gateway-only execution, Restricted GUI, least privilege, approval, pause/stop/revoke.
7. Kiểm thử kết nối và readiness bằng synthetic/public test workload; xác minh gọi workflow → runtime → tool trong giới hạn an toàn.
8. Bàn giao inventory, configuration (không có secret), test evidence, runbook, giới hạn và vấn đề còn mở.

**Không thuộc Tầng 4:**
- Không nhận backlog sản phẩm để viết tính năng, sửa bug hoặc hoàn thiện code sản phẩm.
- Không tự làm BA, architecture, development, QA hay release cho từng sản phẩm.
- Không tạo Product Handover Package như thể một sản phẩm đã được chuẩn bị xong.
- Không mở rộng quyền, bật billing hoặc thay đổi hệ thống ngoài phạm vi được Product Owner duyệt.

**Human oversight và bảo vệ máy:** không tự nâng quyền/UAC/admin; không tắt/gỡ Defender, antivirus hoặc Firewall; không xóa dữ liệu; thao tác thay đổi PATH/JAVA_HOME, registry, service, driver hoặc cấu hình bảo mật cần approval riêng, tác động và rollback rõ ràng. Quota hết thì dừng hoặc chuyển sang provider đã được phép; không tự bật billing hoặc né giới hạn.

**Execution Security:** MEM-007 yêu cầu Workspace Isolation, Gateway-only Execution và Restricted GUI. Gateway chưa triển khai; mô tả này là mục tiêu, không phải xác nhận agents đã có quyền thao tác an toàn trên máy thật. Chỉ mở quyền ghi/chạy sau khi có Gateway hoặc sandbox được kiểm chứng và approval tương ứng. Git worktree không tự nó là sandbox hệ điều hành.

**Đầu ra:** **Factory Operational Readiness Package** gồm environment inventory, installed/configured component manifest, runtime/provider capability matrix, connection checks, security posture, test evidence, runbook, recovery/rollback notes, known limitations và open issues. Không bao gồm code sản phẩm hoặc tuyên bố sản phẩm hoàn thiện.

## 7. Cổng bàn giao Tầng 4 → Tầng 5 — Operational Readiness Handover

Đây là bàn giao **năng lực vận hành nền tảng**, không phải bàn giao sản phẩm.

Gói bàn giao tối thiểu:
- OS/host/runtime inventory và phiên bản đã xác minh.
- Paperclip, LangGraph, Bridge, Agent Runtime và tool adapter đã cài/cấu hình ở trạng thái nào.
- Provider/Model authentication mode, model IDs và quota/terms verification date; không lưu token/secret.
- Workspace, GitHub integration, storage và logging configuration không chứa secret.
- Gateway/sandbox status, permission matrix, allowlist và approval policy.
- Kết quả integration smoke test, failure/recovery test, audit evidence.
- Runbook start/stop/backup/recovery/upgrade, rollback và known limitations.
- Những thành phần chưa cài, chưa kết nối hoặc chưa được phê duyệt phải ghi NOT_READY/UNVERIFIED.

Tầng 5 chỉ được kích hoạt cho công việc thực thi khi các readiness gate cần thiết đạt yêu cầu. Nếu Gateway/sandbox hoặc runtime chưa an toàn, giữ quyền thực thi đóng; chỉ cho phép nghiên cứu/cấu hình không có side effect theo phạm vi được duyệt.

## 8. Tầng 5 — AI Agent Organization & SDLC Execution

**Trạng thái:** Kiến trúc tổng thể đã hình thành đủ để chuyển sang thiết kế chi tiết. Paperclip và LangGraph đã được chọn làm hai nền tảng lõi với trách nhiệm riêng; Agent cụ thể, Runtime, Provider/Model, Gateway/Router implementation, quota, Integration Bridge và SDLC workflow chi tiết vẫn cần khảo sát/PoC. Chưa có xác nhận cài đặt hoặc tích hợp.

Tầng 5 nhận hai nhóm đầu vào:
- **Product Intake:** approved Product Brief, scope, decisions, acceptance criteria, SRC references và GitHub project/repository; kèm Builder Artifact của Tầng 3 nếu có.
- **Operational Readiness:** Factory Operational Readiness Package từ Tầng 4.

### 8.1 Paperclip — AI Company Management

**AI Organization Control Plane** quản lý company, mục tiêu, CEO/Executive, Manager, phòng ban, Agent profile, chức danh/trách nhiệm, reporting hierarchy, project/task assignment, delegation, budget, approval và audit.

Paperclip quản lý tổ chức và điều hành. Tạo Agent profile không tự tạo model, runtime hoặc năng lực thực thi; từng Agent phải được gắn với Runtime/Provider/Tool và quyền đã xác minh.

### 8.2 LangGraph — SDLC Orchestration

**Workflow & Agent Orchestration** quản lý graph/state, node/Agent calls, dependency, branching/parallel execution, checkpoint/resume, retry có giới hạn, quality gates, rework loop, escalation và human-in-the-loop interrupt.

LangGraph là nền tảng thực thi workflow; không tự cung cấp tổ chức nhân sự AI của Paperclip. SDLC cụ thể — phase, artifact, gate, DoR/DoD, dependency và release flow — vẫn chờ Product Owner nghiên cứu/phê duyệt riêng.

### 8.3 Agent Workforce — nhân sự AI chuyên môn

Agent Workforce là pool các Agent instance được cấu hình theo vai trò/năng lực và quản lý qua Paperclip. Nhóm chuyên môn gồm Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE và Documentation/Delivery. Vai trò/chức danh không đồng nghĩa một Agent cố định; Project Squad được lập theo nhu cầu. QA/Security reviewer cần độc lập đủ với Agent tạo đầu ra.

### 8.4 Runtime & AI Access

- **Agent Runtime:** CLI, SDK, adapter, harness/process và session thực thi.
- **Model Providers:** Gemini, Qwen, DeepSeek, Kimi và nguồn khác là pool khảo sát; model/provider cụ thể, access mode, terms, quota và data policy phải xác minh.
- **Tools:** GitHub, workspace/filesystem, shell, build/test và connector.
- **AI Gateway/Router capability:** nhu cầu định tuyến theo capability/policy, allowlist, fallback, concurrency, quota/usage signal và cost guard đã được xác định về mặt kiến trúc; giải pháp cụ thể chưa được chọn.

Không đồng nhất quota Web account, CLI/account subscription và Provider API. Gateway có thể route/đo API khi được provider hỗ trợ; không giả định có thể đọc hoặc hợp nhất quota của mọi Web/CLI account. Khi usage signal không đáng tin cậy, áp dụng giới hạn thủ công và hard-stop an toàn.

### 8.5 QA + Quality Gates

Quality Assurance là năng lực xuyên suốt SDLC: review yêu cầu/kiến trúc/code, test, security/privacy/dependency checks, defect triage, evidence, DoR/DoD, rework và escalation. Gate có thể được thực hiện qua LangGraph, Paperclip review/approval, GitHub Actions/checks và reviewer độc lập. Tiêu chí PASS/FAIL chi tiết chờ SDLC design.

### 8.6 Product Delivery

Product Delivery tổng hợp integrated build/release candidate, kiểm tra acceptance và evidence, chuẩn bị package, release notes, tài liệu/runbook, deployment/handover instructions, rollback và release readiness. Product Owner/người có thẩm quyền duyệt nghiệm thu, merge, release, deploy và bàn giao production; không auto-release/deploy.

### 8.7 Ba năng lực xuyên suốt

- **Human-in-the-loop:** Product Owner duyệt Product Intake/DoR, scope/architecture change, permission/provider/budget, risk exception, acceptance, merge/release/deploy; có quyền pause/stop/reject/resume.
- **Governance & Observability:** identity/role/permission, policy, audit, logs/metrics/traces, correlation ID xuyên Paperclip → LangGraph → Runtime/Tool → GitHub, dashboard, redaction và incident/recovery.
- **Quota & Resource Management:** usage/quota registry theo provider/model/runtime/access mode, budget caps, concurrency/rate limits, fallback allowlist, hard-stop, CPU/RAM/disk/process monitoring và cost accounting.

Các năng lực QA/Governance/Resource Management không bắt buộc là một service riêng; chúng có thể được ghép từ control plane, workflow, runtime, GitHub checks và policy.

### 8.8 Integration Bridge và nguồn trạng thái

Integration Bridge cần thiết kế/PoC để ánh xạ Paperclip company/project/Agent/task sang LangGraph workflow/thread/run; đồng bộ event, state, approval, result, evidence và lỗi với idempotency, timeout, retry, reconciliation và audit correlation. Không giả định có Paperclip–LangGraph adapter native.

- Paperclip: tổ chức, Agent profile, assignment/delegation, budget và trạng thái điều hành.
- LangGraph: workflow definition/version, run/thread, node state, checkpoint và execution history.
- GitHub: approved brief/decision, source, branch/commit, PR và evidence chính thức.
- Runtime: process/session và tool execution result.
- Gateway/Router: routing decision và usage signal quan sát được.
- Bridge: ID mapping/correlation/delivery state tối thiểu; không tạo business database song song.

Task mapping Paperclip ↔ GitHub Issue và state sync chi tiết cần được chốt trong PoC/ADR.

### 8.9 Trạng thái và nội dung còn mở

| Nội dung | Trạng thái |
|---|---|
| Khung kiến trúc tổng thể Tầng 5 | Đã hình thành; đủ để chuyển sang thiết kế chi tiết |
| Paperclip và LangGraph | Vai trò đã phân định; đã chọn về kiến trúc |
| Agent Workforce | Mô hình role/department đã xác định; Agent instance cụ thể chưa chọn hết |
| Runtime, Provider/Model, AI Access | Hướng kiến trúc đã xác định; runtime/provider/quota chưa chốt |
| Gateway/Router | Nhu cầu đã xác định; giải pháp và mức quản lý quota thực tế chưa kiểm chứng |
| QA + Quality Gates | Năng lực xuyên SDLC đã xác định; gate/test criteria cụ thể chưa chốt |
| Product Delivery | Năng lực acceptance/release/handover đã xác định; workflow cụ thể chưa chốt |
| Human-in-the-loop, Governance, Observability, Resource Management | Năng lực xuyên suốt đã xác định; policy/schema/dashboard chi tiết cần thiết kế |
| Integration kỹ thuật | Chưa thực hiện; cần PoC Bridge, runtime wiring và GitHub mapping |
| SDLC cụ thể | Chờ nghiên cứu và quyết định riêng của Product Owner |

Không cần tiếp tục tìm một phần mềm quản lý trung tâm khác chỉ để lấp chỗ trống trong mô hình hiện tại. Agent, model, quota, Gateway/Router implementation và SDLC sẽ được quyết định bên trong khung kiến trúc này; không tự động làm thay đổi vai trò Paperclip và LangGraph.

Chi tiết xem [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](tiers/tier-5/architecture.md).

## 9. NotebookLM và GitHub — dịch vụ/nền tảng hỗ trợ, không phải tầng

### NotebookLM — Knowledge & Memory Service
- Nghiên cứu SRC ở Tầng 1.
- Đối chiếu kết luận sau Ban tham mưu Tầng 2.
- Tra cứu tài liệu/tri thức được phép chia sẻ ở các tầng sau.
- Không phê duyệt, không tự sửa source of truth, không mặc định tự đồng bộ GitHub.

### GitHub — System of Record
- Lưu approved brief/decisions, source, branch, commit, PR, Issues/Projects, Actions và evidence được phép công khai.
- Nhận tài liệu chính thức sau Tầng 2 và Builder Artifact sau Tầng 3.
- Là nguồn chuẩn cho code, quyết định được duyệt và bằng chứng phát triển sản phẩm. Paperclip có thể giữ trạng thái điều hành/assignment của tổ chức; việc đồng bộ task identity với GitHub phải được thiết kế để không tạo hai nguồn trạng thái xung đột.
- Repository Factory là Public: chỉ commit nội dung Product Owner cho phép công khai. Không đưa raw transcript riêng, secrets, credentials hoặc dữ liệu cá nhân lên repo.

## 10. Execution Security xuyên suốt

- Workspace isolation: giới hạn dữ liệu và file agent được truy cập.
- Gateway-only execution: mọi filesystem, CLI/PowerShell, Git, package manager và GUI execution đi qua lớp thực thi kiểm soát.
- Restricted GUI: không điều khiển toàn Desktop mặc định.
- Least privilege, command allowlist, approval theo rủi ro, audit, pause/stop/revoke và rollback.
- Không tắt Defender/Firewall/antivirus, không tự nâng quyền, không xóa dữ liệu ngoài scope.
- Paperclip approval hoặc LangGraph interrupt không thay thế OS-level sandbox/Gateway.

## 11. Lộ trình tiếp theo

1. Chốt chi tiết hợp đồng Product Intake và Operational Readiness Handover.
2. Tầng 4: kiểm kê môi trường, kiểm chứng cài đặt và readiness của Paperclip, LangGraph, runtime/provider, GitHub integration và Gateway/sandbox.
3. PoC Paperclip riêng: org chart, Agent profile, task/delegation, project, budget/approval, pause/stop, audit.
4. PoC LangGraph riêng: graph có state/checkpoint, conditional branch, parallel step, rework loop và human approval; dùng synthetic workload.
5. PoC Integration Bridge: mapping ID, idempotency, trạng thái, lỗi, retry, pause/stop và đồng bộ evidence.
6. Chọn và phê duyệt SDLC workflow trước khi lập trình workflow sản phẩm.
7. Chạy một project pilot end-to-end, sau đó mới mở rộng department/agent/runtime.
8. Chỉ bổ sung Temporal hoặc framework khác nếu có bottleneck/đòi hỏi durable workflow không được Paperclip + LangGraph đáp ứng sau PoC; không thêm thành phần chồng lấn theo mặc định.

**Tài liệu này là blueprint Tầng 5, không phải xác nhận triển khai.** Không cài đặt, tạo credential/API key, bật billing, cấp quyền mới hoặc thay đổi hệ thống chỉ bởi nội dung tài liệu này.
