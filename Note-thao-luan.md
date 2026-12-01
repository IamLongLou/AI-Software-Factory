# NOTE THẢO LUẬN – AI SOFTWARE FACTORY

> **Mục đích:** Tập hợp và lưu giữ đầy đủ nội dung nghiên cứu từ NotebookLM và các cuộc trao đổi, phản biện của AI Advisory Council để Product Owner (PO) dễ dàng sao chép, đối chiếu và tiếp tục thảo luận.
>
> **Phạm vi:** Đây là working note phục vụ nghiên cứu và thảo luận. Nội dung trong file chưa phải quyết định kiến trúc chính thức. Chỉ PO mới có quyền phê duyệt quyết định.
>
> **Nguyên tắc quan trọng:** Lưu nguyên văn các câu trả lời; không cắt xén, tóm tắt hoặc viết lại nội dung gốc. Ghi chú biên tập của PO phải tách riêng và ghi rõ.

---

## 1. Quy tắc lưu trữ và sử dụng

1. **Giữ nguyên nội dung AI trả lời:** Dán toàn bộ câu trả lời, gồm tiêu đề, bảng, sơ đồ, trích dẫn, URL, code block, phụ lục, cảnh báo và nội dung phản biện. Không chỉ giữ phần kết luận.
2. **Lưu prompt đi cùng câu trả lời:** Mỗi đầu ra cần có prompt/yêu cầu đã gửi để có thể tái hiện bối cảnh.
3. **Ghi rõ nguồn:** Ghi tên AI/công cụ, model hoặc phiên bản nếu biết, ngày giờ, vòng thảo luận và vai trò.
4. **Không trộn đầu ra:** Mỗi AI có phần riêng. Không gộp nhiều câu trả lời thành một bản khiến mất dấu nguồn.
5. **Giữ cả bất đồng:** Lưu các ý kiến trái chiều, phản ví dụ, giả định, rủi ro và câu hỏi chưa giải quyết; không chỉ lưu điểm đồng thuận.
6. **Phân biệt candidate SRC và SRC đã được PO thêm:** Nguồn do AI đề xuất trong SRC Discovery chỉ là nguồn ứng viên. Chỉ ghi là SRC đã đưa vào NotebookLM sau khi PO kiểm tra và chủ động thêm.
7. **Không biến đề xuất thành quyết định:** NotebookLM Report, ý kiến từng AI, ChatGPT Deep Analysis và DeepSeek Summary đều là đầu vào tham khảo, mang trạng thái PROPOSED. Không tự động cập nhật chúng thành quyết định chính thức.
8. **PO quyết định cuối cùng:** Chỉ cập nhật mục quyết định sau khi PO xác nhận rõ ràng.
9. **Không lưu bí mật:** Không dán API key, mật khẩu, token, cookie, private key hoặc thông tin xác thực. Kiểm tra và loại bỏ bí mật trước khi commit.
10. **Lịch sử có thể truy vết:** Không âm thầm ghi đè nội dung của phiên cũ. Tạo phiên mới hoặc thêm đính chính có thời điểm và lý do.

---

## 2. Danh mục phiên thảo luận

| Session ID | Ngày | Chủ đề | Trạng thái | Liên kết / ghi chú |
|---|---|---|---|---|
| ASF-RESEARCH-20261201-01 | 2026-12-01 | Kiến trúc điều phối AI hoàn thiện SDLC sau Tầng 2 | Hội đồng kết thúc — PROPOSED, chờ PO quyết định | Mục 18 bên dưới |

> Mỗi phiên mới nên có Session ID riêng. Sao chép mẫu từ mục 3 trở đi để tạo phiên mới; không ghi đè phiên đã hoàn thành.

---

# PHIÊN THẢO LUẬN

## 3. Thông tin phiên

