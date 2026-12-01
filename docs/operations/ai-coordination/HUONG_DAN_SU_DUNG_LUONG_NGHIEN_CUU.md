# Hướng dẫn sử dụng luồng nghiên cứu: hai prompt, hai giai đoạn Hội đồng

**Trình tự:** Tạo sẵn 2 prompt → chạy Prompt 1 → đưa kết quả SRC vào AI Conversation → Hội đồng thảo luận lần đầu → gửi Prompt 2 → Hội đồng tiếp tục → DeepSeek kết luận → PO quyết định.

## 1. Đưa vấn đề cho chatbot

Cung cấp câu hỏi/vấn đề PO, bối cảnh, mục tiêu, phạm vi, ràng buộc và kết quả mong muốn.

Yêu cầu chatbot tạo đúng hai prompt cùng lúc:
- Prompt 1 — SRC Discovery cho Gemini Notebook (tên cũ NotebookLM/NBLM).
- Prompt 2 — AI Advisory Council Continuation cho Hội đồng.

Chỉ xuất hai prompt, không thêm command/handoff/khối phụ. Prompt 1 nên 2.500–2.700 ký tự và không vượt ngưỡng nội bộ 3.200; Prompt 2 không bị trần kỹ thuật nhưng vẫn phải viết ít, đủ ý, bỏ lặp và lời dẫn. [Quy tắc chi tiết](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

Hai prompt phải dùng chung một Research Contract/Research ID. Prompt 2 được tạo sẵn nhưng chưa gửi và không được đoán trước kết quả NotebookLM hay thảo luận của AI Conversation.

## 2. Chạy Prompt 1

1. Dán Prompt 1 vào Gemini Notebook.
2. Yêu cầu tìm nguồn sơ cấp/thứ cấp, ngày/phiên bản, URL và lý do đề xuất; tìm cả nguồn ủng hộ lẫn phản biện.
3. Lấy toàn bộ SRC Discovery Results hoặc Search Brief.
4. Kiểm tra các nguồn/URL; loại nguồn không rõ xuất xứ, trùng, lỗi thời hoặc không liên quan.

Google đổi tên NotebookLM thành Gemini Notebook ngày 16-07-2026; vẫn là sản phẩm nghiên cứu độc lập. Anh có thể tiếp tục gọi tắt là NBLM trong trao đổi. Xem [thông báo của Google](https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html).

## 3. Mở AI Conversation và thảo luận lần đầu

Đưa vào Conversation Topic/ngữ cảnh khởi tạo:
- Vấn đề PO/Research ID.
- Bối cảnh và phạm vi.
- Toàn bộ kết quả SRC Discovery từ Gemini Notebook.

**Không gửi Prompt 2 ở bước này.** Đây là đầu vào để mở cuộc thảo luận đầu tiên.

Cấu hình Hội đồng hiện tại:
- ChatGPT — Lead Deep Researcher/Analyst.
- Gemini (Gehihi) — Independent Researcher/Challenger.
- DeepSeek — participant và Lead Synthesizer.
- AI khác: tùy PO.

Chọn 3 rounds nếu UI đang vận hành đúng semantics đã mô tả: vòng 1 nêu quan điểm độc lập; vòng 2 phản biện chéo; vòng 3 phản hồi và điều chỉnh. Đợi hết các vòng và final summary.

**Lưu ý:** Nếu chọn Cassiopeia (chat.deepseek.com) ở ô Summarizer, vẫn cần thêm DeepSeek vào danh sách AI participant để DeepSeek thực sự thảo luận.

## 4. Gửi Prompt 2 để tiếp tục

Sau khi cuộc thảo luận lần đầu kết thúc:
1. Mở lại chính conversation đó nếu extension cho nhập tiếp.
2. Gửi nguyên văn Prompt 2 đã được chatbot tạo từ đầu.
3. Yêu cầu AI dùng lịch sử hiện tại để lập Continuity Map và tiếp tục.
4. ChatGPT đào sâu và kiểm chứng; Gemini phản biện; DeepSeek tham gia và tổng hợp kết luận cuối.

Prompt 2 không được khiến Hội đồng làm lại từ đầu. Nó không chứa câu trả lời NotebookLM chưa biết; nó chỉ dùng nội dung thật đang có trong history.

## 4A. Phương án thử nghiệm: nạp sẵn Prompt 2 và đặt lịch giao

Nếu trường **Message to the agents during the conversation** cho phép chọn vòng giao, có thể thử cấu hình 6 rounds: đưa PO problem + SRC vào Conversation Topic; dán Prompt 2 vào trường Message; chọn giao ở Round 4. Dự kiến Rounds 1–3 là Phase 1 và Rounds 4–6 là Phase 2.

Đây chưa phải cách vận hành đã xác minh. Trước khi dùng nghiên cứu thật, chạy PoC ngắn để xác nhận message được giao đúng vòng, participant nhận đủ, history Phase 1 còn truy cập được và vẫn có lượt cho Phase 2. Xem [hướng dẫn PoC](../../research/ai-coordination/scheduled-message-phase2-poc.md).

Nếu PoC chưa đạt, tiếp tục dùng quy trình manual: đợi Phase 1 kết thúc rồi gửi Prompt 2 thủ công.

## 5. Nếu không thể tiếp tục trong cùng conversation

Khả năng gửi thêm prompt sau final summary chưa được xác minh. Nếu extension không hỗ trợ hoặc AI không nhìn thấy lịch sử cũ, tạo phiên tiếp nối mới và chuyển đủ:
- Research Contract/Research ID.
- Toàn bộ kết quả SRC Discovery.
- Transcript đầy đủ giai đoạn đầu.
- Summary giai đoạn đầu.
- Prompt 2 nguyên văn.

Đánh dấu rõ CONTINUATION. Không chỉ dùng Summary nếu cần truy vết nguồn và phản biện. Không yêu cầu AI giả vờ có dữ liệu không được cấp.

## 6. Lưu ý khi gửi nội dung dài

- Chia ở ranh giới mục/tiểu mục, đánh số PHẦN x/N, giữ nguyên URL, bảng và metadata.
- Mục tiêu 5.000–8.000 ký tự/tin nhắn chỉ là heuristic thử nghiệm, không phải giới hạn chính thức của extension.
- Nếu báo partial input, mismatch hoặc timeout, dừng, kiểm tra phần thực tế đã nhận và gửi lại đúng phần lỗi. Không retry mù.
- Ngưỡng 3.200 ký tự chỉ áp dụng cho nội dung gửi Gemini Notebook theo thử nghiệm nội bộ của PO; không áp dụng cho AI Conversation.

## 7. Kết quả cuối

DeepSeek viết Summary cuối với:
- Kết quả nghiên cứu và chất lượng bằng chứng.
- Quan điểm của từng AI.
- Điểm đồng thuận và bất đồng.
- Phản biện được giải quyết/chưa giải quyết.
- So sánh phương án, trade-off và rủi ro.
- Khuyến nghị, mức độ tin cậy, PoC tiếp theo.
- Các quyết định cần PO đưa ra.

PO là người quyết định cuối cùng. Không dùng số lượng AI đồng ý làm bằng chứng đúng.

**Tài liệu chi tiết:** [Thiết kế hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md), [Runbook](QUY_TRINH_BAN_THAM_MUU.md), [Đặc tả luồng](../../architecture/tiers/tier-1-2-research-council-workflow.md).
