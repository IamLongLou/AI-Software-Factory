# Tầng 2 — Ban tham mưu AI: AI Conversation

**Ngày chấp thuận định hướng:** 2026-11-30  
**Trạng thái:** Thiết kế đã được Product Owner chốt; công cụ quản lý tab/room và tích hợp trình duyệt chưa được triển khai hoặc xác minh.  
**Mô hình:** Web-tab first.

## 1. Quyết định cốt lõi

Tầng 2 sử dụng **AI Conversation** làm không gian giao tiếp trung tâm. Người dùng tự mở các tab Web AI, đăng nhập bằng tài khoản của mình và chọn tab tham gia phòng. AI Conversation Manager liên kết tab với participant, điều phối việc gửi yêu cầu, nhận phản hồi, chuyển ý kiến giữa các AI và lưu lịch sử chung.

Đây là phòng hội thoại đa AI được điều phối từ các tab Web, không phải một chatbot đơn lẻ và cũng không mặc định gọi API. Các AI Web không tự chia sẻ lịch sử; Manager phải chuyển có chọn lọc prompt, context và phản hồi liên quan giữa các tab.

Product Owner luôn giữ quyền chủ trì. Manager không được tự đăng nhập bằng cách lấy cookie/session, tự quyết định thay con người hoặc tìm cách vượt hạn mức của nhà cung cấp.

Phân biệt:
- **AI Conversation:** phòng hội thoại chung, hiển thị các participant và luồng trao đổi.
- **AI Conversation Manager:** công cụ điều phối tab, lượt nói, context, quota/status và lịch sử.
- **AI Debate:** mode phản biện có cấu trúc bên trong phòng, không phải tên thay thế cho Tầng 2.

## 2. Provider pool khởi đầu

Năm provider khởi đầu đã được Product Owner chọn:

| Provider | Web participant | Điều kiện tham gia |
|---|---|---|
| ChatGPT | ChatGPT Web tab | Người dùng mở tab và đăng nhập; tab còn khả dụng |
| Gemini | Gemini Web tab | Người dùng mở tab và đăng nhập; tab còn khả dụng |
| DeepSeek | DeepSeek Web tab | Người dùng mở tab và đăng nhập; tab còn khả dụng |
| Qwen | Qwen Web tab | Người dùng mở tab và đăng nhập; tab còn khả dụng |
| Kimi | Kimi Web tab | Người dùng mở tab và đăng nhập; tab còn khả dụng |

Provider pool là danh sách nền tảng được hỗ trợ về mặt thiết kế, không có nghĩa năm tab phải luôn được mở. Người dùng có thể mở một, một số hoặc tất cả tab. Provider khác có thể được bổ sung sau qua adapter phù hợp.

Một tab Web hợp lệ, đã bind tương ứng một participant/session đang kết nối. Nếu mở ba tab AI khác nhau và cả ba đều truy cập được, phòng có thể điều phối ba participant. Số participant active thực tế phụ thuộc số tab người dùng đã mở/bind và còn khả dụng, không phải giới hạn cố định 3 hoặc 5. Tab đóng, mất đăng nhập, hết phiên, lỗi trang hoặc bị provider giới hạn thì participant chuyển unavailable/disconnected.

Mở nhiều tab cùng một provider có thể tạo nhiều tab participant về mặt giao diện, nhưng **không tạo thêm quota hoặc quyền sử dụng**; các tab có thể dùng chung hạn mức tài khoản.

## 3. Tab-first model

### 3.1 Vòng đời tab

1. Người dùng tự mở tab trang Web AI và tự đăng nhập.
2. Trong AI Conversation, người dùng chọn Add/Bind Tab để gắn tab vào room.
3. Manager nhận diện hostname/provider và trạng thái truy cập; người dùng xác nhận nếu nhận diện chưa chắc chắn.
4. Người dùng gán tên hiển thị/role, ví dụ Primary, Peer, Architect, Critic hoặc Researcher.
5. Manager gửi prompt/context vào đúng tab và đọc phản hồi để đưa về room, trong giới hạn kỹ thuật và điều khoản được phép.
6. Nếu tab không còn khả dụng, Manager đánh dấu disconnected/unavailable; người dùng có thể kết nối lại.

Tab được bind không đồng nghĩa Manager được truy cập toàn bộ browser profile, password, cookie hoặc dữ liệu cá nhân khác. Quyền extension/browser phải giới hạn ở tab do người dùng chủ động chọn.

### 3.2 Số lượng AI trong phòng

Không đặt giới hạn cứng ở mức kiến trúc là 3 hoặc 5 AI. Với Web-tab mode, số participant Web đang hoạt động bị giới hạn bởi số tab hợp lệ mà người dùng đã mở và bind vào phòng.