| Trường | Nội dung |
|---|---|
| Session ID | ASF-RESEARCH-YYYYMMDD-01 |
| Ngày bắt đầu | YYYY-MM-DD |
| Chủ đề | |
| Câu hỏi nghiên cứu | |
| Phạm vi | |
| Product Owner | |
| NotebookLM Notebook | |
| Trạng thái | Đang nghiên cứu / Chờ phản biện / Chờ PO quyết định / Đã kết thúc |
| AI tham gia | ChatGPT / Gemini / DeepSeek / AI khác |
| Tài liệu liên quan | URL, issue, PR hoặc file |

## 4. Yêu cầu và prompt nghiên cứu ban đầu

### 4.1. Bối cảnh, câu hỏi và yêu cầu nghiên cứu

[Dán nguyên văn yêu cầu nghiên cứu ban đầu của PO tại đây.]

### 4.2. Prompt 1 — NotebookLM SRC Discovery

[Dán nguyên văn prompt yêu cầu NotebookLM tìm và đề xuất SRC cho chủ đề nghiên cứu.]

### 4.3. Prompt 2 — AI Advisory Council

[Dán nguyên văn Prompt 2 đã được tạo cùng Prompt 1. Chỉ gửi sau khi Giai đoạn 1 trên AI Conversation kết thúc; không nối câu chờ SRC. SRC đã được chuyển vào Conversation Topic/context trước Giai đoạn 1.]

---

## 5. SRC Discovery – Tìm nguồn

### 5.1. Prompt 1 — NotebookLM SRC Discovery

[Dán nguyên văn Prompt 1. Không tách thành SRC Discovery Command riêng.]

### 5.2. NỘI DUNG NGUYÊN VĂN – KẾT QUẢ SRC DISCOVERY

[Dán toàn bộ danh sách nguồn ứng viên, thông tin nguồn, URL, lý do đề xuất và ghi chú xác minh. Không tự suy đoán hoặc bổ sung metadata chưa được xác minh.]

### 5.3. Nguồn PO đã kiểm tra và thêm vào NotebookLM

| # | Tên nguồn | Tổ chức / Tác giả | Ngày xuất bản / cập nhật | URL | Primary / Secondary | Ngày PO thêm vào NotebookLM | Ghi chú |
|---:|---|---|---|---|---|---|---|
| 1 | | | | | | | |

### 5.4. Nguồn bị loại hoặc cần xác minh

| Nguồn | Lý do loại / điểm cần xác minh | Người kiểm tra | Ngày |
|---|---|---|---|
| | | | |

---

## 6. NotebookLM SRC Discovery – Kết quả tìm nguồn

### 6.1. Thông tin lần chạy

| Trường | Nội dung |
|---|---|
| Thời điểm chạy | |
| Prompt 1 đã gửi | |
| Notebook / tính năng tìm nguồn | |
| Số nguồn ứng viên | |
| Ghi chú giới hạn tìm kiếm | |

### 6.2. NỘI DUNG NGUYÊN VĂN – KẾT QUẢ SRC DISCOVERY

> Dán toàn bộ kết quả tìm nguồn từ NotebookLM, bao gồm tên tài liệu, tác giả/tổ chức, ngày, URL, loại nguồn, lý do đề xuất, ghi chú và Search Brief nếu có. Không tự bổ sung metadata chưa xác minh.

[ DÁN TOÀN BỘ KẾT QUẢ SRC DISCOVERY TẠI ĐÂY ]

### 6.3. Nguồn PO giữ lại / loại bỏ

| Nguồn | Giữ / Loại | Lý do / ghi chú |
|---|---|---|
| | | |

## 7. AI Advisory Council – Thành phần và nguyên tắc phiên

### 7.1. Thành phần tham gia

| AI | Model / phiên bản | Vai trò | Ngày giờ nhận câu trả lời |
|---|---|---|---|
| ChatGPT | | Lead Deep Analyst | |
| Gemini | | Council Participant | |
| DeepSeek | | Lead Synthesizer | |
| AI khác | | Council Participant | |

### 7.2. Brief / prompt gửi chung

[Dán Prompt 2 nguyên văn để lưu sẵn. Chỉ gửi sau khi Giai đoạn 1 kết thúc; SRC Discovery đã được chuyển trước đó để mở Giai đoạn 1.]

