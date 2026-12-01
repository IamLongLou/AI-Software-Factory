# Đặc tả luồng nghiên cứu và tham mưu Tầng 1–2

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Luồng manual-first đã được PO chốt; continuation trong AI Conversation còn cần PoC.  
**Phạm vi:** Từ vấn đề PO đến kết luận Hội đồng tư vấn AI.

## 1. Luồng chuẩn

1. PO đưa vấn đề, mục tiêu, project context, câu hỏi và giới hạn cho chatbot.
2. Chatbot tạo **đồng thời đúng hai prompt** từ một Research Contract:
   - Prompt 1 — SRC Discovery cho Gemini Notebook (tên cũ NotebookLM; PO có thể gọi NBLM).
   - Prompt 2 — AI Advisory Council Continuation, được tạo sẵn nhưng chưa gửi.
3. PO chạy Prompt 1 trong Gemini Notebook. Kết quả phải bao gồm nguồn/metadata/URL hoặc Search Brief nếu không có khả năng tìm nguồn trực tiếp.
4. PO kiểm tra kết quả và quyết định bộ nguồn nào được chia sẻ.
5. PO đưa vấn đề gốc/Research Contract cùng toàn bộ SRC Discovery Results vào Conversation Topic/ngữ cảnh khởi tạo AI Conversation. **Chưa gửi Prompt 2.**
6. Hội đồng thảo luận Giai đoạn 1. Mặc định 3 vòng: Independent Position → Cross-Review → Rebuttal/Revision; sau đó có final summary round theo cấu hình extension.
7. Khi Giai đoạn 1 đã kết thúc, PO gửi **nguyên văn Prompt 2 đã được tạo ở bước 2** vào AI Conversation. Prompt 2 đọc history thực tế và điều khiển Giai đoạn 2.
8. Giai đoạn 2 tiếp tục từ SRC và thảo luận trước đó; ưu tiên nghiên cứu chuyên sâu, phản biện phần chưa giải quyết và kiểm chứng nguồn bổ sung. Không reset và không làm lại từ đầu.
9. ChatGPT thực hiện phân tích chuyên sâu nhất; Gemini phản biện độc lập; DeepSeek vừa tham gia thảo luận vừa tổng hợp báo cáo cuối.
10. PO đánh giá, approve/reject/defer và quyết định bước tiếp theo.

**Không được đảo thứ tự:** Prompt 2 không được gửi trước Giai đoạn 1. Không dán SRC vào cuối Prompt 2. Không tạo Prompt 3, Research Command thứ hai hoặc Council Handoff.

## 2. Research Contract dùng chung

Chatbot tạo một Research Contract duy nhất từ dữ liệu PO và dùng nó cho cả hai prompt. Contract gồm Research ID, vấn đề PO, bối cảnh, objective, research questions, scope/out-of-scope, constraints, assumptions, source freshness/version, expected outputs và decision required.

Prompt 1 và Prompt 2 phải giữ cùng Research ID, câu hỏi, phạm vi và mục tiêu. Chỉ khác nhiệm vụ: Prompt 1 tìm nguồn; Prompt 2 điều khiển tiếp tục tranh biện. Prompt 2 không biết và không được giả định trước SRC/Transcript giai đoạn 1.