- Số Web participant active không vượt quá số tab AI đã bind và còn khả dụng.
- Tab bị đóng hoặc lỗi thì participant rời trạng thái active; lịch sử room vẫn được giữ.
- Số tab có thể mở phụ thuộc trình duyệt, RAM, hiệu năng máy, chính sách website và session/account.
- Số request chạy đồng thời có thể thấp hơn số tab; Manager phải có concurrency setting, queue và back-pressure.
- Không coi provider trong danh sách hỗ trợ là participant active nếu chưa có tab được bind.

### 3.3 Chế độ hội thoại

1. **Direct Chat:** gửi tin tới một tab/participant.
2. **Broadcast:** gửi cùng yêu cầu tới các tab đã chọn.
3. **Sequential:** gửi lần lượt; kết quả participant trước được chuyển cho participant tiếp theo.
4. **Mention / Ask:** chỉ participant được gọi tên mới trả lời.
5. **Roundtable:** các participant đã chọn lần lượt nêu đánh giá độc lập.
6. **Debate:** chuyển lập luận qua lại giữa các tab theo số vòng giới hạn.
7. **Synthesis:** tổng hợp câu trả lời, bằng chứng, trade-off và bất đồng chưa giải quyết.

Người dùng có thể tham gia, ngắt lời, pause, stop hoặc kết thúc room bất cứ lúc nào. Không bắt buộc mọi AI trả lời mọi tin nhắn. Không dùng đa số phiếu làm bằng chứng đúng; Product Owner quyết định cuối cùng.

### 3.4 Membership linh hoạt, phân tích sâu và tổng hợp cuối

- Product Owner chọn số lượng và danh sách AI participant cho từng room/session; không hard-code Hội đồng toàn Factory chỉ có ba thành viên.
- Cấu hình cốt lõi PO hiện tại muốn dùng là **ChatGPT + Gemini (Gehihi) + DeepSeek**. Đây là profile của PO, không phải giới hạn membership cho người dùng khác.
- **ChatGPT — Lead Deep Researcher / Lead Deep Analyst:** participant đầy đủ; được giao độ sâu nghiên cứu cao nhất, thêm một lượt phân tích chuyên sâu về logic, giả định, phản ví dụ, trường hợp biên, trade-off, hệ quả bậc hai, rủi ro và điều kiện khiến khuyến nghị thay đổi.
- **Gemini (Gehihi) — Independent Researcher / Challenger:** participant đầy đủ; nghiên cứu độc lập, đưa phương án thay thế, chất vấn giả định và phản biện cả ChatGPT lẫn DeepSeek.
- **DeepSeek — Council Participant & Lead Synthesizer:** phải tham gia các vòng phân tích/phản biện như một participant bình đẳng; sau các vòng, DeepSeek viết báo cáo tổng hợp cuối.
- Nếu giao diện Summarizer hiển thị Cassiopeia (chat.deepseek.com), chọn Cassiopeia làm Summarizer và đồng thời thêm DeepSeek vào danh sách participant. Summarizer-only không chứng minh DeepSeek đã tham gia tranh luận.
- AI khác có thể được thêm theo nhu cầu PO. Vai trò là hợp đồng nhiệm vụ, không phải bảo đảm kỹ thuật về compute/token hoặc chất lượng nội tại của model.
- Các AI đọc và phản hồi lập luận của nhau; không chỉ tạo báo cáo độc lập rồi ghép lại. Không dùng đa số phiếu thay bằng chứng và không ép đồng thuận.
- ChatGPT ở bước tạo prompt không tự động là participant; PO phải chọn/bind ChatGPT nếu muốn nó tham gia.
- DeepSeek là đầu mối tổng hợp mặc định nếu được PO chọn. Nếu không khả dụng, PO chọn người tổng hợp thay thế và Summary phải ghi rõ thay đổi.
- Membership, role, status và kết quả từng participant được ghi nhận theo phiên.

### 3.5 Luồng nghiên cứu hai prompt, hai giai đoạn

- Chatbot tạo Prompt 1 cho Gemini Notebook SRC Discovery và Prompt 2 cho AI Advisory Council Continuation **cùng lúc**, dựa trên một Research Contract.
- PO chạy Prompt 1 trước; đưa vấn đề gốc/Research Contract cùng SRC Discovery Results vào Conversation Topic/ngữ cảnh khởi tạo AI Conversation. Giai đoạn đầu diễn ra **khi Prompt 2 chưa được gửi**.
- Sau khi cuộc thảo luận đầu tiên kết thúc, PO gửi Prompt 2 đã được tạo từ đầu. Prompt 2 yêu cầu AI đọc history thực tế, lập Continuity Map và tiếp tục từ những gì đã có; không giả định nội dung SRC/thảo luận, không làm lại từ đầu.
- Nếu extension không cho gửi tiếp sau final summary hoặc không cấp history đầy đủ cho participant, dùng continuation session mới và chuyển Research Contract + SRC + transcript Giai đoạn 1 + Summary + Prompt 2. Không chỉ dựa vào summary nếu cần truy vết chi tiết.
- Chi tiết chuẩn nằm trong [Đặc tả luồng Tầng 1–2](tier-1-2-research-council-workflow.md) và [Thiết kế hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md).