### 7.3. Nhật ký chuyển tải nhiều phần

| Loại nội dung | Phần x/N | Ký tự dự kiến | Đã gửi | AI xác nhận nhận đủ | Ghi chú / lỗi |
|---|---:|---:|---|---|---|
| SRC Discovery — mở Giai đoạn 1 | | | | | |
| Prompt 2 — gửi sau Giai đoạn 1 | | | | | |

- Ghi từng phần theo đúng thứ tự gửi; không bỏ qua phần lỗi hoặc phần được gửi lại.
- Nếu Extension báo partial input, mismatch hoặc timeout, ghi lại phần liên quan, kiểm tra lịch sử chat để tránh gửi trùng và chỉ gửi lại đúng phần lỗi.
- AI chỉ xác nhận tiếp nhận trong giai đoạn chuyển tải; chưa nghiên cứu, phản biện hoặc tổng hợp.
- Chỉ bắt đầu sau tín hiệu của PO: **ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU**. Đây là tín hiệu điều khiển, không phải prompt thứ ba.

### 7.4. Nguyên tắc vận hành

- Vòng đầu: từng AI phân tích độc lập cùng một brief, không bị dẫn dắt bởi câu trả lời của AI khác.
- Các vòng tiếp theo: AI phản biện chéo các luận điểm, nêu bằng chứng, phản ví dụ, giả định và rủi ro.
- ChatGPT tham gia độc lập, sau đó thực hiện phân tích sâu, kiểm tra logic, giả định, mâu thuẫn và các điểm còn thiếu.
- DeepSeek tổng hợp toàn bộ ý kiến và các vòng tranh luận thành Summary cuối.
- DeepSeek Summary và ChatGPT recommendation đều là đề xuất, không phải quyết định.
- PO có quyền phê duyệt cuối cùng.

---

## 8. Vòng 1 – Ý kiến độc lập

### 8.1. ChatGPT

**Model / phiên bản:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN – CHATGPT**

[Dán toàn bộ câu trả lời.]

### 8.2. Gemini

**Model / phiên bản:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN – GEMINI**

[Dán toàn bộ câu trả lời.]

### 8.3. DeepSeek

**Model / phiên bản:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN – DEEPSEEK**

[Dán toàn bộ câu trả lời.]

### 8.4. AI khác

Sao chép cấu trúc này cho từng AI bổ sung.

**Tên AI / Model:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN**

[Dán toàn bộ câu trả lời.]

---

## 9. Các vòng phản biện chéo

> Tạo một mục riêng cho mỗi vòng. Lưu cả prompt phản biện lẫn toàn bộ câu trả lời của từng AI.

### 9.1. Vòng phản biện 1

**Bối cảnh / prompt đã gửi:**

[Dán nguyên văn.]

**ChatGPT – NỘI DUNG NGUYÊN VĂN**

[Dán toàn bộ câu trả lời.]

**Gemini – NỘI DUNG NGUYÊN VĂN**

[Dán toàn bộ câu trả lời.]

**DeepSeek – NỘI DUNG NGUYÊN VĂN**

[Dán toàn bộ câu trả lời.]

**AI khác – NỘI DUNG NGUYÊN VĂN**

[Dán toàn bộ câu trả lời.]

### 9.2. Vòng phản biện 2

[Dùng lại cấu trúc vòng 1.]

### 9.3. Các vòng tiếp theo

Sao chép cấu trúc trên và đánh số liên tục. Không bỏ qua vòng tranh luận nào đã diễn ra.

---

## 10. ChatGPT – Lead Deep Analyst

### 10.1. Prompt yêu cầu phân tích chuyên sâu

[Dán nguyên văn prompt.]

### 10.2. NỘI DUNG NGUYÊN VĂN – CHATGPT DEEP ANALYSIS

[Dán toàn bộ phân tích chuyên sâu, bao gồm luận điểm độc lập, kiểm chứng, phản ví dụ, rủi ro, điểm đồng thuận/bất đồng và khuyến nghị.]

