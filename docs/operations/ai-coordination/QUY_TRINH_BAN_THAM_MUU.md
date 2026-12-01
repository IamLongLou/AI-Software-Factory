# Quy trình vận hành Ban tham mưu AI — hai prompt, hai giai đoạn

**Ngày cập nhật:** 2026-12-01  
**Chế độ:** Manual-first; PO điều khiển từng bước.

## 1. Mục tiêu và nguyên tắc

Chatbot nhận vấn đề PO và tạo **đúng hai prompt ngay từ đầu**:
- Prompt 1 — SRC Discovery cho Gemini Notebook (NotebookLM).
- Prompt 2 — AI Advisory Council Continuation cho Hội đồng AI.

Hai prompt được tạo đồng thời từ cùng một Research Contract. Prompt 2 được tạo sẵn nhưng chưa gửi; nó không thể biết trước SRC Discovery hoặc cuộc thảo luận đầu. Prompt 2 chỉ có quy tắc đọc history thực tế và tiếp tục, không chứa kết quả giả định.

**Luồng bắt buộc:** PO Problem → Prompt 1 + Prompt 2 được tạo → Prompt 1 chạy trong Gemini Notebook → đưa SRC + vấn đề PO vào AI Conversation → Hội đồng thảo luận Giai đoạn 1 → gửi Prompt 2 → Hội đồng tiếp tục Giai đoạn 2 → DeepSeek Summary → PO quyết định.

Không gửi Prompt 2 trước thảo luận đầu. Không dán SRC sau Prompt 2. Không tạo Prompt 3, Research Command thứ hai hoặc Council Handoff.

## 2. Chuẩn bị hai prompt

### Bước 1 — PO cung cấp Research Contract

Đầu vào gồm: câu hỏi/vấn đề, project context, mục tiêu, phạm vi, câu hỏi nghiên cứu, ràng buộc, nguồn/tài liệu đã có, yêu cầu về độ mới và deliverables.

### Bước 2 — Chatbot tạo cả hai prompt

Chatbot trả đúng hai prompt trong một lần:
- Prompt 1: Nghiên cứu SRC.
- Prompt 2: Hội đồng tư vấn tiếp nối.

Cả hai phải dùng chung Research ID và cùng problem/scope/goal. Prompt 2 phải tự chứa phần context đã biết và được viết theo điều kiện: khi được gửi ở giai đoạn sau, AI phải đọc history thật, lập Continuity Map và tiếp tục. Không có dữ liệu tương lai trong Prompt 2.

