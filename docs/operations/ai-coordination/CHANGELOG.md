## 2026-12-02 — Nghiên cứu tự động hóa Tầng 1 và Universal Connector Tầng 2

- Thêm hồ sơ Tầng 1 về NotebookLM automation: API/MCP hiện có 7 công cụ quản lý notebook/source, chưa có hỏi đáp/đọc câu trả lời; browser PoC và PO gate là phần còn mở.
- Thêm nghiên cứu Tầng 2 về Universal AI Connector: Browser/Web, ACP Agent, IDE-native, Provider API và MCP; phân biệt ACP/MCP, session, capability và execution boundary.
- Đối chiếu Multi-AI Chat Desktop: có workflow/host/bridge/adapter để reuse; Host API là internal interface, provider lineup còn khác council Factory.
- Ghi Junie Lite/IntelliJ là PoC endpoint, không phải dependency; phiên ACP riêng không được coi là chat session đang mở.
- Giữ manual-first và mọi baseline hiện hành; các connector/automation là OPEN/PROPOSED, toàn bộ PoC NOT_RUN.
- Chỉ thay đổi tài liệu/điều hướng; không đổi source code, credential, billing, runtime, permission hoặc execution policy.

## 2026-12-01 — Chuẩn hóa tên sản phẩm NotebookLM

- Dùng tên **NotebookLM** nhất quán trong tài liệu hiện hành, prompt spec, kiến trúc, runbook, hướng dẫn và quyết định; không dùng viết tắt trong nội dung mới.
- Giữ nguyên các mục changelog lịch sử để bảo toàn nhật ký; không thay đổi quy trình hai prompt, nội dung P1/P2, vai trò hay ranh giới giữa NotebookLM và Gemini Web Summarizer.

## 2026-12-01 — Biên tập Markdown theo Triết lý Tinh-gọn-mạnh

- Kiểm kê 70 file Markdown; áp dụng BLUF, phân tầng thông tin, cắt filler/lặp/danh từ hóa, câu chủ động và bố cục dễ quét cho tài liệu hướng dẫn, kiến trúc, vận hành, governance, research, README và template.
- Tinh gọn các nguồn chuẩn: AI_CONTEXT, Factory State, Vision, Operating Model, Factory Architecture, Tier 1–2/Tier 2/Tier 5, AI Workflow, handoff, two-prompt specs, YandexGPT design, Tooling Landscape và tài liệu Telegram.
- Chuẩn hóa **Triết lý Tinh-gọn-mạnh** trong AI_CONTEXT: ít chữ, mật độ thông tin cao, không mất decision, constraint, số liệu, ID, URL, risk, dissent hoặc evidence.
- Sửa File Map và Session State; Note-thao-luan giữ nguyên raw AI answers/SRC/transcript. Không rút gọn changelog, ADR, approved decisions, QA corrections, test reports hoặc bridge records; chỉ cập nhật chỉ mục/ghi nhận khi cần.
- Các thay đổi nằm trên branch `docs/concise-markdown`, chờ Product Owner review qua PR; chưa merge vào `main`.
- Chỉ biên tập Markdown; không thay source code, runtime, credential, billing hoặc hạ tầng.

## 2026-12-01 — Chuẩn hóa tiếp nhận Prompt 2 và SRC theo nhiều phần

- Giữ nguyên Prompt 1 — NotebookLM SRC Discovery hiện có; không thay đổi nội dung hoặc cấu trúc Prompt 1.
- Giữ đúng mô hình hai prompt. Prompt 2 vẫn kết thúc phần chỉ dẫn bằng câu “Và đây là nghiên cứu của NotebookLM:”.
- Cho phép gửi Prompt 2 và kết quả SRC Discovery bằng nhiều tin nhắn có đánh số; SRC được gửi riêng sau Prompt 2, không bắt buộc dán trong cùng tin nhắn.
- Quy định AI chỉ xác nhận tiếp nhận từng phần; chỉ nghiên cứu sau tín hiệu “ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU” của PO.
- Ghi nhận heuristic 5.000–8.000 ký tự/tin nhắn là mức khởi đầu thận trọng, không phải giới hạn kỹ thuật Atlas/Extension đã xác minh; ngưỡng 3.200 ký tự chỉ áp dụng NotebookLM.
- Tạo Prompt 2 mới cho nghiên cứu tái thiết kế Tầng 3; loại câu trả lời participant từ phiên gửi lỗi trước khỏi dữ liệu lập trường độc lập.
- Đồng bộ đặc tả, runbook, hướng dẫn, AI_CONTEXT, README, Note-thao-luan và file-map.

## 2026-12-01 — Chuẩn hóa câu kết Prompt 2 cho AI Advisory Council