---

## 11. DeepSeek – Lead Synthesizer

### 11.1. Prompt yêu cầu tổng hợp

[Dán nguyên văn prompt tổng hợp, kèm những đầu vào đã gửi cho DeepSeek.]

### 11.2. NỘI DUNG NGUYÊN VĂN – DEEPSEEK SUMMARY

[Dán toàn bộ Summary cuối cùng. Không thay bằng bản tóm tắt do người khác viết.]

---

## 12. Đánh giá riêng của Product Owner

> Đây là ghi chú của PO, không phải đầu ra nguyên văn của AI.

### 12.1. Điểm đồng thuận

- 

### 12.2. Điểm bất đồng

- 

### 12.3. Luận điểm cần kiểm chứng thêm

- 

### 12.4. Giả định và rủi ro còn tồn tại

- 

### 12.5. Câu hỏi cần đưa sang vòng nghiên cứu / Council tiếp theo

- 

---

## 13. Quyết định của Product Owner

**Trạng thái:** Chưa quyết định / Chấp thuận / Chấp thuận có điều kiện / Bác bỏ / Cần nghiên cứu thêm

### 13.1. Quyết định

[Chỉ ghi sau khi PO xác nhận.]

### 13.2. Căn cứ quyết định

[Liệt kê các SRC, bằng chứng, phản biện và trade-off làm căn cứ.]

### 13.3. Phạm vi ảnh hưởng

[Liệt kê tầng, capability, quy trình hoặc tài liệu chịu ảnh hưởng.]

### 13.4. Việc cần thực hiện tiếp

| # | Công việc | Người phụ trách | Trạng thái | Liên kết |
|---:|---|---|---|---|
| 1 | | | | |

### 13.5. Liên kết quyết định chính thức

> Chỉ điền sau khi PO phê duyệt và cập nhật vào tài liệu kiến trúc / ADR chính thức.

- Tài liệu kiến trúc:
- ADR:
- Issue / PR:
- Commit:

---

## 14. Lịch sử cập nhật

| Ngày giờ | Người cập nhật | Nội dung | Phiên / vòng |
|---|---|---|---|
| YYYY-MM-DD HH:mm | | Khởi tạo ghi chú | |

---

## 15. Kết thúc phiên

- **Trạng thái phiên:** Đang mở / Tạm dừng / Đã kết thúc.
- **Kết quả chính:** [Ghi ngắn gọn; không thay thế nội dung nguyên văn ở các mục trên.]
- **Câu hỏi còn mở:** [Liệt kê.]
- **Session tiếp theo:** [Session ID hoặc chủ đề tiếp theo.]

---

**Nhắc lại:** Đây là kho thảo luận và tư liệu làm việc, không phải nguồn quyết định chính thức. Không tự ý đưa đề xuất của bất kỳ AI nào thành quyết định kiến trúc đã được phê duyệt.


## 16. Lịch sử bổ sung — tiếp nhận AI Conversation nhiều phần (2026-12-01)

- Mỗi vấn đề chỉ có đúng hai prompt: Prompt 1 cho NotebookLM và Prompt 2 cho AI Conversation.
- Chuyển vấn đề + SRC vào AI Conversation để chạy Giai đoạn 1; chỉ gửi Prompt 2 sau khi Giai đoạn 1 kết thúc.
- Nếu phải chia payload để tránh partial input, giữ nguyên nội dung và đánh số phần; không biến việc chia phần thành prompt/command mới.
- Không dùng câu chờ SRC ở cuối Prompt 2; không tạo prompt thứ ba, Research Command hoặc Council Handoff.


## 17. Triết lý Tinh-gọn-mạnh — chuẩn hai prompt (2026-12-01)

