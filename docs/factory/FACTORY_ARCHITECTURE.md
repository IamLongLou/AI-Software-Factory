# Kiến trúc tổng thể AI Software Factory — mô hình bốn tầng

**Ngày phê duyệt định hướng:** 2026-11-30  
**Trạng thái:** Kiến trúc mục tiêu đã được Product Owner chấp thuận; triển khai công cụ và Execution Gateway chưa hoàn tất.  
**Phạm vi:** Kiến trúc dùng chung cho toàn Factory, không gắn với riêng Telegram Auto Backup.

## 1. Mục tiêu

AI Software Factory là **Human-led Engineering Workbench**: con người chỉ huy; AI advisors tư vấn; builder tạo scaffold khi hữu ích; coding agents trực tiếp thực hiện công việc kỹ thuật trong quyền được giao; GitHub quản lý task, review, CI và bằng chứng.

Người dùng là Commander / Product Owner: giao mục tiêu, duyệt phạm vi, quyền và rủi ro, giám sát tiến độ, xử lý ngoại lệ và quyết định kết quả. Agent phải thực hiện công việc kỹ thuật đã giao, không chỉ đưa hướng dẫn để con người tự chạy lệnh, cài công cụ hoặc sửa lỗi thay cho agent.

Nguyên tắc xuyên suốt:
- **Learning Output là ưu tiên tối thượng**, đồng thời hướng tới Product Output hữu ích.
- **Adopt → Adapt → Build → Own:** tận dụng công cụ sẵn có, tích hợp mỏng, chỉ tự xây phần thiếu đã được chứng minh.
- Free-first trong terms/fair-use; không coi quota miễn phí là vô hạn và không xoay tài khoản né giới hạn.
- Cloud-first inference, local-light; không mặc định chạy model local.
- Một workspace/branch chỉ có một writer; chỉ chạy song song task độc lập với workspace riêng.
- Không auto-merge, auto-release hoặc auto-deploy.

## 2. Sơ đồ tổng thể

```mermaid
flowchart TB
  L1["TẦNG 1 — HUMAN-LED AI ADVISORY<br/>Founder / Product Owner + AI Conversation<br/>ChatGPT · Gemini · DeepSeek · các AI Web"]
  L2["TẦNG 2 — HUMAN-LED BUILDER (OPTIONAL)<br/>Google AI Studio Build hoặc công cụ tương đương"]
  L3["TẦNG 3 — HUMAN-LED LOCAL ENGINEERING<br/>IntelliJ IDEA · Cline · Roo Code · Gemini Free · Copilot fallback"]
  H["PRODUCT HANDOVER PACKAGE<br/>Brief đã duyệt · source/repo/commit · trạng thái · backlog · acceptance criteria · rủi ro"]
  L4["TẦNG 4 — ORCHESTRATED PRODUCT FACTORY<br/>Orchestrator + Functional Departments + Project Squad<br/>GitHub Issues · Projects · PR · Actions"]
  OUT["PRODUCT COMPLETION<br/>Integrated source · tests · security/quality evidence · documentation · release candidate"]
  N["KNOWLEDGE & MEMORY SERVICE<br/>NotebookLM: research, retrieval and consistency checks"]
  L1 -->|"Approved brief / decisions"| L2
  L1 -->|"Direct task when Builder is unnecessary"| L3
  L2 -->|"Prototype / scaffold via reviewed Git handoff"| L3
  L3 --> H --> L4 --> OUT
  N -. "Selected, curated knowledge; not an authority" .-> L1
  N -.-> L2
  N -.-> L3
  N -.-> L4
```

**Ranh giới điều hành:** Product Owner trực tiếp quản lý Tầng 1, Tầng 2 và Tầng 3. Orchestrator không điều hành hoặc tự động phân công agent trong ba tầng này. Sau khi Tầng 3 bàn giao Product Handover Package đạt điều kiện tiếp nhận, Orchestrator mới tiếp quản quy trình ở Tầng 4 để lập kế hoạch, gọi các agent/phòng ban chức năng, điều phối Project Squad và đưa sản phẩm qua các cổng chất lượng.

Tầng 4 vẫn sử dụng GitHub làm nền tảng quản lý task, source, review, CI và evidence; GitHub không đồng nghĩa với Orchestrator. Orchestrator là control plane điều phối công việc; các agent/phòng ban là lực lượng chuyên môn thực hiện; GitHub là system of record.

Execution Security là ràng buộc xuyên suốt mọi hoạt động có thực thi, gồm workspace isolation, Gateway-only execution và Restricted GUI. Đây là policy plane, không phải một tầng sản phẩm.

