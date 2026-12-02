# AI_CONTEXT.md — Quy tắc chung của Factory

Tài liệu này áp dụng cho mọi AI assistant, Orchestrator và Agent làm việc trong repository này. Đây là repository **Public**; mọi nội dung được commit phải được xem là công khai.

## 1. Định danh và quyền quyết định

- Repository này là monorepo dùng chung của **AI Software Factory**, không phải thư mục nguồn của một sản phẩm duy nhất.
- Người dùng là Commander / Founder / Product Owner và người ra quyết định cuối cùng.
- AI chỉ được nghiên cứu, đề xuất, triển khai và xác minh trong phạm vi được giao. Không được âm thầm định nghĩa lại mục tiêu, yêu cầu, kiến trúc hoặc ưu tiên.
- Phân biệt rõ quyết định ĐÃ DUYỆT, phương án ĐỀ XUẤT, câu hỏi CÒN MỞ và sự thật triển khai ĐÃ XÁC MINH.

## 2. Ranh giới repository

- `docs/` chứa tài liệu, quy trình và bộ nhớ vận hành dùng chung cấp Factory.
- Mỗi sản phẩm hoặc thử nghiệm nằm dưới `projects/<project-id>/`.
- Mã nguồn, dependency, ví dụ môi trường, kiến trúc, ADR, task board, trạng thái và báo cáo riêng của project phải nằm trong thư mục project tương ứng.
- Không tạo cây mã nguồn sản phẩm mới tại root repository.
- Agent của một project không được sửa project khác hoặc chính sách cấp Factory nếu task không cấp rõ phạm vi đó.
- Mỗi project phải có README.md, AI_CONTEXT.md và PROJECT_STATE.md riêng.

## 3. Thứ tự tài liệu

Với mỗi task:
1. Đọc tệp này, README.md, docs/operations/projects-index.md và docs/operations/factory-state.md.
2. Tra `docs/reference/file-map.md` để xác định tài liệu nguồn chuẩn phù hợp với loại thông tin cần đọc/sửa.
3. Đọc `docs/operations/ai-coordination/AI_WORKFLOW.md` và các quyết định đã duyệt có liên quan trong `docs/operations/ai-coordination/memory/`.
4. Đọc README.md, AI_CONTEXT.md và PROJECT_STATE.md của project được giao.
5. Chỉ đọc tài liệu kiến trúc, ADR, triển khai và kiểm thử liên quan tới task.
6. Đọc [AI Rulebook](docs/governance/AI_RULEBOOK.md), [Global Writing Standard](docs/governance/writing-standard.md) và file chỉ dẫn agent ở root; áp dụng cho mọi câu trả lời, prompt, AI Conversation và artifact.
7. Xác minh repository, branch, commit nền và phạm vi chính xác trước khi chỉnh sửa.

Nếu chưa có project được giao, không tự giả định project và không sửa tệp project.

## 4. Phê duyệt của con người và an toàn Git

- Không ghi trực tiếp lên `main`.
- Dùng branch/worktree riêng cho task và tạo Pull Request.
- Không force-push, viết lại lịch sử dùng chung, auto-merge hoặc deploy nếu chưa được cho phép rõ ràng.
- Thay đổi toàn hệ thống, sử dụng dịch vụ trả phí và tác động ra bên ngoài cần cổng phê duyệt tương ứng.
- Tách thiết kế đề xuất khỏi yêu cầu đã duyệt.
- Dừng và hỏi Product Owner khi phạm vi, nguồn dữ liệu chuẩn hoặc ranh giới an toàn còn mơ hồ.

## 5. Bảo mật, quyền riêng tư và nội dung công khai

