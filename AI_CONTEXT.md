# AI_CONTEXT.md — Quy tắc chung của Factory

Tài liệu này áp dụng cho mọi AI assistant, Orchestrator và Agent làm việc trong repository này. Đây là repository **Public**; mọi nội dung được commit phải được xem là công khai.

## 1. Định danh và quyền quyết định

- Repository này là monorepo dùng chung của **AI Software Factory**, không phải thư mục nguồn của một sản phẩm duy nhất.
- Người dùng là Commander / Founder / Product Owner và người ra quyết định cuối cùng.
- AI chỉ được nghiên cứu, đề xuất, triển khai và xác minh trong phạm vi được giao. Không được âm thầm định nghĩa lại mục tiêu, yêu cầu, kiến trúc hoặc ưu tiên.
- Phân biệt rõ quyết định ĐÃ DUYỆT, phương án ĐỀ XUẤT, câu hỏi CÒN MỞ và sự thật triển khai ĐÃ XÁC MINH.

## 2. Ranh giới repository

- Tệp ở root và `ai-coordination/` chứa chính sách cấp Factory, quy trình dùng chung, mẫu biểu và bộ nhớ vận hành AI Team.
- Mỗi sản phẩm hoặc thử nghiệm nằm dưới `projects/<project-id>/`.
- Mã nguồn, dependency, ví dụ môi trường, kiến trúc, ADR, task board, trạng thái và báo cáo riêng của project phải nằm trong thư mục project tương ứng.
- Không tạo cây mã nguồn sản phẩm mới tại root repository.
- Agent của một project không được sửa project khác hoặc chính sách cấp Factory nếu task không cấp rõ phạm vi đó.
- Mỗi project phải có README.md, AI_CONTEXT.md và PROJECT_STATE.md riêng.

## 3. Thứ tự tài liệu

Với mỗi task:
1. Đọc tệp này, README.md, PROJECTS.md và FACTORY_STATE.md.
2. Tra `FILE_MAP.md` để xác định tài liệu nguồn chuẩn phù hợp với loại thông tin cần đọc/sửa.
3. Đọc `ai-coordination/AI_WORKFLOW.md` và các quyết định đã duyệt có liên quan trong `ai-coordination/memory/`.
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

### AI Conversation — Tầng 1 (Web-tab first)
- Tầng 1 sử dụng AI Conversation; người dùng tự mở/đăng nhập và bind các tab Web AI làm participant.
- Provider pool khởi đầu: ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Một tab hợp lệ đã bind tương ứng một Web participant active; số participant thực tế phụ thuộc số tab đang mở/bind và còn khả dụng, không phải con số cố định.
- Nhiều tab cùng account không nhân quota. Không dùng tab để né rate limit, quota, CAPTCHA hoặc anti-abuse.
- API không phải channel mặc định; chỉ là bổ sung tùy chọn sau khi có approval, credential và xác minh quota/billing/data policy.
- Các tab Web không tự chia sẻ context; Manager chuyển có chọn lọc Project Context, Live Discussion và Work State, ghi nguồn chuyển tiếp và không gửi toàn bộ private transcript mặc định.
- Chỉ bind tab người dùng chủ động chọn; không lấy hoặc lưu password, cookie, token hay session secret. Quyền browser/extension phải tối thiểu và có thể revoke.
- Khi provider yêu cầu user action, giới hạn quota hoặc tab lỗi, đánh dấu status tương ứng; không tự xoay account hoặc tiếp tục gửi để vượt giới hạn.
- AI Debate là mode trong AI Conversation, có giới hạn vòng/concurrency/budget. AI không bỏ phiếu thay Product Owner.
- AI participant Tầng 1 không có quyền local execution/GitHub write mặc định; MEM-007 và approval gates ở các tầng sau vẫn giữ nguyên.

## 7. Kỹ thuật và bằng chứng

- Tuân theo kiến trúc và ADR của project được giao.
- Không tạo nguồn dữ liệu chuẩn trùng lặp cho code, UI, schema hoặc cấu hình.
- Rà soát diff và bằng chứng test thực tế; không suy luận rằng code hoạt động chỉ bằng cách đọc.
- Dùng chính xác các trạng thái PASS, FAIL, NOT_RUN, PREVIEW_ONLY và UNVERIFIED.
- Ghi commit SHA, lệnh, môi trường, kết quả và phát hiện chưa giải quyết.
- Giải thích các lựa chọn kỹ thuật quan trọng và phương án thay thế khi người dùng yêu cầu Engineering Learning Mode.