- Quy định mọi AI khi tạo Prompt 2 phải giữ nguyên câu **“Và đây là nghiên cứu của NotebookLM:”** làm dòng cuối của phần chỉ dẫn.
- Product Owner dán nguyên văn toàn bộ kết quả SRC Discovery ngay bên dưới câu này; không thay bằng placeholder, diễn đạt lại hoặc thêm chỉ dẫn prompt sau câu kết.
- Đồng bộ quy tắc trong AI_CONTEXT, đặc tả Tầng 1–2, hướng dẫn sử dụng, runbook, README và mẫu Note-thao-luan để các AI khác tạo prompt sau này tuân thủ thống nhất.

## 2026-12-01 — Đặc tả luồng nghiên cứu thủ công NotebookLM + AI Advisory Council

- Bổ sung đặc tả Tầng 1–2: một yêu cầu nghiên cứu tạo hai đầu ra riêng (NotebookLM Research Prompt và AI Advisory Council Brief), Product Owner tự chuyển nội dung giữa hai khu vực và có thể chạy hai luồng song song.
- Làm rõ NotebookLM và AI Conversation chưa tích hợp trực tiếp; việc chuyển prompt, SRC, transcript và finding vẫn do Product Owner sao chép/dán hoặc tải tài liệu.
- Bổ sung vòng đối chiếu transcript Ban tham mưu với SRC trong NotebookLM; phân biệt transcript cần kiểm định với bằng chứng SRC; finding chưa ổn được chuyển có mục tiêu trở lại Council.
- Bổ sung hướng dẫn sử dụng bằng tiếng Việt, prompt theo từng đề tài; không yêu cầu Master Prompt hay automation.
- Cập nhật kiến trúc tổng thể, mô hình vận hành, trang điều hướng AI Coordination, Documentation Index và File Map.
- Chỉ thay đổi tài liệu. Không triển khai tích hợp, API, extension, script, agent hoặc automation; không thay đổi source code sản phẩm.

## 2026-12-01 — Đính chính luồng Tầng 1–2: chỉ 2 prompt, NotebookLM chỉ tìm SRC

- Chuẩn hóa luồng đúng theo yêu cầu PO: chatbot tạo đúng 2 prompt — Prompt 1 cho NotebookLM SRC Discovery và Prompt 2 cho AI Advisory Council.
- NotebookLM chỉ tìm/đề xuất nguồn SRC; PO kiểm tra kết quả rồi dán kết quả SRC vào Prompt 2 để đưa sang AI Conversation.
- Loại bỏ bước NotebookLM Research lần hai, Research Command riêng và Council Handoff. Các AI trong AI Conversation chịu trách nhiệm kiểm tra nguồn, nghiên cứu, phân tích và tranh biện.
- Cập nhật hướng dẫn sử dụng, runbook, đặc tả Tầng 1–2, AI_CONTEXT và file-map để không còn chỉ dẫn mâu thuẫn.

# Nhật ký thay đổi điều phối AI

## 2026-11-29
- Khởi tạo bộ tài liệu điều phối AI trên branch `chore/ai-coordination-system`.
- Bổ sung quy trình vai trò, phân công, đánh giá độc lập, kiểm thử, bàn giao và Git workflow.
- Xác định GitHub là nguồn dữ liệu chuẩn cho tài liệu, mã nguồn, quyết định và trạng thái vận hành đã được ghi nhận.
- Khởi tạo Task Board phản ánh Technical Spike đang chờ Product Owner phê duyệt.
- Tạo Draft Pull Request #1 để người dùng xem xét; chưa merge tại thời điểm ghi nhận.
- Không thay đổi mã nguồn ứng dụng; không thực hiện build hoặc runtime test.

## 2026-11-30
- Bổ sung ranh giới Factory monorepo: quy định dùng chung ở root, project nằm dưới `projects/<project-id>/`.
- Xác định Telegram Auto Backup tại `projects/telegram-auto-backup/`.
- Hoàn tất chuyển tài liệu và ranh giới project trong PR #4.
- PR #4 đã merge vào `main`, merge commit `4353e18fd59646e8c43b4d0796c4382c94582601`.
- Repository AI Software Factory được người dùng cho phép để Public; chỉ công bố tài liệu kỹ thuật, trạng thái, kết quả và thông tin đã được duyệt; loại bỏ credential và dữ liệu cá nhân.
- PR #9 đã merge vào `main`, bổ sung thiết kế YandexGPT làm Cố vấn AI số 2: đánh giá độc lập, tranh biện, kích hoạt thủ công/tự động, tích hợp GitHub và các ranh giới bảo mật. Merge commit: `02079e585cf3b33715227c65cb05c96371f92928`.
- Đồng bộ `memory/SESSION_STATE.md` để ghi nhận MEM-009, trạng thái chưa triển khai của YandexGPT và các bước tiếp theo cần xác minh trước khi tích hợp.


