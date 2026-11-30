# Landscape công cụ và nhà cung cấp — AI Software Factory

**Mục đích:** Nơi ghi trạng thái lựa chọn, sử dụng, kiểm chứng và shortlist công cụ/provider của Factory. Tài liệu này trả lời: công cụ nào đã chọn, đã dùng, cần PoC hay chỉ là ứng viên nghiên cứu.

**Cập nhật:** 2026-11-30  
**Trạng thái chung:** Kiến trúc bốn tầng đã được chốt; Tầng 3 chuyển sang PoC IntelliJ + Cline + Roo Code + Gemini Free, Copilot dự phòng. Gateway kỹ thuật chưa triển khai; PoC controlled execution chưa hoàn tất.

**Phân định nguồn chuẩn:**
- [VISION_AND_DIRECTION.md](VISION_AND_DIRECTION.md) sở hữu ý đồ và mục tiêu.
- [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md) sở hữu kiến trúc tổ chức, vai trò và logical modules.
- [FACTORY_STATE.md](../../FACTORY_STATE.md) sở hữu snapshot trạng thái hiện tại của Factory.
- File này sở hữu danh mục công cụ/provider, trạng thái kiểm chứng, điều kiện lựa chọn và nguồn tham khảo.

## 1. Baseline công cụ được chọn

| Lĩnh vực | Công cụ / phương án | Trạng thái thực tế và giới hạn |
|---|---|---|
| IDE | IntelliJ IDEA | Môi trường Local Engineering Execution được chọn; cần inventory phiên bản và hiện trạng. |
| Coding agents PoC | Cline + Roo Code | Cả hai được chọn để benchmark chung; publisher/provenance, quyền, tương thích IntelliJ và Gateway cần kiểm chứng. |
| Model source PoC | Gemini Free | Nguồn model ưu tiên đã chọn; chưa tạo API key; phải xác minh model ID, quota/rate limit, terms và data policy; không coi miễn phí là vô hạn. |
| Coding agent dự phòng | GitHub Copilot trong IntelliJ IDEA | Giữ làm fallback; entitlement, quota và Gateway compliance cần xác minh. |
| Workspace/session | Git worktree + handoff conventions | Cô lập thay đổi Git, không phải sandbox OS; mỗi workspace/branch chỉ một writer. |
| Session manager bổ sung | JetBrains Air | Không phải baseline bắt buộc; có thể đánh giá lại khi có lợi ích được chứng minh. |
| Task/portfolio | GitHub Issues + Projects + Pull Requests | Nguồn chuẩn; cần cấu hình templates, labels, fields và workflow. |
| Automation/quality | GitHub Actions | Đã chọn làm quality gates; workflow cụ thể chưa được xác minh. |
| Builder | Google AI Studio Build | Tùy chọn cho scaffold/prototype; không phải Orchestrator. |
| Research/knowledge | NotebookLM / Gemini Notebook | Công cụ hỗ trợ nghiên cứu; GitHub vẫn là nguồn chuẩn cho quyết định, source, task và evidence. |

### 1.1 Điều kiện bảo mật và quyền thực thi của Tầng 3

- Mục tiêu là agent trực tiếp inspect, lập kế hoạch, cài/cấu hình công cụ được giao, sửa source, chạy PowerShell/terminal, build/test, đọc log, khắc phục lỗi và báo cáo bằng chứng.
- Phân quyền L0 Inspect; L1 Workspace write; L2 Execute lệnh allowlist; L3 System changes (ví dụ JDK 21, plugin, PATH/JAVA_HOME). L3 cần approval riêng, nguồn/phiên bản rõ ràng và rollback.
- MEM-007 bắt buộc Workspace isolation, Gateway-only execution và Restricted GUI. Mọi thao tác filesystem/CLI/Git/package manager/GUI phải qua Gateway; không có đường bypass.
- Gateway chưa triển khai; L1–L3 chưa được mở trên máy thật cho tới khi đường tích hợp được kiểm chứng. Nếu agent không thể bị buộc qua Gateway, phải tắt tool trực tiếp hoặc dùng disposable sandbox có ranh giới kỹ thuật.
- Git worktree không phải sandbox OS. Không tự nâng quyền, không gọi UAC/admin, không truy cập toàn ổ đĩa, không tắt Defender/Firewall/antivirus.
- Gemini Free phải qua kiểm tra model ID, quota, terms và data policy; mặc định PoC dùng synthetic/public data. Không tạo API key/billing hoặc gửi private data khi chưa có approval phù hợp.
- Cline và Roo Code benchmark trên workspace riêng; không để hai agent cùng ghi một worktree. Copilot chỉ là fallback.

