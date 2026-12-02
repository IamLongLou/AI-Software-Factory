# Tầng 2 — AI Conversation / Ban tham mưu AI

**Mô hình:** Web-tab first · **PO chủ trì và quyết định cuối.**  
**Trạng thái:** Định hướng đã chốt; tab manager/connector chưa triển khai hoặc xác minh.

## 1. Quyết định kiến trúc

AI Conversation là phòng hội thoại chung; **AI Conversation Manager** điều phối tab, participant, lượt nói, context, trạng thái và history. Người dùng tự mở/đăng nhập tab Web AI và chủ động bind vào room.

Đây không phải chatbot đơn lẻ hoặc API-first. Các AI Web không tự chia sẻ history; Manager phải chuyển có chọn lọc context và phản hồi. **AI Debate** là mode phản biện trong room, không phải tên khác của Tầng 2.

PO chủ trì; Manager không lấy cookie/session, tự quyết định thay PO hoặc né quota.

## 2. Provider pool

| Provider | Channel mặc định | Điều kiện |
|---|---|---|
| ChatGPT | Web tab | Người dùng mở/đăng nhập; tab khả dụng |
| Gemini | Web tab | Như trên |
| DeepSeek | Web tab | Như trên |
| Qwen | Web tab | Như trên |
| Kimi | Web tab | Như trên |

Pool là danh sách hỗ trợ thiết kế, không yêu cầu mở đủ tab. Một tab được bind và khả dụng tương ứng một participant active; số lượng phụ thuộc tab thực tế, không hard-code 3/5. Nhiều tab cùng account **không nhân quota**. Provider khác chỉ bổ sung sau đánh giá/approval.

## 3. Tab-first operation

### Vòng đời tab

1. Người dùng mở/đăng nhập Web AI và chọn Add/Bind Tab.
2. Manager nhận diện provider/hostname; PO xác nhận nếu chưa chắc.
3. PO gán tên/role; Manager gửi prompt, nhận phản hồi và cập nhật status.
4. Tab đóng, mất phiên hoặc lỗi → participant unavailable/disconnected; history room được giữ.

Bind tab không cấp quyền truy cập browser profile, password, cookie hoặc dữ liệu khác. Quyền extension phải giới hạn vào tab người dùng chọn và có thể revoke.

### Participant và concurrency

- Active participant không vượt số tab bound, available.
- RAM, browser/session và policy provider có thể giới hạn số tab thực tế.
- Concurrency có thể thấp hơn số tab; cần queue, timeout và back-pressure.
- Không đánh dấu provider là active nếu chưa bind tab hợp lệ.

### Modes

| Mode | Hành vi |
|---|---|
| Direct | Gửi một participant |
| Broadcast | Gửi nhiều participant |
| Sequential | Chuyển kết quả theo chuỗi |
| Mention/Ask | Chỉ participant được gọi trả lời |
| Roundtable | Các participant nêu quan điểm độc lập |
| Debate | Phản biện qua số vòng giới hạn |
| Synthesis | Tổng hợp evidence, trade-off và dissent |

PO có thể tham gia, ngắt lời, pause, stop hoặc kết thúc room. Không bắt buộc mọi AI trả lời mọi lượt; đa số phiếu không thay bằng chứng.

## 4. Membership và vai trò

PO chọn membership cho từng session; cấu hình hội đồng hiện tại:
- **ChatGPT:** Lead Analyst — phân tích sâu, logic, giả định, kiến trúc, phản ví dụ, trade-off và risk.
- **DeepSeek:** Critical Reviewer — tìm lỗ hổng, mâu thuẫn, phản ví dụ và claim thiếu căn cứ.
- **Grok:** Independent Challenger — lập trường độc lập, thách thức đồng thuận và đề xuất phương án khác.
- **Qwen:** Technical Reviewer — tính khả thi, giới hạn kỹ thuật và điều kiện vận hành.
- **Gemini Web:** Final Summarizer-only; không tham gia debate.
- **NotebookLM:** SRC Evidence Discovery ở bước trước cuộc họp; không phải participant/summarizer của phiên này.

Vai trò là nhiệm vụ được giao, không bảo đảm năng lực nội tại của model. PO có thể thay đổi membership; một AI chỉ được tính là participant khi đã bind tab và nhận lượt. Summarizer được cấu hình riêng và không được tính vào bốn participant.

## 5. Hai prompt và hội đồng nhận SRC theo vòng

**Luồng:** PO Problem → chatbot tạo P1 + P2 cùng lúc → chạy P1/NotebookLM → PO kiểm tra SRC Evidence Pack → cấu hình AI Conversation với P2 ở Conversation Topic và SRC pack ở Message to agents → debate → Gemini Summary → PO decision.

