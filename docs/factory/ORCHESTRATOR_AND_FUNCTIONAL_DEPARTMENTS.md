# AI Software Factory — Orchestrator & Functional Departments Blueprint

**Ngày thiết kế:** 2026-11-30  
**Trạng thái:** Sáu quyết định nền tảng đã được Product Owner chấp thuận. Mô hình phòng ban là blueprint đề xuất để kiểm chứng trước triển khai.  
**Phạm vi:** Factory dùng chung cho nhiều sản phẩm; Telegram Auto Backup chỉ là project thử nghiệm đầu tiên.

> **Nguyên tắc tối thượng: Adopt → Adapt → Build → Own.** Tận dụng tối đa sản phẩm, framework, agent runtime, dịch vụ cloud và module đã có. Chỉ viết adapter/configuration mỏng khi cần kết nối. Chỉ tự xây thành phần mới khi PoC chứng minh có khoảng trống thực sự. Không tự xây coding agent, task database, CI server hoặc multi-agent platform ngay từ đầu.

## 1. Tóm tắt kiến trúc được chọn

| Lớp | Thành phần khởi đầu | Trách nhiệm | Trạng thái |
|---|---|---|---|
| Human Command & Advisory | Product Owner, ChatGPT Advisor 01, YandexGPT Advisor 02 theo thiết kế | Mục tiêu, phân xử, duyệt phạm vi/rủi ro/chi phí/kết quả | Human-led đã chấp thuận; Advisor 02 chưa tích hợp |
| Builder | Google AI Studio Build khi hữu ích | Scaffold/prototype và bàn giao qua GitHub | Tùy chọn, không phải Orchestrator |
| Local Engineering Agent | IntelliJ IDEA + GitHub Copilot; ưu tiên thử JetBrains Air để quản lý session/worktree | Đọc, lập kế hoạch, sửa code, chạy build/test trong phạm vi được cấp | Đã chọn hướng ban đầu; PoC chưa hoàn tất |
| Work Management | GitHub Issues + Projects + Pull Requests | Task, trạng thái, priority, review và handoff | Đã chọn làm nguồn chuẩn; cần cấu hình board |
| Automation & Quality | GitHub Actions | CI, build/test/lint/security checks phù hợp | Đã chọn; chưa có workflow Factory được xác minh |
| Knowledge & Research | GitHub docs + NotebookLM/Gemini Notebook | Nghiên cứu tài liệu, tổng hợp, học hỏi | Công cụ bổ trợ; GitHub vẫn là nguồn chuẩn |
| Orchestration | Ban đầu GitHub + Air + Copilot; script/CLI mỏng chỉ khi cần | Điều phối intake, task, handoff, policy, evidence | Chưa triển khai |
| Execution Security | Execution Gateway theo MEM-007 | Workspace isolation, Gateway-only execution, Restricted GUI | Ba ranh giới đã duyệt; Gateway chưa triển khai |

Không được hiểu bảng này là xác nhận mọi công cụ đã cài, kết nối, cấp quyền hoặc có quota miễn phí. Tool adoption và runtime capability phải được kiểm tra bằng PoC riêng.

## 2. Nguyên tắc thiết kế tổ chức: phòng ban chức năng + Project Squad ma trận

Không tổ chức theo kiểu mỗi phòng ban phải có một model hoặc một tiến trình agent thường trực. Dùng mô hình ma trận:

- **Functional Departments:** định nghĩa năng lực, quy trình, tiêu chuẩn, artifact và reviewer chuyên môn.
- **Project Squad:** tập hợp các vai trò cần thiết cho một sản phẩm/task; quy mô thay đổi theo độ phức tạp.
- **Agent Registry:** ánh xạ vai trò logic → kỹ năng → runtime → provider/model đã kiểm chứng → quyền → chất lượng/quota.
- **Orchestrator:** phân công, theo dõi dependency và kiểm soát luồng; không thay thế Product Owner và không tự phán quyết nghiệp vụ.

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

### 3.9 Platform, DevOps & SRE — Nền tảng, triển khai và độ tin cậy
**Vai trò:** Build Engineer; CI Engineer; Release Engineer; Infrastructure/Cloud Engineer; SRE/Observability Engineer.

**Artifact:** reproducible build, CI workflow, environment config, deployment/runbook, release checklist, rollback plan, logs/metrics/alerts khi phù hợp.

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