- Mỗi vấn đề chỉ có đúng hai prompt: P1 cho NotebookLM, P2 cho AI Conversation; không có khối đầu ra phụ.
- **P1:** tối đa 3.200 ký tự theo ngưỡng nội bộ; mục tiêu 2.500–2.700.
- **P2:** không có trần kỹ thuật nhưng phải ngắn, giàu thông tin; BLUF, bỏ lời dẫn/lặp/filler, gộp yêu cầu liên quan.
- Mỗi câu phải mang dữ kiện, hành động, ràng buộc, tiêu chí hoặc đầu ra.
- **Không áp dụng rút gọn cho raw evidence:** giữ nguyên câu trả lời AI, SRC, transcript, bảng, URL, code block, cảnh báo và dissent; ghi chú PO phải tách riêng.


## 18. AI Advisory Council — Kiến trúc điều phối AI hoàn thiện SDLC sau Tầng 2 (2026-12-01)

### 18.1. Thông tin và trạng thái phiên

| Trường | Nội dung |
|---|---|
| Session ID | ASF-RESEARCH-20261201-01 |
| Ngày | 2026-12-01 |
| Chủ đề | Kiến trúc điều phối AI hoàn thiện toàn bộ SDLC sau Tầng 2 |
| Nguồn | Prompt 2, SRC Evidence Pack, transcript AI Conversation và phản hồi PO được cung cấp trong phiên ChatGPT |
| Có nội dung | Atlas, Polaris; Cassiopeia gửi tổng hợp cuối |
| Không tham gia được | Orion và Sirius rời cuộc thảo luận/không gửi được nội dung |
| Trạng thái | Hội đồng đã kết thúc; kiến trúc mục tiêu PROPOSED; chưa phê duyệt triển khai |

> Đây là bản ghi kết luận/tổng hợp từ transcript PO cung cấp, không phải transcript nguyên văn của từng AI. Không dùng bản ghi này thay cho raw transcript.

### 18.2. Kết luận chính — chọn hướng Tầng 5, không xây Web-AI Task Manager độc lập

**Hướng đi là hoàn thiện Tầng 5 bằng cách tích hợp các công cụ phù hợp; không xây một Web-AI Task Manager độc lập rồi biến nó thành một orchestrator SDLC thứ hai.**

Phân biệt cấp độ:
- **Tầng 5** là kiến trúc/năng lực AI Agent Organization & SDLC Execution: quản lý workforce, điều phối workflow, thực thi, kiểm thử, bảo mật, QA và product delivery.
- **Tool** là thành phần được dùng để hiện thực hóa Tầng 5: Paperclip, LangGraph, Integration Bridge, Execution Gateway, Agent Runtime, GitHub và giao diện vận hành khi thật sự cần.
- Một console/UI tùy chỉnh có thể được xem xét sau, nhưng chỉ là human-facing control surface; không tạo task/state database hoặc orchestration engine thứ ba.
- **Tầng 2** tiếp tục dùng AI Conversation cho nghiên cứu, tranh luận và quyết định. Không đưa Web-AI automation vào critical path SDLC.
- **Tầng 3** tiếp tục là Builder tùy chọn; không mở rộng thành một SDLC orchestrator riêng.
- **Tầng 4** chuẩn bị, bảo mật và kiểm chứng nền tảng; không phát triển sản phẩm.
- **Tầng 5** là nơi duy nhất sở hữu SDLC execution.

### 18.3. Kiến trúc mục tiêu PROPOSED

Dùng mô hình **Hybrid có kiểm soát (Phương án B)**: Paperclip + LangGraph + Integration Bridge + Execution Gateway + Agent Runtime cô lập. Web AI chỉ tham vấn ở Tầng 2 hoặc review thủ công ngoài luồng nếu PO chủ động yêu cầu.

