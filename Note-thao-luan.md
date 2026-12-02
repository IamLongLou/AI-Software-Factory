# AI SOFTWARE FACTORY — WORKING RESEARCH NOTES

Lưu trữ lịch sử nghiên cứu NotebookLM và các phiên AI Advisory Council. Đây là tư liệu tham khảo theo thời điểm, không thay thế [Approved Decisions](docs/operations/ai-coordination/memory/APPROVED_DECISIONS.md) hoặc [Factory State](docs/operations/factory-state.md).

---

## 1. Danh mục phiên thảo luận

| Session ID | Ngày | Chủ đề | Trạng thái | Liên kết / ghi chú |
|---|---|---|---|---|
| ASF-RESEARCH-YYYYMMDD-01 | YYYY-MM-DD | | Đang nghiên cứu | |

> Mỗi phiên mới nên có Session ID riêng. Sao chép mẫu từ mục 3 trở đi để tạo phiên mới; không ghi đè phiên đã hoàn thành.

---

# PHIÊN THẢO LUẬN

## 2. Thông tin phiên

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

## 3. Yêu cầu và prompt nghiên cứu ban đầu

### 3.1. Bối cảnh, câu hỏi và yêu cầu nghiên cứu

[Dán nguyên văn yêu cầu nghiên cứu ban đầu của PO tại đây.]

### 3.2. Prompt 1 — NotebookLM SRC Discovery

[Dán nguyên văn prompt yêu cầu NotebookLM tìm và đề xuất SRC cho chủ đề nghiên cứu.]

### 3.3. Prompt 2 — AI Advisory Council

[Dán nguyên văn Prompt 2 đã được tạo cùng Prompt 1. Chỉ gửi sau khi Giai đoạn 1 trên AI Conversation kết thúc; không nối câu chờ SRC. SRC đã được chuyển vào Conversation Topic/context trước Giai đoạn 1.]

---

## 4. SRC Discovery – Tìm nguồn

### 4.1. Prompt 1 — NotebookLM SRC Discovery

[Dán nguyên văn Prompt 1. Không tách thành SRC Discovery Command riêng.]

### 4.2. NỘI DUNG NGUYÊN VĂN – KẾT QUẢ SRC DISCOVERY

[Dán toàn bộ danh sách nguồn ứng viên, thông tin nguồn, URL, lý do đề xuất và ghi chú xác minh. Không tự suy đoán hoặc bổ sung metadata chưa được xác minh.]

### 4.3. Nguồn PO đã kiểm tra và thêm vào NotebookLM

| # | Tên nguồn | Tổ chức / Tác giả | Ngày xuất bản / cập nhật | URL | Primary / Secondary | Ngày PO thêm vào NotebookLM | Ghi chú |
|---:|---|---|---|---|---|---|---|
| 1 | | | | | | | |

### 4.4. Nguồn bị loại hoặc cần xác minh

| Nguồn | Lý do loại / điểm cần xác minh | Người kiểm tra | Ngày |
|---|---|---|---|
| | | | |

---

## 5. NotebookLM SRC Discovery – Kết quả tìm nguồn

### 5.1. Thông tin lần chạy

| Trường | Nội dung |
|---|---|
| Thời điểm chạy | |
| Prompt 1 đã gửi | |
| Notebook / tính năng tìm nguồn | |
| Số nguồn ứng viên | |
| Ghi chú giới hạn tìm kiếm | |

### 5.2. NỘI DUNG NGUYÊN VĂN – KẾT QUẢ SRC DISCOVERY

> Dán toàn bộ kết quả tìm nguồn từ NotebookLM, bao gồm tên tài liệu, tác giả/tổ chức, ngày, URL, loại nguồn, lý do đề xuất, ghi chú và Search Brief nếu có. Không tự bổ sung metadata chưa xác minh.

[ DÁN TOÀN BỘ KẾT QUẢ SRC DISCOVERY TẠI ĐÂY ]

### 5.3. Nguồn PO giữ lại / loại bỏ

| Nguồn | Giữ / Loại | Lý do / ghi chú |
|---|---|---|
| | | |

## 6. AI Advisory Council – Thành phần và nguyên tắc phiên

### 6.1. Thành phần tham gia

