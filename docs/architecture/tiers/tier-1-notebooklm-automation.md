# Tầng 1 — Nghiên cứu tự động hóa NotebookLM

**Ngày:** 2026-12-02 · **Trạng thái:** OPEN / RESEARCH · **Quyết định kiến trúc:** chưa được PO phê duyệt.  
**Phạm vi:** tự động chuyển P1 vào NotebookLM và thu SRC Evidence Pack về tool; không thay đổi vai trò nghiên cứu của NotebookLM.

## 1. Mục tiêu

Tool nhận P1 và P2 cùng một Research ID. Ở Tầng 1, tool tự gửi **P1 — NotebookLM SRC Evidence Discovery**, chờ nghiên cứu, thu nguyên văn câu trả lời và citations, lưu kết quả rồi hiển thị cho PO. PO chọn duyệt trước hoặc tự động chuyển Evidence Pack sang Tầng 2.

NotebookLM vẫn chỉ là Research Evidence Assistant: tìm/trích xuất nguồn, lập Source Register, Claim–Evidence Map, Conflicts & Gaps và Handoff Notes. Nó không trở thành participant của Hội đồng, không quyết định kiến trúc và không thay PO.

**Baseline hiện hành vẫn manual-first** theo [Workflow Tầng 1–2](tier-1-2-research-council-workflow.md). Tài liệu này ghi nhận phương án automation để nghiên cứu/PoC, không tự sửa baseline đã duyệt.

## 2. Tình trạng API/MCP đã xác minh

Google hiện cung cấp **Gemini Notebook API** và remote MCP server `https://notebook.googleapis.com/mcp` ở trạng thái Early Access / Public Preview.

MCP hiện có 7 công cụ:
- Notebook: `create_notebook`, `get_notebook`, `list_notebooks`, `update_notebook`.
- Source: `create_source`, `get_source`, `list_sources`.

API quản lý notebook và nạp nguồn; **không có công cụ gửi câu hỏi vào NotebookLM Chat hoặc lấy câu trả lời nghiên cứu** trong danh sách hiện hành. Roadmap Google liệt kê “Retrieving information from a notebook” là capability tương lai, không phải API đã có. MCP cũng chưa hỗ trợ upload file trực tiếp; việc đó dùng REST UploadSource.

Điều kiện đáng chú ý:
- API đang Public Preview; tài liệu hiện ghi chỉ hỗ trợ personal Google Accounts, chưa hỗ trợ Google Workspace.
- OAuth yêu cầu scope `https://www.googleapis.com/auth/notebook`; ADC token có thời hạn một giờ.
- API quản lý notebook/source có thể là connector phụ trợ, nhưng không giải quyết bước hỏi đáp P1.

**Kết luận kỹ thuật hiện tại:** không thể dùng riêng Gemini Notebook API/MCP để hoàn thành P1 end-to-end. Muốn tự gửi P1 và lấy câu trả lời/citations phải kiểm chứng browser automation trên giao diện NotebookLM; fallback vẫn là thao tác thủ công.

## 3. Luồng automation đề xuất

`P1_READY → NOTEBOOK_CHECK → P1_SUBMITTING → P1_WAITING → EVIDENCE_CAPTURE → EVIDENCE_READY → PO_REVIEW hoặc AUTO_HANDOFF`

1. Chọn notebook do PO cấu hình; xác minh đúng tài khoản, notebook và trạng thái đăng nhập.
2. Gửi nguyên văn P1 một lần; ghi nhận bằng chứng UI đã nhận prompt.
3. Theo dõi trạng thái tạo câu trả lời; chỉ kết thúc khi xác định được câu trả lời đã hoàn tất.
4. Thu nguyên văn nội dung trả lời, citations/source links và metadata quan sát được. Không tự diễn giải hoặc viết lại phần raw output.
5. Lưu kết quả theo Research ID; hiển thị đầy đủ cho PO.
6. Theo lựa chọn của PO: chờ duyệt hoặc chuyển Evidence Pack sang Tầng 2.

