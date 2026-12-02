# Hướng dẫn PO — luồng nghiên cứu hai prompt

**Trình tự:** tạo P1 + P2 cùng lúc → chạy P1/NotebookLM → kiểm tra Evidence Pack → điền Conversation Topic/P2 và Message to agents/Evidence Pack → Round 1–4 → Gemini Summary → PO quyết định.

## 1. Yêu cầu chatbot tạo prompt

Cung cấp vấn đề, context, mục tiêu, scope, ràng buộc và quyết định cần hỗ trợ. Yêu cầu đúng hai prompt cùng Research ID:
- **P1 — NotebookLM SRC Evidence Discovery:** mục tiêu 2.500–2.700 ký tự; tối đa theo ngưỡng nội bộ 3.200.
- **P2 — AI Council Debate & Evidence Review:** dùng trong Conversation Topic; ngắn, rõ, có protocol 4 rounds.

Chỉ nhận hai khối prompt; không command, handoff hoặc output phụ. Áp dụng [AI Rulebook](../../governance/AI_RULEBOOK.md) và [Two-prompt spec](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 2. Chạy P1 và kiểm tra Evidence Pack

Dán P1 vào NotebookLM. Yêu cầu đầu ra gồm:
- Source Register: thông tin nguồn, URL, tác giả/tổ chức, ngày/version/status, loại nguồn.
- Claim–Evidence Map: claim, nguồn, bằng chứng ủng hộ/phản bác/giới hạn và vị trí trích dẫn.
- Conflicts & Gaps: mâu thuẫn, khác version/phạm vi và claim thiếu nguồn.
- Handoff Notes: tối đa 5 điểm hội đồng cần kiểm tra, không kết luận thay hội đồng.

PO kiểm tra URL, xuất xứ, ngày/version, phạm vi và evidence. Loại nguồn trùng/lỗi thời/không liên quan/không truy xuất được; giữ lại nguồn trái chiều nếu có giá trị. Không yêu cầu NotebookLM viết proposal hoặc chọn kiến trúc.

## 3. Khởi tạo AI Conversation

Điền:
- **Conversation Topic:** P2 + vấn đề/context/scope cần thiết.
- **Message to agents during the conversation:** toàn bộ SRC Evidence Pack đã kiểm tra.
- **Round in which the message is delivered:** 3.
- **Rounds:** 4 — mỗi AI trả lời một lần/round, cộng final summary round riêng.
- **Participants:** ChatGPT, DeepSeek, Grok, Qwen.
- **Summarizer:** Gemini Web (không tham gia debate).

Message phải được điền trước khi bắt đầu cuộc họp. Không thể mặc định chỉnh nó sau khi phiên chạy.

## 4. Hội đồng tranh luận

1. **Round 1:** Independent Position — hình thành nhận định riêng từ vấn đề/context.
2. **Round 2:** Cross-Review — chất vấn, nêu claim cần kiểm chứng.
3. **Đầu Round 3:** extension gửi Evidence Pack cho tất cả agents; Round 3 đối chiếu nguồn và claim.
4. **Round 4:** Rebuttal & Revision — trả lời phản biện, cập nhật hoặc bảo vệ nhận định.
5. **Final Summary Round:** Gemini tổng hợp kết quả, evidence, consensus/dissent, trade-off, risk và quyết định cần PO.

## 5. Vai trò hiện tại

- ChatGPT — Lead Analyst.
- DeepSeek — Critical Reviewer.
- Grok — Independent Challenger.
- Qwen — Technical Reviewer.
- Gemini Web — Final Summarizer-only.
- NotebookLM — P1 SRC Evidence Discovery; không phải Gemini Web.

## 6. Kiểm tra lỗi và lưu trữ

Trước khi start, kiểm tra Message đã nhập đầy đủ. Nếu partial input/mismatch/timeout, dừng và nhập lại chính xác; không giả định nội dung đã được gửi. Delivery/history/payload vẫn cần PoC; không tự đặt hard limit ký tự.

Lưu P1/P2, Evidence Pack, transcript và summary trong kho PO kiểm soát; không commit transcript thô hoặc dữ liệu riêng lên repo Public. PO là người duyệt kết luận cuối; đồng thuận AI không thay evidence.

[Runbook](QUY_TRINH_BAN_THAM_MUU.md) · [Pipeline hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md) · [Workflow Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md).

> **Trạng thái tích hợp:** Multi-AI Chat Desktop là Workbench mục tiêu; quy trình thao tác trong tài liệu này vẫn là manual fallback cho tới khi NotebookLM connector, evidence delivery và workflow được PoC/PO nghiệm thu. Không giả định automation đã sẵn sàng.