- Làm rõ Factory là workbench phát triển phần mềm Human-led Multi-Agent, không phải hệ thống AI tự trị.
- Bổ sung mục tiêu kép Product Output + Learning Output; học hỏi là ưu tiên tối thượng.
- Ghi nhận Reuse-first, phân biệt Chat AI Web/CLI subscription/Provider API và builder AI Studio tùy chọn.
- Đặt Task Continuity làm tiêu chí kiến trúc ưu tiên; Orchestrator/workflow engine chưa được chọn.
- Bổ sung shortlist nghiên cứu Paperclip, Armada, OpenHands, MetaGPT, ChatDev, LangGraph, Temporal, LiteLLM và OmniRoute.


## 2026-11-30 — Đồng bộ baseline tài liệu theo mô hình hiện tại
- Rà soát tài liệu để thống nhất Human-led Multi-Agent Workbench, Learning-first và Adopt → Adapt → Build → Own.
- Làm rõ Google AI Studio Build là tùy chọn; Orchestrator chưa được chọn/triển khai và PowerShell không mặc định là nền tảng cuối cùng.
- Làm rõ controlled parallelism: task độc lập có thể dùng worktree riêng; một workspace/branch chỉ có một writer.
- Giữ MEM-004/MEM-005 như lịch sử quyết định, đồng thời ghi rõ hiệu lực hiện tại đã được MEM-010 làm rõ.
- Chuẩn hóa quy trình brief/handoff theo hướng tool-agnostic; Advisor 02 vẫn ở trạng thái thiết kế, chưa kết nối.
- Không cài công cụ, tạo credential, bật workflow, phát sinh chi phí hoặc thay đổi code sản phẩm trong đợt tài liệu này.


## 2026-11-30 — Orchestrator và công cụ baseline
- Ghi nhận MEM-011: Copilot trong IntelliJ là coding agent ban đầu; ưu tiên JetBrains Air để quản lý session; GitHub Issues/Projects làm task source of truth; GitHub Actions làm automation/quality gates; Orchestrator khởi đầu mỏng; không API billing ngoài phê duyệt.
- Thêm blueprint Orchestrator và phòng ban chức năng theo mô hình Functional Departments + Project Squads.
- Bổ sung cloud-first Provider Pool, phân biệt provider/model/runtime/agent role; ghi rõ Gehihi 01 từng thử Gemini API thành công và các provider khác chỉ là ứng viên nghiên cứu.
- Bổ sung NotebookLM/Gemini Notebook như công cụ nghiên cứu nguồn; GitHub vẫn là nguồn chuẩn.
- Làm rõ Level 0 GitHub + Air + Copilot; Level 1 configuration; Level 2 thin CLI/script khi có bottleneck đo được; Level 3 framework chỉ sau PoC.
- Giữ nguyên MEM-007 Gateway-only; chưa cho phép Copilot/Air bypass Gateway. Chưa cài công cụ, tạo credential, bật billing/workflow hoặc thay đổi Windows.


## 2026-11-30 — Chuẩn hóa mục đích và chức năng tài liệu

- Kiểm kê 56 file Markdown hiện có và tạo `FILE_MAP.md` để mô tả trách nhiệm, phạm vi, thời điểm cập nhật và nguồn chuẩn của từng tài liệu.
- Bổ sung hướng dẫn comment trong source code: giải thích intent, invariant, trade-off, side effect và ranh giới an toàn; tránh comment lặp lại cú pháp.
- Cập nhật README cấp Factory, AI_CONTEXT, ai-coordination README/workflow, handoff README, memory README và project README để dẫn người đọc tới đúng nguồn tài liệu.
- Đồng bộ `memory/SESSION_STATE.md` với baseline Level 0–1; giữ `FACTORY_STATE.md` là nguồn trạng thái toàn Factory.
- Không thay đổi source code sản phẩm, không cài công cụ, không tạo credential, không bật billing/workflow và không thực hiện runtime test.


### Mở rộng bản đồ file và làm rõ source comments
- Mở rộng `FILE_MAP.md` từ 56 Markdown ban đầu thành bản đồ 76 file được kiểm kê: 57 Markdown và 19 file hỗ trợ khác (source, config, manifest, sơ đồ).
- Làm rõ Java package-info, React scaffold entry points, CSS và Vite config bằng comment mô tả trách nhiệm, ranh giới và điều chưa được triển khai.
- Làm rõ `.env.example` là placeholder chỉ dành cho Google AI Studio scaffold; không phải cấu hình của desktop production và không chứa credential thật.
- Không thay đổi hành vi runtime; không chạy build/test trong lần cập nhật comment này.

## 2026-11-30 — Kiểm tra tính nhất quán và tinh gọn tài liệu