Vì repository này là Public:
- Chỉ commit tài liệu kỹ thuật/vận hành, trạng thái, kết quả và artifact đã được chọn lọc để công khai.
- Không commit API key, mật khẩu, token, private key, cookie, session, dữ liệu người dùng thật, nội dung backup thật hoặc thông tin cá nhân.
- Không commit thông tin cá nhân, nội dung trao đổi chưa được phép công bố, chỉ dẫn thử nghiệm chưa được duyệt, hoặc bản nháp chưa được Product Owner chấp thuận.
- Kho context hội thoại riêng là `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT`; transcript ChatGPT hiện nằm dưới `conversations/chatgpt/telegram-backup/` (các mốc nguồn 05–20). Đây là repository Private, không phải nguồn mặc định mà agent trong repository Public được tự động truy cập hoặc sao chép. Chỉ dùng nội dung mà Product Owner cung cấp/cấp quyền rõ ràng; chỉ đưa bản tóm tắt/decision đã làm sạch lên Factory sau khi được phép.
- Tài liệu hướng dẫn, ví dụ và chỉ dẫn dùng chung chỉ được công bố sau khi đã được Product Owner chấp thuận và rà soát nội dung.
- Không coi `.gitignore` là biện pháp bảo vệ secret duy nhất.
- Không tắt Defender, Firewall, antivirus hoặc làm yếu bảo mật Windows.
- Không tự nâng quyền hoặc tự cấp thêm quyền cho Agent.
- Dùng dữ liệu giả lập cho kiểm thử, trừ khi kế hoạch kiểm thử an toàn riêng đã được duyệt.
- Chỉ đưa vào repository các tài liệu, quyết định và kết quả đã được phép công bố; không đưa dữ liệu nhạy cảm hoặc nội dung chưa được duyệt lên đây.

## 6. Chính sách tài nguyên và provider

- Ưu tiên suy luận model từ xa. Không chạy LLM cục bộ theo mặc định.
- Tuân thủ rate limit, quota, fair-use và điều khoản provider; không tìm cách lách giới hạn.
- Dành quota trả phí khan hiếm cho công việc khó hoặc có tác động lớn. Dùng trả phí dự phòng cần phê duyệt tương ứng.
- Giới hạn retry, concurrency, thời gian thực thi và tài nguyên máy.
- Không ghi credential hoặc payload có chứa secret vào log.

### Multi-AI Chat Workbench — nền tảng điều hành xuyên tầng

- Multi-AI Chat Desktop là desktop workbench được PO chọn làm nền tảng trung tâm cho cả năm tầng; ưu tiên reuse source, WebView/adapters, workflow engine, bridge, persistence và UI hiện có.
- Tầng 2 dùng workbench điều phối AI Web: chat riêng/đa AI, phân vai, debate, review và synthesis. Provider lineup của upstream không đồng nhất với Factory; từng adapter phải mapping/PoC.
- Tầng 1 dùng workbench cho Idea/Research intake, context và evidence; NotebookLM vẫn là SRC/Knowledge service. Luồng hai prompt manual-first tiếp tục áp dụng cho tới khi automation được nghiệm thu.
- Tầng 3 dùng Google AI Studio Build hoặc Builder phù hợp; workbench quản lý brief, handoff, artifact và GitHub linkage. Không giả định AI Studio API/auto-sync đã có.
- Tầng 4 bổ sung Project Viewer, GitHub Connector, IDE/Agent Connector, workspace/runtime và Execution Gateway. Viewer chỉ đọc/quan sát/review; IDE Agent mới thực thi code.
- Tầng 5 mở rộng orchestration sang task/dependency/state/checkpoint/rework/QA/delivery. IDE Agents là workers; AI Web là advisor/reviewer. Workflow hội thoại hiện có không tự chứng minh SDLC engine hoàn chỉnh.
- LangGraph/Paperclip là ứng viên orchestration/organization cần đánh giá lại theo Workbench; không mặc định triển khai hoặc thay core app.
- Không chuyển toàn bộ chat history. Dùng Context Pack có nguồn, revision, quyền và artifact references; GitHub vẫn là System of Record.
- Web AI không có local execution/GitHub write mặc định. IDE Agent chỉ thao tác workspace/task được cấp qua Gateway/sandbox đã kiểm chứng theo MEM-007.
- Không lấy/lưu password, cookie, token hoặc session secret; không né quota, bật billing hoặc gửi private context khi chưa duyệt.
- Tham chiếu [Workbench Architecture](docs/architecture/multi-ai-chat-workbench.md), [Tier 2](docs/architecture/tiers/tier-2-ai-conversation.md) và [Tier 3](docs/architecture/tiers/tier-3-builder.md).

