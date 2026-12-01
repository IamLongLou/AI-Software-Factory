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
- Tài liệu hướng dẫn/chỉ dẫn dùng chung vẫn cần PO chấp thuận trước khi thành policy/baseline. Ngoại lệ standing approval: hồ sơ kỹ thuật/research đã redacted được phép lên branch/PR để PO review; phải gắn đúng trạng thái, không trình bày đề xuất như quyết định đã duyệt.
- Không coi `.gitignore` là biện pháp bảo vệ secret duy nhất.
- Không tắt Defender, Firewall, antivirus hoặc làm yếu bảo mật Windows.
- Không tự nâng quyền hoặc tự cấp thêm quyền cho Agent.
- Dùng dữ liệu giả lập cho kiểm thử, trừ khi kế hoạch kiểm thử an toàn riêng đã được duyệt.
- Standing approval cho phép công bố hồ sơ kỹ thuật đã redacted qua branch/PR; không cho phép công bố transcript/private prompt, secret, PII, dữ liệu khách hàng hoặc nội dung ngoài phạm vi. Nếu nghi ngờ, không push và hỏi PO.
- Branch/PR chưa merge là đề xuất, không phải baseline. Chỉ PO quyết định approve/merge; AI không tự merge.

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
- Với luồng nghiên cứu/tham mưu manual-first, tham chiếu [QUY_TRINH_BAN_THAM_MUU.md](docs/operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md): chatbot tạo đồng thời đúng hai prompt từ cùng Research Contract; Prompt 1 cho Gemini Notebook (NotebookLM) SRC Discovery, Prompt 2 cho AI Advisory Council Continuation. PO chạy Prompt 1, đưa vấn đề/Research Contract cùng kết quả SRC vào AI Conversation để thảo luận Giai đoạn 1; chỉ sau khi giai đoạn này kết thúc mới gửi Prompt 2 để tiếp tục từ history thực tế. ChatGPT là Lead Deep Researcher, Gemini là Independent Researcher/Challenger, DeepSeek vừa tham gia vừa tổng hợp cuối; membership có thể thay đổi theo PO. Nếu extension không giữ history, dùng continuation packet có transcript + SRC + Prompt 2. Manual-first; chưa khẳng định extension hỗ trợ resume tự động.
- AI participant Tầng 2 không có quyền local execution/GitHub write trực tiếp mặc định. Standing approval chỉ thực thi qua connector/Bridge có quyền hẹp, giới hạn branch/PR và hồ sơ đã redacted; không cấp quyền ghi main, approve hoặc merge. MEM-007 vẫn giữ nguyên.

## Quy ước thực thi hai prompt và AI Conversation

