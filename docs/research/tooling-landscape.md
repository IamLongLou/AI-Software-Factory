# Landscape công cụ và nhà cung cấp — AI Software Factory

**Mục đích:** Nơi ghi trạng thái lựa chọn, sử dụng, kiểm chứng và shortlist công cụ/provider của Factory. Tài liệu này trả lời: công cụ nào đã chọn, đã dùng, cần PoC hay chỉ là ứng viên nghiên cứu.

**Cập nhật:** 2026-11-30  
**Trạng thái chung:** Khung kiến trúc tổng thể Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết. Paperclip + LangGraph đã được chọn làm hai nền tảng lõi; Agent Workforce, Runtime/AI Access, QA/Quality Gates, Product Delivery và ba năng lực xuyên suốt đã được định nghĩa ở cấp kiến trúc. Chi tiết công cụ/provider/quota, Gateway/Router implementation, integration và SDLC còn cần PoC/decision. Tầng 4 chuẩn bị nền tảng; không phát triển sản phẩm. Execution Gateway chưa triển khai.

**Phân định nguồn chuẩn:**
- [VISION_AND_DIRECTION.md](../overview/vision-and-direction.md) sở hữu ý đồ và mục tiêu.
- [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../architecture/tiers/tier-5/organization-and-departments.md) sở hữu kiến trúc tổ chức, vai trò và logical modules.
- [FACTORY_STATE.md](../operations/factory-state.md) sở hữu snapshot trạng thái hiện tại của Factory.
- File này sở hữu danh mục công cụ/provider, trạng thái kiểm chứng, điều kiện lựa chọn và nguồn tham khảo.

> **Cập nhật theo MEM-017:** Tầng 1 là ChatGPT Web + SRC Research; Tầng 2 là AI Advisory Council; Tầng 3 là Builder; Tầng 4 là Factory Platform Enablement; Tầng 5 là AI Agent Organization & SDLC Execution theo khung Paperclip + LangGraph + Agent Workforce + Runtime/AI Access + QA/Quality Gates + Product Delivery. NotebookLM và GitHub không phải tầng.

## 1. Baseline công cụ và lựa chọn kiến trúc

| Lĩnh vực | Công cụ / phương án | Trạng thái thực tế và giới hạn |
|---|---|---|
| IDE / môi trường Tầng 4 | IntelliJ IDEA ưu tiên; VS Code có thể dùng | Môi trường làm việc để chuẩn bị/cấu hình Factory; cần inventory phiên bản và hiện trạng |
| Local setup agents | Cline + Roo Code; Copilot dự phòng | Công cụ hỗ trợ thao tác setup có kiểm soát; provenance, compatibility, entitlement, quota và Gateway phải xác minh |
| Organization Control Plane Tầng 5 | Paperclip | **Đã chọn về kiến trúc**; chưa cài/PoC; cần xác minh adapter, database, security, approval, budget và vận hành |
| Workflow & Agent Orchestration Tầng 5 | LangGraph | **Đã chọn về kiến trúc**; framework phải được cài và lập trình workflow; chưa có workflow SDLC được duyệt |
| Paperclip–LangGraph integration | Integration Bridge | Cần thiết kế/PoC; không giả định có adapter native hoặc kết nối hoạt động sẵn |
| Agent Workforce | Pool Agent theo role/department trong Paperclip | Mô hình đã xác định; Agent instance, tuyển/chọn và capability cụ thể chưa khảo sát hết |
| Agent Runtime | Gemini CLI là ứng viên PoC đầu tiên; các runtime khác có thể đánh giá | Chưa chốt cuối cùng; cần xác minh account login, quota, session resume, Windows fit và sandbox |
| Provider / Model | Pool khảo sát gồm Gemini, Qwen, DeepSeek, Kimi và nguồn khác | Chưa chốt provider/model cụ thể cho Tầng 5; quota, terms, access mode và data policy cần xác minh |
| AI Provider Access Gateway / Router | Logical capability cho routing, allowlist, fallback, quota/usage signal và cost policy | Nhu cầu đã xác định; giải pháp cụ thể chưa chọn. API routing chỉ áp dụng khi provider hỗ trợ; không giả định hợp nhất quota Web/CLI |
| QA / Quality Gates | LangGraph gates + Paperclip approvals + GitHub checks + independent reviewers | Năng lực xuyên SDLC đã xác định; test criteria, gate sequence và evidence contract còn mở |
| Product Delivery | Acceptance, release readiness, packaging, documentation và handover | Năng lực đã xác định; workflow nghiệm thu/phát hành/bàn giao cụ thể chưa chốt |
| Workspace / isolation | Container/VM/sandbox + Execution Gateway theo thiết kế | Git worktree chỉ cô lập thay đổi Git, không phải OS sandbox; Execution Gateway chưa triển khai |
| Work/code/evidence | GitHub Issues/Projects/PR/Actions | System of Record cho quyết định, source, branch, PR và evidence; mapping task sang Paperclip cần PoC/ADR |
| Builder | Google AI Studio Build | Tùy chọn ở Tầng 3 cho scaffold/prototype/initial source |
| Research/knowledge | NotebookLM / Gemini Notebook | Công cụ hỗ trợ nghiên cứu; GitHub vẫn là nguồn chuẩn cho quyết định và source |