- Hoàn thiện `FILE_MAP.md` để tự mô tả vai trò của chính nó; đối chiếu cây Git và xác nhận đủ 57/57 file Markdown trong tổng số 76 file (19 file hỗ trợ khác).
- Chuẩn hóa `TOOLING_LANDSCAPE.md` thành nguồn chuẩn duy nhất cho danh mục công cụ/provider, trạng thái kiểm chứng, ứng viên nghiên cứu, điều kiện PoC và quota/chi phí; loại bỏ các phần provider/framework/lộ trình bị lặp.
- Rút `FACTORY_STATE.md` về snapshot provider ngắn gọn và liên kết tới Tooling Landscape; không duy trì shortlist provider ở nhiều tài liệu.
- Rút `SESSION_STATE.md` về điểm bàn giao/resume; trạng thái Factory và quyết định tiếp tục lấy từ các nguồn chuẩn tương ứng.
- Điều chỉnh `ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md` để tập trung vào kiến trúc, phòng ban, vai trò và logical modules; chi tiết công cụ/provider tham chiếu Tooling Landscape.
- Điều chỉnh thiết kế YandexGPT: không mặc định PowerShell Orchestrator; chỉ đánh giá lớp orchestration khi nhu cầu Level 2–3 được chứng minh.
- Kiểm tra liên kết Markdown tương đối ở 17 tài liệu Markdown thay đổi; không phát hiện liên kết nội bộ hỏng.
- Không thay đổi logic ứng dụng, không cài công cụ, không tạo credential, không bật billing/workflow và không chạy build/runtime test.


## 2026-11-30 — Kiến trúc bốn tầng và Tầng 3 Controlled Execution

- Bổ sung `docs/factory/FACTORY_ARCHITECTURE.md` làm tài liệu kiến trúc tổng thể chuẩn: bốn tầng và Orchestrator chạy ngang.
- Ghi nhận MEM-012: Tầng 3 chuyển sang IntelliJ IDEA + Cline + Roo Code + Gemini Free, GitHub Copilot dự phòng; JetBrains Air không còn bắt buộc.
- Làm rõ mục tiêu coding agents trực tiếp inspect/setup/code/run/build/test/debug và sửa lỗi dưới sự giám sát, quản lý và approval của Product Owner.
- Bổ sung mô hình quyền L0 Inspect, L1 Workspace, L2 Execute, L3 System; cài đặt hệ thống (ví dụ JDK 21) thuộc L3 và cần approval theo phạm vi.
- Giữ nguyên MEM-007: thao tác local phải qua Execution Gateway, workspace isolation và Restricted GUI. Gateway chưa triển khai; chưa mở quyền L1–L3.
- Đồng bộ FACTORY_STATE, TOOLING_LANDSCAPE, OPERATING_MODEL, blueprint Orchestrator, README và FILE_MAP; giữ MEM-011 là lịch sử.
- Không cài công cụ, tạo API key, bật billing, triển khai Gateway/Orchestrator, thay đổi Windows, bắt đầu Telegram Technical Spike hoặc thay đổi application code.


## 2026-11-30 — Đối chiếu Factory với ChatGPT Private Context mới nhất

- Dùng repository Private `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT` làm nguồn đối chiếu định hướng; transcript liên quan hiện gồm các mốc (05)–(20).
- Đồng bộ các tài liệu nền để nhất quán với MEM-012: Tầng 3 PoC là IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot là fallback; JetBrains Air không còn là baseline bắt buộc.
- Phân biệt hai capability trước đây dễ bị nhập làm một: AI Advisor 02 dạng Web chat peer (yêu cầu shared Project Context + Live Discussion + Work State, concurrent interaction và GitHub integration; provider selection còn mở) và YandexGPT Independent API Reviewer theo MEM-009 (blind review/debate qua GitHub; chưa tích hợp).
- Làm rõ năng lực Local Environment & System Operations trong blueprint: inventory môi trường, setup SDK/IDE, chẩn đoán lỗi, build/test và system changes theo L0–L3; Gateway-only, least privilege, approval và không tắt công cụ bảo vệ.
- Ghi nhận LangGraph là ứng viên nghiên cứu Orchestrator Level 3 theo hội thoại (20), chưa được chọn/cài; GitHub vẫn là nguồn chuẩn cho code, task và quyết định đã duyệt.
- Làm rõ ranh giới dữ liệu: transcript gốc nằm trong repository Private; Factory Public chỉ nhận context/decision đã làm sạch và được Product Owner cho phép.
- Đây là đồng bộ tài liệu/định nghĩa vai trò. Không cài công cụ, không tạo API key/secret, không bật billing, không triển khai Gateway/Orchestrator, không thay đổi Windows hoặc application code.


## 2026-11-30 — Hoàn thiện phương pháp Discover/Evaluate công nghệ có sẵn

- Đối chiếu lại phiên (20): bổ sung yêu cầu khảo sát công nghệ có sẵn trước khi tự thiết kế hoặc tự xây, thay vì chỉ đưa framework vào shortlist sau khi đã phát sinh bottleneck.
- Mở rộng shortlist Orchestrator/Multi-agent/Automation gồm LangGraph, Temporal, Microsoft AutoGen, CrewAI, n8n và OpenHands; phân biệt rõ workflow orchestration, durable workflow, multi-agent coordination, automation và coding-agent runtime.
- Làm rõ LangGraph là ứng viên ưu tiên nghiên cứu, không phải quyết định cài đặt; GitHub, Private Memory repository và Execution Gateway giữ các trách nhiệm độc lập.
- Cập nhật kiến trúc Level 3 theo quy trình Discover → Evaluate → Adopt/Adapt → Build → Own; không cài đồng loạt và không thay đổi baseline/triển khai thực tế.