## 2. Tài nguyên AI đã có hoặc từng thử

| Tài nguyên | Vai trò dự kiến | Trạng thái cần hiểu đúng |
|---|---|---|
| ChatGPT Web / Advisor 01 | Cố vấn chính | Đã sử dụng thủ công; không phải API endpoint. |
| YandexGPT Independent API Reviewer | Blind independent review rồi debate/counter-review qua GitHub | Thiết kế MEM-009 được duyệt; account, model, API, billing, quota và workflow chưa xác minh. Đây không phải Web chat peer AI 02. |
| Gemini API / Gehihi 01 | Thử nghiệm API trước đây | Đã từng gọi REST thành công; không đồng nghĩa credential mới cho PoC hiện tại đã có. |
| Cline | Coding agent Tầng 3 | Đã chọn cho PoC; cài đặt/provenance/permission/Gateway compliance chờ kiểm chứng. |
| Roo Code | Coding agent Tầng 3 | Đã chọn cho PoC; cài đặt/provenance/permission/Gateway compliance chờ kiểm chứng. |
| Gemini Free | Model source ưu tiên cho Cline/Roo Code | Đã chọn định hướng; chưa tạo API key; quota/terms/data policy cần xác minh. |
| GitHub Copilot | Coding agent dự phòng | Giữ làm fallback; entitlement/quota/quyền cần xác minh. |
| Codex CLI profiles 01/02/08 | Coding/review trước đây | Đã từng sử dụng; phải xác minh lại auth/quota/runtime trước khi phụ thuộc. |
| Google AI Studio Build | Scaffold/prototype | Đã sử dụng; Builder tùy chọn. |
| Gemini Web | Ứng viên ưu tiên thử thực tế cho AI Advisor 02 dạng Web peer | Người dùng đánh giá trải nghiệm chat văn bản rộng; cần xác minh usage policy thực tế. GitHub repository import là snapshot tại thời điểm import, không tự đồng bộ và không cung cấp commit history/PR/write; chưa đáp ứng một mình toàn bộ tiêu chí. |
| Claude Web | Ứng viên so sánh cho AI Advisor 02 dạng Web peer | Cần kiểm tra quota, GitHub integration, context sharing và khả năng đồng thời trên tài khoản thực tế; không giả định gói Free không giới hạn. |

Không tạo credential mới, không xoay tài khoản né quota, không bật pay-as-you-go và không giả định miễn phí là vô hạn. Không gửi code private/sensitive tới Gemini Free trước khi xác minh điều khoản dữ liệu và có approval phù hợp.

## 2A. AI Advisor 02 — tiêu chí chọn Web peer

Đây là vai trò hội thoại riêng, không đồng nhất với Provider API hay coding agent. Theo transcript ChatGPT (17), yêu cầu gồm:
- Chất lượng suy luận và trải nghiệm chat tương đương hoặc tốt hơn ChatGPT Web.
- Usage limit không thường xuyên chặn cuộc trao đổi; chấp nhận chuyển chat khi đầy context nhưng không xem việc bị khóa quota là điều mong muốn.
- GitHub integration chính thức; mục tiêu cuối cùng là đọc project và có thể thực hiện thao tác GitHub sau approval.
- Ba lớp context: Project Context, Live Discussion và Work State.
- Hai luồng AI có thể hoạt động độc lập/song song; người dùng chủ động chọn AI trả lời, không phải chờ agent khác hoàn tất.
- Ưu tiên miễn phí/hạn mức rộng hợp lệ; không tuyên bố dịch vụ nào vô hạn và không tìm cách né quota.

**Trạng thái:** chưa có provider được xác nhận đáp ứng đầy đủ. Gemini Web là ứng viên ưu tiên thử thực tế; import repository là snapshot, không thay thế GitHub connector/coding-agent có quyền và không tự đồng bộ PR/commit/write. Claude Web là ứng viên so sánh. YandexGPT API reviewer là một capability riêng.

## 3. Provider/service candidates cần benchmark

Các mục dưới đây là **ứng viên nghiên cứu**, không phải dịch vụ đã kết nối, lựa chọn mặc định hoặc được phê duyệt billing.