### 1.1 Phạm vi Tầng 4 — Factory Platform Enablement

Tầng 4 chỉ chuẩn bị môi trường và các thành phần cần thiết cho Tầng 5:
- Kiểm kê Windows/host, IDE, SDK, Git, build tools, container/VM, workspace và dependency.
- Cài/configure Paperclip, LangGraph, Integration Bridge (sau khi thiết kế được duyệt), Agent Runtime, Provider/Model access, AI Provider Access Gateway/Router (nếu được chọn), tool adapters và GitHub integration.
- Chuẩn bị storage/state, logging/audit, backup/recovery, runbook và cách upgrade.
- Thiết lập/test workspace isolation, Execution Gateway-only execution, Restricted GUI, least privilege, allowlist, approval và pause/stop/revoke. Phân biệt Execution Gateway bảo vệ thao tác máy với AI Provider Access Gateway/Router quản lý truy cập model.
- Chạy smoke test bằng synthetic/public data; lập Operational Readiness Package.

**Không thuộc Tầng 4:** phát triển tính năng, sửa bug, nhận backlog hoặc hoàn thiện source code sản phẩm. Công việc SDLC của từng sản phẩm thuộc Tầng 5.

Mọi thao tác cài đặt/hệ thống cần approval tương ứng. Không tự nâng quyền, không tắt Defender/Firewall/antivirus, không mở billing hoặc tạo API key khi chưa được duyệt. Gateway chưa triển khai; không mở quyền L1–L3 trên máy thật trước khi Gateway hoặc sandbox được kiểm chứng.

## 2. Tầng 2 — AI Conversation Web-tab provider pool

Năm provider khởi đầu do Product Owner chốt cho Tầng 2: ChatGPT, Gemini, DeepSeek, Qwen và Kimi. **Mặc định kết nối bằng tab Web do người dùng tự mở và đăng nhập.**

| Provider | Web participant | Điều kiện / trạng thái |
|---|---|---|
| ChatGPT | ChatGPT Web tab | Đã sử dụng thủ công; chưa có tab manager/connector được kiểm chứng |
| Gemini | Gemini Web tab | Được chọn vào pool; Web tab/automation cần thử nghiệm |
| DeepSeek | DeepSeek Web tab | Được chọn vào pool; Web tab/automation cần thử nghiệm |
| Qwen | Qwen Web tab | Được chọn vào pool; Web tab/automation cần thử nghiệm |
| Kimi | Kimi Web tab | Được chọn vào pool; Web tab/automation cần thử nghiệm |

Một tab được người dùng bind và còn khả dụng tương ứng một participant Web active. Vì vậy số AI thực tế trong room phụ thuộc số tab đang mở/bind; không có giới hạn kiến trúc cứng là 3 hoặc 5. Nhiều tab cùng account không nhân quota.

**API Mode không phải mặc định Tầng 2.** Có thể nghiên cứu API connector bổ sung sau này khi có use case và approval riêng; API participant phải được hiển thị là channel API với quota/billing riêng. ChatGPT Web subscription không bao gồm OpenAI API usage.

### 2.1 Web-tab operation và Web Peer

