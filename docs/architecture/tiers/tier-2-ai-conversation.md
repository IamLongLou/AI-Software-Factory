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

PO chọn membership cho từng session; profile hiện tại:
- **ChatGPT:** Lead Deep Researcher/Analyst, phân tích sâu, logic, giả định, phản ví dụ, edge case, trade-off và risk.
- **Gemini/Gehihi:** Independent Researcher/Challenger, nghiên cứu độc lập, đưa phương án khác, phản biện ChatGPT/DeepSeek.
- **DeepSeek:** participant trong toàn bộ debate và Lead Synthesizer cuối.

AI khác tùy PO. Vai trò là nhiệm vụ, không bảo đảm năng lực nội tại của model. ChatGPT ở bước tạo prompt không tự động là participant; PO phải bind nếu muốn nó tham gia.

Nếu UI chọn Cassiopeia (chat.deepseek.com) làm Summarizer, vẫn phải thêm DeepSeek vào participant list. Nếu DeepSeek unavailable, PO chọn người tổng hợp thay thế và Summary ghi rõ.

## 5. Hai prompt, hai giai đoạn

**Luồng:** PO Problem → chatbot tạo đồng thời P1 + P2 → P1/NBLM tìm SRC → PO chọn nguồn → vấn đề + SRC mở phase 1 → P2 → phase 2 → DeepSeek Summary → PO decision.

- **P1:** NBLM SRC Discovery.
- **P2:** AI Council Continuation; tạo sẵn nhưng chỉ gửi sau phase 1.
- P2 đọc history thật, lập Continuity Map và tiếp tục; không giả định SRC/transcript, reset hoặc lặp phần đã xong.
- Mất history: continuation session nhận Research Contract + SRC + transcript + Summary phase 1 + P2 nguyên văn.

Chuẩn sinh: [TWO_PROMPT_GENERATION_SPEC](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md). P1 tối đa theo ngưỡng nội bộ 3.200 ký tự (mục tiêu 2.500–2.700); P2 không có trần kỹ thuật nhưng phải theo **Triết lý Tinh-gọn-mạnh**. Không tạo prompt/command/handoff thứ ba.

### Scheduled Prompt — PoC

Có thể thử đặt P2 vào **Message to the agents during the conversation** và chọn delivery round (ví dụ Round 4/6). Timing, delivery, history visibility và final-summary order chưa xác minh; manual-first vẫn là chuẩn đến khi [PoC](../../research/ai-coordination/scheduled-message-phase2-poc.md) đạt.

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

## 11. Lộ trình

1. **Discover:** extension/tab automation, side panel và browser orchestration có sẵn.
2. **Evaluate:** thử 2 tab rồi 3–5; đo send/receive, context, recovery, permission, policy, RAM và độ ổn định.
3. **MVP:** room, bind/unbind, event log, Direct/Broadcast, manual handoff, pause/stop.
4. **Multi-AI:** Sequential, Roundtable, Debate, Synthesis và provider pool.
5. **Hardening:** permission, quota/status, context, redaction, audit, fallback.
6. **API optional:** chỉ khi có use case/đo lường từ Web-tab MVP; tách channel và quota.

Chưa chọn/cài extension/framework cụ thể. LangGraph, AutoGen, CrewAI, LiteLLM, OpenRouter và browser tools là ứng viên Discover/Evaluate, không phải stack đã chốt.

**Tài liệu liên quan:** [Factory Architecture](../factory-architecture.md) · [Tier 1–2 Workflow](tier-1-2-research-council-workflow.md) · [Tooling Landscape](../../research/tooling-landscape.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).