- **P1:** NotebookLM SRC Evidence Discovery; đầu ra là Source Register, Claim–Evidence Map, Conflicts & Gaps và Handoff Notes. NotebookLM không viết kết luận kiến trúc/proposal.
- **P2:** Council Debate & Evidence Review; đặt trong Conversation Topic, định hướng cả bốn vòng và Final Summary.
- **Message to agents:** đặt toàn bộ SRC Evidence Pack đã được PO kiểm tra; chọn giao ở Round 3. Nội dung phải chuẩn bị trước khi bắt đầu session.
- **Rounds = 4:** mỗi participant trả lời một lượt mỗi round, cộng Final Summary Round riêng. Round 1–2 là nhận định/tranh luận trước SRC; Round 3 là evidence review; Round 4 là rebuttal/revision; Gemini chỉ tổng hợp cuối.
- UI mô tả Message tới tất cả agents ở đầu round được chọn; việc delivery, history visibility, payload và partial input vẫn phải PoC, không coi là đã được xác minh.
- P1 mục tiêu 2.500–2.700 ký tự, không vượt ngưỡng vận hành nội bộ 3.200; không phải giới hạn chính thức của Google. P2 không có trần kỹ thuật nhưng phải theo AI Rulebook.
- Không tạo prompt/command/handoff thứ ba. Nếu nhập liệu thiếu hoặc sai khác, dừng và xác minh; không coi UI báo thao tác hoàn tất là bằng chứng nội dung đã nhận đủ.

