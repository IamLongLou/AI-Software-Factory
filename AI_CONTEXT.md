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
6. Xác minh repository, branch, commit nền và phạm vi chính xác trước khi chỉnh sửa.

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

### AI Conversation — Tầng 2 (Web-tab first)
- Tầng 2 sử dụng AI Conversation; người dùng tự mở/đăng nhập và bind các tab Web AI làm participant.
- Provider pool khởi đầu: ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Một tab hợp lệ đã bind tương ứng một Web participant active; số participant thực tế phụ thuộc số tab đang mở/bind và còn khả dụng, không phải con số cố định.
- Nhiều tab cùng account không nhân quota. Không dùng tab để né rate limit, quota, CAPTCHA hoặc anti-abuse.
- API không phải channel mặc định; chỉ là bổ sung tùy chọn sau khi có approval, credential và xác minh quota/billing/data policy.
- Các tab Web không tự chia sẻ context; Manager chuyển có chọn lọc Project Context, Live Discussion và Work State, ghi nguồn chuyển tiếp và không gửi toàn bộ private transcript mặc định.
- Chỉ bind tab người dùng chủ động chọn; không lấy hoặc lưu password, cookie, token hay session secret. Quyền browser/extension phải tối thiểu và có thể revoke.
- Khi provider yêu cầu user action, giới hạn quota hoặc tab lỗi, đánh dấu status tương ứng; không tự xoay account hoặc tiếp tục gửi để vượt giới hạn.
- AI Debate là mode trong AI Conversation, có giới hạn vòng/concurrency/budget. AI không bỏ phiếu thay Product Owner.
- Với luồng nghiên cứu/tham mưu manual-first, tham chiếu [QUY_TRINH_BAN_THAM_MUU.md](docs/operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md): chatbot chỉ chuẩn bị đúng hai prompt — Prompt 1 cho NotebookLM SRC Discovery và Prompt 2 cho AI Advisory Council. NotebookLM chỉ tìm/đề xuất SRC; PO kiểm tra kết quả, sau đó đưa kết quả SRC cùng Prompt 2 vào AI Conversation. Không có Research Command lần hai hoặc Council Handoff từ NotebookLM. Các AI participant kiểm tra nguồn gốc, phân tích độc lập, phản biện qua lại; ChatGPT được giao phân tích sâu hơn và DeepSeek đảm nhiệm Summary cuối. Membership do PO quyết định; Product Owner vẫn phê duyệt kết quả. Đây là runbook manual-first, không hàm ý tích hợp tự động đã triển khai.
- AI participant Tầng 2 không có quyền local execution/GitHub write mặc định; MEM-007 và approval gates ở các tầng sau vẫn giữ nguyên.

## Quy ước thực thi prompt NotebookLM và tiếp nhận AI Conversation