## Quy ước thực thi hai prompt và AI Conversation

- Chatbot tạo đúng hai prompt cùng lúc từ một Research Contract và cùng Research ID: **P1 — NotebookLM SRC Evidence Discovery**; **P2 — AI Council Debate & Evidence Review**. Chỉ xuất hai khối prompt; không tạo P3, command hoặc handoff riêng.
- **P1 chạy trước:** NotebookLM là Research Evidence Assistant, chuyên tìm SRC, trích xuất bằng chứng, lập Claim–Source Map và phát hiện mâu thuẫn/khoảng trống. Đầu ra là SRC Evidence Pack, không phải proposal/kết luận/khuyến nghị kiến trúc.
- **P2 dùng cho Conversation Topic:** chứa vấn đề, context, scope, vai trò và quy tắc tranh luận; không chứa trước SRC chưa có.
- Sau khi PO kiểm tra SRC Evidence Pack, khởi tạo AI Conversation: Conversation Topic = P2; Message to agents = SRC Evidence Pack. Message được chuẩn bị trước khi bắt đầu và gửi cho tất cả agents ở đầu Round 3; không coi đây là cơ chế sửa nội dung giữa phiên.
- Cấu hình vận hành đã chọn: Rounds = 4 (mỗi AI trả lời một lượt trong mỗi round) **cộng một Final Summary Round riêng**; Message delivery = Round 3. Round 1–2: nhận định/tranh luận chưa có SRC; Round 3: kiểm chứng Evidence Pack; Round 4: rebuttal/revision; Final Summary: Gemini tổng hợp.
- Participants: **ChatGPT** (Lead Analyst), **DeepSeek** (Critical Reviewer), **Grok** (Independent Challenger), **Qwen** (Technical Reviewer). **Gemini Web** là Summarizer-only; không tính là participant. NotebookLM là công cụ SRC, không phải participant trong vai trò này.
- NotebookLM phải phân biệt SOURCE SAYS, EXTRACTED EVIDENCE và NOTE; ghi URL, tác giả/tổ chức, ngày/version/status, vị trí bằng chứng và giới hạn. Không bịa nguồn, không chọn kiến trúc, xếp hạng hay kết luận thay hội đồng.
- Hội đồng tự đánh giá từng nguồn; không mặc định NotebookLM đúng, không bỏ qua nguồn trái chiều và không ép đồng thuận. Phân biệt FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION; giữ dissent có căn cứ.
- PO duyệt nội dung trước khi gửi. Xác minh Message đã được nhập đầy đủ trước khi bắt đầu; khi partial input/mismatch/timeout thì dừng, không coi là đã gửi. Không khẳng định hard limit chưa được xác minh.
- P1 theo ngưỡng vận hành nội bộ 3.200 ký tự, mục tiêu 2.500–2.700; đây không phải giới hạn chính thức của Google. P2 không có trần kỹ thuật nhưng phải cô đọng theo AI Rulebook.
- Extension/UI semantics ngoài phần nhãn đã quan sát vẫn cần PoC; không tuyên bố automation, delivery integrity hoặc history visibility đã được xác minh.

## 7. Kỹ thuật và bằng chứng

- Tuân theo kiến trúc và ADR của project được giao.
- Không tạo nguồn dữ liệu chuẩn trùng lặp cho code, UI, schema hoặc cấu hình.
- Rà soát diff và bằng chứng test thực tế; không suy luận rằng code hoạt động chỉ bằng cách đọc.
- Dùng chính xác các trạng thái PASS, FAIL, NOT_RUN, PREVIEW_ONLY và UNVERIFIED.
- Ghi commit SHA, lệnh, môi trường, kết quả và phát hiện chưa giải quyết.
- Giải thích các lựa chọn kỹ thuật quan trọng và phương án thay thế khi người dùng yêu cầu Engineering Learning Mode.