| AI | Model / phiên bản | Vai trò | Ngày giờ nhận câu trả lời |
|---|---|---|---|
| ChatGPT | | Lead Deep Analyst | |
| Gemini | | Council Participant | |
| DeepSeek | | Lead Synthesizer | |
| AI khác | | Council Participant | |

### 6.2. Brief / prompt gửi chung

[Dán Prompt 2 nguyên văn để lưu sẵn. Chỉ gửi sau khi Giai đoạn 1 kết thúc; SRC Discovery đã được chuyển trước đó để mở Giai đoạn 1.]

### 6.3. Nhật ký chuyển tải nhiều phần

| Loại nội dung | Phần x/N | Ký tự dự kiến | Đã gửi | AI xác nhận nhận đủ | Ghi chú / lỗi |
|---|---:|---:|---|---|---|
| SRC Discovery — mở Giai đoạn 1 | | | | | |
| Prompt 2 — gửi sau Giai đoạn 1 | | | | | |

- Ghi từng phần theo đúng thứ tự gửi; không bỏ qua phần lỗi hoặc phần được gửi lại.
- Nếu Extension báo partial input, mismatch hoặc timeout, ghi lại phần liên quan, kiểm tra lịch sử chat để tránh gửi trùng và chỉ gửi lại đúng phần lỗi.
- AI chỉ xác nhận tiếp nhận trong giai đoạn chuyển tải; chưa nghiên cứu, phản biện hoặc tổng hợp.
- Chỉ bắt đầu sau tín hiệu của PO: **ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU**. Đây là tín hiệu điều khiển, không phải prompt thứ ba.

### 6.4. Nguyên tắc vận hành

- Vòng đầu: từng AI phân tích độc lập cùng một brief, không bị dẫn dắt bởi câu trả lời của AI khác.
- Các vòng tiếp theo: AI phản biện chéo các luận điểm, nêu bằng chứng, phản ví dụ, giả định và rủi ro.
- ChatGPT tham gia độc lập, sau đó thực hiện phân tích sâu, kiểm tra logic, giả định, mâu thuẫn và các điểm còn thiếu.
- DeepSeek tổng hợp toàn bộ ý kiến và các vòng tranh luận thành Summary cuối.
- DeepSeek Summary và ChatGPT recommendation đều là đề xuất, không phải quyết định.
- PO có quyền phê duyệt cuối cùng.

---

## 7. Vòng 1 – Ý kiến độc lập

### 7.1. ChatGPT

**Model / phiên bản:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN – CHATGPT**

[Dán toàn bộ câu trả lời.]

### 7.2. Gemini

**Model / phiên bản:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN – GEMINI**

[Dán toàn bộ câu trả lời.]

### 7.3. DeepSeek

**Model / phiên bản:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN – DEEPSEEK**

[Dán toàn bộ câu trả lời.]

### 7.4. AI khác

Sao chép cấu trúc này cho từng AI bổ sung.

**Tên AI / Model:**  
**Ngày giờ:**  
**Prompt đã gửi:**

[Dán nguyên văn prompt.]

**NỘI DUNG NGUYÊN VĂN**

[Dán toàn bộ câu trả lời.]

---

## 8. Các vòng phản biện chéo

> Tạo một mục riêng cho mỗi vòng. Lưu cả prompt phản biện lẫn toàn bộ câu trả lời của từng AI.

### 8.1. Vòng phản biện 1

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

### 8.2. Vòng phản biện 2

[Dùng lại cấu trúc vòng 1.]

### 8.3. Các vòng tiếp theo

Sao chép cấu trúc trên và đánh số liên tục. Không bỏ qua vòng tranh luận nào đã diễn ra.

---

## 9. ChatGPT – Lead Deep Analyst

### 9.1. Prompt yêu cầu phân tích chuyên sâu

[Dán nguyên văn prompt.]

### 9.2. NỘI DUNG NGUYÊN VĂN – CHATGPT DEEP ANALYSIS

[Dán toàn bộ phân tích chuyên sâu, bao gồm luận điểm độc lập, kiểm chứng, phản ví dụ, rủi ro, điểm đồng thuận/bất đồng và khuyến nghị.]

---

## 10. DeepSeek – Lead Synthesizer

### 10.1. Prompt yêu cầu tổng hợp

