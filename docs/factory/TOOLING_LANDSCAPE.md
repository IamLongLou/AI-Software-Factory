# Landscape công cụ/framework cần đánh giá

**Ngày rà soát ban đầu:** 2026-11-30  
**Trạng thái:** Có cả lựa chọn khởi đầu đã được Product Owner chấp thuận và shortlist nghiên cứu. Việc chấp thuận hướng đi không có nghĩa đã cài đặt hoặc PoC thành công.

Trước khi cài đặt hoặc vận hành phải kiểm tra lại phiên bản, license, dependencies, security, phương thức xác thực, quota, Windows/cloud fit và chi phí.

## 1. Coding Agent và Session Workspace — lựa chọn khởi đầu

### IntelliJ IDEA + GitHub Copilot
- Vai trò: coding/execution agent ban đầu trong IDE đang sử dụng.
- Trạng thái: đã chọn hướng khởi đầu; cần kiểm tra plan/quota, quyền, khả năng giới hạn workspace và tuân thủ Execution Gateway.
- Không tự động cấp quyền shell/filesystem vượt Gateway.

### JetBrains Air
- Vai trò: ưu tiên đánh giá làm lớp quản lý agent sessions/worktrees và điều phối coding workflow.
- Trạng thái: hướng PoC được ưu tiên; chưa xác nhận cài đặt, entitlement, tính năng hoặc tương thích Gateway.
- Lưu ý: tích hợp Copilot qua ACP trong Air có thể không có đầy đủ tính năng như Copilot plugin chính thức trong IntelliJ; phải kiểm tra feature parity trước khi chọn workflow.
- Nếu Air không đáp ứng hoặc phát sinh chi phí không được duyệt, dùng IntelliJ Copilot plugin và quản lý session thủ công.

## 2. Control Plane / Agent Management

### Paperclip
- Repo: https://github.com/paperclipai/paperclip
- Khảo sát: quản lý agent, task, mục tiêu, trạng thái, quyền, ngân sách, lịch sử và adapter.
- Tiềm năng: giảm lượng code tự xây cho dashboard và quản lý đội AI.
- Cần xác minh: mô hình tổ chức AI riêng của Paperclip không phải định hướng sản phẩm bắt buộc của Factory. Một số coding adapter có thể chạy full-auto mặc định; phải hạ quyền và thiết lập sandbox/approval trước khi thử. Mức hỗ trợ adapter không đồng đều; kiểm tra từng runtime.
- Vai trò dự kiến: ứng viên Control Plane, chưa chọn.

## 3. Coding Orchestrator / Mission Execution

### Armada
- Repo: https://github.com/jchristn/Armada
- Khảo sát: điều phối coding agent, task/mission song song, Git worktree/branch riêng, pipeline plan/implement/test/review, log, approval và recovery.
- Tiềm năng: phù hợp với nhu cầu tăng tốc coding bằng nhiều runtime mà không tự xây coding agent.
- Cần xác minh: Windows fit, auth Codex/Gemini CLI, tài nguyên, worker kill/recovery, handoff, PR-only, không auto-merge, quyền thực thi và process supervision.
- Vai trò dự kiến: ứng viên Coding Orchestrator ưu tiên PoC, chưa chọn.

## 4. Coding Runtime / Execution SDK

### OpenHands Software Agent SDK
- Repo: https://github.com/OpenHands/software-agent-sdk
- Docs: https://docs.openhands.dev/sdk
- Khảo sát: SDK/API và Agent Server cho agent thao tác code trong workspace local hoặc môi trường tách biệt.
- Cần xác minh: sandbox, hạ tầng, Windows/cloud, provider compatibility và session recovery.
- Vai trò: ứng viên execution runtime; không thay thế toàn bộ Control Plane.

## 5. Multi-Agent Workflow / Agent Graph

