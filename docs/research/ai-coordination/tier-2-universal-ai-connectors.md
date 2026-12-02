# Tầng 2 — Universal AI Connector: nghiên cứu kiến trúc

**Ngày:** 2026-12-02 · **Trạng thái:** Định hướng connector được PO chấp thuận; thiết kế chi tiết và PoC còn mở.  
**Mục tiêu:** mở rộng Multi-AI Chat Desktop thành workbench điều phối AI Web, GitHub, Project Viewer, IDE và coding agents; connector phải độc lập provider, công bố capability và có thể thay thế.

## 1. Yêu cầu đã làm rõ

Tool là orchestrator, không phải chatbot tự nghĩ prompt. Người dùng và ChatGPT chuẩn bị P1/P2; tool lưu lượt tham vấn, chuyển prompt/kết quả giữa các endpoint, hiển thị tiến trình, lưu transcript và cho phép PO duyệt/dừng.

Junie Lite chỉ là endpoint thử nghiệm đầu tiên. Tương lai cần mở rộng tới:
- Chatbot Web: ChatGPT, Gemini, DeepSeek, Qwen và các website phù hợp.
- AI trong IDE: IntelliJ IDEA, VS Code và IDE khác khi có kênh tích hợp được hỗ trợ.
- Coding agent: Junie CLI và agent tương thích ACP.
- API/service: provider API và MCP server khi capability phù hợp.

Không tuyên bố “hỗ trợ mọi chatbot” trước khi từng endpoint có adapter, capability và PoC.

## 2. Phân lớp connector

| Connector | Dùng cho | Kênh/giới hạn |
|---|---|---|
| **Browser/Web Connector** | Chatbot chạy trên website, gồm NotebookLM | Chỉ thao tác tab/WebView do PO chọn; phụ thuộc UI/DOM, đăng nhập và điều khoản provider |
| **ACP Agent Connector** | Coding agent hỗ trợ Agent Client Protocol | Tool đóng vai ACP client, agent là ACP server qua transport được hỗ trợ; không đồng nghĩa điều khiển chat pane hiện tại trong IDE |
| **IDE-native Connector** | Chat UI/plugin trong IntelliJ, VS Code hoặc IDE khác | Chỉ khi IDE/vendor cung cấp API, plugin contract hoặc bridge được hỗ trợ; không dựa vào API nội bộ không công bố |
| **Provider API Connector** | Model/API được duyệt | Credential, billing, quota, retention và data policy riêng; không đồng nhất với Web subscription |
| **MCP Client** | Công cụ, resource, prompt hoặc data service | MCP không phải giao thức chat tổng quát và không tự biến một MCP server thành chatbot endpoint |

MCP chuẩn hóa trao đổi tools/resources/prompts giữa host/client/server. ACP chuẩn hóa giao tiếp editor ↔ coding agent. Browser automation là adapter riêng cho website không có API phù hợp. Không ép các giao thức này thành một giao thức giả định.

## 3. Connector contract đề xuất

Core làm việc với capability và kết quả chuẩn hóa, không phụ thuộc tên provider:

- **Identity:** connector ID, provider, endpoint, channel, version và account/session label không nhạy cảm.
- **Capabilities:** send text, stream response, final response, resume session, attach context/file, cancel, human approval, IDE context, file/terminal operations.
- **Lifecycle:** connect, status, bind/unbind, create/resume session, disconnect.
- **Messaging:** send, event stream, response completion, error, cancel.
- **Evidence:** request/correlation ID, timestamps, trạng thái gửi/nhận, raw response reference và nguồn.
- **Policy:** permission scope, user action, quota/rate-limit state, retention và fallback.

Connector phải công bố capability thực tế; UI chỉ hiển thị chức năng được hỗ trợ. Không giả định mọi connector đều stream, resume, nhận file hoặc hỗ trợ cancel.

Cần phân biệt ba mức: **DISPATCHED** (đã chuyển yêu cầu vào connector), **ACCEPTED** (endpoint xác nhận nhận), **COMPLETED** (đã thu được phản hồi cuối). Không dùng một trạng thái “Sent” cho cả ba.

## 4. Cấu trúc lõi đề xuất

`User Input → Research/Conversation Orchestrator → Connector Registry → Connector Adapter → Endpoint`

Các module logic:
1. **Session/Research Manager:** Research ID, P1, P2, endpoint assignment và lịch sử.
2. **Workflow Orchestrator:** state machine, thứ tự, round, queue, timeout, pause/stop/retry có kiểm soát.
3. **Connector Registry:** đăng ký adapter, version, capability, health và trust level.
4. **Context/Handoff Manager:** tạo context packet tối thiểu, ghi nguồn và người nhận; không phát tán private transcript mặc định.
5. **Approval/Policy Gate:** PO duyệt nội dung, endpoint, data sharing và chế độ tự chạy.
6. **Event/Persistence:** raw input/output, correlation, status, timestamp, citation, artifact và recovery state.
7. **Audit/Diagnostics:** ghi sự kiện cần thiết; không ghi token, cookie, secret hoặc nội dung nhạy cảm vào log chẩn đoán.