[Dán nguyên văn prompt tổng hợp, kèm những đầu vào đã gửi cho DeepSeek.]

### 10.2. NỘI DUNG NGUYÊN VĂN – DEEPSEEK SUMMARY

[Dán toàn bộ Summary cuối cùng. Không thay bằng bản tóm tắt do người khác viết.]

---

## 11. Đánh giá riêng của Product Owner

> Đây là ghi chú của PO, không phải đầu ra nguyên văn của AI.

### 11.1. Điểm đồng thuận

- 

### 11.2. Điểm bất đồng

- 

### 11.3. Luận điểm cần kiểm chứng thêm

- 

### 11.4. Giả định và rủi ro còn tồn tại

- 

### 11.5. Câu hỏi cần đưa sang vòng nghiên cứu / Council tiếp theo

- 

---

## 12. Quyết định của Product Owner

**Trạng thái:** Chưa quyết định / Chấp thuận / Chấp thuận có điều kiện / Bác bỏ / Cần nghiên cứu thêm

### 12.1. Quyết định

[Chỉ ghi sau khi PO xác nhận.]

### 12.2. Căn cứ quyết định

[Liệt kê các SRC, bằng chứng, phản biện và trade-off làm căn cứ.]

### 12.3. Phạm vi ảnh hưởng

[Liệt kê tầng, capability, quy trình hoặc tài liệu chịu ảnh hưởng.]

### 12.4. Việc cần thực hiện tiếp

| # | Công việc | Người phụ trách | Trạng thái | Liên kết |
|---:|---|---|---|---|
| 1 | | | | |

### 12.5. Liên kết quyết định chính thức

> Chỉ điền sau khi PO phê duyệt và cập nhật vào tài liệu kiến trúc / ADR chính thức.

- Tài liệu kiến trúc:
- ADR:
- Issue / PR:
- Commit:

---

## 13. Lịch sử cập nhật

| Ngày giờ | Người cập nhật | Nội dung | Phiên / vòng |
|---|---|---|---|
| YYYY-MM-DD HH:mm | | Khởi tạo ghi chú | |

---

## 14. Kết thúc phiên

- **Trạng thái phiên:** Đang mở / Tạm dừng / Đã kết thúc.
- **Kết quả chính:** [Ghi ngắn gọn; không thay thế nội dung nguyên văn ở các mục trên.]
- **Câu hỏi còn mở:** [Liệt kê.]
- **Session tiếp theo:** [Session ID hoặc chủ đề tiếp theo.]

---

**Nhắc lại:** Đây là kho thảo luận và tư liệu làm việc, không phải nguồn quyết định chính thức. Không tự ý đưa đề xuất của bất kỳ AI nào thành quyết định kiến trúc đã được phê duyệt.


## 15. Lịch sử bổ sung — tiếp nhận AI Conversation nhiều phần (2026-12-01)

- Mỗi vấn đề chỉ có đúng hai prompt: Prompt 1 cho NotebookLM và Prompt 2 cho AI Conversation.
- Chuyển vấn đề + SRC vào AI Conversation để chạy Giai đoạn 1; chỉ gửi Prompt 2 sau khi Giai đoạn 1 kết thúc.
- Nếu phải chia payload để tránh partial input, giữ nguyên nội dung và đánh số phần; không biến việc chia phần thành prompt/command mới.
- Không dùng câu chờ SRC ở cuối Prompt 2; không tạo prompt thứ ba, Research Command hoặc Council Handoff.


## 16. Triết lý Tinh-gọn-mạnh — chuẩn hai prompt (2026-12-01)

- Mỗi vấn đề chỉ có đúng hai prompt: P1 cho NotebookLM, P2 cho AI Conversation; không có khối đầu ra phụ.
- **P1:** tối đa 3.200 ký tự theo ngưỡng nội bộ; mục tiêu 2.500–2.700.
- **P2:** không có trần kỹ thuật nhưng phải ngắn, giàu thông tin; BLUF, bỏ lời dẫn/lặp/filler, gộp yêu cầu liên quan.
- Mỗi câu phải mang dữ kiện, hành động, ràng buộc, tiêu chí hoặc đầu ra.
- **Không áp dụng rút gọn cho raw evidence:** giữ nguyên câu trả lời AI, SRC, transcript, bảng, URL, code block, cảnh báo và dissent; ghi chú PO phải tách riêng.