- Người dùng tự mở tab, tự đăng nhập, chủ động bind/unbind participant.
- Browser connector chỉ thao tác trên tab được chọn; quyền trình duyệt phải giới hạn và có thể thu hồi.
- Web Peer là capability/role của participant Web độc lập, không gắn cứng với provider cụ thể.
- Các tab không tự chia sẻ hội thoại; Manager chuyển context và câu trả lời được chọn qua prompt tiếp theo.
- Browser automation có thể gãy khi UI thay đổi hoặc provider yêu cầu xác minh; nếu không thể thao tác hợp lệ/ổn định thì chuyển sang human-mediated copy/paste.
- Không lấy cookie/password/session token, không dùng private endpoint, không bypass CAPTCHA/anti-bot/rate limit hoặc né quota.

### 2.2 Quota, status và fallback

Quota thuộc tài khoản/provider, không thuộc tab. Nhiều tab trong cùng account vẫn chia sẻ hạn mức và chịu rate limit chung. Manager chỉ ghi quota chính xác nếu provider hiển thị/cung cấp; nếu không phải ghi UNKNOWN.

Status tối thiểu: AVAILABLE, BUSY, NEEDS_USER_ACTION, RATE_LIMITED, DISCONNECTED, ERROR và UNKNOWN. Khi một tab lỗi/hết hạn mức, giữ lịch sử room, đánh dấu participant unavailable và cho người dùng chọn tab khác, chờ hoặc dùng human-mediated flow. Không tự xoay account, mở tab để né giới hạn hay bật billing.


### 2.3 Tài nguyên AI đã có hoặc từng thử — hồ sơ tham chiếu

Bảng này giữ lại lịch sử sử dụng/đánh giá trước khi chốt Web-tab first. Trạng thái lịch sử không có nghĩa công cụ đã kết nối hoặc còn là baseline Tầng 2 hiện tại.

| Tài nguyên | Vai trò / bối cảnh | Trạng thái cần hiểu đúng |
|---|---|---|
| ChatGPT Web / Advisor 01 | AI Web hội thoại đã dùng | Đã sử dụng thủ công; nay là một provider participant trong pool Web-tab first, không phải API endpoint. |
| YandexGPT Independent API Reviewer | Blind independent review rồi debate/counter-review qua GitHub | Thiết kế MEM-009 được duyệt; account, model, API, billing, quota và workflow chưa xác minh. Vẫn là reviewer API riêng, không phải participant Web pool mặc định. |
| Gemini API / Gehihi 01 | Thử nghiệm API trước đây | Đã từng gọi REST thành công; không đồng nghĩa credential mới hoặc API connector Tầng 2 đã có. API không phải channel mặc định Tầng 2. |
| Cline | Coding agent Tầng 4 | Đã chọn cho PoC; cài đặt/provenance/permission/Gateway compliance chờ kiểm chứng. |
| Roo Code | Coding agent Tầng 4 | Đã chọn cho PoC; cài đặt/provenance/permission/Gateway compliance chờ kiểm chứng. |
| Gemini Free | Model source ưu tiên cho Cline/Roo Code | Đã chọn định hướng cho Tầng 4; chưa tạo API key; quota/terms/data policy cần xác minh. Tách biệt Gemini Web tab Tầng 2. |
| GitHub Copilot | Coding agent dự phòng | Giữ làm fallback Tầng 4; entitlement/quota/quyền cần xác minh. |
| Codex CLI profiles 01/02/08 | Coding/review trước đây | Đã từng sử dụng; phải xác minh lại auth/quota/runtime trước khi phụ thuộc. |
| Google AI Studio Build | Scaffold/prototype | Đã sử dụng; Builder tùy chọn, không phải AI Conversation Manager. |
| Gemini Web | Candidate từng được ưu tiên thử cho Web peer | Ghi nhận lịch sử đánh giá trước MEM-013. Gemini hiện nằm trong provider pool Web-tab first; các tiêu chí khả dụng, quota, context và connector vẫn cần thử nghiệm. GitHub repository import dạng snapshot không tự đồng bộ và không cung cấp commit history/PR/write. |
| Claude Web | Candidate so sánh Web peer trước đây | Không thuộc provider pool khởi đầu đã chốt; chỉ xem xét bổ sung sau này nếu có đánh giá/approval mới. Quota, GitHub integration, context sharing và khả năng đồng thời cần kiểm tra; không giả định gói Free không giới hạn. |