Project lớn có thể tách Frontend, Backend, Data, Integration, QA thành workstream. Không tách khi khối lượng nhỏ vì overhead phối hợp có thể lớn hơn lợi ích.

AI đề xuất và thực hiện trong quyền được cấp; người dùng phê duyệt scope, budget, quyền nhạy cảm, merge/release/deploy. Reviewer tạo finding; không tự bỏ qua policy gate.

## 5. Orchestrator: tổ chức chức năng và module kỹ thuật

Orchestrator không phải một “siêu AI” tự làm mọi việc. Nó là lớp điều phối ghép từ dịch vụ và module hiện có.

### 5.1 Logical modules
1. **Intake & Project Resolver:** nhận mục tiêu, xác định project/repo/branch và người yêu cầu.
2. **Requirements/DoR Gate:** kiểm tra brief, acceptance criteria, scope, rủi ro và thông tin thiếu.
3. **Planner:** đề xuất work breakdown structure, dependency graph, thứ tự và tiêu chí hoàn thành. LLM chỉ đề xuất; policy/code kiểm tra trước khi chạy.
4. **Task Scheduler:** chọn task có thể chạy song song, giới hạn concurrency và tránh conflict.
5. **Agent Registry:** vai trò, capability, runtime, tool permissions, readiness, lịch sử chất lượng.
6. **Provider/Model Registry:** endpoint/model, modality, context, tool calling, quota, rate limit, terms, price, status, last-verified date.
7. **Router/Policy Engine:** chọn runtime/provider theo capability, data classification, quota, availability và cost policy; mặc định deny khi chưa rõ.
8. **Context & Handoff Manager:** cấp đúng context đã duyệt; handoff có mục tiêu, quyết định, file, diff, lỗi và next step. Không cấp private ChatGPT memory cho agent khác.
9. **Workspace/Worktree Manager:** tạo/cô lập worktree, base SHA, file scope, single-writer và cleanup có phê duyệt.
10. **Execution Adapter / Gateway:** chuyển lệnh tới runtime được hỗ trợ; mọi local filesystem/CLI/Git/package/GUI action tuân thủ MEM-007.
11. **Quality Gate Manager:** thu kết quả Actions, test report, review findings và evidence.
12. **Quota/Cost Guard:** kiểm tra giới hạn trước request; hard-stop khi chạm quota/chi phí; không tự bật billing.
13. **State & Recovery Manager:** lưu trạng thái task, attempt, checkpoint, lease/fencing và reconcile Git/process/filesystem sau gián đoạn.
14. **Audit & Observability:** log sự kiện, quyết định routing, tool calls, trạng thái và lỗi; redaction secret.
15. **Approval & Emergency Control:** xin duyệt, pause, stop, revoke; không tự cấp quyền admin.
16. **Knowledge/Artifact Publisher:** lưu ADR, research note, test report, release note và lessons vào đúng nơi public/private.
17. **Reporting:** báo cáo trạng thái, blocker, quota/chi phí, evidence và quyết định cần Product Owner.

Đây là logical modules; không phải chỉ thị tạo 17 service hoặc 17 agent. Ưu tiên dùng GitHub, Air, Copilot, Actions và cấu hình trước.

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

## 6. AI Provider Pool — danh mục nghiên cứu cloud-first

Ưu tiên suy luận trên cloud, hạn chế chạy model local để bảo vệ CPU/GPU/RAM. Cloud inference không đồng nghĩa cloud execution; coding agent vẫn cần workspace/runtime để thao tác code. Không tự động self-host model.

### 6.1 Tài nguyên đã có hoặc đã từng thử

| Tên | Vai trò/ý nghĩa | Trạng thái đúng |
|---|---|---|
| ChatGPT Web / Advisor 01 | Tư vấn, kiến trúc, phân tích, tổng hợp | Đang sử dụng thủ công; không phải API endpoint |
| YandexGPT / Advisor 02 | Blind independent review rồi debate | Vai trò đã duyệt; chưa xác minh API/billing/quota/workflow |
| Gehihi 01 / Gemini API | Planner/research API thử nghiệm | Đã từng gọi REST thành công qua PowerShell; cần xác minh lại model ID, key storage, quota và terms |
| Google AI Studio Build | Scaffold/prototype | Đã sử dụng; builder tùy chọn |
| Codex CLI profiles 01/02/08 | Coding/review cho task quan trọng | Đã từng sử dụng; cần xác minh login/quota/runtime hiện tại |
| GitHub Copilot | Coding agent ban đầu trong IntelliJ/Air | Đã chọn hướng; quota/plan và quyền thực thi cần kiểm tra |