## 17. AI Advisory Council — Kiến trúc điều phối AI hoàn thiện SDLC sau Tầng 2 (2026-12-01)

**Session:** AI Advisory Council · **Thời gian:** 2026-12-01, khoảng 15:14–15:22 (UTC+7)  
**Prompt:** “Kiến trúc điều phối AI hoàn thiện toàn bộ SDLC sau Tầng 2” — so sánh Web-AI Task Manager, Paperclip + LangGraph và hybrid/alternatives.  
**Trạng thái:** Kết quả hội đồng và kiến trúc mục tiêu ở mức **PROPOSED**; chưa phải ADR hoặc quyết định triển khai. Product Owner giữ quyền phê duyệt.

### 17.1. Kết luận trung lập — Cassiopeia, Overall Summary #2

**(a) Điểm đồng thuận**

- Loại Web-AI Task Manager tự động khỏi critical path của SDLC: Web Chat UI phụ thuộc DOM, dễ bị anti-bot/CAPTCHA/Cloudflare chặn, vi phạm ToS, thiếu sandbox thực thi và không tích hợp CI/CD.
- Tầng 5 sở hữu duy nhất SDLC execution; Web AI chỉ còn vai trò tham vấn ở Tầng 2 và/hoặc review thủ công ngoài luồng nếu PO kích hoạt.
- Dùng Paperclip làm Organization Control Plane: quản trị Org Chart, Task/Issue, ngân sách, approval; không trực tiếp thực thi code.
- Dùng LangGraph làm Workflow/Execution State: graph có chu trình, checkpoint/resume, interrupt() chờ duyệt, replay; không tự cung cấp runtime.
- Tách trạng thái: Paperclip giữ Organizational State; LangGraph giữ Execution State; Integration Bridge gửi Task Intent + Budget và nhận Execution Result + Audit Log, tránh ghi đè trạng thái chéo.
- Mọi thao tác của Agent Runtime phải qua Execution Gateway theo MEM-007: workspace isolation, least privilege, audit, pause/stop/revoke; GitHub chỉ nhận PR/branch/evidence, chặn auto-merge/deploy.
- Đánh giá runtime theo Adopt → Adapt → Build → Own; không mặc định chọn OpenHands; PoC phải đối chiếu Gemini CLI và OpenHands trên Windows.
- PoC Stage 1 cần kiểm chứng: chỉ push feature branch, chặn merge trực tiếp; resume từ Postgres checkpoint sau lỗi mô phỏng; audit log và revoke khi vượt budget; runtime thực sự halted khi LangGraph gọi interrupt().

**(b) Điểm bất đồng và lý do**

- Vị trí của Web-AI: Polaris ban đầu đặt Web-AI làm Analyst/Reviewer ở cả Tầng 2 và Tầng 3; Atlas phản biện rằng việc này chồng lấn Tầng 2 và làm mờ vai trò Builder tùy chọn của Tầng 3, nên giới hạn Web-AI ở Tầng 2 và review ad-hoc ngoài critical path. Sau đó Polaris đồng thuận với kiến trúc cập nhật của Atlas.
- Lựa chọn runtime: Polaris ban đầu nghiêng về OpenHands như ứng viên khả thi nhất/worker chính; Atlas phản đối việc mặc định hóa vì PO yêu cầu so sánh với Gemini CLI và qua PoC. Polaris sau đó so sánh hai ứng viên và đồng thuận với kiến trúc cập nhật, không còn mặc định OpenHands.
- Execution Gateway: Atlas chỉ ra luồng PoC của Polaris thiếu lớp Execution Gateway giữa LangGraph/Agent Runtime và hạ tầng/GitHub; Polaris đồng thuận với kiến trúc cập nhật và bổ sung yêu cầu runtime phải halt thực sự khi interrupt().

**(c) Câu hỏi mở**

- Runtime chính thức nào được chọn sau PoC Stage 1: Gemini CLI hay OpenHands.
- Thiết kế chi tiết thin custom adapter cho Integration Bridge, gồm cơ chế đồng bộ trạng thái hai chiều và kiểm chứng độ trễ/độ tin cậy.
- Xác minh trong PoC rằng runtime được chọn thực sự dừng tiến trình, giải phóng tài nguyên và không tiếp tục tiêu tốn token khi LangGraph kích hoạt interrupt().