- **MetaGPT:** https://github.com/geekan/MetaGPT — tham khảo mô hình vai trò/SOP cho phát triển phần mềm nhiều agent.
- **ChatDev:** https://github.com/OpenBMB/ChatDev — tham khảo quy trình phối hợp nhiều vai trò AI.
- **LangGraph:** https://docs.langchain.com/oss/python/langgraph/overview — ứng viên agent graph/checkpoint. Checkpoint graph không tự khôi phục filesystem, process CLI hoặc side effect bên ngoài.

## 6. Durable Workflow

### Temporal
- Docs: https://docs.temporal.io/
- Khảo sát: workflow bền vững, event history, retry và phục hồi worker.
- Cần xác minh: hạ tầng vận hành, Activity idempotency, side effect và workspace integration. Durable workflow không tự chuyển context nội bộ của một model sang model khác.
- Vai trò: ứng viên Task Continuity; chưa chọn.

## 7. Multi-provider API Gateway

- **LiteLLM:** https://github.com/BerriAI/litellm · https://docs.litellm.ai/docs/routing — ứng viên chuẩn hóa API, routing, load balancing, retry và fallback.
- **OmniRoute:** https://github.com/diegosouzapw/omniroute — ứng viên gateway đa provider để đối chiếu.
- Lưu ý: API gateway không biến ChatGPT/Gemini/DeepSeek Web subscription thành API và không hợp nhất quota web, CLI và API.

## 8. Builder

### Google AI Studio Build
- https://aistudio.google.com/
- Dùng để tạo prototype/scaffold khi tiết kiệm thời gian; không phải Orchestrator/Task Continuity Engine và không bắt buộc với mọi dự án.

## 9. Nguyên tắc lựa chọn: Adopt → Adapt → Build → Own

**Ưu tiên tuyệt đối là tận dụng thứ đã có trước khi tự xây.** Công cụ có sẵn giúp rút ngắn thời gian tạo Factory, tăng tốc công việc sản phẩm và giải phóng thời gian cho nghiên cứu/học hỏi.

- **Adopt:** dùng framework, phần mềm, coding agent hoặc dịch vụ đã trưởng thành và phù hợp.
- **Adapt:** cấu hình, kết nối bằng adapter/plugin/API và tùy biến quy trình; ưu tiên lớp tích hợp mỏng, có thể thay thế.
- **Build:** chỉ tự viết phần còn thiếu hoặc cần kiểm soát riêng sau khi chứng minh giải pháp hiện có không đáp ứng, hoặc chi phí tích hợp/vận hành cao hơn.
- **Own:** từng bước làm chủ dữ liệu, task state, chính sách, định dạng artifact và khả năng thay thế/tự vận hành các thành phần cốt lõi.

Mục tiêu tự chủ dài hạn không có nghĩa phải tự viết lại framework, tự huấn luyện model nền hoặc self-host toàn bộ. Tự chủ là hiểu, kiểm soát và có khả năng thay thế/tự vận hành phần cốt lõi. Không nên xây quá sớm chỉ để có cảm giác độc lập.

## 10. Tiêu chí đánh giá

1. Task Continuity và phục hồi sau process crash.
2. Human approval, pause/stop, không auto-merge/deploy.
3. Tương thích coding CLI và API theo cách xác thực hợp lệ.
4. Workspace/worktree isolation, single-writer, process supervision.
5. Dễ cài/bảo trì trên Windows; có thể chạy cloud.
6. Quota/usage/cost visibility và tuân thủ terms.
7. Learning artifacts: plan, ADR, test evidence, lessons.
8. License, dependencies, security policy, release và hoạt động dự án.
9. Thời gian cài, tài nguyên vận hành, độ đơn giản và khả năng thay thế.

## 11. PoC đề xuất

Dùng repository/workspace mẫu, không tự động sửa dự án chính:
- Kết nối hai coding runtime bằng login/API chính thức.
- Chạy ba task độc lập trong ba worktree.
- Chạy reviewer/tester và giữ PR-only, không auto-merge.
- Kill một worker giữa task, kiểm tra recovery/handoff.
- Ngắt mạng sau khi request có thể đã hoàn tất để kiểm tra side effect trùng.
- Chứng minh worker cũ không thể ghi sau khi worker mới tiếp quản.
- Đo thời gian cài, CPU/RAM, bước vận hành, lỗi và quota thực tế.