Không tạo credential mới, không xoay tài khoản né quota, không bật pay-as-you-go và không giả định miễn phí là vô hạn. Không gửi code private/sensitive tới Gemini Free trước khi xác minh điều khoản dữ liệu và có approval phù hợp.

### 2.4 Web Peer — tiêu chí năng lực cần đánh giá

Các tiêu chí dưới đây được giữ lại từ yêu cầu Web peer trước đây và nay áp dụng như **tiêu chí đánh giá participant Web trong AI Conversation**, không phải quyết định chọn một provider duy nhất:

- Chất lượng suy luận và trải nghiệm chat tương đương hoặc tốt hơn ChatGPT Web.
- Usage limit không thường xuyên chặn cuộc trao đổi; chấp nhận chuyển chat khi đầy context nhưng không xem việc bị khóa quota là điều mong muốn.
- GitHub integration chính thức là mục tiêu mong muốn; mọi quyền đọc/ghi phải được provider hỗ trợ và được Product Owner phê duyệt.
- Hỗ trợ context ba lớp: Project Context, Live Discussion và Work State.
- Có thể hoạt động độc lập/song song với các participant khác; người dùng chủ động chọn AI trả lời.
- Ưu tiên miễn phí/hạn mức rộng hợp lệ; không tuyên bố dịch vụ nào vô hạn và không tìm cách né quota.

**Trạng thái hiện tại:** Web-tab first và provider pool ChatGPT, Gemini, DeepSeek, Qwen, Kimi đã được chốt ở cấp thiết kế. Chưa có connector/tab automation nào được kiểm chứng; từng provider cần thử thực tế về thao tác, chất lượng, context, quota, policy và độ ổn định. YandexGPT API reviewer vẫn là capability riêng.
 
## 3. Provider/service candidates cần benchmark

Các mục dưới đây là ứng viên bổ sung hoặc công cụ/API cho các tầng khác; không phải channel mặc định của Tầng 2. Tầng 2 đã chốt Web-tab first với ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Mọi API connector phải qua đánh giá/approval riêng.

| Provider/service | Vai trò thử nghiệm hợp lý | Điều phải xác minh |
|---|---|---|
| Groq Cloud | Hosted inference nhanh cho model có trong catalog | Groq là inference provider, không phải một model duy nhất; kiểm tra catalog, rate limit và context. |
| Z.ai / GLM Flash | Tác vụ ngắn/nhanh, coding hoặc reasoning tùy model | Model ID hiện hành, API compatibility, quota và benchmark. |
| Mistral | General reasoning, coding và document tasks tùy model | Model cụ thể, API terms và free/trial availability. |
| Cerebras | Inference tốc độ cao cho model được hỗ trợ | Catalog, rate limit, context và availability. |
| Cloudflare Workers AI | Hosted inference và tác vụ phụ trợ | Neurons quota, catalog, account requirements và pricing. |
| Cohere Trial | Embeddings, reranking, retrieval/RAG; Command cho language tasks | Trial/credit expiry, retrieval quality và data terms. Không coi trial là miễn phí vĩnh viễn. |
| OpenRouter | Unified API access và routing thử nghiệm | Provider routing, từng model, giá/rate limit và data policy. |
| NVIDIA NIM | Hosted inference hoặc deployment tùy entitlement | Phân biệt cloud entitlement với self-host; xác minh giá và account. |
| SambaNova | Hosted inference | Trial/free availability, quota và model availability. |
| Hugging Face Inference | Model discovery và hosted inference | Endpoint type, cold start, quota, privacy và billing. |
| SiliconFlow | Multi-model API inference | Model availability, region, free credit/quota và terms. |
| Ollama Cloud | Hosted model access | Terms, quota và billing; không nhầm với Ollama local. |

Tên provider không đủ để kết luận năng lực. Mỗi model/runtime phải được benchmark trên task thật, có acceptance criteria và bằng chứng.

## 4. Nền tảng Tầng 5 đã chọn và các công nghệ bổ sung

### 4.1. Lựa chọn chính