Đây là logical boundary, không yêu cầu tách microservice. Reuse core Tauri/workflow hiện tại trước khi xây orchestration mới.

## 5. Reuse-first: Multi-AI Chat Desktop

Repo tham chiếu đang dùng Tauri 2, React/TypeScript, provider WebView/adapter, bridge và workflow engine. Có thể nghiên cứu/tái sử dụng:
- `src/workflow/index.ts`: `runWorkflow()` điều phối workflow hiện có.
- `src/host/index.ts`: host abstraction cho control pane.
- `src/bridge/pull.ts` và `src/bridge/bus.ts`: vận chuyển event/reply.
- `adapters/`: cấu hình nhận diện/tương tác từng provider.
- Snapshot, conversation persistence, cancellation, timeout và transcript UI.

**Giới hạn quan trọng:** [API_REFERENCE.md](https://github.com/IamLongLou/multi-ai-chat-desktop/blob/feature/ai-advisory-council/docs/API_REFERENCE.md) ghi rõ Host API là interface nội bộ của source/control pane, không phải public API hay provider-page SDK. `host.provider.send()` xác nhận dispatch, không chứng minh provider đã nhận/trả kết quả; luồng chuẩn phải đi qua workflow engine và response events. Không xây tích hợp như thể có SDK công khai.

README/source branch đang mô tả lineup mặc định ChatGPT, Claude, Gemini, Grok và Meta standby. Factory council hiện định nghĩa ChatGPT, DeepSeek, Grok, Qwen; Gemini Web là Summarizer-only. Provider mapping/adapters không khớp hoàn toàn và cần PoC/bổ sung adapter, không được coi là đã sẵn sàng.

Repo tham chiếu:
- [Multi-AI Chat Desktop — fork/branch đang xem](https://github.com/IamLongLou/multi-ai-chat-desktop/tree/feature/ai-advisory-council)
- [Workflow engine](https://github.com/IamLongLou/multi-ai-chat-desktop/blob/feature/ai-advisory-council/src/workflow/index.ts)
- [Host API](https://github.com/IamLongLou/multi-ai-chat-desktop/blob/feature/ai-advisory-council/src/host/index.ts)
- [Bridge pull](https://github.com/IamLongLou/multi-ai-chat-desktop/blob/feature/ai-advisory-council/src/bridge/pull.ts)

## 6. Junie Lite / IntelliJ PoC

### Điều đã xác minh

- JetBrains cung cấp Junie CLI trên Windows, macOS và Linux.
- Junie CLI hỗ trợ ACP qua `junie --acp true`; ACP dành cho editor/IDE kết nối coding agent.
- Tài liệu Junie mô tả `/ide` để kiểm tra kết nối với JetBrains IDE cùng project. Tuy nhiên, danh sách lệnh ACP V2 không quảng bá lệnh TUI `/ide`; không giả định IDE context có trong phiên ACP nếu chưa PoC.
- Junie Lite hiện được mô tả khả dụng trong JetBrains Air trong IDE và Junie CLI; tài liệu đồng thời ghi “not available inside JetBrains AI Assistant”.

### Điều chưa xác minh

Ảnh người dùng cung cấp cho thấy IntelliJ có khung chat với nhãn “Lite” và “JetBrains AI”; ảnh không đủ xác định chính xác đó là JetBrains Air, Junie plugin hay JetBrains AI Assistant. Không có bằng chứng API công khai để tool ghi vào **đúng phiên chat đang mở**.

ACP PoC có thể tạo phiên Junie CLI riêng do tool điều khiển; phiên này không tự động đồng nhất với history/session của chat pane hiện tại. Junie CLI là coding agent có thể sửa file/chạy lệnh; nếu bật các capability đó, đây không còn là chat-only connector của Tầng 2.

Tài liệu Junie Lite hiện có điểm cần xác minh: cùng trang nói đây là free baseline không hết hạn, nhưng phần Availability ghi “available until 31 December 2026”; không dùng Junie Lite hoặc model nền cụ thể làm dependency dài hạn.

### Tiêu chí PoC

1. Xác định chính xác sản phẩm/plugin đang cung cấp khung chat Lite trong IntelliJ.
2. Khởi chạy Junie CLI ACP với tài khoản đã được người dùng đăng nhập; xác minh Junie Lite xuất hiện trong model selector.
3. Gửi prompt, nhận event/response cuối, cancel và xử lý session disconnect.
4. Kiểm tra khả năng kết nối IDE cùng project; ghi rõ có/không dùng được IDE context.
5. Xác minh đây là session mới hay session có thể resume; không tuyên bố dùng chung history với khung chat IntelliJ nếu chưa chứng minh.
6. Mặc định vô hiệu hóa quyền ghi file/chạy lệnh trong PoC chat-only. Mọi coding/execution capability phải đi qua thiết kế Tầng 5 và MEM-007, không cấp từ connector Tầng 2.

## 7. Ranh giới các tầng và an toàn

- **Tầng 1:** NotebookLM P1, notebook/source và SRC Evidence Pack. Xem [Tầng 1 NotebookLM automation](../../architecture/tiers/tier-1-notebooklm-automation.md).
- **Tầng 2:** chat/advisory orchestration, connector registry, prompt/context handoff, conversation response và PO approval. Connector chỉ có quyền hội thoại được cấp.
- **Tầng 4:** chuẩn bị/kiểm chứng host, IDE, CLI và môi trường cần để các connector/agent chạy; không phát triển tính năng sản phẩm.
- **Tầng 5:** coding agent thực sự đọc/ghi workspace, chạy CLI/build/test hoặc sửa source. Phải qua Runtime, Execution Gateway, workspace isolation, Restricted GUI và approval theo MEM-007.

ACP hoặc MCP không tự cung cấp OS sandbox hay quyền được phép thực thi. Tầng 2 không được lách qua Gateway bằng cách gọi IDE/CLI như một subprocess tùy ý.

## 8. PoC tổng thể

| ID | Mục tiêu | Điều kiện đạt |
|---|---|---|
| T2-CON-01 | Connector contract | Capability/status/error nhất quán; feature không hỗ trợ được khai báo |
| T2-CON-02 | Browser chat | Gửi/nhận/cancel và completion detection có evidence; session do PO bind |
| T2-CON-03 | Multi-AI workflow reuse | Reuse workflow hiện có; mapping đủ council participants hoặc ghi rõ provider thiếu |
| T2-CON-04 | Junie ACP | Session độc lập hoạt động, nhận prompt và trả kết quả; không giả định khung chat hiện tại |
| T2-CON-05 | IDE-native path | Chỉ PASS khi có API/plugin contract được hỗ trợ và xác minh trên phiên thật |
| T2-CON-06 | MCP separation | MCP tools/resources không bị nhầm thành chat response endpoint |
| T2-CON-07 | Continuity/recovery | Lưu state, phát hiện partial/duplicate send, resume an toàn |
| T2-CON-08 | Policy | Approval, permission, quota, redaction và stop hoạt động đúng |

Tất cả PoC trên hiện **NOT_RUN** trong hồ sơ này.

## 9. Thứ tự triển khai đề xuất

1. Code core Tầng 2 theo connector contract, session state và approval gate; không phụ thuộc Junie.
2. PoC Browser Connector cho NotebookLM theo tài liệu Tầng 1.
3. Tái sử dụng workflow engine Multi-AI Chat; đánh giá chênh provider lineup.
4. PoC Junie CLI ACP dưới chế độ chat-only; xác minh IDE context và session boundary.
5. Chỉ sau khi PoC đạt mới quyết định connector nào được đưa vào MVP.

**Không có quyết định chọn ACP làm giao thức duy nhất. Không có quyết định hỗ trợ mọi chatbot. Không có quyền local execution mới được phê duyệt trong tài liệu này.**

## Nguồn đã kiểm tra (2026-12-02)

- [Multi-AI Chat Desktop source](https://github.com/IamLongLou/multi-ai-chat-desktop/tree/feature/ai-advisory-council)
- [Multi-AI Chat Desktop Internal API Reference](https://github.com/IamLongLou/multi-ai-chat-desktop/blob/feature/ai-advisory-council/docs/API_REFERENCE.md)
- [Gemini Notebook MCP](https://developers.google.com/notebook/docs/mcp)
- [Gemini Notebook API roadmap](https://developers.google.com/notebook/docs/roadmap)
- [Junie Lite](https://junie.jetbrains.com/docs/junie-lite.html)
- [Junie for ACP clients](https://junie.jetbrains.com/docs/junie-cli-acp.html)
- [Junie CLI reference](https://junie.jetbrains.com/docs/parameters.html)
- [ACP specification/project](https://github.com/agentclientprotocol/agent-client-protocol)
- [MCP specification — Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- [MCP specification — Architecture](https://modelcontextprotocol.io/specification/2026-07-28/architecture)


## 9. Bổ sung theo Workbench direction

- **Project Viewer Connector:** đọc project tree, source, preview, Git diff/history và trạng thái; mặc định read-only, không thực thi code.
- **GitHub Connector:** repo/branch/commit/PR/Issue; tách read/write scopes, gắn revision và evidence; không tự merge.
- **IDE/Agent Connector:** mở workspace, gửi Task Contract/Context Pack, nhận DISPATCHED/ACCEPTED/RUNNING/COMPLETED cùng diff/build/test evidence.
- **SDLC Orchestration:** mở rộng workflow từ hội thoại sang task dependency/state/checkpoint/rework/quality gates. Built-in workflow, LangGraph và Paperclip phải được đánh giá theo capability gap, không triển khai trùng lặp.
- **Execution Gateway:** mọi local action qua isolation/Gateway theo MEM-007; ACP/MCP hoặc IDE plugin không thay thế security boundary.

Định hướng nền tảng đã được PO chấp thuận; chưa có nghĩa các connector, viewer, runtime hoặc automation đã được triển khai.