## 2026-11-30 — Chốt thiết kế Tầng 1 AI Conversation (Web-tab first)

- Chuyển Tầng 1 từ mô tả Advisor Council thành AI Conversation room điều phối các tab Web AI do người dùng tự mở/đăng nhập/bind.
- Chốt provider pool khởi đầu: ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Một tab được bind và còn khả dụng tương ứng một participant Web active; số participant phụ thuộc số tab, không phải một giới hạn cố định 3/5.
- Làm rõ mở nhiều tab không nhân quota; quota/rate limit thuộc account/provider. Tab unavailable không làm mất lịch sử room và không được dùng tab để né giới hạn.
- Chốt các mode Direct/Broadcast/Sequential/Mention/Roundtable/Debate/Synthesis; AI Debate là mode bên trong AI Conversation.
- API được chuyển thành channel bổ sung tùy chọn, không phải mặc định Tầng 1. Web-tab first là phương án mặc định; human-mediated handoff là fallback khi automation không được phép hoặc không ổn định.
- Bổ sung thiết kế tab binding, context ba lớp, event log, status, queue/concurrency, approval và giới hạn quyền trình duyệt.
- Bổ sung MEM-013; cập nhật kiến trúc, charter, operating model, tooling landscape, vision, blueprint phòng ban, AI_CONTEXT, FACTORY_STATE, FILE_MAP, AI_WORKFLOW và README.
- Chỉ cập nhật tài liệu. Không cài extension/framework, không kết nối tài khoản/API, không tạo credential, không bật billing, không triển khai Gateway hoặc thay đổi Windows.


## 2026-11-30 — Điều chỉnh ranh giới Orchestrator: Human-led Tầng 1–3, Orchestrated Tầng 4

- Ghi nhận MEM-014: Product Owner trực tiếp quản lý Tầng 1 (Ban tham mưu AI), Tầng 2 (Builder) và Tầng 3 (Local Engineering).
- Chuyển Orchestrator từ cách mô tả cross-layer sang bộ điều phối của riêng Tầng 4.
- Xác định Tầng 4 là Orchestrated Product Factory: tiếp nhận Product Handover Package từ Tầng 3, kiểm tra DoR, gọi các agent/phòng ban chức năng và điều phối Project Squad để hoàn thiện sản phẩm.
- Làm rõ GitHub Issues/Projects/Git/PR/Actions là nền tảng system-of-record, task management, source control, automation và quality evidence; không đồng nhất GitHub với Orchestrator.
- Bổ sung cổng bàn giao và danh mục Product Handover Package; giữ Product Owner là người duyệt thay đổi scope/kiến trúc trọng yếu, quyền nhạy cảm, chi phí, merge/release/deploy.
- Đồng bộ FACTORY_ARCHITECTURE, OPERATING_MODEL, ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS, FACTORY_STATE và AI_CONTEXT.
- Chỉ cập nhật tài liệu/định hướng. Không triển khai Orchestrator, agent/phòng ban, Gateway, workflow tự động, credential, billing hoặc thay đổi source code sản phẩm.


## 2026-11-30 — Làm rõ luồng vận hành năm tầng theo Product Owner

- Thay mô hình bốn tầng trước đó bằng thứ tự năm tầng: (1) ChatGPT Web khởi tạo ý tưởng và gợi ý nguồn SRC, người dùng tải/chọn nguồn rồi NotebookLM nghiên cứu; (2) AI Conversation điều hành Ban tham mưu, Product Owner duyệt, NotebookLM đối chiếu, nếu ổn ChatGPT ghi approved brief/decision lên GitHub; (3) Google AI Studio Build tạo nền móng/prototype/source khi cần; (4) Local AI Engineering với IntelliJ IDEA ưu tiên, Cline, Roo Code, Gemini Free ưu tiên và Copilot dự phòng, dưới giám sát/cấp quyền của Product Owner; (5) Orchestrated Product Factory đang thiết kế.
- Làm rõ NotebookLM và GitHub là dịch vụ/nền tảng hỗ trợ xuyên suốt, không phải tầng đánh số.
- Chuyển Orchestrator + Functional Departments + Project Squads từ Tầng 4 cũ thành blueprint Tầng 5; Tầng 4 hiện tại là Local AI Engineering.
- Bổ sung MEM-015; cập nhật kiến trúc tổng thể, operating model, trạng thái Factory và AI_CONTEXT.
- Giữ MEM-007: Workspace Isolation, Gateway-only Execution, Restricted GUI. Gateway chưa triển khai; không cấp quyền local execution mặc định, không tắt antivirus/Defender/Firewall, không tự nâng quyền hoặc xóa/sửa file ngoài scope.
- Chỉ cập nhật tài liệu/định hướng. Không cài công cụ, tạo credential/API key, bật billing, triển khai Gateway/Orchestrator/workflow, thay đổi Windows hoặc source code sản phẩm.



