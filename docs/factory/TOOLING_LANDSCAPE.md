# Landscape công cụ và nhà cung cấp — AI Software Factory

**Mục đích:** Nơi ghi trạng thái lựa chọn, sử dụng, kiểm chứng và shortlist công cụ/provider của Factory. Tài liệu này trả lời: công cụ nào đã chọn, đã dùng, cần PoC hay chỉ là ứng viên nghiên cứu.

**Cập nhật:** 2026-11-30  
**Trạng thái chung:** Baseline Level 0–1 đã được chọn; chưa có Orchestrator riêng, chưa có Gateway kỹ thuật và chưa có PoC Air/Copilot hoàn tất.

**Phân định nguồn chuẩn:**
- [VISION_AND_DIRECTION.md](VISION_AND_DIRECTION.md) sở hữu ý đồ và mục tiêu.
- [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md) sở hữu kiến trúc tổ chức, vai trò và logical modules.
- [FACTORY_STATE.md](../../FACTORY_STATE.md) sở hữu snapshot trạng thái hiện tại của Factory.
- File này sở hữu danh mục công cụ/provider, trạng thái kiểm chứng, điều kiện lựa chọn và nguồn tham khảo.

## 1. Baseline công cụ được chọn

| Lĩnh vực | Công cụ / phương án | Trạng thái thực tế và giới hạn |
|---|---|---|
| Coding agent | GitHub Copilot trong IntelliJ IDEA | Đã chọn hướng khởi đầu; chưa xác minh đầy đủ plan, quota, quyền và PoC. Không được bypass MEM-007. |
| Session/worktree | JetBrains Air | Ưu tiên đánh giá; chưa xác nhận đã cài, entitlement, chi phí hoặc tương thích Gateway. Không bắt buộc phải dùng nếu không phù hợp. |
| Task/portfolio | GitHub Issues + Projects + Pull Requests | Đã chọn làm nguồn chuẩn; cần cấu hình templates, labels, fields và workflow. Không tạo task database riêng lúc này. |
| Automation/quality | GitHub Actions | Đã chọn làm lớp automation và quality gates; workflow cụ thể chưa được xác minh. Không tự bật workflow có side effect hoặc API billing. |
| Builder | Google AI Studio Build | Công cụ tùy chọn cho scaffold/prototype; không phải coding control plane hoặc Orchestrator. |
| Research/knowledge | NotebookLM / Gemini Notebook | Hỗ trợ nghiên cứu có nguồn; không thay GitHub làm nguồn chuẩn cho quyết định, source, task và evidence. Không đưa private memory hoặc secret vào đây khi chưa được phép. |

### 1.1 Điều kiện bảo mật khi thử Copilot và Air

- MEM-007 yêu cầu Workspace isolation, Gateway-only execution và Restricted GUI. Chọn Copilot/Air không tạo ngoại lệ.
- Agent local có thể đọc/sửa workspace hoặc chạy command; Git worktree chỉ cô lập thay đổi Git, không phải sandbox bảo mật hệ điều hành.
- Cho tới khi Execution Gateway tương thích được triển khai và kiểm thử, PoC chỉ giới hạn ở plan/read-only hoặc workspace thử nghiệm/disposable không chứa dữ liệu quan trọng, có giới hạn tool và người giám sát. Không chạy agent tự trị trên project thật.
- Tích hợp Copilot qua ACP trong Air không mặc định có feature parity với Copilot plugin đầy đủ trong IntelliJ. Phải kiểm tra khả năng agent customization/debug, sandbox, approval mode và session resume trước khi chọn.
- Cloud Runs, Teams entitlement và các tính năng trả phí phải được xác minh riêng. Không mua hoặc bật billing khi chưa có phê duyệt.
- Nếu Air không tạo đủ giá trị, dùng IntelliJ Copilot plugin và quản lý phiên thủ công.

## 2. Tài nguyên AI đã có hoặc từng thử

| Tài nguyên | Vai trò dự kiến | Trạng thái cần hiểu đúng |
|---|---|---|
| ChatGPT Web / Advisor 01 | Cố vấn chính: phân tích, thiết kế, nghiên cứu và tổng hợp | Đã sử dụng thủ công; không phải API endpoint. |
| YandexGPT / Advisor 02 | Blind independent review rồi debate/counter-review | Vai trò đã được chấp thuận ở cấp thiết kế; account, model, API, billing, quota và workflow chưa xác minh. |
| Gemini API / Gehihi 01 | Thử nghiệm API cho research/planning | Đã từng gọi REST thành công qua PowerShell; phải xác minh lại model ID, key storage, quota, terms và data policy trước khi phụ thuộc. |
| Codex CLI profiles 01/02/08 | Coding/review trong các phiên trước | Đã từng sử dụng; phải xác minh lại auth, quota và runtime. |
| Google AI Studio Build | Scaffold/prototype | Đã sử dụng; là builder tùy chọn. |
| GitHub Copilot | Coding agent trong IntelliJ | Đã chọn hướng khởi đầu; cần xác minh plan/quota và quyền thực thi. |

Không tạo credential mới, không xoay tài khoản né quota, không bật pay-as-you-go và không giả định gói miễn phí là vô hạn.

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

Các lựa chọn dưới đây **không nằm trong baseline hiện tại**. Không cài đồng loạt và không đưa vào PoC Level 0–1. Chỉ đánh giá sau khi có bottleneck đo được mà công cụ hiện tại không xử lý tốt.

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

1. **Level 0:** GitHub Issues/Projects/PR + IntelliJ/Copilot; điều phối thủ công. PoC ban đầu chỉ plan/read-only hoặc workspace thử nghiệm theo MEM-007.
2. **Level 1:** cấu hình Issue templates, labels, Project fields, `AGENTS.md`, GitHub Actions quality gates và registry Markdown/YAML.
3. **Level 2:** chỉ viết thin PowerShell/Node.js script hoặc CLI khi có bottleneck lặp lại, đo được; không xây task database hay agent runtime riêng.
4. **Level 3:** sau PoC và khi có nhu cầu cụ thể mới đánh giá control plane, coding orchestrator, execution SDK, durable workflow hoặc API gateway.

Không giả định một công cụ đã được cài, có entitlement miễn phí, có credential, được phép thực thi hoặc đã vượt qua PoC chỉ vì nó xuất hiện trong tài liệu này.

## 7. Quy tắc quota, chi phí và dữ liệu

- Ưu tiên free tier/trial hợp lệ và quyền lợi đang có; quota có thể thay đổi, hết hạn hoặc bị rate-limit.
- Phân biệt Chat AI Web, coding CLI/subscription và Provider API; quota giữa các loại không thay thế lẫn nhau.
- Không xoay tài khoản né quota, không né fair-use, không dùng credential không được phép.
- Hết quota thì dừng hoặc chuyển sang provider đã allowlist; không tự bật pay-as-you-go.
- Không đưa private ChatGPT memory, secret, dữ liệu người dùng hoặc repository private vào provider/tool khác khi chưa được Product Owner cho phép.
- Ghi lại model/provider cụ thể, nguồn xác minh, ngày kiểm tra, quota, chi phí, data terms, region và kết quả benchmark trước khi dùng làm dependency.

## 8. Phạm vi và lịch sử

Đây là landscape và shortlist, không phải benchmark hoàn chỉnh, security approval hay quyết định cài đặt. Khi thay đổi baseline hoặc có kết quả PoC, cập nhật trạng thái tại đây và cập nhật snapshot ngắn trong `FACTORY_STATE.md`; không sao chép toàn bộ danh mục provider vào các tài liệu khác.