| Provider/service | Vai trò thử nghiệm hợp lý | Điều phải xác minh |
|---|---|---|
| DeepSeek API | Reasoning, coding, review tùy model | Phân biệt API với DeepSeek Web; model, giá, quota, data policy và tool calling. |
| Groq Cloud | Hosted inference nhanh cho model có trong catalog | Groq là inference provider, không phải một model duy nhất; kiểm tra catalog, rate limit và context. |
| Z.ai / GLM Flash | Tác vụ ngắn/nhanh, coding hoặc reasoning tùy model | Model ID hiện hành, API compatibility, quota và benchmark. |
| Alibaba Qwen | Coding, reasoning và multilingual tùy model | Model/endpoint, tool use, quota và license. |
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

## 4. Framework và nền tảng nghiên cứu cho giai đoạn sau

Các lựa chọn dưới đây **không nằm trong baseline hiện tại**. Theo định hướng ở transcript (20), Factory phải **Discover → Evaluate trước**, không đợi tự thiết kế xong mới khảo sát công nghệ. Vì vậy, cần lập shortlist và so sánh vai trò, mức phù hợp, chi phí, giấy phép, bảo mật, tích hợp và khả năng thay thế ngay từ giai đoạn kiến trúc. Tuy nhiên, khảo sát không đồng nghĩa cài đặt: chỉ Adopt/Adapt hoặc triển khai PoC khi có use case, acceptance criteria, bằng chứng và approval; không cài đồng loạt.

### 4.1. Shortlist Orchestration, Multi-agent và Automation

| Công nghệ | Nhóm / bài toán chính | Cách Factory nên đánh giá | Trạng thái |
|---|---|---|---|
| **LangGraph** | Stateful agent/workflow graph, checkpoint, persistence và human-in-the-loop | Ứng viên mạnh cho Orchestrator ngang; kiểm tra state model, resume, interrupt/approval, provider/tool integration và ranh giới side effect | Ưu tiên nghiên cứu Level 3; chưa chọn/cài |
| **Temporal** | Durable workflow engine, event history, retry và worker recovery | So sánh khi cần workflow dài hạn, retry bền vững và recovery; đánh giá hạ tầng vận hành, idempotency và độ phức tạp | Ứng viên so sánh; chưa chọn/cài |
| **Microsoft AutoGen** | Framework phối hợp hội thoại nhiều agent | Đánh giá khả năng phân vai, message flow, human-in-the-loop, tool execution và khả năng kiểm soát vòng lặp agent | Ứng viên nghiên cứu; chưa chọn/cài |
| **CrewAI** | Role/task-oriented multi-agent orchestration | Đánh giá độ đơn giản khi mô hình hóa team/flow, state, observability, approval và khả năng thay provider/runtime | Ứng viên nghiên cứu; chưa chọn/cài |
| **n8n** | Workflow automation và tích hợp dịch vụ | Đánh giá cho trigger, webhook, notification và quy trình tích hợp ít cần reasoning; không mặc định dùng làm coding-agent orchestrator | Ứng viên automation; chưa chọn/cài |
| **OpenHands** | Coding-agent runtime / software engineering agent | Đánh giá khả năng thực thi coding task, sandbox, workspace, provider, Windows/cloud runtime và Gateway-only compatibility; phân biệt runtime với workflow orchestrator | Ứng viên coding runtime; chưa chọn/cài |

Các nhóm này **không thay thế hoàn toàn cho nhau**: LangGraph/AutoGen/CrewAI thiên về orchestration hoặc multi-agent; Temporal thiên về durable workflow; n8n thiên về tích hợp/automation; OpenHands là coding-agent runtime. Không chọn công nghệ chỉ vì có nhiều agent hoặc sơ đồ workflow đẹp. Phải chứng minh nó giải quyết bottleneck cụ thể và vẫn giữ GitHub làm nguồn chuẩn cho code/task/approved decisions, Memory repository làm context/session handoff và Execution Gateway làm ranh giới bảo mật độc lập.