## 2026-11-30 — Làm rõ Tầng 4 chỉ chuẩn bị nền tảng và chốt Paperclip + LangGraph cho Tầng 5

- Làm rõ Tầng 4 — Local AI Engineering / Factory Platform Enablement — chỉ kiểm kê, cài đặt, cấu hình, bảo mật và kiểm chứng môi trường/công cụ/hạ tầng cần thiết để Tầng 5 hoạt động; không phát triển tính năng, sửa bug hoặc hoàn thiện sản phẩm.
- Thay bàn giao Product Handover Package từ Tầng 4 bằng Factory Operational Readiness Package / Operational Readiness Handover. Product Intake đi vào Tầng 5 từ approved brief/decisions ở Tầng 2/GitHub và Builder Artifact tùy chọn ở Tầng 3.
- Ghi nhận MEM-016: Paperclip được chọn làm AI Organization Control Plane; LangGraph được chọn làm Workflow & Agent Orchestration. Integration Bridge, Agent Runtime, Provider/Model, Gateway/sandbox và task mapping phải được thiết kế/PoC riêng.
- Tạo tài liệu chuyên sâu Tầng 5: TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md; cập nhật FACTORY_ARCHITECTURE, OPERATING_MODEL, ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS, TOOLING_LANDSCAPE, CHARTER, VISION_AND_DIRECTION, AI_CONTEXT, FACTORY_STATE, README và FILE_MAP.
- Làm rõ SDLC workflow vẫn chưa được chọn và phải được Product Owner phê duyệt riêng. Không giả định Paperclip có LangGraph adapter native; không giả định cài đặt/tích hợp đã hoàn tất.
- Chỉ cập nhật kiến trúc, quyết định và tài liệu. Không cài công cụ, tạo credential/API key, bật billing, triển khai Bridge/Gateway/Agent, thay đổi Windows hoặc source code sản phẩm.



## 2026-11-30 — Hoàn thiện khung kiến trúc Tầng 5: AI Agent Organization & SDLC Execution

- Ghi nhận MEM-017: kiến trúc tổng thể Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết; không cần tiếp tục tìm một control plane khác chỉ để lấp chỗ trống trong Paperclip + LangGraph.
- Chuẩn hóa sáu nhóm thành phần: Paperclip (AI Company Management), LangGraph (SDLC Orchestration), Agent Workforce, Runtime & AI Access, QA + Quality Gates, Product Delivery.
- Xác định ba năng lực xuyên suốt: Human-in-the-loop; Governance & Observability; Quota & Resource Management.
- Bổ sung AI Provider Access Gateway/Router như năng lực routing/usage/quota/cost theo access mode được hỗ trợ; phân biệt rõ với Execution Gateway theo MEM-007. Không giả định hợp nhất quota Web/CLI/API.
- Bổ sung status matrix: kiến trúc, vai trò và năng lực đã xác định; Agent cụ thể, Provider/Model, Runtime, quota, Gateway/Router implementation, Integration Bridge và SDLC chi tiết vẫn cần khảo sát/PoC/decision.
- Đồng bộ TIER_5_PAPERCLIP_LANGGRAPH_DESIGN, FACTORY_ARCHITECTURE, ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS, TOOLING_LANDSCAPE, OPERATING_MODEL, FACTORY_STATE, APPROVED_DECISIONS, AI_CONTEXT, CHARTER, VISION_AND_DIRECTION, README và FILE_MAP.
- Giữ nguyên ranh giới Tầng 4 chỉ chuẩn bị nền tảng; Tầng 5 nhận Product Intake cùng Operational Readiness; Product Owner giữ quyền nghiệm thu, merge, release và deploy.
- Chỉ cập nhật kiến trúc/định hướng/tài liệu. Không cài đặt công cụ, tạo credential/API key, bật billing, triển khai Gateway/Bridge/Runtime, mở quyền thực thi hoặc thay đổi source code sản phẩm.


## 2026-12-01 — Bổ sung nhánh SRC Discovery cho NotebookLM trống

- Làm rõ rằng NotebookLM không thể nghiên cứu grounded khi Notebook chưa có nguồn.
- ChatGPT chuẩn bị SRC Discovery & Research Prompt và AI Advisory Council Prompt.
- Khi chưa có SRC, PO dùng Discover sources/Web research nếu khả dụng hoặc Search Brief/truy vấn để tìm nguồn; PO kiểm tra và tự thêm nguồn được chọn.
- Chỉ sau khi SRC được thêm mới chạy Research Command và tạo Council Handoff.
- Rút Council Handoff mặc định từ 250–400 từ xuống 120–200 từ để dễ sao chép.
- Cập nhật đặc tả, runbook, hướng dẫn sử dụng và file map; không thay đổi runtime hay tự động thêm nguồn.