Không cài đồng loạt công cụ chồng lấn. Chỉ chốt sau PoC.

## 12. Nguồn chính

- Paperclip: https://github.com/paperclipai/paperclip
- Paperclip adapters: https://github.com/paperclipai/paperclip/blob/master/docs/adapters/overview.md
- Armada: https://github.com/jchristn/Armada
- OpenHands SDK: https://github.com/OpenHands/software-agent-sdk
- MetaGPT: https://github.com/geekan/MetaGPT
- ChatDev: https://github.com/OpenBMB/ChatDev
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview
- Temporal: https://docs.temporal.io/
- LiteLLM: https://docs.litellm.ai/docs/
- OmniRoute: https://github.com/diegosouzapw/omniroute
- Google AI Studio: https://aistudio.google.com/

**Ghi chú:** đây là shortlist ban đầu, không phải benchmark, security review hoặc phê duyệt license đầy đủ. Xác minh nguồn chính thức lại trước khi dùng.


## 12. Baseline công cụ đã được Product Owner chấp thuận (2026-11-30)

| Chức năng | Công cụ baseline | Trạng thái |
|---|---|---|
| Coding agent ban đầu | GitHub Copilot trong IntelliJ | Chọn hướng; cần PoC |
| Quản lý session/worktree | Ưu tiên JetBrains Air | Ưu tiên kiểm tra; không bắt buộc nếu thêm chi phí/thiếu phù hợp |
| Task và trạng thái | GitHub Issues + Projects | Chọn làm nguồn chuẩn |
| Automation/CI/quality gates | GitHub Actions | Chọn; workflow thực tế chưa được tạo/xác minh |
| Builder | Google AI Studio Build | Tùy chọn |
| Research knowledge base | NotebookLM/Gemini Notebook | Bổ trợ; GitHub vẫn là nguồn chuẩn |
| Orchestrator | GitHub + Air + Copilot trước; thin CLI/script nếu cần | Chưa triển khai |
| API billing | Mặc định cấm ngoài phê duyệt | Chính sách đã chấp thuận |

Không tạo task database, CI server, coding agent hoặc multi-agent platform riêng ở giai đoạn đầu.

## 13. Cloud-first AI Provider Pool — ứng viên theo vai trò

Ưu tiên inference cloud, hạn chế model local để bảo vệ CPU/GPU/RAM. Các mục dưới đây là shortlist nghiên cứu, không phải provider đã kết nối hoặc được duyệt billing.

**Tài nguyên đã có/từng thử:** ChatGPT Web/Advisor 01 (tư vấn thủ công, không phải API); YandexGPT/Advisor 02 (vai trò đã duyệt, API/billing/quota chưa xác minh); Gehihi 01/Gemini API (đã từng gọi REST thành công qua PowerShell, cần kiểm tra lại model ID/quota/terms); Google AI Studio Build (builder tùy chọn); Codex CLI profiles 01/02/08 (từng sử dụng, cần xác minh login/quota); GitHub Copilot (coding agent ban đầu đã chọn, cần kiểm tra giới hạn gói).

| Provider/service | Năng lực cần thử | Ghi chú |
|---|---|---|
| DeepSeek API | Reasoning/coding/review | Phân biệt API với Web |
| Groq Cloud | Hosted inference tốc độ cao cho model trong catalog | Provider inference, không phải model |
| Z.ai / GLM Flash | Tác vụ nhanh, coding/reasoning | Xác minh model ID và quota |
| Cloudflare Workers AI | Hosted inference, tác vụ phụ trợ | Kiểm tra neurons quota và giá |
| Cohere Trial | Embedding, reranking, RAG; Command cho text | Trial có thể hết hạn |
| Alibaba Qwen | Coding/reasoning/multilingual | Đánh giá model và endpoint |
| Mistral | General/coding/document tasks | Model và free/trial cần xác minh |
| Cerebras | Hosted inference nhanh | Catalog và rate limit |
| OpenRouter | Unified access/routing thử nghiệm | Kiểm tra từng model/provider và data policy |
| NVIDIA NIM | Hosted inference hoặc deployment theo entitlement | Không mặc định self-host |
| SambaNova | Hosted inference | Xác minh trial/quota |
| Hugging Face Inference | Model discovery/hosted inference | Endpoint, cold start, privacy, cost |
| SiliconFlow | Multi-model inference | Region, quota, billing |
| Ollama Cloud | Hosted model access | Không nhầm với Ollama local |