**NotebookLM là Knowledge & Memory Service xuyên tầng**, hỗ trợ nghiên cứu nguồn, tra cứu và đối chiếu tài liệu cho Tầng 1–4. Nó không phải Tầng 5, không phải Orchestrator và không phải nguồn quyết định chính thức. Chỉ nạp nguồn đã được chọn lọc/phù hợp quyền; GitHub vẫn là source of truth cho quyết định được duyệt, trạng thái và source code.

## 2.1. Ranh giới quyền điều hành

| Phạm vi | Người điều hành | Cách hoạt động |
|---|---|---|
| Tầng 1 — Ban tham mưu AI | Product Owner | Người dùng trực tiếp chuẩn bị đề bài, điều hành AI Conversation, xem xét kết luận và duyệt |
| Tầng 2 — Builder | Product Owner | Người dùng quyết định khi nào dùng Google AI Studio, kiểm tra và chuyển giao đầu ra |
| Tầng 3 — Local Engineering | Product Owner | Người dùng quản lý IDE/coding agents, scope, workspace và phê duyệt thực thi |
| Tầng 4 — Product Factory | Orchestrator trong policy đã duyệt | Orchestrator tiếp nhận handover, gọi agent/phòng ban, quản lý task/dependency, kiểm thử và chuẩn bị sản phẩm hoàn thiện |
| Quyết định trọng yếu | Product Owner | Duyệt scope thay đổi lớn, quyền nhạy cảm, chi phí, merge/release/deploy và ngoại lệ rủi ro |

## 3. Tầng 1 — AI Conversation (Web-tab first)

**AI Conversation là không gian giao tiếp trung tâm của Tầng 1 và dùng mô hình Web-tab first.** Founder/Product Owner tự mở, đăng nhập và chọn các tab Web AI tham gia room. AI Conversation Manager bind tab, quản lý participant/lượt nói/context, chuyển câu trả lời qua lại và lưu hội thoại chung.

**Provider pool khởi đầu:** ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Một tab hợp lệ, đã bind tương ứng một participant Web đang hoạt động. Do đó số participant Web thực tế phụ thuộc số tab người dùng đã mở/bind và còn khả dụng; không phải con số cố định 3 hoặc 5. Nhiều tab cùng account không nhân quota.

**Chế độ:** Direct Chat, Broadcast, Sequential, Mention/Ask, Roundtable, Debate và Synthesis. Debate là mode trong room. Các tab Web không tự chia sẻ context; Manager chuyển có chọn lọc Project Context, Live Discussion và Work State vào từng tab. Người dùng có thể tham gia, ngắt lời, pause hoặc stop.

**API là channel bổ sung tùy chọn**, không phải mặc định Tầng 1. API participant phải được hiển thị riêng, với quota/billing tách khỏi Web account. Không tự bật billing, tạo key hoặc dùng tab để né rate limit. Browser automation phải theo điều khoản provider; nếu không khả thi thì dùng human-mediated copy/paste.

Tầng 1 chỉ tư vấn, thảo luận, phản biện và chuẩn bị brief/decision. Không tự có quyền sửa repository hoặc chạy lệnh. YandexGPT MEM-009 tiếp tục là Independent API Reviewer riêng, không thay AI Conversation/Web Peer. Thiết kế chi tiết: [TIER_1_AI_CONVERSATION.md](../../TIER_1_AI_CONVERSATION.md).

## 4. Tầng 2 — Builder (optional)

**Thành phần:** Google AI Studio Build hoặc builder tương đương, chỉ dùng khi cần scaffold/prototype.

Builder không phải Orchestrator và không bắt buộc mọi task. Bug fix, research, refactor hoặc task nhỏ có thể đi thẳng từ brief đã duyệt tới Tầng 3.

**Cổng tiếp nhận:** Builder làm trong vùng/repository intake riêng; đầu ra có branch và commit riêng, không ghi trực tiếp vào `main`; Tầng 3/reviewer kiểm tra cấu trúc, dependency, license, secret, bảo mật, build/test và mức phù hợp kiến trúc. Chỉ đưa vào project/worktree đích sau review và approval.

## 5. Tầng 3 — Local Engineering Execution

### 5.1 Baseline

| Thành phần | Vai trò | Trạng thái |
|---|---|---|
| IntelliJ IDEA | IDE/môi trường kỹ thuật chính | Chọn làm môi trường PoC; cần inventory phiên bản và hiện trạng |
| Cline | Coding agent thứ nhất | Đã chọn đưa vào PoC |
| Roo Code | Coding agent thứ hai để so sánh | Đã chọn đưa vào PoC |
| Gemini Free | Nguồn model ưu tiên cho hai agent trong PoC | Đã chọn định hướng; chưa tạo API key; phải xác minh model ID, quota, terms và data policy |
| GitHub Copilot | Phương án dự phòng | Giữ lại; entitlement, quota và Gateway compliance cần xác minh |
| Git worktree | Cô lập task/branch | Mỗi workspace chỉ một writer; không phải sandbox OS |