| Công cụ | Nhóm | Vai trò có thể phù hợp | Trạng thái / lưu ý |
|---|---|---|---|
| Paperclip | Agent control plane | Quản lý agent, task, mục tiêu, trạng thái, quyền và ngân sách | Ứng viên nghiên cứu; không phải lựa chọn hiện tại. Phải hạ quyền và kiểm tra sandbox/approval của từng adapter. |
| Armada | Coding orchestrator | Điều phối coding task, worktree và pipeline agent | Ứng viên nghiên cứu Level 3; chưa được chọn hoặc ưu tiên PoC hiện tại. Cần kiểm tra Windows, recovery, PR-only và process supervision. |
| OpenHands Software Agent SDK | Coding runtime / execution SDK | Runtime thao tác code trong workspace được kiểm soát | Ứng viên nghiên cứu; kiểm tra sandbox, Windows/cloud, provider và recovery. |
| MetaGPT / ChatDev | Multi-agent workflow | Tham khảo SOP và phối hợp nhiều vai trò | Chỉ tham khảo mô hình; không đồng nghĩa cần cài framework. |
| LangGraph | Agent graph | Điều phối graph, state và checkpoint | Checkpoint graph không tự khôi phục filesystem, CLI process hoặc side effect ngoài graph. |
| Temporal | Durable workflow | Workflow bền vững, event history, retry và worker recovery | Ứng viên cho nhu cầu continuity tương lai; cần hạ tầng và idempotency. |
| LiteLLM / OmniRoute | API gateway / routing | Chuẩn hóa API, routing, fallback và quan sát nhiều provider | Chỉ xem xét khi có nhu cầu API thật; không hợp nhất quota Web, CLI và API. |

Nguồn tham khảo chính thức:
- Paperclip: https://github.com/paperclipai/paperclip
- Armada: https://github.com/jchristn/Armada
- OpenHands SDK: https://github.com/OpenHands/software-agent-sdk · https://docs.openhands.dev/sdk
- MetaGPT: https://github.com/geekan/MetaGPT
- ChatDev: https://github.com/OpenBMB/ChatDev
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview
- Temporal: https://docs.temporal.io/
- LiteLLM: https://docs.litellm.ai/docs/
- OmniRoute: https://github.com/diegosouzapw/omniroute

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

## 6. Lộ trình thử nghiệm

1. **Environment inventory:** kiểm tra hiện trạng máy/IntelliJ/JDK/Git/build tools trước khi cài, tránh trùng lặp.
2. **Agent provenance & compatibility:** xác minh publisher, nguồn plugin, quyền, IntelliJ compatibility, tool permissions và khả năng bắt buộc Gateway-only execution cho Cline/Roo Code; Copilot là fallback.
3. **Gemini Free readiness:** xác minh model ID, auth, quota/rate limit, terms và data policy; chỉ tạo API key sau approval riêng.
4. **Gateway/sandbox readiness:** kiểm tra workspace isolation, CLI/filesystem/GUI mediation, approval, audit, pause/stop/revoke trước L1–L3.
5. **Controlled execution benchmark:** Cline và Roo Code làm cùng task trên synthetic project và worktree riêng; đo chất lượng, thời gian, context, quota, recovery và mức can thiệp của con người.
6. **End-to-end environment task:** sau khi quyền được cấp, agent inspect, lập kế hoạch, cài/cấu hình công cụ trong scope được duyệt (ví dụ JDK 21), chạy build/test, phân tích lỗi và xác minh.
7. **Fallback evaluation:** đánh giá Copilot khi Cline/Roo Code hoặc Gemini Free không đáp ứng; không tự phát sinh chi phí.
8. **Decision gate:** chọn agent chính, fallback và mức quyền dựa trên bằng chứng.

Không giả định công cụ đã cài, có entitlement miễn phí, credential, quyền thực thi hoặc đã vượt PoC chỉ vì xuất hiện trong tài liệu.

## 7. Quy tắc quota, chi phí và dữ liệu

- Ưu tiên free tier/trial hợp lệ và quyền lợi đang có; quota có thể thay đổi, hết hạn hoặc bị rate-limit.
- Phân biệt Chat AI Web, coding CLI/subscription và Provider API; quota giữa các loại không thay thế lẫn nhau.
- Không xoay tài khoản né quota, không né fair-use, không dùng credential không được phép.
- Hết quota thì dừng hoặc chuyển sang provider đã allowlist; không tự bật pay-as-you-go.
- Không đưa private ChatGPT memory, secret, dữ liệu người dùng hoặc repository private vào provider/tool khác khi chưa được Product Owner cho phép.
- Ghi lại model/provider cụ thể, nguồn xác minh, ngày kiểm tra, quota, chi phí, data terms, region và kết quả benchmark trước khi dùng làm dependency.

## 8. Phạm vi và lịch sử

Đây là landscape và shortlist, không phải benchmark hoàn chỉnh, security approval hay quyết định cài đặt. Khi thay đổi baseline hoặc có kết quả PoC, cập nhật trạng thái tại đây và cập nhật snapshot ngắn trong `FACTORY_STATE.md`; không sao chép toàn bộ danh mục provider vào các tài liệu khác.