### 6.2 Provider/service candidates cần benchmark

| Provider/service | Vai trò thử nghiệm hợp lý | Điều cần xác minh |
|---|---|---|
| DeepSeek API | General reasoning, code generation/review tùy model | Tách API với DeepSeek Web; giá, quota, data policy, tool calling |
| Groq Cloud | Inference nhanh cho model được host; classification, short analysis, fallback | Groq là inference provider, không phải một model duy nhất; catalog, rate limits, context |
| Z.ai / GLM Flash | Tác vụ nhanh, coding/reasoning tùy model | Model ID hiện hành, API compatibility, free quota, benchmark |
| Alibaba Qwen | Coding, reasoning, multilingual, structured output tùy model | Model/hosting endpoint, tool use, quota, license |
| Mistral | General/coding/document tasks tùy model | Model cụ thể, API terms, free/trial availability |
| Cerebras | Fast inference cho model được hỗ trợ | Catalog, rate limit, context, availability |
| Cloudflare Workers AI | Hosted inference và edge/workflow phụ trợ | Neurons quota, model catalog, account requirements, pricing |
| Cohere Trial | Embeddings, reranking, retrieval/RAG; Command cho language tasks | Trial expiry/credit, retrieval quality, data terms; không coi trial là miễn phí vĩnh viễn |
| OpenRouter | Unified API access/routing thử nghiệm | Provider routing, free model availability, data policy, per-model price/rate limit |
| NVIDIA NIM | Hosted model/API hoặc deployment tùy dịch vụ | Cloud entitlement khác self-host; giá và account requirements |
| SambaNova | Hosted inference, reasoning/code models tùy catalog | Trial/free availability, quota, model availability |
| Hugging Face Inference | Model discovery và hosted inference thử nghiệm | Endpoint type, cold start, quota, privacy, billing |
| SiliconFlow | Multi-model API inference | Model availability, region, free credit/quota, terms |
| Ollama Cloud | Hosted model access nếu phù hợp | Terms, quota, billing; không đồng nghĩa chạy Ollama local |

**Không provider nào trong bảng được coi là đã tích hợp hoặc được duyệt billing.** Tên provider không đủ để kết luận năng lực.

### 6.3 Gợi ý phân công năng lực — giả thuyết để benchmark
- Planning/requirements: model reasoning/structured output đáng tin cậy; validate JSON schema.
- Coding: model code-capable kết hợp coding-agent runtime có file/terminal tools; API text model một mình không phải coding agent.
- Independent review: provider/model khác agent viết code nếu có thể; blind context trước khi review.
- QA/test design: model tạo test cases; test execution phải là test runner thật.
- Research: Gemini/DeepSeek/ChatGPT và nguồn tài liệu; xác minh độc lập.
- Retrieval: Cohere embeddings/rerank hoặc giải pháp tương đương khi có corpus/use case RAG rõ.
- Fast utility/classification: Groq/Cerebras/GLM Flash nếu benchmark đủ chất lượng.
- Fallback: OpenRouter/LiteLLM hoặc provider-native fallback chỉ sau đánh giá; không xây gateway riêng ngay.

### 6.4 Chính sách Free-first và quota
- Ưu tiên free tier/trial hợp lệ và quyền lợi đang có.
- Free không có nghĩa unlimited; quota có thể thay đổi, hết hạn, rate-limit hoặc model biến mất.
- Không xoay tài khoản, không né fair-use, không gọi API trả phí ngầm.
- Tách Web subscription, coding CLI/subscription và API usage.
- Provider record cần source URL, model ID, last verified, quota window, RPM/TPM/daily cap, cost, data terms, region, concurrency, context, tool calling, fallback và owner.
- Hết quota: dừng hoặc chuyển sang phương án miễn phí đã allowlist; không tự bật pay-as-you-go.
- Giữ Codex cho task khó/giá trị cao nếu quota hiện có hạn.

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
- **IntelliJ IDEA + GitHub Copilot:** execution agent đầu tiên; không tự xây coding agent.
- **JetBrains Air:** ưu tiên thử làm agent session/worktree manager nếu tương thích và không tạo chi phí ngoài duyệt.
- **GitHub Issues/Projects:** task/state/portfolio chuẩn; không tạo task DB riêng.
- **GitHub Actions:** automation và quality gates; không dựng CI/CD server riêng.
- **Google AI Studio Build:** builder tùy chọn.
- **NotebookLM/Gemini Notebook:** nghiên cứu tài liệu và learning support; không thay GitHub.
- **PowerShell/Node.js:** chỉ dùng script/adapter mỏng nếu có khoảng trống cụ thể; không mặc định làm nền tảng lớn.