JetBrains Air không còn là thành phần bắt buộc của baseline Tầng 3; có thể đánh giá lại khi có lợi ích được chứng minh. Cline và Roo Code dùng cùng benchmark nhưng workspace tách biệt. Copilot là fallback, không mặc định được phép thực thi vượt Gateway.

### 5.2 Trách nhiệm agent

Khi có quyền phù hợp, agent phải trực tiếp:
- Kiểm kê môi trường, phiên bản công cụ, project, cấu trúc source và log.
- Lập kế hoạch, xác định dependency, thay đổi dự kiến, side effect và rollback.
- Cài/cấu hình công cụ được giao, ví dụ JDK 21, Git, build tool hoặc plugin còn thiếu.
- Tạo/sửa file, source, cấu hình và test trong workspace được cấp.
- Chạy PowerShell/terminal, build, test, lint và lệnh được cho phép.
- Phân tích log, tìm nguyên nhân, sửa lỗi trong scope, chạy lại để xác minh.
- Báo cáo file thay đổi, lệnh đã chạy, kết quả, bằng chứng và việc cần Product Owner quyết định.

### 5.3 Vòng lặp thực thi có kiểm soát

```mermaid
flowchart TD
  A["Nhận task / brief đã duyệt"] --> B["Inspect: kiểm tra hiện trạng"]
  B --> C["Plan: lệnh, file, side effects, rollback"]
  C --> D{"Đã có approval phù hợp?"}
  D -- "Chưa" --> E["Trình Product Owner phê duyệt"]
  E --> D
  D -- "Có" --> F["Execute qua Execution Gateway"]
  F --> G["Build / Test / Verify"]
  G --> H{"Đạt acceptance criteria?"}
  H -- "Chưa" --> I["Phân tích lỗi và đề xuất sửa"]
  I --> D
  H -- "Đạt" --> J["Báo cáo diff, log đã lọc secret, evidence"]
  J --> K["Product Owner / reviewer quyết định bước tiếp"]
```

Có thể phê duyệt theo một gói công việc được mô tả rõ thay vì hỏi từng thao tác nhỏ; agent phải dừng khi vượt scope, tăng rủi ro hoặc cần quyền cao hơn.

### 5.4 Mức quyền

| Mức | Quyền | Ví dụ | Điều kiện |
|---|---|---|---|
| L0 — Inspect | Chỉ đọc/kiểm tra | Source, log, phiên bản, cấu hình được phép | Đúng phạm vi dữ liệu |
| L1 — Workspace | Ghi trong workspace được giao | Tạo/sửa/xóa file, source/test | Workspace cô lập, scope rõ, single-writer |
| L2 — Execute | Chạy lệnh/tool allowlist | PowerShell, build, test, lint, dependency command | Gateway kiểm tra lệnh, working directory, network và side effect |
| L3 — System | Thay đổi môi trường máy | Cài JDK 21/plugin, PATH/JAVA_HOME, cấu hình hệ thống | Approval riêng theo nhóm thay đổi, có nguồn/phiên bản/tác động/rollback |

Agent không tự nâng quyền, gọi UAC/admin, mở rộng workspace hoặc chạy lệnh ngoài allowlist. Phê duyệt L3 không cho phép thay đổi công cụ bảo vệ hoặc truy cập tự do toàn máy.

### 5.5 Ranh giới bảo mật và readiness

MEM-007 bắt buộc:
1. **Workspace isolation:** chỉ truy cập workspace/project được cấp.
2. **Gateway-only execution:** mọi thao tác filesystem, CLI/PowerShell, Git, package manager và GUI phải đi qua Execution Gateway.
3. **Restricted GUI:** chỉ tự động hóa ứng dụng/cửa sổ được cho phép; không điều khiển toàn Desktop mặc định.

Git worktree không phải sandbox OS. Không tắt Defender/Firewall/antivirus; không tự nâng quyền; không truy cập/xóa dữ liệu ngoài scope; không gửi secret/private data tới provider chưa được duyệt.

**Execution Gateway hiện chưa triển khai.** Do đó, đây là năng lực mục tiêu, không có nghĩa agents đã được phép chạy shell/thao tác hệ thống trên máy thật. Trước khi mở L1–L3 phải có đường thực thi tuân thủ Gateway và được kiểm chứng. Nếu plugin không thể bắt buộc đi qua Gateway, tắt tool trực tiếp hoặc dùng disposable sandbox có ranh giới kỹ thuật được thực thi; không dùng Plan/approval mode của plugin thay kiểm soát OS.