## 2026-12-01 — Chuẩn hóa cấu trúc NotebookLM Prompt đa provider và ghi chú thảo luận

- Quy định một hợp đồng NotebookLM Research Prompt thống nhất cho ChatGPT, Gemini, DeepSeek và AI provider khác.
- Giữ đúng năm mục: Bối cảnh hiện tại; Vấn đề cần nghiên cứu; Yêu cầu nghiên cứu; Tiêu chí lựa chọn; Kết quả cần trả về.
- Bắt buộc quy trình hai chặng: SRC Discovery → PO kiểm tra/thêm SRC → Research theo đúng cấu trúc và deliverables.
- Mỗi AI chuẩn bị bốn khối: NotebookLM Research Prompt, SRC Discovery Command, Research Command và AI Advisory Council Prompt.
- Bổ sung hướng dẫn dùng Note-thao-luan.md riêng bên ngoài repository Public để lưu nguyên văn phản hồi NotebookLM và toàn bộ AI Council; không commit transcript thô.


## 2026-12-01 — Thiết kế luồng hai prompt, hai giai đoạn AI Council Continuation

- Chuẩn hóa một Research Contract dùng chung; chatbot tạo Prompt 1 cho Gemini Notebook (NotebookLM/NBLM) và Prompt 2 cho AI Advisory Council cùng một lần.
- Đổi trình tự vận hành: Prompt 1 chạy trước; SRC Discovery Results cùng vấn đề PO mở Giai đoạn 1 trong AI Conversation; chỉ sau khi Giai đoạn 1 hoàn tất mới gửi Prompt 2 đã được tạo từ đầu.
- Đặc tả Prompt 2 theo continuation contract: không giả định SRC hoặc transcript, đọc lịch sử thực tế khi được gửi, lập Continuity Map, tiếp tục nghiên cứu/phản biện và không reset.
- Ghi nhận profile Hội đồng PO hiện tại: ChatGPT + Gemini (Gehihi) + DeepSeek; ChatGPT Lead Deep Researcher, Gemini Challenger, DeepSeek là participant và final synthesizer. Membership khác do PO chọn.
- Phân biệt participant với Summarizer; nếu chọn Cassiopeia/DeepSeek làm Summarizer vẫn phải thêm DeepSeek vào danh sách participant.
- Bổ sung fallback khi extension không cho gửi tiếp sau final summary: continuation session phải có Research Contract, SRC, transcript đầy đủ, summary và Prompt 2; không dựa riêng vào summary.
- Ghi rõ các hành vi AI Conversation extension chưa được xác minh và các tiêu chí PoC; không giả định resume/history/payload behavior.
- Ghi nhận Google đổi tên NotebookLM thành Gemini Notebook ngày 2026-07-16; cập nhật thuật ngữ nhưng giữ tên cũ để tương thích Prompt 1 hiện có.
- Chỉ cập nhật tài liệu/nghiên cứu/đặc tả; không triển khai extension, browser automation, API, credential, billing hoặc local execution.


## 2026-12-01 — Chuẩn hóa độ cô đọng và đầu ra đúng hai prompt

- Bổ sung nguồn chuẩn `TWO_PROMPT_GENERATION_SPEC.md`: mỗi vấn đề chỉ xuất Prompt 1 cho NBLM và Prompt 2 cho AI Conversation; không có Research Contract/command/handoff/prompt thứ ba thành khối riêng.
- Đặt ngưỡng vận hành Prompt 1 là 3.200 ký tự, mục tiêu 2.500–2.700 để chừa 15–20% an toàn; ghi rõ đây là ngưỡng thử nghiệm nội bộ, không phải giới hạn chính thức của Google.
- Prompt 2 không có trần kỹ thuật nhưng bắt buộc cô đọng, mật độ thông tin cao; giữ vai trò, continuation từ history thật, evidence, dissent và Summary cuối, bỏ lặp/lời dẫn/văn thừa.
- Đồng bộ AI_CONTEXT, File Map, kiến trúc, operating model, runbook, hướng dẫn PO và Note-thao-luan; sửa chỉ dẫn cũ yêu cầu dán SRC sau Prompt 2.
- Chỉ cập nhật tài liệu; không thay đổi runtime, extension, API, credential, billing hoặc source code sản phẩm.


## 2026-12-01 — Chốt luồng NBLM SRC Evidence Pack → AI Council Round 3