\`\`\`mermaid
flowchart TD
    T2["Tầng 2: AI Advisory Council"] -->|"Product Brief / Decision"| P["Paperclip: Organization Control Plane"]
    T3["Tầng 3: Builder tùy chọn"] -.->|"Builder Artifact"| P
    T4["Tầng 4: Operational Readiness"] --> P
    P -->|"Task Intent + Budget"| B["Integration Bridge"]
    B --> L["LangGraph: Workflow + Execution State"]
    L --> G["Execution Gateway — MEM-007"]
    G --> R["Agent Runtime cô lập"]
    R --> GH["GitHub: Branch / PR / Evidence"]
    GH --> PO["Product Owner Approval"]
    L -->|"Execution Result + Audit Log"| B
    B --> P
\`\`\`

### 18.4. Ownership và nguồn trạng thái

| Thành phần | Ownership / trách nhiệm |
|---|---|
| Tầng 2 | Nghiên cứu, tranh luận, phản biện và tạo Product Brief/decision; không thực thi SDLC |
| Tầng 3 | Builder tùy chọn, tạo scaffold/prototype/initial source |
| Tầng 4 | Chuẩn bị, bảo mật, kiểm chứng và bàn giao Operational Readiness |
| Paperclip | Organizational State: tổ chức, Agent profile, task/delegation, budget, approval và audit |
| LangGraph | Execution State: workflow/graph run, checkpoint, interrupt, resume, retry và điều phối |
| Integration Bridge | Mapping ID, Task Intent/Budget, trạng thái, approval, kết quả và audit giữa các hệ thống |
| Execution Gateway | Workspace isolation, least privilege, allowlist, audit, pause/stop/revoke theo MEM-007 |
| Agent Runtime | Thực thi code/tool/test trong sandbox; không vượt Gateway |
| GitHub | System of Record cho brief/decision đã duyệt, source, branch/commit, PR và evidence |
| PO | Duyệt scope/architecture, quyền, ngân sách, acceptance, merge/release/deploy và ngoại lệ rủi ro |

Paperclip giữ Organizational State; LangGraph giữ Execution State. Không để hai hệ thống cùng ghi một nguồn trạng thái. Integration Bridge phải được thiết kế/PoC để bảo đảm mapping, idempotency, correlation, retry/reconciliation và audit.

### 18.5. Các kết luận từ tranh luận

- **Loại Web-AI Task Manager tự động khỏi critical path SDLC.** SRC Evidence Pack và hội đồng nêu các rủi ro: phụ thuộc DOM/UI, anti-bot/CAPTCHA, session continuity, ToS/provider policy, thiếu sandbox thực thi code và khó tích hợp CI/CD. Điều này không loại bỏ Web AI khỏi vai trò Advisory ở Tầng 2.
- **Giữ Paperclip + LangGraph làm baseline Tầng 5.** Paperclip quản trị tổ chức/task; LangGraph điều phối workflow/execution state. Không thêm control plane/orchestrator thứ ba nếu PoC chưa chứng minh có gap.
- **Bắt buộc có Execution Gateway và sandbox cô lập theo MEM-007.** Mọi shell, workspace/file và Git/GitHub operation của Runtime phải qua lớp kiểm soát này. Git worktree đơn thuần không thay thế OS-level isolation.
- **GitHub và human approval:** Agent chỉ tạo/push feature branch và PR/evidence; không auto-merge, release hoặc deploy. PO giữ quyền cuối cùng.
- **Runtime chưa được chọn:** benchmark song song Gemini CLI và OpenHands. Không mặc định OpenHands tốt nhất; Gemini CLI cũng chưa chứng minh isolation nếu thiếu wrapper/sandbox và Gateway.

### 18.6. Ràng buộc PO đã xác nhận về OSS

PO xác nhận Agent Runtime được phép dùng giải pháp mã nguồn mở, không bắt buộc tự phát triển hoàn toàn. Áp dụng **Adopt → Adapt → Build → Own**:
1. Ưu tiên đánh giá và sử dụng runtime có sẵn.
2. Tùy chỉnh hoặc xây adapter mỏng để tích hợp Paperclip, LangGraph và Execution Gateway.
3. Chỉ tự xây runtime khi PoC chứng minh giải pháp hiện có không đáp ứng.

OpenHands là ứng viên đánh giá, không mặc định được chọn; phải so sánh với Gemini CLI. Sáu tiêu chí bắt buộc:
1. Tích hợp LangGraph và Agent Workforce.
2. Workspace isolation và Gateway-only execution theo MEM-007.
3. Least privilege, approval, audit, pause/stop/revoke.
4. Session continuity, checkpoint/recovery.
5. License, provenance, dependency và maintainability.
6. Windows, provider/model, quota và ngân sách.

Không triển khai hoặc cấp quyền thực thi thật chỉ vì runtime là OSS. Mọi lựa chọn phải qua PoC và PO phê duyệt.

### 18.7. PoC Stage 1 — điều kiện cần kiểm chứng

| Hạng mục | Kiểm thử / bằng chứng yêu cầu |
|---|---|
| Runtime benchmark | So sánh Gemini CLI và OpenHands trên cùng workload, Windows host và acceptance criteria |
| Isolation / Gateway | Chứng minh Runtime chỉ thao tác trong sandbox/workspace được cấp; shell, filesystem và Git/GitHub đi qua Gateway |
| GitHub permissions | Chỉ push feature branch; chặn merge trực tiếp và thao tác release/deploy |
| Checkpoint / recovery | Mô phỏng lỗi; LangGraph resume từ Postgres checkpoint đúng bước, không mất hoặc chạy lặp side effect |
| Interrupt / halt | Khi LangGraph/PO yêu cầu pause, Runtime thực sự dừng process, giải phóng tài nguyên và không tiếp tục tiêu tốn token |
| Budget / revoke | Vượt budget phải dừng/revoke theo policy; Paperclip ghi nhận budget/approval/audit |
| State sync | Kiểm chứng Paperclip ↔ Bridge ↔ LangGraph: đúng trạng thái, idempotency, retry, reconciliation và độ trễ |
| Evidence | Log đã redacted, process/resource telemetry, checkpoint, PR, test output và kết quả PASS/FAIL |

Ngưỡng latency, recovery time, resource cleanup và tỷ lệ lỗi chưa được xác định; phải chốt trong PoC Specification trước khi chạy, không tự chấm PASS bằng nhận xét định tính.

### 18.8. Điểm còn mở và bước tiếp theo

1. Chọn Runtime chính thức sau benchmark và PO approval.
2. Thiết kế Integration Bridge/thin adapter, đặc biệt state mapping, event delivery, idempotency, retry và reconciliation.
3. Chứng minh Runtime halt thật khi interrupt/pause; xử lý nguy cơ nested agent state của OpenHands và yêu cầu wrapper/sandbox cho Gemini CLI.
4. Chốt workload synthetic/public, threat model, metrics, ngưỡng PASS/FAIL, Windows/Docker constraints và evidence format.
5. Thiết kế SDLC workflow đầy đủ, QA gates, independent review và RACI/owner–reviewer–approver. Hội đồng chưa cung cấp workflow SDLC hoặc ma trận RACI đủ chi tiết để coi là đã chốt.

**Bước tiếp theo đề xuất:** lập Research/PoC Specification cho Tầng 5 Stage 1; chưa xây tool điều phối Web AI độc lập, chưa chọn Runtime cuối cùng và chưa cấp quyền thực thi thật.

**Trạng thái phê duyệt:** Paperclip + LangGraph và các ranh giới Tầng 2–5 là baseline đã được PO duyệt từ trước. Kiến trúc Hybrid chi tiết và PoC plan trong phiên này vẫn là **PROPOSED**, chưa phải quyết định kiến trúc mới đã được PO phê duyệt. Không triển khai, tạo credential/API key, bật billing, sửa GitHub hoặc auto-merge/release/deploy từ nội dung này.

**Nguồn đối chiếu nội bộ:** [AI_CONTEXT.md](AI_CONTEXT.md) · [Factory State](docs/operations/factory-state.md) · [Factory Architecture](docs/architecture/factory-architecture.md) · [Tooling Landscape](docs/research/tooling-landscape.md) · [AI Workflow](docs/operations/ai-coordination/AI_WORKFLOW.md) · [Approved Decisions / MEM-007](docs/operations/ai-coordination/memory/APPROVED_DECISIONS.md).