Chuẩn sinh: [TWO_PROMPT_GENERATION_SPEC](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 6. Context và handoff giữa tab

Manager cấp context theo ba lớp, tùy quyền:
1. **Project Context:** mục tiêu, architecture, repo/branch, tài liệu và decisions được phép.
2. **Live Discussion:** message, claim, phản biện và câu hỏi cần participant xử lý.
3. **Work State:** Issue/Task, owner, status, branch/commit/PR, diff, test, blocker và next action.

Mỗi lần chuyển phải ghi nguồn message, participant nhận, thời điểm và context snapshot. Khi rút gọn phải giữ link tới nội dung gốc, phân biệt fact/assumption/proposal/approved decision và không bỏ dissent âm thầm.

Private transcript không tự động chia sẻ. Chỉ cấp dữ liệu PO cho phép; Factory Public chỉ lưu nội dung đã làm sạch và được duyệt.

## 7. Quota và status

Quota thuộc account/provider, không thuộc tab. Không đoán quota nếu website không cung cấp; không xoay account, bypass CAPTCHA/anti-bot/rate limit hoặc dùng nhiều tab để né hạn mức.

| Status | Ý nghĩa / hành động |
|---|---|
| AVAILABLE | Nhận prompt được |
| BUSY | Đang xử lý |
| NEEDS_USER_ACTION | Cần đăng nhập/xác minh/thao tác của người dùng |
| RATE_LIMITED | Provider báo giới hạn; dừng gửi |
| DISCONNECTED | Tab đóng/mất kết nối |
| ERROR | Lỗi trang/điều khiển/đọc kết quả |
| UNKNOWN | Không xác minh được |

Khi lỗi/hết quota: giữ history, đánh dấu unavailable, báo PO; chờ hoặc dùng provider/tab đã allowlist hay copy/paste thủ công. Không tự đổi account/bật billing.

## 8. AI Conversation Manager — logical responsibilities

| Năng lực | Trách nhiệm |
|---|---|
| Room/Participant Registry | Room, owner, tab, provider, role, status |
| Browser Connector | Chỉ thao tác tab được bind |
| Conversation UI | Message, participant, status, mention, pause/stop |
| Turn/Debate Orchestrator | Modes, rounds, queue, timeout, concurrency |
| Context/Handoff Manager | Context packet và nguồn chuyển tiếp |
| Quota/Availability Guard | Status quan sát được, back-pressure, fallback |
| Event Store | Message, participant, timestamp, state, artifact, resume |
| Approval/Privacy Gate | Kiểm tra nội dung trước khi gửi provider |
| Audit/Observability | Action, tab ID nội bộ, hostname, lỗi; không log secret |
| Artifact Publisher | Brief/report/decision; chỉ publish sau approval |

Đây là logical capabilities, không yêu cầu tạo microservice riêng. Discover/Evaluate công cụ browser orchestration có sẵn trước khi tự xây tab automation.

## 9. Web-first, API tùy chọn

Web-tab là channel mặc định; người dùng không cần API key để bắt đầu. API chỉ bổ sung sau use case, approval, credential và xác minh quota/billing/data policy. API participant phải hiển thị là API channel; quota/billing tách Web. ChatGPT Web subscription không bao gồm OpenAI API usage.

## 10. Security và nghiệm thu

- Người dùng tự đăng nhập; không lấy/lưu password, cookie, access token hoặc session secret.
- Chỉ bind tab đã chọn; permission tối thiểu, có thể revoke.
- Không private endpoint, bypass CAPTCHA/anti-bot/rate limit; khi automation không ổn định/không được phép, dùng human copy/paste.
- Không gửi secret, dữ liệu cá nhân, private source/transcript tới provider chưa được đánh giá và duyệt.
- Tầng 2 không có local execution. Mọi CLI/filesystem/Git/package/GUI ở tầng sau tuân MEM-007; Execution Gateway chưa triển khai.

Trước khi triển khai phải chứng minh:
- Bind/unbind tường minh; nhận diện provider/status chính xác.
- Participant count theo tab active; giữ history khi tab disconnect.
- Modes gửi đúng participant và truy vết được phản hồi.
- Context ba lớp được cấp có kiểm soát; không phát tán private transcript.
- Queue/concurrency/timeout/pause/stop và partial-failure handling.
- Rate-limit/user-action status; không né quota.
- Không lưu credential; có human-mediated fallback.
- Không gọi API/phát sinh chi phí khi chưa được duyệt.


## 12. Universal Connector Layer — đề xuất nghiên cứu

**Trạng thái:** OPEN / PROPOSED; không thay baseline Web-tab first và chưa được PO phê duyệt.

Tool Tầng 2 cần một lõi điều phối độc lập provider và các adapter thay thế được:
- **Browser/Web Connector:** chatbot website và notebook; chỉ thao tác tab/WebView do PO chọn.
- **ACP Agent Connector:** coding agent tương thích ACP; một phiên agent qua client, không mặc nhiên là phiên chat đang mở trong IDE.
- **IDE-native Connector:** chỉ dùng API/plugin/bridge được vendor hỗ trợ.
- **Provider API Connector:** channel riêng, credential/billing/quota/data policy riêng.
- **MCP Client:** gọi tools/resources/prompts; không coi MCP là giao thức chat tổng quát.

Mỗi connector công bố capability, trạng thái kết nối, session, send/receive/completion/cancel, context/attachment, user-action, quota và lỗi. Phân biệt DISPATCHED, ACCEPTED và COMPLETED; không giả định các endpoint có năng lực giống nhau.

Ưu tiên tái sử dụng workflow engine, host abstraction, bridge, provider adapters, persistence và recovery hiện có của [Multi-AI Chat Desktop](https://github.com/IamLongLou/multi-ai-chat-desktop/tree/feature/ai-advisory-council). Host API của ứng dụng là interface nội bộ, không phải public SDK; provider mapping với council pool Factory còn gap. Chi tiết và PoC tại [nghiên cứu Universal AI Connector Tầng 2](../../research/ai-coordination/tier-2-universal-ai-connectors.md).

Junie Lite là endpoint PoC ban đầu, không phải dependency kiến trúc. ACP/Junie CLI có thể tạo phiên agent riêng; chưa có bằng chứng nó điều khiển được đúng phiên chat JetBrains AI đang mở. Connector Tầng 2 chỉ làm chat/handoff; nếu agent đọc/ghi workspace hoặc chạy CLI/build/test thì capability đó thuộc Tầng 5, phải tuân MEM-007, Execution Gateway và approval. ACP/MCP không tự thay thế sandbox hoặc Gateway.

## 11. Lộ trình

1. **Discover:** extension/tab automation, side panel và browser orchestration có sẵn.
2. **Evaluate:** thử 2 tab rồi 3–5; đo send/receive, context, recovery, permission, policy, RAM và độ ổn định.
3. **MVP:** room, bind/unbind, event log, Direct/Broadcast, manual handoff, pause/stop.
4. **Multi-AI:** Sequential, Roundtable, Debate, Synthesis và provider pool.
5. **Hardening:** permission, quota/status, context, redaction, audit, fallback.
6. **API optional:** chỉ khi có use case/đo lường từ Web-tab MVP; tách channel và quota.

Chưa chọn/cài extension/framework cụ thể. LangGraph, AutoGen, CrewAI, LiteLLM, OpenRouter và browser tools là ứng viên Discover/Evaluate, không phải stack đã chốt.

**Tài liệu liên quan:** [Factory Architecture](../factory-architecture.md) · [Tier 1–2 Workflow](tier-1-2-research-council-workflow.md) · [Tooling Landscape](../../research/tooling-landscape.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).