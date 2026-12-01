# Hướng dẫn PO — luồng nghiên cứu hai prompt

**Trình tự:** tạo 2 prompt → chạy P1 → chọn SRC → AI Conversation Giai đoạn 1 → gửi P2 → Giai đoạn 2 → DeepSeek Summary → PO quyết định.

## 1. Yêu cầu chatbot tạo prompt

Cung cấp vấn đề, context, mục tiêu, scope, ràng buộc và quyết định cần hỗ trợ. Yêu cầu đúng hai prompt cùng lúc, chung Research ID:
- **P1 — NBLM SRC Discovery:** mục tiêu 2.500–2.700 ký tự; tối đa theo ngưỡng nội bộ 3.200.
- **P2 — AI Conversation Continuation:** không có trần kỹ thuật nhưng phải ngắn, giàu thông tin, bỏ lặp/lời dẫn.

Chỉ nhận hai khối prompt; không command, handoff hoặc output phụ. Áp dụng [Triết lý Tinh-gọn-mạnh và đặc tả sinh prompt](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 2. Chạy P1 và chọn SRC

1. Dán P1 vào Gemini Notebook (tên cũ NotebookLM/NBLM).
2. Lấy SRC Discovery Results hoặc Search Brief.
3. Kiểm tra xuất xứ, ngày/phiên bản, URL, độ liên quan; loại nguồn trùng/lỗi thời/không rõ nguồn.
4. Chỉ chuyển nguồn đã chọn vào AI Conversation; giữ nguyên metadata và URL.

Google đổi tên NotebookLM thành Gemini Notebook ngày 16-07-2026; PO có thể tiếp tục gọi tắt NBLM. [Thông báo Google](https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html).

## 3. Mở AI Conversation — Giai đoạn 1

Đưa vào Conversation Topic/context: **Research ID + vấn đề PO + context/scope cần thiết + toàn bộ SRC Discovery Results**. Không gửi P2 ở giai đoạn này.

Membership mặc định PO đang dùng:
- ChatGPT — Lead Deep Researcher/Analyst.
- Gemini/Gehihi — Independent Researcher/Challenger.
- DeepSeek — participant + Lead Synthesizer.
- AI khác tùy PO.

Khuyến nghị 3 rounds: Independent Position → Cross-Review → Rebuttal/Revision; chờ final summary. Nếu chọn Cassiopeia làm Summarizer, vẫn thêm DeepSeek vào participant list.

## 4. Gửi P2 — Giai đoạn 2

Sau khi Giai đoạn 1 kết thúc, gửi nguyên văn P2 đã tạo từ đầu vào cùng conversation. AI phải đọc history thật, lập Continuity Map và tiếp tục phần còn mở; không reset hoặc đoán SRC/transcript.

Nếu extension không cho tiếp tục hoặc không truyền history, mở continuation session và cấp đủ Research Contract, SRC, transcript + Summary Giai đoạn 1 và P2 nguyên văn.

## 5. Scheduled Prompt — chỉ sau PoC

Có thể thử đặt P2 vào **Message to the agents during the conversation** và giao ở Round 4 trong cấu hình 6 rounds. Đây chưa phải luồng chuẩn: phải PoC timing, delivery, history visibility và lượt còn lại. Nếu chưa đạt, tiếp tục gửi P2 thủ công sau Giai đoạn 1.

## 6. Truyền tải và lưu trữ

- Chia ở ranh giới mục; đánh số PHẦN x/N; giữ nguyên URL, bảng, metadata và thứ tự.
- 5.000–8.000 ký tự/tin nhắn chỉ là heuristic, không phải hard limit.
- Nếu partial input/mismatch/timeout: dừng, đối chiếu nội dung đã nhận, gửi lại đúng phần lỗi; không retry mù.
- Ngưỡng nội bộ 3.200 ký tự chỉ áp dụng P1 NBLM, không áp dụng AI Conversation.
- Lưu P1/P2, SRC, transcript và summary trong kho do PO kiểm soát; không commit nội dung riêng lên repository Public.

## 7. Kết quả và quyết định

DeepSeek Summary nêu kết luận, evidence/SRC, đóng góp từng AI, consensus/dissent, phản biện, trade-off, confidence, rủi ro/PoC và câu hỏi cần PO quyết định. **PO là người phê duyệt cuối; đồng thuận AI không thay bằng chứng.**

[Runbook](QUY_TRINH_BAN_THAM_MUU.md) · [Thiết kế hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md) · [Workflow Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md).