**(d) Khuyến nghị khi các bên đã hội tụ**

Các bên hội tụ về kiến trúc mục tiêu PROPOSED: Paperclip (Control Plane) → Integration Bridge → LangGraph (Workflow & Execution State) → Execution Gateway (MEM-007) → Agent Runtime cô lập (đối chiếu Gemini CLI và OpenHands) → GitHub (PR/evidence) → PO Approval. Web-AI Task Manager không nằm trong critical path; Web AI chỉ tham vấn/review ngoài luồng. Lựa chọn runtime chính thức vẫn để sau PoC Stage 1 và cần PO phê duyệt.

**(e) Thông tin chưa được cung cấp**

Không có thông tin nào chưa được cung cấp trong các câu hỏi trực tiếp gửi Human Operator. Câu hỏi lặp lại của Polaris về việc Agent Runtime có được dùng giải pháp mã nguồn mở hay bắt buộc tự phát triển đã được Human Operator trả lời: được phép dùng OSS, không bắt buộc tự phát triển; OpenHands chỉ là ứng viên, cần so sánh với Gemini CLI và qua PoC/PO phê duyệt.

**(f) Người tham gia không phản hồi**

Orion và Sirius rời cuộc thảo luận trong Round 1, không có nội dung đóng góp hoặc tổng kết cuối.

### 17.2. Phản hồi và ràng buộc đã xác nhận bởi Product Owner

Agent Runtime được phép dùng giải pháp mã nguồn mở, không bắt buộc tự phát triển. Áp dụng Adopt → Adapt → Build → Own: ưu tiên runtime có sẵn; chỉ tùy chỉnh/viết adapter mỏng khi cần; chỉ tự xây runtime khi PoC chứng minh giải pháp hiện có không đáp ứng.

OpenHands là ứng viên đánh giá, không mặc định được chọn; phải so sánh với Gemini CLI. Tiêu chí bắt buộc:

1. Tích hợp với LangGraph và Agent Workforce.
2. Workspace isolation và Gateway-only execution theo MEM-007.
3. Least privilege, approval, audit, pause/stop/revoke.
4. Session continuity, checkpoint/recovery.
5. License, provenance, dependency và maintainability.
6. Windows, provider/model, quota và ngân sách.

Không triển khai hoặc cấp quyền thực thi thật chỉ vì runtime là OSS. Mọi lựa chọn phải qua PoC và PO phê duyệt.

### 17.3. Kiến trúc mục tiêu được hội đồng đề xuất

```mermaid
flowchart TD
    T2["Tầng 2: AI Advisory Council"] -->|Approved Product Brief / Decision| P["Paperclip: Organization Control Plane"]
    T3["Tầng 3: Builder tùy chọn"] -.->|Builder Artifact nếu có| P
    T4["Tầng 4: Operational Readiness"] --> P
    P -->|Task Intent + Budget| B["Integration Bridge"]
    B --> LG["LangGraph: Workflow + Execution State"]
    LG --> G["Execution Gateway — MEM-007"]
    G --> R["Isolated Agent Runtime"]
    R --> GH["GitHub: Branch / PR / Evidence"]
    GH --> PO["PO Approval"]
    LG -->|Execution Result + Audit Log| B
    B --> P
```

Ownership: Paperclip giữ Organizational State; LangGraph giữ Execution State; Tầng 5 sở hữu SDLC execution. GitHub là System of Record cho approved brief/decision, source, branch/commit, PR và evidence. Không auto-merge/release/deploy.

### 17.4. PoC Stage 1 — điều kiện bắt buộc

- Đánh giá song song Gemini CLI và OpenHands trên cùng workload nhỏ, Windows và dữ liệu synthetic/public.
- Agent chỉ được push feature branch; không được merge trực tiếp.
- Mô phỏng lỗi và chứng minh LangGraph resume thành công từ Postgres checkpoint.
- Paperclip ghi nhận audit; vượt budget phải pause/stop/revoke theo policy.
- Khi LangGraph kích hoạt interrupt(), phải xác minh runtime thực sự halted, giải phóng tài nguyên và không tiếp tục tiêu tốn token.
- Mọi thao tác shell, workspace và GitHub đi qua Execution Gateway; không bỏ qua Gateway trong PoC để “cho chạy được”.