- Chatbot phải tạo đúng hai prompt cùng một lúc từ cùng Research Contract: Prompt 1 cho Gemini Notebook (tên cũ NotebookLM/NBLM) SRC Discovery; Prompt 2 cho AI Advisory Council Continuation.
- Prompt 2 được tạo sẵn nhưng chỉ được gửi sau khi kết thúc thảo luận Giai đoạn 1; không được giả định trước kết quả SRC hay transcript. Khi nhận, AI đọc history thực tế, lập Continuity Map và tiếp tục, không reset.
- Giai đoạn 1 khởi tạo bằng vấn đề PO/Research Contract và toàn bộ kết quả SRC trong Conversation Topic/ngữ cảnh của AI Conversation. **Không gửi Prompt 2 trước Giai đoạn 1.**
- Không tạo prompt thứ ba, Research Command thứ hai hoặc Council Handoff. Không dùng câu kết cũ “Và đây là nghiên cứu của NotebookLM:” để chờ SRC vì SRC được gửi trước Prompt 2.
- Mỗi vấn đề chỉ xuất đúng hai khối prompt: Prompt 1 cho NBLM và Prompt 2 cho AI Conversation. Không xuất Research Contract, command, handoff, prompt trung gian hoặc phần phụ thành đầu ra riêng; Contract chỉ tích hợp gọn vào hai prompt.
- Cả hai tuân [AI Rulebook](docs/governance/AI_RULEBOOK.md): viết ít, hiểu nhanh, giải quyết nhiều; mỗi câu phải tạo giá trị, ý liên quan được gộp, bỏ lời dẫn/lặp/diễn giải thừa nhưng không mất dữ kiện, ràng buộc, kiểm chứng hay đầu ra.
- Prompt 1 theo ngưỡng vận hành nội bộ 3.200 ký tự; mục tiêu 2.500–2.700 ký tự để chừa 15–20% an toàn. Đây là ngưỡng thử nghiệm của PO, không phải giới hạn chính thức của Google; phải đếm ký tự trước khi xuất.
- Prompt 2 không có trần ký tự kỹ thuật nhưng tuyệt đối không đồng nghĩa viết dài: cô đọng tối đa, chỉ mở rộng phần thực sự cần cho phân tích, phản biện, kiểm chứng và continuation; không kéo dài bằng checklist, lặp role hoặc văn giải thích. Tuân theo [TWO_PROMPT_GENERATION_SPEC.md](docs/research/prompts/TWO_PROMPT_GENERATION_SPEC.md).
- Profile hiện tại của PO: ChatGPT + Gemini (Gehihi) + DeepSeek. ChatGPT thực hiện phân tích sâu nhất; Gemini nghiên cứu độc lập và phản biện; DeepSeek tham gia toàn bộ debate rồi viết Summary cuối. AI khác tùy lựa chọn PO.
- Nếu chọn Cassiopeia (chat.deepseek.com) ở Summarizer, phải thêm DeepSeek làm participant riêng; Summarizer-only không phải bằng chứng DeepSeek đã tranh luận.
- Nếu extension không nhận thêm Prompt 2 sau final summary hoặc không truyền đủ history, dùng continuation session với Research Contract, SRC Discovery Results, transcript đầy đủ Giai đoạn 1, Summary và Prompt 2 nguyên văn.
- Theo giao diện hiện quan sát: Rounds là số lượt mỗi AI trả lời trong từng vòng rồi final summary; Message to agents có round delivery và chỉ có khi Rounds từ 3 trở lên. Không coi field này là kênh gửi Prompt 2 hậu phiên. Cần PoC để xác minh.
- Mục tiêu 5.000–8.000 ký tự/tin nhắn là heuristic gửi nội dung dài, không phải giới hạn kỹ thuật chính thức của AI Conversation/Atlas. Log partial input 32.777/36.399 không đủ chứng minh hard limit 32.777.
- Ngưỡng nội bộ 3.200 ký tự cho mỗi nội dung gửi vào Gemini Notebook vẫn chỉ là quy ước từ thử nghiệm PO, không phải giới hạn chính thức của Google; không áp dụng cho AI Conversation.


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


## 12. Ranh giới năm tầng và dịch vụ xuyên suốt

- **Tầng 1 — Idea & SRC:** chatbot tạo đúng hai prompt; Prompt 1 cho NBLM tìm SRC, Prompt 2 cho AI Conversation và chỉ gửi sau Giai đoạn 1.
- **Tầng 2 — AI Advisory Council:** PO chủ trì; ChatGPT phân tích sâu, Gemini phản biện, DeepSeek tham gia và tổng hợp. Membership do PO chọn.
- **Tầng 3 — Builder:** AI Studio Build tạo scaffold/prototype khi cần; PO review artifact.
- **Tầng 4 — Platform Enablement:** chuẩn bị và kiểm chứng nền tảng cho Tầng 5; không làm backlog hoặc hoàn thiện sản phẩm.
- **Tầng 5 — AI Organization & SDLC:** Paperclip quản trị organization/Agent; LangGraph điều phối workflow; Workforce thực thi; Runtime/AI Access kết nối model/tool; QA gates kiểm soát; Product Delivery bàn giao.
- **NotebookLM:** Knowledge & Memory Service, không phải tầng/source of truth và không có quyền phê duyệt.
- **GitHub:** System of Record cho brief/decision đã duyệt, source, branch, commit, PR, Issues/Projects và evidence.
- **Execution Security:** policy xuyên tầng theo MEM-007; Gateway chưa triển khai. Paperclip approval/LangGraph interrupt không thay thế OS isolation.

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