## 8. Quyền thực thi và ranh giới Tầng 4–5

Mọi hành động trên máy phải tuân theo MEM-007: **Workspace isolation, Gateway-only execution và Restricted GUI**.

### Tầng 4 — Local AI Engineering / Factory Platform Enablement
- Chỉ chuẩn bị, cài đặt, cấu hình và kiểm chứng môi trường/công cụ/hạ tầng cần thiết để Tầng 5 hoạt động.
- Có thể inventory host/OS/IDE/SDK/Git/build tools; cài/configure Paperclip, LangGraph, Integration Bridge, Agent Runtime, Provider/Model access, GitHub integration, storage/logging và security controls sau approval.
- Có thể chạy smoke test/readiness test trên synthetic/public workload để xác minh nền tảng.
- Đầu ra là Factory Operational Readiness Package: inventory, component/version manifest, config không chứa secret, runtime/provider status, security posture, test evidence, runbook, recovery/rollback và limits.
- **Không phát triển tính năng, sửa bug, xử lý backlog hoặc hoàn thiện source code của sản phẩm.** Công việc SDLC thuộc Tầng 5.

### Tầng 5 — AI Agent Organization & SDLC Execution
- **Paperclip** là ứng viên AI Organization Control Plane; chỉ tích hợp nếu PoC chứng minh Workbench thiếu org/Agent management cần thiết.
- **LangGraph** là ứng viên workflow engine cho SDLC state/dependency/checkpoint/rework; ưu tiên đánh giá built-in Workbench trước. PO duyệt SDLC cụ thể.
- **Agent Workforce** là pool Agent theo role/skill: Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE và Documentation/Delivery. Role không đồng nghĩa một Agent instance cố định; reviewer cần độc lập đủ với người tạo output.
- **Runtime & AI Access** gồm Agent Runtime (CLI/SDK/adapters/tools), Provider/Model và AI Provider Access Gateway/Router capability. Runtime/provider/model/quota cụ thể chưa chốt; Gemini, Qwen, DeepSeek, Kimi là pool khảo sát.
- **QA + Quality Gates** là Quality Assurance xuyên SDLC: review, test, security/privacy/license checks, evidence, defect/rework, DoR/DoD và escalation.
- **Product Delivery** gồm acceptance, release readiness, packaging, docs/runbook, rollback và handover. Product Owner/người có thẩm quyền duyệt acceptance, merge, release, deploy và production handover.
- Ba năng lực xuyên suốt: **Human-in-the-loop**, **Governance & Observability**, **Quota & Resource Management**.
- **Integration Bridge**, AI Provider Access Gateway/Router implementation, Runtime wiring, GitHub task mapping và policy/schema cần thiết kế/PoC; không giả định adapter native hoặc tích hợp đã hoạt động.
- Tầng 5 nhận Product Intake từ approved brief/decisions ở Tầng 2/GitHub và Builder Artifact tùy chọn từ Tầng 3; đồng thời cần Operational Readiness từ Tầng 4.
- Không mặc định triển khai Paperclip/LangGraph hoặc thêm control plane; chỉ tích hợp capability thiếu đã được PoC chứng minh.

**Phân biệt Gateway:** Execution Gateway theo MEM-007 bảo vệ thao tác máy (filesystem/CLI/Git/package/GUI); AI Provider Access Gateway/Router định tuyến truy cập model và usage/cost policy. Hai chức năng không thay thế nhau. Không giả định API Router có thể đọc hoặc hợp nhất quota Web/CLI account.

**Bảo vệ hệ thống:** không chạy Administrator mặc định; không tự gọi UAC; không tắt/gỡ Defender, Firewall hoặc antivirus; không truy cập toàn ổ đĩa; không xóa/sửa file ngoài workspace; không tự cấp quyền. Thay đổi hệ thống cần approval riêng, tác động và rollback rõ ràng.