## 6. Tầng 4 — Orchestrated Product Factory

Tầng 4 là giai đoạn **Orchestrator tiếp nhận sản phẩm từ Tầng 3 và điều hành các agent/phòng ban để hoàn thiện một quy trình phát triển sản phẩm**. Đây không chỉ là một lớp quản lý GitHub/CI.

### 6.1. Đầu vào — Product Handover Package

Gói bàn giao tối thiểu từ Tầng 3 gồm:
- Product brief, scope và quyết định đã được Product Owner duyệt.
- Repository, branch, commit SHA và hướng dẫn build/run hiện tại.
- Source code, cấu trúc project, dependency và cấu hình mẫu không chứa secret.
- Danh sách chức năng đã có, chưa có, lỗi đã biết và giới hạn kỹ thuật.
- Kiến trúc, interface/API contract, schema/database và ADR liên quan.
- Backlog, acceptance criteria, non-functional requirements và ưu tiên.
- Test hiện có, kết quả build/test và evidence.
- Rủi ro, giả định, câu hỏi mở và các điểm cần Product Owner quyết định.

Orchestrator chạy Intake/Definition-of-Ready gate. Nếu thiếu dữ liệu quan trọng, trả handover về Product Owner bổ sung; không tự suy diễn scope.

### 6.2. Vận hành các phòng ban và Project Squad

Sau khi handover đạt DoR, Orchestrator:
1. Phân tích khoảng cách giữa trạng thái hiện tại và sản phẩm/acceptance criteria mục tiêu.
2. Lập Product Completion Plan và chia task theo dependency, chuyên môn, rủi ro và khả năng chạy song song.
3. Gọi các vai trò/phòng ban cần thiết: Product/Requirements, Architecture, UX/UI, Data, Software Engineering, QA, Security, DevOps/SRE, Documentation và Delivery.
4. Tạo Project Squad phù hợp; không cần gọi mọi phòng ban cho mọi sản phẩm.
5. Giao task cho agent/runtime đã đăng ký, có capability và quyền phù hợp.
6. Thu diff, commit, test report, review findings và evidence; xử lý lỗi hoặc phân công lại khi cần.
7. Điều phối tích hợp, regression, security/quality review, tài liệu và release readiness.
8. Trình Product Owner các quyết định vượt policy, thay đổi scope/kiến trúc, chi phí/quyền nhạy cảm và quyết định merge/release/deploy.

Orchestrator có quyền điều phối task trong scope và policy đã duyệt; không có quyền tự đổi mục tiêu sản phẩm hoặc tự phê duyệt ngoại lệ.

### 6.3. GitHub là nền tảng hệ thống, không phải Orchestrator

| Năng lực | Nguồn chuẩn / công cụ |
|---|---|
| Task, owner, trạng thái, priority, dependency | GitHub Issues |
| Portfolio, board, milestone | GitHub Projects |
| Source, branch, commit, diff, review | Git |
| Build, test, lint, security/quality checks | GitHub Actions và PR checks |
| Kết quả/evidence/quyết định được duyệt | PR, checks và tài liệu versioned |

Orchestrator sử dụng GitHub API/events, Actions và các adapter phù hợp để điều phối; GitHub lưu dấu vết và trạng thái chuẩn. Không mặc định mọi chức năng Orchestrator đã được tự động hóa.

### 6.4. Cổng kiểm soát và hoàn tất

- DoR: handover, scope, acceptance criteria, repository và quyền truy cập rõ ràng.
- Task gate: dependency, single-writer, workspace, capability và policy được kiểm tra.
- Engineering gate: build/test/lint và review theo loại thay đổi.
- Independent quality gate: QA/security reviewer độc lập với agent tạo thay đổi khi mức rủi ro yêu cầu.
- Release readiness: tích hợp, regression, tài liệu, known issues và bằng chứng đầy đủ.
- Product Owner gate: người dùng quyết định merge/release/deploy; không auto-merge/release/deploy.

### 6.5. Trạng thái triển khai

Mô hình Orchestrator + phòng ban + Project Squad là kiến trúc mục tiêu/blueprint. GitHub Issues/Projects/PR/Actions là nền tảng đã chọn nhưng mức cấu hình/automation cần được xác minh. Không tuyên bố Orchestrator, agent registry, các phòng ban hoặc workflow hoàn thiện đã được triển khai.

## 7. Orchestrator — bộ điều phối của riêng Tầng 4

