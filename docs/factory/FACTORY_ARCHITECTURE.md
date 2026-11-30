# Kiến trúc tổng thể AI Software Factory — mô hình năm tầng

**Ngày cập nhật:** 2026-11-30  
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
  L1["TẦNG 1 — IDEA & SRC RESEARCH<br/>ChatGPT Web → gợi ý nguồn → người dùng chọn/tải"]
  N["NOTEBOOKLM — Knowledge & Memory Service<br/>Nghiên cứu SRC · tổng hợp · tra cứu · đối chiếu"]
  L2["TẦNG 2 — AI ADVISORY COUNCIL<br/>AI Conversation: ChatGPT · Gemini · DeepSeek · AI Web khác"]
  V{"Product Owner duyệt<br/>và đối chiếu SRC đạt yêu cầu?"}
  G["GITHUB — System of Record<br/>Approved brief/decisions · source · issues/PR · evidence"]
  L3["TẦNG 3 — BUILDER (tùy chọn)<br/>Google AI Studio Build → scaffold/prototype/initial source"]
  L4["TẦNG 4 — LOCAL AI ENGINEERING<br/>Chuẩn bị môi trường, cài/configure và kiểm thử nền tảng Tầng 5"]
  R["OPERATIONAL READINESS HANDOVER<br/>Environment · runtimes · models · tools · security · evidence"]
  L5["TẦNG 5 — AI ORGANIZATION & ORCHESTRATED PRODUCT FACTORY<br/>Paperclip + LangGraph + Agent Runtimes"]
  OUT["Sản phẩm được phát triển, kiểm thử<br/>và chuẩn bị Release Readiness"]
  PO --> L1 --> N --> L2 --> V
  V -- "Chưa ổn: quay lại tham mưu" --> L2
  V -- "Đã duyệt" --> G
  G --> L3
  L3 --> G
  L3 -. "Builder output nếu có" .-> L5
  G --> L5
  L4 --> R --> L5
  L5 --> OUT
  N -. "Tri thức/đối chiếu xuyên tầng" .-> L1
  N -.-> L2
  N -.-> L3
  N -.-> L4
  N -.-> L5
~~~

Luồng sản phẩm và luồng chuẩn bị nền tảng là hai luồng hội tụ tại Tầng 5:

- **Luồng sản phẩm:** Tầng 1 → Tầng 2 → GitHub → Tầng 3 (nếu cần) → Tầng 5.
- **Luồng nền tảng:** Tầng 4 chuẩn bị và kiểm chứng môi trường, sau đó bàn giao Operational Readiness cho Tầng 5.

**Thứ tự bắt đầu là Tầng 1 — ChatGPT Web, không phải NotebookLM.** NotebookLM chỉ được đưa vào sau khi người dùng chọn nguồn SRC để nghiên cứu. NotebookLM và GitHub là dịch vụ hỗ trợ xuyên tầng, không phải tầng riêng.

## 3. Tầng 1 — Khởi tạo ý tưởng và nghiên cứu nguồn SRC

**Công cụ đầu mối:** ChatGPT Web.

1. Product Owner trao đổi ý tưởng, vấn đề và mục tiêu sơ bộ với ChatGPT Web.
2. ChatGPT giúp làm rõ vấn đề và đề xuất nguồn SRC: tài liệu chính thức, tiêu chuẩn, repository, nghiên cứu hoặc tài liệu kỹ thuật.
3. Product Owner tự tìm kiếm, tải và chọn lọc nguồn SRC.
4. Product Owner đưa nguồn đã chọn lên NotebookLM.
5. NotebookLM nghiên cứu, tóm tắt, đối chiếu, trả lời có dẫn nguồn và chỉ ra phần còn thiếu.
6. Product Owner chuyển ý tưởng cùng bối cảnh nghiên cứu sang Tầng 2.

**Đầu ra:** Problem/Idea Brief sơ bộ, bộ nguồn SRC và ghi chú nghiên cứu có nguồn. ChatGPT đề xuất nguồn không đồng nghĩa nguồn đã được xác minh; Product Owner lựa chọn và kiểm tra nguồn trước khi dùng.

## 4. Tầng 2 — Ban tham mưu AI

**Công cụ:** AI Conversation với các AI Web đã đăng nhập như ChatGPT, Gemini, DeepSeek và provider phù hợp khác.