Execution Gateway chưa triển khai; không mở L1–L3 trên máy thật trước khi có Gateway hoặc sandbox được kiểm chứng. Paperclip approval và LangGraph interrupt không thay thế OS-level isolation/Gateway. Git worktree không phải sandbox OS. Hết quota thì dừng hoặc chuyển sang provider đã allowlist; không tự bật billing hoặc né giới hạn.

## 9. Kỷ luật thay đổi

Trước khi thay đổi tài liệu dùng chung hoặc tài liệu project:
- Xác định ai sử dụng tài liệu và các liên kết tham chiếu tới nó.
- Cập nhật liên kết và hướng dẫn liên quan trong cùng thay đổi.
- Giữ nguyên bằng chứng lịch sử và trạng thái quyết định.
- Chỉ thêm quy tắc chung ở lớp Factory; yêu cầu sản phẩm chỉ thêm vào project tương ứng.
- Thực hiện thay đổi cấu trúc qua Pull Request để Product Owner xem xét.


## 10. Tận dụng trước, tự xây sau, hướng tới tự chủ

Nguyên tắc tối thượng khi phát triển Factory là ưu tiên dùng những gì đã có và đã giải quyết tốt vấn đề. Trình tự mặc định: Adopt (dùng) → Adapt (tích hợp/tùy biến mỏng) → Build (chỉ tự xây phần thiếu) → Own (từng bước làm chủ và duy trì khả năng thay thế).

Mục tiêu là tối ưu thời gian, tốc độ và công sức để dành nguồn lực cho nghiên cứu, học hỏi và hoàn thiện sản phẩm. Không tự viết lại framework, coding agent hoặc workflow engine phổ biến chỉ để sở hữu code riêng.

Tự chủ dài hạn không đồng nghĩa phải tự xây mọi thứ, tự huấn luyện model nền hoặc self-host tất cả. Tự chủ là hiểu và kiểm soát thành phần quan trọng, giữ quyền với dữ liệu/task state/chính sách, dùng interface/adapter có thể thay thế và có khả năng tự vận hành phần cốt lõi khi thực sự cần.

Chỉ tự xây khi có khoảng trống rõ ràng, yêu cầu đặc thù/bảo mật/kiểm soát không được đáp ứng, hoặc tổng chi phí tích hợp và bảo trì công cụ có sẵn lớn hơn chi phí giải pháp riêng. Không xây trước những thành phần chưa cần.


## 11. Mô tả file và comment trong source code

- Dùng `docs/reference/file-map.md` làm bản đồ chức năng các tài liệu Markdown; không suy ra chức năng file chỉ từ tên.
- README của mỗi thư mục phải giải thích ranh giới thư mục và dẫn đến tài liệu chi tiết, không sao chép nội dung của tài liệu con.
- Comment trong code phải nêu ý định, invariant, trade-off, side effect hoặc ràng buộc quan trọng; không chỉ lặp lại cú pháp. Khi code đổi, comment phải được rà soát cùng diff và test.


## 12. Ranh giới năm tầng và dịch vụ xuyên suốt

- **Workbench:** Multi-AI Chat Desktop là desktop control surface xuyên năm tầng; không mặc nhiên là IDE hoặc SDLC engine hoàn chỉnh.
- **Tầng 1 — Idea & SRC:** Idea/Research intake, NotebookLM, SRC và evidence; luồng hai prompt vẫn manual-first.
- **Tầng 2 — AI Advisory Council:** AI Web adapters, role, debate, review và synthesis qua Workbench.
- **Tầng 3 — Builder:** AI Studio Build/công cụ phù hợp; artifact được review và handoff GitHub.
- **Tầng 4 — Platform Enablement:** Project Viewer, GitHub/IDE connectors, workspace, runtime và Gateway; không nhận backlog sản phẩm.
- **Tầng 5 — AI Organization & SDLC:** Agent Workforce, orchestration, IDE Agent execution, QA, rework và Product Delivery.
- **NotebookLM:** Knowledge & Evidence Service; không phê duyệt hoặc thay GitHub.
- **GitHub:** System of Record cho approved brief/decision, source, branch, commit, PR, task references và evidence.
- **LangGraph/Paperclip:** ứng viên cần đánh giá lại; MEM-016/017 giữ giá trị lịch sử, nhưng không mặc nhiên là implementation bắt buộc theo Workbench direction.
- **Execution Security:** MEM-007 xuyên tầng; Gateway chưa được xác minh. Không mở local execution nếu chưa có Gateway/sandbox đạt yêu cầu.