### 17.5. Đánh giá trạng thái sau phiên

- **Đã hội tụ về target architecture:** Paperclip + Integration Bridge + LangGraph + Execution Gateway + isolated Agent Runtime + GitHub + PO approval.
- **Đã loại khỏi critical path:** Web-AI Task Manager tự động kiểu AI Conversation.
- **Chưa quyết định:** runtime chính thức; thiết kế/triển khai Bridge, Gateway, security sandbox; SDLC workflow cụ thể; tiêu chí định lượng cuối cùng của PoC.
- **Không thay đổi baseline kiến trúc hoặc APPROVED_DECISIONS:** đây là kết quả nghiên cứu PROPOSED. Chỉ cập nhật quyết định chính thức sau phê duyệt riêng của PO.

## 18. AI Advisory Council — Cloud AI Product Builder Tầng 3 (2026-12-01)

**Research ID:** ASF-T3-CLOUD-BUILDER-20261201  
**Trạng thái:** Kết quả hội đồng ở mức **PROPOSED**; chưa phải quyết định kiến trúc hoặc phê duyệt lựa chọn Builder của PO.  
**Nguồn ghi nhận:** Tổng hợp từ phần thảo luận Tầng 3 và kết quả cuối do PO cung cấp trong phiên này; không thay thế transcript nguyên văn.

### 18.1. Kết luận hội đồng

- **Google AI Studio Build:** candidate chính để PoC, một phần vì PO đã từng tạo web project nhỏ mà chưa gặp quota block; trải nghiệm này không chứng minh quota rộng hoặc chất lượng vượt trội.
- **Bolt.new:** candidate đối chiếu/backup có điều kiện; chỉ dùng nếu free account đáp ứng PoC mà không yêu cầu payment, trial trả phí, API key hoặc billing.
- Replit Agent, Base44, Lovable và v0 không nằm trong shortlist PoC chính hiện tại; đây không phải kết luận loại vĩnh viễn.
- Không ép stack chung. Mỗi Builder dùng stack mặc định phù hợp, nhưng phải công bố framework/version/dependency/giới hạn và được đánh giá trên cùng acceptance criteria.
- Tầng 3 tạo initial product có source và khả năng chạy; Tầng 5 tiếp quản production auth/database, security, test suite, CI/CD, release và maintenance. Builder Artifact là đầu vào tùy chọn; T5 được sửa/thay thế.

### 18.2. PoC đề xuất

Dùng cùng synthetic Product Brief, dữ liệu, prompt, browser/Windows và free-account conditions; workload gồm auth/session (có thể mock nếu cần), CRUD có quan hệ, validation, search/filter, business rule và edge cases. Sau export/GitHub handoff, chạy độc lập build/lint/test.

Đánh giá: functional acceptance, source quality, build/test, thời gian, số lần sửa, lỗi runtime, quota thực tế, export/GitHub, chất lượng `HANDOVER.md` và effort còn lại của Tầng 5.

### 18.3. Điểm chưa xác minh

- Chưa chạy benchmark nên chưa thể kết luận AI Studio tốt hơn Bolt.
- Free-tier/quota/export/GitHub-sync claims của các Builder chưa có đủ URL, ngày và điều kiện account/version trong hồ sơ; không ghi con số hoặc điều kiện giá thành FACT trước khi xác minh nguồn chính thức.
- Council Final Summary của extension bị lệch sang chủ đề Tầng 5; không dùng phần đó làm kết quả Research ID này.

### 18.4. Bước tiếp theo

Tạo synthetic Product Brief + acceptance suite; xác minh free-tier/terms/export bằng nguồn chính thức; chạy PoC riêng từng Builder; lưu log/source revision/quota/evidence; trình PO quyết định. Không cập nhật `APPROVED_DECISIONS.md`, baseline kiến trúc hoặc billing trước phê duyệt.

**Hồ sơ nghiên cứu chi tiết:** [Tầng 3 — Cloud AI Product Builder](docs/research/ai-product-builder/tier-3-cloud-builder-research.md).