1. Product Owner chủ trì cuộc họp, cung cấp ý tưởng, câu hỏi, mục tiêu và bối cảnh SRC từ Tầng 1.
2. Các AI phân tích, tranh luận, phản biện, đánh giá chéo và đề xuất phương án.
3. AI Conversation hỗ trợ tổng hợp; không mặc định ép một thứ tự luân phiên cố định giữa provider.
4. Product Owner xem xét, đánh giá, chỉnh sửa và phê duyệt kết luận.
5. Phân biệt raw transcript, advisory report và approved decision.
6. Đưa kết quả đã duyệt vào NotebookLM để đối chiếu với nguồn SRC và tri thức hiện có.
7. Nếu có mâu thuẫn, thiếu bằng chứng hoặc điểm chưa rõ, quay lại Ban tham mưu. Nếu ổn, chốt bộ tài liệu chính thức.
8. ChatGPT hỗ trợ ghi approved brief/decisions lên GitHub; chỉ công bố nội dung đã làm sạch và được phép đưa vào repository Public.

**Đầu ra:** Approved Product Brief, scope, requirements, acceptance criteria sơ bộ, approved decisions và open questions được ghi nhận trên GitHub.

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

## 8. Tầng 5 — AI Organization Management & Orchestrated Product Factory

**Trạng thái:** kiến trúc mục tiêu đã chọn nền tảng Paperclip + LangGraph; chưa triển khai và chưa có tích hợp được xác minh.

Tầng 5 nhận hai nhóm đầu vào độc lập:
- **Product Intake:** approved Product Brief, scope, decisions, acceptance criteria, SRC references và GitHub project/repository; kèm Builder Artifact của Tầng 3 nếu có.
- **Operational Readiness:** Factory Operational Readiness Package từ Tầng 4.

### 8.1 Paperclip — AI Organization Control Plane
Quản lý công ty AI và công việc điều hành:
- Company/org chart, mục tiêu, phòng ban, vị trí, Agent instance và reporting hierarchy.
- Agent profile: role/title, trách nhiệm, capability, manager, adapter/runtime được gán và trạng thái.
- Project/issue/task assignment, delegation, milestone, blocker và execution status.
- Agent/provider budget policy, quota guard, warning/hard-stop theo khả năng được cấu hình.
- Approval, audit/history, pause/stop và các yêu cầu thay đổi chiến lược/quyền/chi phí.
- Paperclip quản lý tổ chức và giao việc; không tự thay thế workflow engine chuyên biệt.

### 8.2 LangGraph — Workflow & Agent Orchestration
Điều phối cách một nhiệm vụ được thực thi:
- Workflow graph và state schema cho từng loại quy trình đã được Product Owner phê duyệt.
- Node/agent invocation, tool call, conditional routing, dependency và parallel branches.
- Quality gates, test/review result, rework loops và escalation.
- Checkpoint, durable state/resume và human-in-the-loop interrupts.
- Trả trạng thái, kết quả, blocker và evidence về lớp điều hành.

LangGraph không tự cung cấp công ty AI, org chart, HR/Agent registry hoặc ngân sách tổ chức hoàn chỉnh. Workflow SDLC cụ thể vẫn là nội dung cần được nghiên cứu và Product Owner phê duyệt riêng.

### 8.3 Integration Bridge, Runtime, Model và Tools
- **Integration Bridge:** thành phần tích hợp cần thiết kế/PoC; ánh xạ Paperclip task/agent/project sang LangGraph workflow/run/thread; chuyển lệnh, trạng thái, kết quả, approval và lỗi một cách idempotent, có audit.
- **Agent Runtime:** môi trường/chương trình thực thi thực tế, ví dụ Gemini CLI hoặc runtime khác đã được kiểm chứng. Runtime không đồng nghĩa model.
- **Provider/Model:** nguồn suy luận được chọn theo capability, quota, terms, data policy và chi phí đã duyệt.
- **Tools:** GitHub, filesystem, shell, build/test và các công cụ khác; quyền phải đi qua Execution Security.

Không giả định Paperclip có sẵn LangGraph adapter chính thức. Khả năng kết nối qua adapter/HTTP/Process hoặc bridge riêng phải được kiểm chứng bằng PoC trước khi chốt interface.

### 8.4 Phân tách quyền và luồng hoạt động
1. Product Owner duyệt Product Intake và phạm vi dự án.
2. Paperclip tổ chức Agent/Manager phù hợp và điều phối mục tiêu, người chịu trách nhiệm, budget.
3. Paperclip yêu cầu workflow đã được duyệt thông qua Integration Bridge.
4. LangGraph chạy graph, gọi Agent/Runtime/Tool được allowlist, quản lý state/checkpoint.
5. QA/Security reviewer độc lập kiểm tra output/evidence; fail thì rework theo giới hạn.
6. Approval gate dừng chờ người có thẩm quyền với quyết định nhạy cảm.
7. Bridge cập nhật trạng thái/kết quả về Paperclip; GitHub lưu artifact, source, PR và evidence theo quyền.
8. Product Owner quyết định merge/release/deploy.

Không phải mọi phòng ban đều cần tham gia mọi dự án. Không agent nào tự cấp thêm quyền, tự duyệt scope lớn hoặc bỏ qua quality/security gate.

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