- Thay Prompt 2 continuation bằng Council Debate & Evidence Review; vẫn tạo đúng hai prompt cùng Research Contract.
- P1 chạy trước: NBLM là Research Evidence Assistant, tạo Source Register, Claim–Evidence Map, Conflicts & Gaps và Handoff Notes; không viết proposal/kết luận/khuyến nghị kiến trúc.
- P2 đặt ở Conversation Topic; SRC Evidence Pack đã được PO kiểm tra đặt ở Message to agents, delivery Round 3.
- Chốt cấu hình UI: Rounds = 4 (mỗi AI một lượt/round) cộng Final Summary Round riêng; Round 1–2 debate, Round 3 evidence review, Round 4 rebuttal/revision.
- Cập nhật membership: ChatGPT, DeepSeek, Grok, Qwen là participants; Gemini Web là Summarizer-only. Gemini Notebook/NBLM làm P1, là vai trò riêng.
- Ghi rõ Message phải được điền trước khi bắt đầu; delivery/history/payload/partial input cần PoC. Không khẳng định giới hạn ký tự hoặc delivery integrity chưa kiểm chứng.
- Đồng bộ AI_CONTEXT, AI_RULEBOOK, prompt spec, tier1-2 workflow, tier2 architecture, pipeline, runbook, hướng dẫn PO, factory architecture, operating model, File Map và MEM-018.
- Chỉ cập nhật tài liệu/quy trình; không thay đổi extension, browser automation, API, credential, billing, runtime hoặc source code sản phẩm.


## 2026-12-01 — Lưu kết luận AI Advisory Council về điều phối SDLC sau Tầng 2

- Bổ sung Session 18 vào `Note-thao-luan.md`: hội đồng hội tụ về kiến trúc mục tiêu PROPOSED Paperclip + Integration Bridge + LangGraph + Execution Gateway + isolated Agent Runtime + GitHub + PO approval.
- Ghi nhận loại Web-AI Task Manager tự động khỏi critical path SDLC; Web AI chỉ tham vấn ở Tầng 2 hoặc review ad-hoc ngoài luồng.
- Ghi nhận ràng buộc PO cho phép OSS và yêu cầu PoC đối chiếu Gemini CLI với OpenHands; chưa chọn runtime.
- Bổ sung các điều kiện PoC: feature-branch-only, checkpoint recovery, budget revoke, runtime halt thực sự khi interrupt(), Gateway-only execution.
- Chỉ lưu kết quả nghiên cứu trong working note; không sửa kiến trúc chuẩn, APPROVED_DECISIONS hoặc trạng thái triển khai. Mọi mục tiêu kiến trúc ở phiên này vẫn PROPOSED.

## 2026-12-01 — Lưu kết quả AI Advisory Council về Cloud AI Product Builder Tầng 3

- Ghi Research ID `ASF-T3-CLOUD-BUILDER-20261201`: Google AI Studio Build là candidate PoC chính; Bolt.new là backup có điều kiện; shortlist hiện tại chưa phải quyết định chọn công cụ.
- Làm rõ ranh giới Tầng 3 tạo initial product và handoff; Tầng 5 sở hữu production SDLC, có thể sửa/thay Builder Artifact; Builder là tùy chọn.
- Định nghĩa PoC công bằng trên cùng synthetic Product Brief/acceptance criteria nhưng không ép stack; đo functionality, source quality, build/test, effort, quota, export/handoff và T5 residual effort.
- Ghi nhận các claim free-tier/quota/export/GitHub chưa có nguồn/date/account conditions đủ để xác nhận; benchmark chưa chạy, không tuyên bố AI Studio thắng Bolt.
- Cập nhật Note-thao-luan, File Map và tooling shortlist; không sửa baseline kiến trúc, Factory State hoặc APPROVED_DECISIONS; không tạo API key, bật billing hay dùng paid trial.


## 2026-12-02 — Chuyển Workbench nền sang Multi-AI Chat Desktop

- Ghi nhận MEM-019: Multi-AI Chat Desktop là Workbench trung tâm xuyên năm tầng; mở rộng Project Viewer, GitHub/IDE connectors và SDLC loop.
- Bổ sung kiến trúc Workbench, Tier 3 Builder và cập nhật Tier 2/Tier 5, vision, charter, operating model, Factory State, AI Context, AI Workflow, Tooling Landscape và File Map.
- Làm rõ Project Viewer không phải IDE; IDE Agent thực thi trong workspace; GitHub giữ source/evidence chuẩn.
- Paperclip/LangGraph chuyển sang đánh giá lại theo capability gap; MEM-016/017 được giữ làm lịch sử, không xóa.
- Giữ P1/P2 manual-first cho tới khi NotebookLM/evidence handoff được PoC; không ghi connector/automation chưa xác minh là đã triển khai.
- Không triển khai tool, tạo credential, bật billing, mở local execution hoặc thay đổi source code sản phẩm.


## 2026-12-02 — Merge Workbench direction vào main

- PR #48 đã được PO cho phép và squash-merge vào main.
- Merge commit: dba5c0f783a400e0fb37ad76e7dca4a34e307428.
- Đồng bộ Session State; các connector/Viewer/Gateway/SDLC automation vẫn cần PoC trước khi triển khai.