| Công nghệ | Vai trò trong kiến trúc | Trạng thái |
|---|---|---|
| **Paperclip** | AI Organization Control Plane: company/org chart, Agent profile, reporting hierarchy, project/task delegation, budget, approval và audit | **Đã chọn về kiến trúc; chưa cài/PoC** |
| **LangGraph** | Workflow & Agent Orchestration: graph/state, node invocation, branching, parallelism, checkpoint, resume, rework và human-in-the-loop | **Đã chọn về kiến trúc; chưa cài/PoC** |
| **Integration Bridge** | Liên kết Paperclip với LangGraph, mapping ID, status/event, approval và evidence | Cần thiết kế/PoC; chưa giả định adapter native |
| **Agent Runtime** | Thực thi công việc thật và cung cấp tool session | Chưa chốt cuối; Gemini CLI là ứng viên PoC |
| **Provider/Model** | Cung cấp suy luận theo capability, quota, terms và data policy | Phải xác minh riêng; không đồng nhất quota Web/CLI/API |

### 4.2. Các công nghệ chưa chọn làm thành phần bổ sung

| Công nghệ | Nhóm / vai trò có thể phù hợp | Trạng thái / điều kiện xem xét |
|---|---|---|
| Temporal | Durable workflow engine cho workflow dài hạn, retry và worker recovery | Chưa chọn; chỉ xem xét nếu LangGraph + Paperclip không đáp ứng yêu cầu durability cụ thể |
| CrewAI / AutoGen | Framework multi-agent | Chưa chọn; tránh chồng lấn với LangGraph |
| n8n | Workflow automation / service integration | Có thể dùng cho trigger/notification/integration phụ nếu có nhu cầu; không thay control plane hoặc SDLC engine |
| Flowise | Visual AI workflow builder | Chưa chọn; cần chứng minh nhu cầu visual authoring và kiểm tra license/feature boundary |
| OpenHands | Coding agent/runtime | Chưa chọn; chỉ đánh giá như runtime thay thế/bổ sung, không thay Paperclip/LangGraph |
| Armada / OpenHands SDK | Orchestration hoặc coding runtime tùy sản phẩm | Chưa chọn; không thêm nếu chưa có gap cụ thể |
| LiteLLM / OmniRoute | API gateway / model routing | Không phải mặc định; chỉ xem xét khi có nhu cầu API đã được duyệt |

Paperclip và LangGraph không thay thế nhau. Không triển khai Temporal hoặc framework multi-agent thứ ba theo mặc định. Mọi lựa chọn bổ sung phải qua Discover → Evaluate → PoC và approval riêng.

Nguồn chính thức:
- Paperclip: https://github.com/paperclipai/paperclip · https://docs.paperclip.ing/
- LangGraph: https://github.com/langchain-ai/langgraph · https://docs.langchain.com/oss/python/langgraph/overview
- Temporal: https://github.com/temporalio/temporal · https://docs.temporal.io/
- CrewAI: https://github.com/crewAIInc/crewAI
- Flowise: https://github.com/FlowiseAI/Flowise
- OpenHands: https://github.com/All-Hands-AI/OpenHands

## 5. Nguyên tắc lựa chọn và kiểm chứng

Áp dụng **Adopt → Adapt → Build → Own**:
- **Adopt:** dùng framework, sản phẩm hoặc agent có sẵn nếu đáp ứng yêu cầu và giới hạn an toàn.
- **Adapt:** cấu hình hoặc viết adapter mỏng; giữ interface và dữ liệu có thể thay thế.
- **Build:** chỉ tự viết phần còn thiếu sau khi chứng minh có khoảng trống hoặc chi phí tích hợp cao hơn.
- **Own:** làm chủ task state, policy, dữ liệu, interface, audit và khả năng thay thế; không đồng nghĩa tự xây lại mọi công cụ hay model.

Mỗi lựa chọn cần được đánh giá theo:
1. Task Continuity, session resume và khả năng phục hồi process/workspace.
2. Workspace isolation, Gateway-only execution, least privilege và Restricted GUI.
3. Human approval, pause/stop/revoke; không auto-merge, auto-release hoặc auto-deploy.
4. Windows fit, dependency, cài đặt, cập nhật, bảo trì và tài nguyên CPU/RAM.
5. Provider/model compatibility và cách xác thực chính thức.
6. Quota, rate limit, cost visibility, data policy, region và license.
7. Learning Output: plan, quyết định, bằng chứng test, finding và bài học.
8. Khả năng thay thế, mức lock-in và tổng chi phí vòng đời.