Gợi ý role mapping là giả thuyết: Gemini/DeepSeek/ChatGPT cho research/planning; model code-capable qua coding runtime cho development; provider độc lập cho review; Groq/Cerebras/GLM Flash cho tác vụ nhanh; Cohere cho retrieval/rerank; Cloudflare cho inference phụ trợ. Mọi mapping phải qua benchmark.

## 14. Knowledge tools
NotebookLM đã được đổi tên thành Gemini Notebook trong năm 2026. Có thể dùng làm research notebook để tập hợp nguồn, hỏi đáp theo tài liệu và tạo research notes. Không thay GitHub làm source of truth; quyết định, ADR, test evidence và tài liệu chính thức phải được review rồi commit vào repository. Không đưa private ChatGPT memory hoặc secret vào notebook/agent khác nếu chưa được phép.

## 15. Orchestrator decision ladder
- **Level 0:** GitHub Issues/Projects + Air + Copilot + PR review; orchestration thủ công. Đây là điểm bắt đầu.
- **Level 1:** Issue templates, labels, project fields, AGENTS.md, GitHub Actions và YAML/Markdown registry.
- **Level 2:** thin PowerShell/Node.js CLI chỉ khi handoff, provider routing, quota, worktree, state/recovery hoặc reporting gây ma sát lặp lại có thể đo.
- **Level 3:** chỉ sau PoC mới xem xét Paperclip, Armada, OpenHands SDK, LangGraph, Temporal hoặc gateway framework.

Không cài Paperclip/Armada/LangGraph/Temporal ngay. Không xây vì dự đoán nhu cầu tương lai; cần pain point tái hiện, đánh giá giải pháp có sẵn và chi phí vòng đời.

## 16. Air/Copilot và MEM-007
Air/Copilot được chọn làm hướng thực thi ban đầu nhưng agent local có thể đọc/sửa workspace và chạy lệnh. MEM-007 yêu cầu mọi thao tác local đi qua Execution Gateway:
- Không coi Git worktree là sandbox bảo mật OS.
- Copilot-in-Air qua ACP không có feature parity với full Copilot plugin: advanced agent customization/debug và Local Sandbox không có trong tích hợp Air theo bảng so sánh tháng 11/2026. PoC phải so sánh lợi ích quản lý session với các khả năng này.
- Cloud runs có entitlement riêng, không mặc định miễn phí; không bật hoặc mua nếu chưa duyệt.
- Không cấp agent đường shell/filesystem/Git/package manager/GUI riêng vượt Gateway.
- Trước khi Gateway tương thích được triển khai và kiểm thử, chỉ PoC plan/read-only hoặc workspace thử nghiệm giới hạn, có giám sát.
- Cloud Run không mặc định miễn phí; chi phí phải được duyệt.


## 13. Lộ trình áp dụng đã được chọn

- **Level 0:** GitHub Issues/Projects/PR + IntelliJ Copilot; ưu tiên thử Air cho session/worktree; orchestration thủ công.
- **Level 1:** templates, labels, Project fields, AGENTS.md, Actions và registry Markdown/YAML.
- **Level 2:** script/CLI mỏng chỉ khi có bottleneck lặp lại, đo được.
- **Level 3:** chỉ PoC Paperclip, Armada, OpenHands, LangGraph, Temporal hoặc công cụ khác khi Level 0–2 không đáp ứng.

Không cài các công cụ Level 3 trong giai đoạn hiện tại. Đây là shortlist tham khảo, không phải quyết định triển khai.