Không được coi thao tác click/send thành công là bằng chứng NotebookLM đã nhận đủ prompt hoặc trả đủ kết quả. Nếu không xác định được trạng thái gửi, không tự gửi lại vì có nguy cơ nhân đôi yêu cầu.

## 4. Rủi ro và fallback

| Rủi ro | Xử lý bắt buộc |
|---|---|
| Đăng nhập hết hạn, CAPTCHA hoặc yêu cầu xác minh | `NEEDS_USER_ACTION`; dừng và chờ PO |
| Notebook sai hoặc không có nguồn | Báo rõ; không tự đổi notebook/thêm nguồn |
| DOM/UI thay đổi | `ERROR/UNVERIFIED`; không gửi lại mù |
| Không xác định được prompt đã gửi hay chưa | Dừng, yêu cầu kiểm tra trạng thái trước retry |
| Không nhận diện chắc chắn câu trả lời hoàn tất | Giữ `P1_WAITING`; không chuyển sang Hội đồng |
| Citations thiếu hoặc không truy xuất được | Giữ nguyên phần đã thu, đánh dấu incomplete; PO quyết định |
| Provider/quota/network lỗi | Dừng, giữ history; không xoay account hoặc né giới hạn |

Chỉ thao tác phiên đăng nhập do người dùng chủ động cung cấp/chọn. Không lấy hoặc lưu password, cookie, token hay session secret; không bypass CAPTCHA, anti-bot, rate limit hoặc điều khoản provider. Khi automation không được phép/không ổn định, dùng handoff thủ công.

## 5. PoC và tiêu chí nghiệm thu

| ID | Kiểm chứng | PASS khi |
|---|---|---|
| T1-NBLM-01 | Nhận diện notebook/session | Đúng notebook và tài khoản; lỗi được phát hiện |
| T1-NBLM-02 | Gửi P1 | Nội dung đến UI đầy đủ, đúng một lần |
| T1-NBLM-03 | Completion detection | Phân biệt đang sinh, hoàn tất, lỗi và cần user action |
| T1-NBLM-04 | Thu kết quả | Giữ nguyên toàn văn; không cắt phần cuối |
| T1-NBLM-05 | Citation fidelity | Citation/source link giữ được và đối chiếu được với UI |
| T1-NBLM-06 | Retry/recovery | Không gửi trùng khi trạng thái lần trước chưa rõ |
| T1-NBLM-07 | PO gate | Duyệt trước chặn handoff; tự chạy chỉ áp dụng khi PO chọn |
| T1-NBLM-08 | Security/fallback | Không lấy secret/bypass; manual fallback hoạt động |

Chưa có PoC runtime trong hồ sơ này. Tất cả tiêu chí trên hiện là **NOT_RUN**.

## 6. Ranh giới Tầng 1–2

- Tầng 1 chịu trách nhiệm P1, notebook selection, Evidence Pack và tính toàn vẹn nghiên cứu.
- Tầng 2 sở hữu tool/orchestrator, connector registry, handoff, room/participant, workflow Hội đồng, history và giao diện PO.
- NotebookLM không phải participant; Evidence Pack chỉ chuyển sang Tầng 2 sau cổng PO hoặc cấu hình tự chạy đã được PO chọn cho lượt đó.

**Tài liệu liên quan:** [Tầng 1–2 Workflow](tier-1-2-research-council-workflow.md) · [Tầng 2 AI Conversation](tier-2-ai-conversation.md) · [Nghiên cứu Universal AI Connector](../../research/ai-coordination/tier-2-universal-ai-connectors.md).

## Nguồn đã kiểm tra (2026-12-02)

- [Gemini Notebook API overview](https://developers.google.com/notebook/docs)
- [Gemini Notebook API REST reference](https://developers.google.com/notebook/reference/rest)
- [Gemini Notebook MCP server — 7 tools and authentication](https://developers.google.com/notebook/docs/mcp)
- [Gemini Notebook API roadmap](https://developers.google.com/notebook/docs/roadmap)