## 6. Lộ trình kiểm chứng theo ranh giới Tầng 4–5

1. **Tầng 4 — Environment inventory:** kiểm kê OS/host/IDE/SDK/Git/build tools trước khi cài; xác định dependency và quyền.
2. **Tầng 4 — Security readiness:** thiết kế/kiểm chứng workspace isolation, Gateway/sandbox, CLI/filesystem/GUI mediation, approval, audit, pause/stop/revoke.
3. **Paperclip PoC:** org chart, Agent profiles, managers/delegation, project/task, budget/approval, pause/stop, audit và recovery.
4. **LangGraph PoC:** graph synthetic có state/checkpoint, conditional branch, parallelism, retry, human interrupt, quality gate và rework.
5. **Runtime/provider PoC:** auth, model, quota, session resume, terms, data policy, chi phí và sandbox. Gemini CLI không mặc định có quota bằng Gemini Web.
6. **Integration Bridge PoC:** mapping ID, idempotency, status sync, retry, pause/stop, correlation audit và evidence.
7. **End-to-end pilot:** chỉ sau khi Product Owner phê duyệt SDLC workflow và security readiness; một project nhỏ, synthetic/public data và reviewer độc lập.
8. **Decision gate:** chỉ mở rộng khi chất lượng, recovery, quota/chi phí, security và effort vận hành đạt tiêu chí.

Không giả định công cụ đã cài, có entitlement miễn phí, credential, quyền thực thi hoặc tích hợp hoạt động chỉ vì xuất hiện trong tài liệu.

### Phân biệt hai loại Gateway

Kiến trúc có hai nhu cầu khác nhau, không được nhập làm một:

- **Execution Gateway / Security Gateway (MEM-007):** kiểm soát filesystem, CLI/PowerShell, Git, package manager và GUI; thực thi workspace isolation, least privilege, allowlist, approval, audit, pause/stop/revoke. Đây là ranh giới an toàn của thao tác trên máy/host.
- **AI Provider Access Gateway / Router:** quản lý truy cập Provider/Model: routing, allowlist, fallback, concurrency và usage/cost metadata khi access mode/provider hỗ trợ.

Một thành phần có thể tích hợp các phần này nếu ranh giới bảo mật vẫn độc lập, nhưng không được coi AI API Router là thay thế Execution Gateway. Ngược lại, Execution Gateway không tự cung cấp model routing.

Với Web-account và CLI/account access, provider có thể không cung cấp quota telemetry hoặc khả năng routing cho gateway. Không hứa hẹn quản lý tập trung chính xác khi chưa có dữ liệu; dùng hạn mức thủ công, concurrency caps và hard-stop an toàn nếu cần.

## 7. Quy tắc quota, chi phí và dữ liệu

- Ưu tiên free tier/trial hợp lệ và quyền lợi đang có; quota có thể thay đổi, hết hạn hoặc bị rate-limit.
- Phân biệt Chat AI Web, coding CLI/subscription và Provider API; quota giữa các loại không thay thế lẫn nhau.
- Không xoay tài khoản né quota, không né fair-use, không dùng credential không được phép.
- Hết quota thì dừng hoặc chuyển sang provider đã allowlist; không tự bật pay-as-you-go.
- Không đưa private ChatGPT memory, secret, dữ liệu người dùng hoặc repository private vào provider/tool khác khi chưa được Product Owner cho phép.
- Ghi lại model/provider cụ thể, nguồn xác minh, ngày kiểm tra, quota, chi phí, data terms, region và kết quả benchmark trước khi dùng làm dependency.

## 8. Phạm vi và lịch sử

Thiết kế Tầng 2 Web-tab first nằm tại [TIER_2_AI_CONVERSATION.md](../architecture/tiers/tier-2-ai-conversation.md). Không gộp Gemini Free model source của PoC Cline/Roo Code ở Tầng 4 với Gemini Web tab Tầng 2.

Đây là landscape và shortlist, không phải benchmark hoàn chỉnh, security approval hay quyết định cài đặt. Khi thay đổi baseline hoặc có kết quả PoC, cập nhật trạng thái tại đây và cập nhật snapshot ngắn trong `operations/factory-state.md`; không sao chép toàn bộ danh mục provider vào các tài liệu khác.
