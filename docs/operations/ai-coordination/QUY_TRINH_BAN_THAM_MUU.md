# Runbook Ban tham mưu AI — NotebookLM Evidence Pack + AI Council

**Chế độ:** Manual-first · **PO chủ trì và quyết định cuối.**  
**Nguồn chuẩn:** [AI Context](../../../AI_CONTEXT.md) · [Two-prompt spec](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## Luồng chuẩn

**PO Problem → tạo P1 + P2 cùng lúc → chạy P1/NotebookLM → PO kiểm tra Evidence Pack → Conversation Topic = P2; Message to agents = Evidence Pack; gửi đầu Round 3 → 4 rounds debate → Gemini Summary → PO decision.**

## 1. Tạo đúng hai prompt

Cung cấp vấn đề nguyên văn, context cần thiết, mục tiêu, scope, ràng buộc và quyết định cần hỗ trợ. Chatbot tạo cùng lúc hai prompt chung Research ID/Contract:
- **P1 — NotebookLM SRC Evidence Discovery:** tìm SRC, trích xuất/map bằng chứng và phát hiện gap/conflict.
- **P2 — AI Council Debate & Evidence Review:** prompt mở hội đồng, hướng dẫn 4 round và final summary.

Chỉ nhận hai khối P1/P2; không command, handoff hoặc prompt thứ ba. P1 mục tiêu 2.500–2.700 ký tự; ngưỡng vận hành nội bộ 3.200, không phải giới hạn chính thức Google. P2 không có trần kỹ thuật; phải đủ mục tiêu, phạm vi, vai trò, tiêu chí evidence và đầu ra.

## 2. Chạy P1 — NotebookLM

Dán P1 vào NotebookLM. NotebookLM làm Research Evidence Assistant, không phải người đưa ra quyết định.

**Đầu ra bắt buộc — SRC Evidence Pack:**
1. **Source Register:** tên, tổ chức/tác giả, loại nguồn, URL trực tiếp, ngày/version/status, sơ cấp/thứ cấp và lý do liên quan.
2. **Claim–Evidence Map:** câu hỏi/claim → nguồn → bằng chứng hỗ trợ/phản bác/giới hạn → vị trí trích dẫn → điều nguồn chưa chứng minh.
3. **Conflicts & Gaps:** nguồn mâu thuẫn/khác version, time hoặc scope; claim thiếu nguồn; truy vấn/domain cần tìm tiếp.
4. **Handoff Notes:** tối đa 5 điểm hội đồng nên kiểm tra, chỉ là câu hỏi/bằng chứng, không phải kết luận.

NotebookLM không xếp hạng/đề xuất phương án kiến trúc, không viết executive conclusion/proposal/recommendation cuối và không suy luận thành phát biểu của nguồn. Không bịa URL/quote/version/capability. PO kiểm tra xuất xứ, ngày/version, liên quan, trích dẫn và giới hạn; chỉ dùng pack đã được kiểm tra.

## 3. Khởi tạo AI Conversation

Điền hai trường trước khi bấm bắt đầu:

| Trường | Nội dung |
|---|---|
| **Conversation Topic** | P2 — AI Council Debate & Evidence Review; kèm vấn đề/context/scope cần thiết |
| **Message to agents during the conversation** | Toàn bộ SRC Evidence Pack đã được PO kiểm tra |
| **Round in which the message is delivered** | **3** |
| **Rounds** | **4** |
| **Participants** | ChatGPT, DeepSeek, Grok, Qwen |
| **Summarizer** | Gemini Web |

Message to agents phải nhập trước khi cuộc họp bắt đầu; không giả định có thể chỉnh hoặc thêm nội dung tùy ý giữa phiên. UI mô tả message được gửi tới mọi agents ở đầu round đã chọn.

## 4. Diễn tiến hội đồng

- **Round 1 — Independent Position:** bốn AI phân tích độc lập từ vấn đề/context; chưa nhận Evidence Pack.
- **Round 2 — Cross-Review:** phản biện các lập luận, xác định claim cần kiểm chứng; chưa nhận Evidence Pack.
- **Đầu Round 3 — SRC delivery:** extension gửi Message to agents cho tất cả agents. Mỗi AI kiểm chứng source, version, scope, evidence, limitation; tách nội dung nguồn với inference.
- **Round 3 — Evidence Review:** phân loại claim supported/contradicted/limited/unverified.
- **Round 4 — Rebuttal & Revision:** trả lời phản biện, sửa/bảo vệ lập trường bằng căn cứ; giữ dissent.
- **Final Summary Round:** Gemini Web tổng hợp; UI ghi Summarizer không tham gia discussion và chỉ viết final summary.

**Rounds = 4 không bao gồm Final Summary Round.** Theo nhãn UI, mỗi AI trả lời một lần trong mỗi round, sau đó mới có vòng tổng hợp riêng.

## 5. Vai trò

- ChatGPT — Lead Analyst.
- DeepSeek — Critical Reviewer.
- Grok — Independent Challenger.
- Qwen — Technical Reviewer.
- Gemini Web — Final Summarizer-only.
- NotebookLM — SRC Evidence Discovery, tách biệt với Gemini Web Summarizer.

Hội đồng không mặc định NotebookLM đúng/sai, không bỏ qua nguồn trái chiều và không dùng đa số phiếu thay evidence. Phân biệt FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION. PO quyết định cuối.

## 6. Kiểm tra tính toàn vẹn / fallback

- Trước khi start, đối chiếu nội dung đã nhập trong Message to agents với SRC Evidence Pack; partial input/mismatch/timeout thì dừng.
- Delivery, history visibility, payload, final-summary order cần PoC; không coi nhãn UI là bằng chứng end-to-end.
- Không có hard limit ký tự AI Conversation được xác minh. Heuristic 5.000–8.000 không phải hard limit; log partial input cũ không chứng minh một trần cụ thể.
- Nếu message bị cắt, sai vòng hoặc participant không nhận đủ, không coi kết quả là hợp lệ. Tạo phiên mới với P2 + Evidence Pack đầy đủ; không retry mù.

## 7. Lưu trữ và PO decision

Lưu P1/P2, Evidence Pack, transcript và Gemini Summary trong kho do PO kiểm soát; không commit transcript thô, secret hoặc dữ liệu riêng lên repository Public. Gemini Summary phải có conclusion, evidence, vai trò, consensus/dissent, trade-off, confidence, risk, open issues và decision cần PO. Summary là đề xuất, không phải approval.

**Tài liệu liên quan:** [Pipeline hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md) · [Workflow Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md) · [Hướng dẫn PO](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md) · [Tier 2 AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md).

> **Trạng thái tích hợp:** Multi-AI Chat Desktop là Workbench mục tiêu; quy trình thao tác trong tài liệu này vẫn là manual fallback cho tới khi NotebookLM connector, evidence delivery và workflow được PoC/PO nghiệm thu. Không giả định automation đã sẵn sàng.