**Chuẩn sinh prompt:** chỉ xuất đúng hai khối Prompt 1 + Prompt 2, không thêm command/handoff/khối phụ. Viết theo mật độ thông tin cao, bỏ câu lặp và lời dẫn. Prompt 1 theo ngưỡng nội bộ 3.200 ký tự (mục tiêu 2.500–2.700); Prompt 2 không có trần kỹ thuật nhưng vẫn phải ngắn, chỉ giữ chỉ dẫn tạo giá trị. Xem [đặc tả sinh hai prompt](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 3. Vai trò

- **Chatbot chuẩn bị:** tạo đúng 2 prompt cùng lúc; kiểm tra hai prompt dùng cùng Contract.
- **Gemini Notebook (NotebookLM):** SRC Discovery; tìm/đề xuất nguồn, metadata, URL và Search Brief; không thay thế việc kiểm tra tài liệu gốc.
- **PO:** chọn nguồn, khởi tạo AI Conversation, xác nhận Giai đoạn 1 kết thúc, gửi Prompt 2, lưu transcript và phê duyệt cuối.
- **ChatGPT:** Lead Deep Researcher/Analyst; phân tích sâu nhất, bổ sung nguồn, kiểm tra logic, giả định, phản ví dụ, trường hợp biên, trade-off và rủi ro.
- **Gemini (Gehihi):** Independent Researcher/Challenger; nghiên cứu độc lập, đưa góc nhìn khác và chất vấn các kết luận.
- **DeepSeek:** participant bình đẳng trong debate và Lead Synthesizer; viết Summary cuối sau khi các thành viên hoàn tất.
- **AI khác:** được thêm theo nhu cầu của PO; không hard-code số lượng thành viên.

Cấu hình PO hiện tại ưu tiên ba participant cốt lõi: ChatGPT + Gemini (Gehihi) + DeepSeek. Trong extension, DeepSeek phải vừa nằm trong danh sách participant vừa được chọn làm Summarizer (nếu UI hiển thị Cassiopeia — chat.deepseek.com). Summarizer-only không có nghĩa là đã tham gia debate.

## 4. Giai đoạn 1 — Đưa SRC vào AI Conversation và thảo luận lần đầu

### 4.1. Gói khởi tạo

Conversation Topic/ngữ cảnh ban đầu cần có:
- Research ID và câu hỏi/vấn đề gốc của PO.
- Project Context và phạm vi cần thiết.
- Toàn bộ SRC Discovery Results.
- Metadata/URL và số phần nếu dữ liệu được chia.

Đây là nội dung khởi tạo phiên, không phải prompt thứ ba. Prompt 2 chưa được gửi.

### 4.2. Tranh luận

Cấu hình 3 vòng là mặc định khuyến nghị, theo semantics giao diện cần xác nhận thực tế:
1. Independent Position: từng AI đưa quan điểm ban đầu.
2. Cross-Review: đọc và chất vấn luận điểm của nhau.
3. Rebuttal/Revision: trả lời phản biện, giữ hoặc điều chỉnh lập trường.

Sau đó chờ final summary round. Lưu transcript và Summary giai đoạn 1; không chỉ giữ mỗi summary.

## 5. Giai đoạn 2 — Gửi Prompt 2 để tiếp tục

Prompt 2 được tạo từ đầu, nhưng chỉ gửi sau khi Giai đoạn 1 hoàn tất.

Khi nhận Prompt 2, AI phải:
1. Đọc lịch sử hiện tại mà nó thực sự có quyền truy cập.
2. Lập Continuity Map: SRC, luận điểm, bằng chứng, phản biện, consensus, dissent, kết luận tạm thời và câu hỏi chưa giải quyết.
3. Không lặp lại nội dung đã hoàn thành; không khởi động lại.
4. Nghiên cứu sâu thêm, kiểm tra nguồn gốc/phiên bản/ngày và tìm bằng chứng phản biện.
5. ChatGPT phân tích chuyên sâu nhất; Gemini tiếp tục challenger; DeepSeek tiếp tục tranh luận.
6. DeepSeek tổng hợp sau các vòng tiếp nối; tách rõ FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION.

Nếu lịch sử không còn đủ, AI phải báo thiếu context. Không được nói rằng đã đọc một transcript không được cấp.

## 6. Continuation khi extension không cho tiếp tục cùng phiên

Chưa có bằng chứng xác nhận AI Conversation cho phép gửi prompt mới sau final summary và vẫn giữ toàn bộ history cho mỗi participant.

- Nếu có thể gửi Prompt 2 vào chính conversation đã hoàn tất, ưu tiên cách đó.
- Nếu không, tạo conversation tiếp nối và nạp một Continuation Packet gồm Research Contract, toàn bộ SRC Discovery Results, transcript giai đoạn 1, summary giai đoạn 1 và Prompt 2.
- Gắn nhãn CONTINUATION, giữ Research ID và trỏ các luận điểm nguồn; không coi đây là đề tài mới.
- Không dùng summary đơn lẻ để thay transcript khi cần truy vết phản biện. Nếu không thể cấp đủ nội dung, ghi rõ phần thiếu.

## 7. UI AI Conversation — quy tắc sử dụng thận trọng

Các diễn giải dưới đây dựa trên nhãn giao diện PO đã cung cấp; cần xác minh bằng PoC trước khi coi là đặc tả đã triển khai:

- **Conversation topic:** khởi tạo vấn đề và context Giai đoạn 1.
- **Rounds:** số vòng mỗi AI trả lời một lần theo mô tả giao diện; có thêm final summary round.
- **Summarizer:** chọn DeepSeek/Cassiopeia để viết kết luận cuối; vẫn phải thêm DeepSeek là participant để nó tranh luận.
- **Message to the agents during the conversation:** có chọn vòng nhận và chỉ hiện khi Rounds từ 3 trở lên theo UI. Không dùng trường này như cách gửi Prompt 2 sau khi phiên kết thúc hoặc nạp hàng loạt SRC.
- Không khẳng định extension hỗ trợ resume sau final summary nếu chưa thử trực tiếp.

## 7A. Scheduled Phase Transition — phương án PoC

Một phương án giảm thao tác thủ công là đặt Prompt 2 sẵn trong trường **Message to the agents during the conversation** và chọn vòng giao. Ví dụ thử nghiệm: 6 rounds; Rounds 1–3 cho Phase 1; giao Prompt 2 ở Round 4; Rounds 4–6 cho Phase 2.

Đây chưa phải năng lực đã được xác minh. Cần PoC về thời điểm giao, delivery tới từng participant, history visibility, thứ tự xử lý trong vòng và final-summary timing. Trước khi PoC đạt, luồng chuẩn vẫn là gửi Prompt 2 thủ công sau Phase 1. [Chi tiết PoC](../../research/ai-coordination/scheduled-message-phase2-poc.md).

## 8. Evidence, quyết định và quyền hạn

- Mọi claim quan trọng phải có nguồn/URL hoặc được đánh dấu là suy luận/chưa kiểm chứng.
- Không coi đồng thuận của ba AI là bằng chứng.
- Giữ điểm bất đồng mạnh nhất và lý do bất đồng.
- DeepSeek có thể đề xuất, nhưng Summary luôn là PROPOSED cho tới khi PO duyệt.
- Không AI participant nào có quyền tự thay đổi repository, thực thi trên máy hoặc phê duyệt thay PO trong phạm vi luồng này.

## 9. Tài liệu chuẩn liên quan

- [Nghiên cứu và thiết kế luồng hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md)
- [Đặc tả tạo Prompt 2 Continuation](../../research/prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md)
- [Runbook Ban tham mưu](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md)
- [Hướng dẫn thao tác PO](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md)
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md)