### 3.6 Scheduled Prompt / Phase Transition (PoC)

AI Conversation UI có trường **Message to the agents during the conversation** và **Round in which the message is delivered** theo giao diện PO đã cung cấp. Có thể đánh giá việc đặt Prompt 2 vào đây để tự chuyển từ Phase 1 sang Phase 2 trong cùng phiên. Ví dụ cấu hình thử nghiệm: 6 rounds, giao Prompt 2 ở Round 4.

Không được coi đây là năng lực đã triển khai: semantics thời điểm giao, delivery tới participant, history visibility và vị trí final summary đều cần PoC. Xem [PoC Scheduled Message](../../research/ai-coordination/scheduled-message-phase2-poc.md). Manual-first continuation vẫn là fallback cho đến khi nghiệm thu.

## 4. Context chung và chuyển tiếp giữa các tab

Các tab Web không tự chia sẻ context. Manager tạo context packet và đưa vào từng tab theo phạm vi được phép:

1. **Project Context:** mục tiêu, mô tả project, kiến trúc, repository/branch, tài liệu và quyết định được phép chia sẻ.
2. **Live Discussion:** message gần nhất, ý kiến cần phản hồi, lập luận, câu hỏi và phản biện từ participant khác.
3. **Work State:** Issue/Task ID, trạng thái, owner, branch/commit/PR, diff, test/build evidence, blocker và next action.

Manager không nhất thiết gửi toàn bộ lịch sử room cho mọi tab. Phải ghi nguồn message được chuyển, participant nhận, thời điểm và context snapshot. Khi rút gọn context, phải giữ liên kết tới message gốc, phân biệt fact/assumption/proposal/approved decision và không âm thầm bỏ qua bất đồng.

Repository transcript Private không được tự động chia sẻ cho participant. Chỉ cấp dữ liệu do Product Owner cho phép. Factory Public chỉ lưu decision/tóm tắt đã làm sạch và được phép công bố.

## 5. Quota và khả năng tiếp tục

Quota đi theo tài khoản/provider/service, **không đi theo số tab**. Nhiều tab cùng đăng nhập một tài khoản không nhân quota, không tạo thêm lượt sử dụng và không được dùng để vượt rate limit.

Trạng thái tối thiểu:
- **AVAILABLE:** tab truy cập được, có thể nhận prompt.
- **BUSY:** đang xử lý lượt trước.
- **NEEDS_USER_ACTION:** cần người dùng đăng nhập/xác minh hoặc thao tác trên trang.
- **RATE_LIMITED:** provider hiển thị giới hạn/hạn mức.
- **DISCONNECTED:** tab đóng hoặc mất kết nối.
- **ERROR:** lỗi trang/điều khiển/đọc kết quả.
- **UNKNOWN:** không có cách xác minh quota.

Không đoán quota còn lại nếu Website không hiển thị. Khi provider giới hạn, Manager dừng gửi tới tab đó, giữ lịch sử room và báo người dùng; có thể đợi, chọn provider/tab khác đã khả dụng hoặc tiếp tục thủ công. Không tự xoay account, mở tab lặp để né giới hạn, bypass CAPTCHA, rate limit hoặc cơ chế anti-abuse.

## 6. AI Conversation Manager — năng lực logic

1. **Room & Participant Registry:** room, người sở hữu, tab được bind, provider, tên hiển thị, role và status.
2. **Browser Tab Connector:** liên kết tab người dùng đã chọn; chỉ tương tác với tab được cấp quyền.
3. **Conversation UI:** danh sách participant, luồng message, mention, response, trạng thái tab, pause/stop.
4. **Turn & Debate Orchestrator:** Direct/Broadcast/Sequential/Roundtable/Debate/Synthesis; số vòng, timeout, cancel và queue.
5. **Context/Handoff Manager:** context packet theo participant và nguồn message chuyển tiếp.
6. **Quota/Availability Guard:** status khi quan sát được, concurrency, back-pressure và fallback thủ công.
7. **Conversation/Event Store:** message, participant, thời điểm, trạng thái, nguồn và artifact để mở lại room/resume.
8. **Approval & Privacy Gate:** kiểm soát nội dung gửi tới từng tab/provider; yêu cầu user action khi cần.
9. **Audit/Observability:** action, tab ID nội bộ, hostname, status, lỗi và thời điểm; không ghi cookie/password/session token.
10. **Decision/Artifact Publisher:** brief, decision proposal, report và handoff; chỉ publish sau review/approval.