**Chuẩn viết:** chỉ xuất hai khối prompt, không tạo Contract/command/handoff riêng. Prompt 1 tối đa 3.200 ký tự, nên ở mức 2.500–2.700; Prompt 2 không có trần kỹ thuật nhưng phải cô đọng, bỏ mọi câu lặp/lời dẫn. Mỗi câu phải mang dữ kiện, hành động, ràng buộc hoặc đầu ra. [Đặc tả chuẩn](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 3. Giai đoạn A — SRC Discovery

### Bước 3 — Chạy Prompt 1

PO dùng Prompt 1 trên Gemini Notebook (tên cũ NotebookLM). Prompt 1 chỉ làm SRC Discovery:
- Tìm nguồn chính thức/sơ cấp, documentation, specification, tiêu chuẩn, changelog, repository và nghiên cứu gốc.
- Tìm cả nguồn ủng hộ và phản biện.
- Ghi tên tài liệu, tác giả/tổ chức, ngày/phiên bản, URL trực tiếp, loại nguồn, nội dung liên quan, lý do đề xuất và giới hạn.
- Nếu không thể tìm nguồn, xuất Search Brief gồm query/domain cụ thể; không bịa nguồn.

### Bước 4 — PO kiểm tra SRC

PO kiểm tra độ liên quan, nguồn gốc, ngày/phiên bản và URL. Kết quả này là SRC Discovery Results, không tự động là kết luận đã xác minh. Giữ nguyên kết quả/metadata/URL cần thiết để chuyển sang AI Conversation.

## 4. Giai đoạn B — AI Conversation thảo luận đầu tiên

### Bước 5 — Khởi tạo phiên AI Conversation bằng SRC

Đưa vào Conversation Topic hoặc vùng context khởi tạo:
1. Research ID.
2. Vấn đề/câu hỏi PO và Project Context cần thiết.
3. Toàn bộ SRC Discovery Results.
4. Metadata, URL, đánh số phần và ghi nhận phần còn thiếu nếu có.

**Chưa gửi Prompt 2.** Gói trên là context/đầu vào mở phiên, không phải prompt thứ ba.

Nếu extension cho phép chia phần trước khi bắt đầu, đánh số liên tục theo dạng SRC DISCOVERY — PHẦN x/N, giữ nguyên nội dung và kiểm tra mọi participant đã nhận đủ trước khi chạy. Nếu giao diện chỉ nhận một Conversation Topic, phải PoC khả năng nạp bộ SRC đủ dài và xác nhận không bị cắt trước khi chạy rounds; không tự suy đoán khả năng multi-part.

### Bước 6 — Cấu hình Council

Cấu hình hiện tại PO muốn dùng:
- ChatGPT — participant, Lead Deep Researcher/Analyst.
- Gemini (Gehihi) — participant, Independent Researcher/Challenger.
- DeepSeek — participant, đồng thời là Lead Synthesizer.

AI khác do PO chọn; không khóa mọi người dùng vào cùng bộ thành viên.

Nếu UI Summarizer hiển thị Cassiopeia (chat.deepseek.com), chọn nó để viết Summary. Đồng thời thêm DeepSeek vào danh sách participant; Summarizer-only không phải là participant.

### Bước 7 — Chạy thảo luận Giai đoạn 1

Khuyến nghị cấu hình 3 rounds:
1. Independent Position.
2. Cross-Review / Challenge.
3. Rebuttal / Revision.

Theo nhãn UI, mỗi AI trả lời một lần trong mỗi round và có final summary round riêng. Cần xác nhận hành vi này trên phiên thật.

Sau khi kết thúc, lưu toàn bộ transcript, các câu trả lời và Summary giai đoạn 1 vào Note-thao-luan.md do PO quản lý bên ngoài project hoặc nơi lưu riêng phù hợp. Không commit transcript thô/riêng tư lên repository.

## 5. Giai đoạn C — Gửi Prompt 2 và tiếp tục

### Bước 8 — Gửi Prompt 2

Chỉ sau khi Giai đoạn 1 kết thúc, PO gửi nguyên văn **Prompt 2 đã được chatbot tạo ở Bước 2**.

Prompt 2 không phải prompt mới tạo lại. Không sửa phần research question/Research ID làm lệch Contract. Nếu chia thành nhiều tin nhắn, đánh số đầy đủ và kiểm tra mỗi participant đã nhận hết.

### Bước 9 — Continuation Review

Khi nhận Prompt 2, Hội đồng phải:
- Đọc toàn bộ history thực tế đang được cung cấp.
- Xác định SRC, lập luận, evidence, phản biện, consensus/dissent, kết luận tạm thời.
- Lập Continuity Map ngắn.
- Tập trung phần còn thiếu, không lặp lại từ đầu.
- Nghiên cứu bổ sung và kiểm tra nguồn gốc/ngày/phiên bản.
- ChatGPT làm phân tích chuyên sâu nhất.
- Gemini phản biện độc lập và đưa phương án khác.
- DeepSeek tiếp tục tham gia debate, rồi viết Summary cuối khi các lượt hoàn tất.

Summary phải tách FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION; giữ lại bất đồng có căn cứ.

## 5A. Phương án lên lịch Prompt 2 — chỉ sau PoC

Có thể thử đặt Prompt 2 vào **Message to the agents during the conversation** và chọn vòng giao (ví dụ Round 4 trong tổng 6 rounds), để tránh phải gửi thủ công khi Phase 1 kết thúc. Mốc 1–3/4–6 chỉ là cấu hình thử nghiệm.

Không coi đây là tính năng đã xác minh: cần kiểm tra thời điểm giao, participant nhận, context/history được giữ và số lượt còn lại sau chuyển pha. Chỉ áp dụng nếu PoC đạt; chi tiết tại [PoC Scheduled Message](../../research/ai-coordination/scheduled-message-phase2-poc.md). Nếu không đạt, giữ quy trình manual-first ở các bước 8–9.

## 6. Nếu extension không cho tiếp tục cùng conversation

Khả năng gửi tin nhắn sau final summary và khả năng cấp full history cho mọi participant **chưa được xác minh**.

- Thử gửi Prompt 2 vào cùng conversation sau khi Giai đoạn 1 hoàn tất.
- Nếu UI không nhận thêm input, hoặc AI không đọc được history, mở continuation conversation mới.
- Gói CONTINUATION phải bao gồm Research Contract, SRC Discovery Results, transcript đầy đủ Giai đoạn 1, Summary giai đoạn 1 và Prompt 2 nguyên văn.
- Gắn cùng Research ID và nói rõ đây là tiếp nối; không khởi động đề tài mới.
- Không chỉ dùng Summary thay transcript khi cần truy vết phản biện/nguồn. Nếu thiếu transcript, ghi rõ.
- Nếu không thể cung cấp đủ context, không yêu cầu AI giả vờ đã đọc; dừng và phục hồi dữ liệu trước.

## 7. Quy tắc dùng các trường UI

- Conversation Topic: mở đầu bằng PO problem + Research Contract + SRC.
- Rounds: số lượt mỗi AI trả lời một lần trong mỗi vòng theo nhãn UI; mặc định 3 vòng cho debate nếu PoC xác nhận.
- Summarizer: chọn DeepSeek/Cassiopeia để viết Summary cuối; phải đồng thời chọn DeepSeek làm participant.
- Message to the agents during the conversation / Round in which the message is delivered: là thông điệp trong một vòng được chọn theo nhãn UI; không thay cho Prompt 2 hậu thảo luận và không phải kênh nạp SRC nhiều phần.
- Không khẳng định extension có resume sau final summary khi chưa kiểm thử.

## 8. Chia phần và xử lý lỗi truyền tải

- Chia tại ranh giới mục/tiểu mục khi có thể; giữ nguyên văn bản, bảng, URL và metadata.
- Mục tiêu 5.000–8.000 ký tự/tin nhắn là heuristic thận trọng, không phải giới hạn chính thức của extension.
- Nếu extension báo partial input, mismatch hoặc timeout, dừng phần kế tiếp; kiểm tra nội dung thực tế đã nhận và xác định phần thiếu/trùng. Gửi lại đúng phần lỗi; không retry mù.
- Một log nhận 32.777/36.399 ký tự không chứng minh hard limit 32.777.
- Nội dung Prompt 1 gửi vào ô chat Gemini Notebook có ngưỡng nội bộ 3.200 ký tự mỗi lượt theo thử nghiệm PO, tạo khoảng an toàn khoảng 15–20% so với mẫu 3.919 ký tự từng được chấp nhận. Đây không phải giới hạn chính thức do Google công bố. Không áp dụng cho AI Conversation.

## 9. Đầu ra và quyết định

DeepSeek Summary cuối gồm: Executive Summary; SRC/evidence; position từng AI; consensus; dissent; phản biện đã xử lý; so sánh phương án/trade-off; recommendation và confidence; rủi ro/giả định; PoC cần làm; câu hỏi PO quyết định.

DeepSeek chỉ đề xuất. PO là người approve/reject/defer và quyết định bước tiếp theo. Không dùng majority vote để thay evidence.

## 10. Quy tắc bảo mật và lưu trữ

- PO duyệt nội dung trước khi gửi đến từng provider.
- Không đưa secret, cookie, password, token, dữ liệu cá nhân hoặc source code private tới provider chưa được đánh giá.
- Lưu Prompt 1, Prompt 2, SRC result, transcript phase 1, transcript phase 2 và summary trong Note-thao-luan.md ngoài source/project cần bảo vệ hoặc kho private do PO quản lý.
- Không commit transcript thô hoặc nội dung riêng tư lên repository chia sẻ.
- Luồng này là manual-first; không hàm ý browser automation, API, billing, local execution hoặc GitHub write đã được triển khai.

## 11. Tài liệu chuẩn

- [Thiết kế tổng thể hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md)
- [Đặc tả Prompt 2 Continuation](../../research/prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md)
- [Đặc tả luồng Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md)
- [Tầng 2 — AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md)