## 8. Quyền thực thi

Mọi hành động trên máy phải tuân theo MEM-007: **Workspace isolation, Gateway-only execution và Restricted GUI**. Local Environment & System Operations là năng lực vận hành quan trọng của Tầng 3: inventory môi trường, kiểm tra phiên bản, thiết lập IDE/SDK/dependency, đọc log, chẩn đoán lỗi, build/test và khắc phục trong phạm vi được cấp. Thay đổi hệ thống (cài JDK/IDE/plugin, PATH/JAVA_HOME, service hoặc cấu hình Windows) thuộc L3 và cần approval riêng, có nguồn/phiên bản, tác động, backup/rollback và log. Không chạy Administrator mặc định; không tắt Defender/Firewall/antivirus; không cho agent tự cấp quyền hoặc truy cập toàn bộ ổ đĩa.

Baseline PoC Tầng 3 theo MEM-012 là **IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot là fallback**. Đây là lựa chọn để kiểm chứng, không phải xác nhận đã cài, có entitlement, quota, API key hoặc Gateway. JetBrains Air không còn là thành phần mặc định. Execution Gateway chưa triển khai; chưa mở L1–L3 trên máy thật trước khi kiểm chứng đường thực thi Gateway-only. Nếu agent không thể bị buộc đi qua Gateway, phải tắt tool trực tiếp hoặc dùng disposable sandbox có ranh giới kỹ thuật đã kiểm tra.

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

- Dùng `FILE_MAP.md` làm bản đồ chức năng các tài liệu Markdown; không suy ra chức năng file chỉ từ tên.
- README của mỗi thư mục phải giải thích ranh giới thư mục và dẫn đến tài liệu chi tiết, không sao chép nội dung của tài liệu con.
- Comment trong code phải nêu ý định, invariant, trade-off, side effect hoặc ràng buộc quan trọng; không chỉ lặp lại cú pháp. Khi code đổi, comment phải được rà soát cùng diff và test.


## 12. Ranh giới điều hành bốn tầng và Orchestrator

- **Tầng 1–3 do Product Owner trực tiếp quản lý:** Tầng 1 là Ban tham mưu AI/AI Conversation; Tầng 2 là Builder tùy chọn (Google AI Studio); Tầng 3 là Local Engineering (IntelliJ, Cline/Roo Code và công cụ đã được duyệt). Không mô tả Orchestrator là lớp điều phối ngang điều khiển ba tầng này.
- **Tầng 4 là Orchestrated Product Factory:** Orchestrator chỉ bắt đầu điều phối sau khi Product Owner bàn giao Product Handover Package từ Tầng 3 và gói đạt Definition of Ready.
- Ở Tầng 4, Orchestrator phân tích gap, lập kế hoạch, gọi các agent/phòng ban chức năng, tạo Project Squad phù hợp, điều phối engineering/QA/security/DevOps/documentation/integration và thu thập evidence.
- GitHub Issues/Projects/Git/PR/Actions là nền tảng system-of-record và automation/quality; GitHub không phải Orchestrator.
- NotebookLM là Knowledge & Memory Service xuyên Tầng 1–4, hỗ trợ nghiên cứu/tra cứu/đối chiếu; không phải tầng riêng, không phải Orchestrator và không phải source of truth. Chỉ dùng nguồn đã chọn lọc và được phép chia sẻ; không giả định có sync GitHub tự động.
- Product Owner giữ quyền phê duyệt thay đổi scope/kiến trúc trọng yếu, quyền nhạy cảm, chi phí, merge/release/deploy và ngoại lệ policy. Agent không tự cấp quyền hoặc tự vượt approval gate.
- Execution Security (workspace isolation, Gateway-only execution, Restricted GUI) là ràng buộc xuyên suốt các hoạt động thực thi; Gateway hiện chưa triển khai, không được tuyên bố đã sẵn sàng.
- Mô hình trên là kiến trúc mục tiêu; không suy diễn rằng Orchestrator, agent registry, phòng ban hoặc workflow tự động đã được triển khai.