- **Giữ nguyên Prompt 1 hiện có:** khi thay đổi cách truyền tải dữ liệu vào AI Conversation, không tự viết lại, rút gọn, mở rộng hoặc đổi cấu trúc Prompt 1 — NotebookLM SRC Discovery.
- Chỉ có hai prompt: Prompt 1 dành cho SRC Discovery trong NotebookLM; Prompt 2 dành cho AI Advisory Council. Không tạo Research Command, Council Handoff, prompt trung gian hoặc prompt thứ ba.
- **Quy tắc kết thúc Prompt 2:** mọi Prompt 2 — AI Advisory Council phải giữ nguyên câu **“Và đây là nghiên cứu của NotebookLM:”** làm dòng cuối của phần chỉ dẫn. Câu này vẫn là dòng cuối Prompt 2, nhưng PO không bắt buộc dán kết quả SRC trong cùng một tin nhắn; kết quả được gửi nguyên văn ở các tin nhắn kế tiếp, có đánh số nếu cần.
- Prompt 2 và SRC Discovery Results có thể được chia thành các tin nhắn đánh số. Chia phần chỉ là phương thức truyền tải một tài liệu logic, không làm phát sinh prompt hoặc giai đoạn nghiên cứu mới.
- Trong khi tiếp nhận, AI chỉ xác nhận đúng phần đã nhận; không phân tích, tóm tắt, lập trường hoặc tranh biện trước khi PO xác nhận đủ dữ liệu.
- Chỉ bắt đầu khi PO gửi đúng tín hiệu **“ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU”**. Đây là tín hiệu điều khiển phiên, không phải prompt thứ ba.
- Chia phần tại ranh giới mục/tiểu mục khi có thể. Mục tiêu khởi đầu 5.000–8.000 ký tự/tin nhắn là heuristic vận hành thận trọng, không phải giới hạn chính thức hoặc đã xác minh của Atlas/Extension/AI Conversation. Khi có lỗi thì giảm kích thước; kiểm tra để không gửi thiếu hoặc trùng.
- Nếu Extension báo partial input, mismatch hoặc timeout, dừng phần tiếp theo, kiểm tra nội dung thực tế và lịch sử chat, rồi gửi lại đúng phần lỗi. Không retry mù.
- **Chỉ nội dung thực sự gửi vào ô chat NotebookLM** có giới hạn nội bộ tối đa **3.200 ký tự mỗi lượt**, tính cả dấu cách, tab, dấu câu, ký tự đặc biệt và ký tự xuống dòng. Mức này được suy ra từ mẫu thử khoảng 3.919 ký tự mà PO xác nhận NotebookLM chấp nhận; 3.200 ký tự thấp hơn khoảng 18,35% để chừa khoảng an toàn 15–20%.
- Đây là quy ước vận hành dựa trên thử nghiệm của PO, không phải giới hạn chính thức do Google công bố.
- **Không áp dụng giới hạn 3.200 ký tự NotebookLM cho ChatGPT, Gemini, DeepSeek, Atlas hoặc AI Conversation.** Không có giới hạn kỹ thuật Atlas/Extension đã được xác minh từ log hiện có.
- Nếu Prompt 1 vượt 3.200 ký tự, có thể chia riêng nội dung tìm SRC thành nhiều lượt liên tiếp; không tạo thêm prompt Research.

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
- **Paperclip** là AI Company Management / Organization Control Plane: quản lý company, CEO/Manager, phòng ban, Agent Workforce profiles, reporting hierarchy, project/task, delegation, budget, approval và audit.
- **LangGraph** là SDLC Orchestration: điều phối workflow/state, Agent/node invocation, dependency, branching/parallelism, checkpoint/resume, quality gates, rework và human-in-the-loop. SDLC cụ thể phải được Product Owner phê duyệt riêng.
- **Agent Workforce** là pool Agent theo role/skill: Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE và Documentation/Delivery. Role không đồng nghĩa một Agent instance cố định; reviewer cần độc lập đủ với người tạo output.
- **Runtime & AI Access** gồm Agent Runtime (CLI/SDK/adapters/tools), Provider/Model và AI Provider Access Gateway/Router capability. Runtime/provider/model/quota cụ thể chưa chốt; Gemini, Qwen, DeepSeek, Kimi là pool khảo sát.
- **QA + Quality Gates** là Quality Assurance xuyên SDLC: review, test, security/privacy/license checks, evidence, defect/rework, DoR/DoD và escalation.
- **Product Delivery** gồm acceptance, release readiness, packaging, docs/runbook, rollback và handover. Product Owner/người có thẩm quyền duyệt acceptance, merge, release, deploy và production handover.
- Ba năng lực xuyên suốt: **Human-in-the-loop**, **Governance & Observability**, **Quota & Resource Management**.
- **Integration Bridge**, AI Provider Access Gateway/Router implementation, Runtime wiring, GitHub task mapping và policy/schema cần thiết kế/PoC; không giả định adapter native hoặc tích hợp đã hoạt động.
- Tầng 5 nhận Product Intake từ approved brief/decisions ở Tầng 2/GitHub và Builder Artifact tùy chọn từ Tầng 3; đồng thời cần Operational Readiness từ Tầng 4.
- Không cần tìm một control plane khác chỉ để lấp chỗ trống trong kiến trúc này. Các lựa chọn Agent, Provider, Runtime, quota, gateway implementation và SDLC được quyết định trong khung hiện tại, không tự động làm thay đổi vai trò Paperclip/LangGraph.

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


## 12. Ranh giới điều hành năm tầng và các dịch vụ xuyên suốt

- **Tầng 1 — Idea & SRC Research:** Product Owner đưa yêu cầu cho chatbot; chatbot tạo hai prompt; Prompt 1 yêu cầu NotebookLM tìm SRC; PO kiểm tra và chuyển kết quả SRC sang AI Conversation cùng Prompt 2.
- **Tầng 2 — AI Advisory Council:** Product Owner chủ trì AI Conversation với ChatGPT, Gemini, DeepSeek và AI Web khác; các AI kiểm tra trực tiếp SRC được chuyển từ NotebookLM, phân tích, phản biện và đánh giá kết luận; approved brief/decision được ghi vào GitHub.
- **Tầng 3 — Builder:** Google AI Studio Build tạo scaffold/prototype/initial source khi cần; Product Owner review và đưa artifact lên GitHub.
- **Tầng 4 — Local AI Engineering / Factory Platform Enablement:** chỉ chuẩn bị, cài/configure, bảo mật và kiểm chứng môi trường/nền tảng để Tầng 5 hoạt động. Không hoàn thiện sản phẩm hoặc sửa backlog sản phẩm.
- **Tầng 5 — AI Agent Organization & SDLC Execution:** Paperclip quản lý tổ chức/Agent; LangGraph điều phối SDLC workflow; Agent Workforce thực thi nhiệm vụ chuyên môn qua Runtime/AI Access; QA/Quality Gates kiểm soát chất lượng; Product Delivery chuẩn bị acceptance/release/handover. Human-in-the-loop, Governance & Observability và Quota & Resource Management là năng lực xuyên suốt.
- **NotebookLM** là Knowledge & Memory Service xuyên tầng, không phải một tầng và không phải source of truth. Trong luồng Tầng 1–2 này, nó hỗ trợ SRC Discovery; kết quả được PO chuyển sang AI Conversation để các AI kiểm tra và phân tích. NotebookLM không có quyền phê duyệt hoặc tự sửa GitHub.
- **GitHub** là System of Record cho approved brief/decisions, source, branch, commit, PR, Issues/Projects, Actions và evidence. Paperclip giữ trạng thái tổ chức/điều hành; task mapping với GitHub phải được thiết kế để tránh hai trạng thái xung đột.
- **Execution Security** là policy xuyên suốt: Workspace Isolation, Gateway-only Execution, Restricted GUI. Gateway chưa triển khai; không tuyên bố local agents đã có quyền thao tác hệ thống an toàn.
- Product Owner giữ quyền quyết định scope, thay đổi kiến trúc trọng yếu, quyền nhạy cảm, chi phí, merge/release/deploy và ngoại lệ rủi ro.