### 8.2 Giới hạn và điều kiện thực tế của Air + Copilot
- JetBrains Air quản lý session, resume và worktree; GitHub Copilot đã được tích hợp làm agent qua ACP.
- Air có thể chạy agent local hoặc cloud tùy gói/tính năng. Không mặc định Cloud Run là miễn phí.
- Agent local có thể đọc/sửa workspace và chạy command. Vì MEM-007 đã chọn Gateway-only execution, không được cho Copilot/Air đường thực thi trực tiếp vượt Gateway.
- Trước khi Gateway được triển khai và kiểm thử, PoC chỉ plan/read-only hoặc workspace thử nghiệm không chứa dữ liệu quan trọng, với quyền tool giới hạn và người giám sát. Không chạy agent tự trị trên project thật.
- Git worktree cô lập thay đổi Git, nhưng tự nó không phải sandbox bảo mật hệ điều hành.
- **Air ACP integration is not feature-identical to the full GitHub Copilot plugin.** The November 2026 comparison notes that advanced agent customization/debug experience and Local Sandbox are available in the Copilot plugin but not included in Copilot-in-Air integration. Therefore PoC must compare the Air session-management benefit against missing controls/features; do not assume Air is automatically the safest or most capable path.
- Cloud runs are a separate execution mode and may require JetBrains Teams/eligible entitlement. Do not purchase or enable paid cloud execution without explicit approval.
- Xác minh phiên bản IntelliJ/Air/Copilot, gói Copilot, mode/approval, sandbox và quyền lệnh trước khi chốt vận hành.
- Nếu Air thêm chi phí, dùng IntelliJ Copilot plugin hiện có hoặc quản lý phiên thủ công; không mua Teams/Cloud Run chỉ để giữ kiến trúc đẹp.

### 8.3 Framework chưa chọn
Paperclip, Armada, OpenHands SDK, LangGraph, Temporal, MetaGPT, ChatDev, LiteLLM và OmniRoute vẫn là ứng viên nghiên cứu. Không cài nhiều công cụ chồng lấn. Chỉ xem xét sau khi baseline GitHub + Air + Copilot được PoC và có yêu cầu continuity/automation chưa đáp ứng.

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

## 10. Khi nào GitHub + Air đã đủ, khi nào cần Orchestrator script/CLI?

### Level 0 — Manual orchestration (điểm bắt đầu)
GitHub Issues/Projects + Air + Copilot + PR review.

Đủ khi số task song song ít và quản lý được; người dùng trực tiếp duyệt giao việc; chưa cần auto-route nhiều API provider; task khôi phục được từ Issue/branch/PR/handoff; Actions đáp ứng kiểm tra tự động. Không cần script Orchestrator lúc này.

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

1. **PoC-A IntelliJ/Air/Copilot:** xác minh phiên bản, login, plan mode, resume, worktree, diff review, tool permissions, quota; thử read-only trước. Không vượt Gateway.
2. **PoC-B GitHub workflow:** Issue template, Project board, PR, Actions tối thiểu với contents: read, không secret/API billing.
3. **PoC-C Provider capability matrix:** kiểm tra tài liệu chính thức và request nhỏ chỉ với provider đã có quyền; ghi quota, terms, latency, tool calling, quality, data policy. Không bật pay-as-you-go.
4. **PoC-D Department task exercise:** một feature mẫu đi qua Requirements → Architecture → Implementation → QA → Security/Docs → PR.
5. **PoC-E Continuity:** worker interruption, network loss, rate-limit, retry, takeover, single-writer và audit.
6. **Decision gate:** so sánh GitHub + Air + Copilot với thin CLI. Chỉ chọn script nếu thao tác tay lặp lại là bottleneck.

Mọi PoC cần Product Owner phê duyệt phạm vi trước khi cài đặt, kết nối account hoặc cho agent sửa project thật.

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