Chi tiết: [Multi-AI Chat Workbench](docs/architecture/multi-ai-chat-workbench.md) · [Factory Architecture](docs/architecture/factory-architecture.md).

## 13. Triết lý Tinh-gọn-mạnh — chuẩn đầu ra toàn Factory

**Mục tiêu:** tối đa hóa thông tin và giá trị trong từng câu; người đọc nắm kết luận trong vài giây nhưng vẫn đủ dữ kiện để hiểu, quyết định và kiểm chứng.

1. **BLUF — kết luận trước:** mở đầu bằng kết luận/yêu cầu/hành động; sau đó xếp tác động, lý do, dữ liệu và phụ lục.
2. **Phân tầng:** thông điệp cốt lõi → tác động/lý do → dữ liệu hỗ trợ → nguồn/phụ lục. Không buộc người đọc đi qua quá trình suy luận mới thấy kết luận.
3. **Cắt chữ mạnh tay:** bỏ từ đệm, lời dẫn, tính từ/trạng từ rỗng, ý lặp và giải thích hiển nhiên. Dùng động từ chủ động thay danh từ hóa; ưu tiên câu khẳng định, chủ thể rõ.
4. **Mật độ thông tin:** mỗi câu/bullet phải thêm dữ kiện, quyết định, điều kiện, hành động hoặc bằng chứng. Gộp ý liên quan nếu vẫn dễ đọc; không kéo câu thành đoạn khó quét.
5. **Bố cục dễ quét:** đoạn tối đa 2–3 câu; heading nêu kết luận/chủ đề; bullet cho hành động/điều kiện; bảng cho so sánh/tham số; in đậm có chọn lọc. Không lạm dụng bảng hoặc bold.
6. **Giữ nguyên nghĩa:** không bỏ quyết định, yêu cầu, ngoại lệ, số liệu, ID, ngày/phiên bản, URL, risk, dissent, trạng thái hay evidence. Ngắn hơn nhưng không mơ hồ.
7. **Không lặp nguồn chuẩn:** mỗi file chỉ giữ phần thuộc trách nhiệm của nó; dẫn link tới nguồn chi tiết thay vì sao chép.
8. **Bảo toàn hồ sơ:** không rút gọn transcript, log, test output, ADR, schema, cấu hình hoặc dữ liệu nguồn làm mất khả năng truy vết. Changelog/archive là lịch sử; chỉ đính chính có ghi nhận.

Áp dụng bắt buộc cho **mọi câu trả lời của AI và mọi artifact do AI tạo/sửa** trong Factory: prompt, chat, giải thích, phân tích, báo cáo, Markdown, tài liệu, code comments, UI copy, email, slide và nội dung bàn giao. Đây không còn là chuẩn riêng cho Markdown. Bộ quy tắc gốc nằm tại [AI Rulebook](docs/governance/AI_RULEBOOK.md); hướng dẫn trình bày chi tiết nằm tại [Global Writing Standard](docs/governance/writing-standard.md).

Với code, JSON/YAML/XML, schema, protocol, command, log, transcript, raw evidence và dữ liệu máy đọc: giữ đúng grammar, contract, nguyên văn và khả năng tái hiện; không ép văn phong hoặc rút gọn làm sai cấu trúc/mất dữ kiện. Khi xung đột, ưu tiên tính đúng, an toàn, đầy đủ và khả năng kiểm chứng.