Orchestrator là control plane vận hành **Tầng 4**, không phải lớp điều phối ngang quản lý Tầng 1–3. Product Owner trực tiếp điều hành ba tầng đầu; Orchestrator chỉ tiếp quản sau cổng bàn giao từ Tầng 3.

Năng lực logic gồm: Intake/Project Resolver; Handover/DoR Gate; Product Completion Planner; Task Scheduler; Functional Department & Project Squad Registry; Agent Registry; Provider/Model Registry; Router/Policy Engine; Context/Handoff Manager; Workspace/Worktree Manager; Execution Adapter/Gateway; Quality Gate Manager; Quota/Cost Guard; State/Recovery Manager; Audit/Observability; Approval/Emergency Control; Knowledge/Artifact Publisher; Reporting.

**Không quản lý Tầng 1:** AI Conversation và Ban tham mưu vẫn do Product Owner trực tiếp sử dụng/điều hành. Orchestrator Tầng 4 có thể nhận brief/decision đã duyệt làm đầu vào, nhưng không điều khiển room, tab Web AI hoặc vòng tranh luận của Tầng 1.

**Không quản lý Tầng 2–3:** Google AI Studio Builder và local coding agents ở Tầng 3 vẫn do Product Owner trực tiếp quản lý. Orchestrator không tự động gọi các công cụ này như worker của Tầng 4 trước thời điểm bàn giao. Sau bàn giao, Tầng 4 có thể dùng agent/runtime riêng trong quyền được duyệt để hoàn thiện sản phẩm.

Lộ trình triển khai Orchestrator vẫn theo Adopt → Adapt → Build → Own: **Level 0** human/manual operation của Tầng 4 dựa trên GitHub; **Level 1** configuration-first; **Level 2** thin script/CLI khi có bottleneck đo được; **Level 3** đánh giá framework/workflow engine sau Discover → Evaluate và PoC. Không xây platform lớn trước khi chứng minh nhu cầu.

Planner có thể dùng AI đề xuất phân rã task; Router/Policy Engine phải kiểm tra quyền bằng policy/config/code xác định. Không để LLM tự cấp quyền, bật billing hoặc sửa policy.

## 8. PoC Tầng 3 — thứ tự kiểm chứng

1. **Environment inventory:** kiểm tra hiện trạng Windows, IntelliJ, JDK, Git, build tools và plugin; chưa cài ở bước này.
2. **Agent provenance/compatibility:** xác minh publisher, nguồn phát hành, quyền plugin, tương thích IntelliJ và khả năng bắt buộc Gateway.
3. **Gemini Free readiness:** xác minh model ID, auth, quota/rate limit, terms và data policy; chỉ tạo key sau approval riêng; trước đó dùng synthetic/public data.
4. **Gateway/sandbox readiness:** kiểm tra mediation, workspace isolation, Restricted GUI, audit, pause/stop/revoke và không có đường bypass.
5. **Benchmark:** Cline và Roo Code làm cùng task trên project mẫu trong workspace riêng; Copilot làm fallback/đối chứng khi cần.
6. **End-to-end setup:** sau khi quyền được mở, agent kiểm tra, cài công cụ được duyệt (ví dụ JDK 21), cấu hình, build/test, chẩn đoán và sửa lỗi.
7. **Decision gate:** đánh giá chất lượng, tỷ lệ hoàn tất, can thiệp của người dùng, quota, recovery, thời gian, an toàn và Learning Output.

## 9. Giới hạn của quyết định kiến trúc

- Không xác nhận tool/plugin đã cài, tài khoản đã kết nối, API key đã tạo hoặc PoC đã thành công.
- Không mở L1–L3 trước khi Gateway/sandbox được kiểm chứng.
- Không phê duyệt API billing, subscription, thay đổi Windows hoặc cơ chế bảo vệ; các việc đó cần approval riêng.
- Không phê duyệt Telegram Technical Spike.
- Không cho agent tự merge, release hoặc deploy.

Đưa tài liệu vào `main` chỉ ghi nhận kiến trúc/quyết định; triển khai thực tế vẫn theo approval gate.

## 10. Tài liệu chuẩn liên quan

- [FACTORY_STATE.md](../../FACTORY_STATE.md) — trạng thái hiện tại.
- [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md) — công cụ/provider/quota/PoC.
- [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md) — phòng ban, Project Squad và logical modules.
- [OPERATING_MODEL.md](OPERATING_MODEL.md) — mô hình vận hành.
- [APPROVED_DECISIONS.md](../../ai-coordination/memory/APPROVED_DECISIONS.md) — quyết định đã duyệt.