Đây là logical responsibilities, không yêu cầu tạo nhiều microservice. Discover/Evaluate công cụ browser orchestration/extension có sẵn trước khi tự viết UI hoặc tab automation.

## 7. Web-first, API là kênh bổ sung tùy chọn

Mặc định Tầng 2 là Web-tab mode. Không yêu cầu người dùng có API key để bắt đầu thảo luận đa AI.

API connector có thể được nghiên cứu như channel bổ sung khi cần automation ổn định hoặc usage metadata. API participant phải được hiển thị riêng là API channel, không giả vờ là Web tab. API quota/billing tách khỏi quota/tài khoản Web; ChatGPT Web subscription không bao gồm OpenAI API usage.

Không triển khai API, tạo key hoặc bật billing chỉ bởi quyết định này.

## 8. Bảo mật và giới hạn

- Người dùng mở tab và đăng nhập; không yêu cầu cung cấp password cho Manager.
- Không trích xuất/lưu cookie, access token, session secret hoặc browser profile cá nhân.
- Chỉ bind tab người dùng chọn; quyền extension phải tối thiểu và có thể revoke.
- Browser automation/extension chỉ dùng theo điều khoản và cơ chế được provider cho phép. Không dùng private endpoint, bypass CAPTCHA, anti-bot hoặc rate limit.
- Nếu trang thay đổi hoặc không thể thao tác ổn định, chuyển sang human-mediated copy/paste.
- Không đưa secret, thông tin cá nhân, source code private hoặc private transcript vào provider chưa được đánh giá data policy và chưa được duyệt.
- AI Conversation Tầng 2 không có quyền thực thi trên máy. Mọi file/CLI/Git/package manager/GUI ở tầng sau tiếp tục tuân thủ MEM-007; Execution Gateway hiện chưa triển khai.

## 9. Tiêu chí nghiệm thu trước khi triển khai

- Người dùng có thể mở/bind/unbind tab tường minh.
- Mỗi tab được nhận diện provider và trạng thái; không tự suy đoán nếu chưa chắc.
- Số participant active thay đổi theo tab bound/available; tab đóng thì participant disconnected nhưng lịch sử còn.
- Direct/Broadcast/Sequential/mention gửi đúng tab và xác định được nguồn phản hồi.
- Có thể chuyển câu trả lời sang tab khác để phản biện; mọi chuyển tiếp truy vết được.
- Context ba lớp được cấp theo tab; không tự gửi toàn bộ transcript private.
- Có queue, concurrency limit, timeout, pause/stop và xử lý partial failure.
- Ghi nhận rate-limit hoặc user action khi quan sát được; không tìm cách vượt quota.
- Không lưu password/cookie/token; quyền tab có thể thu hồi.
- Có human-mediated fallback nếu automation không khả dụng hoặc không được provider cho phép.
- Không gọi API hay phát sinh chi phí nếu chưa có channel, credential và approval riêng.

## 10. Lộ trình

1. **Discover:** đánh giá browser extension/tab automation, browser side panel và công cụ điều phối Web UI có sẵn.
2. **Evaluate:** thử 2 tab trước (ví dụ ChatGPT + Gemini), sau đó 3–5 tab; đo độ ổn định, nhận diện, gửi/nhận, context handoff, recovery, RAM, quyền và policy.
3. **MVP:** room UI + bind/unbind tab + message/event log + Direct/Broadcast + human-mediated handoff + pause/stop.
4. **Multi-AI:** bổ sung Sequential, Roundtable, Debate, Synthesis và provider pool đầy đủ.
5. **Hardening:** permission minimization, quota/status detection, context controls, redaction, audit và fallback.
6. **API optional:** chỉ nghiên cứu sau khi Web-tab MVP có số liệu hoặc có use case yêu cầu; tách quota/billing và channel khỏi Web participant.

Chưa chọn hoặc cài extension/framework cụ thể. LangGraph, AutoGen, CrewAI, LiteLLM, OpenRouter hoặc công cụ browser khác chỉ là ứng viên Discover/Evaluate, không phải stack đã chốt.

## 11. Tài liệu liên quan

- [FACTORY_ARCHITECTURE.md](../factory-architecture.md)
- [OPERATING_MODEL.md](../../operations/operating-model.md)
- [TOOLING_LANDSCAPE.md](../../research/tooling-landscape.md)
- [APPROVED_DECISIONS.md](../../operations/ai-coordination/memory/APPROVED_DECISIONS.md)
- [AI_WORKFLOW.md](../../operations/ai-coordination/AI_WORKFLOW.md)
- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md)
