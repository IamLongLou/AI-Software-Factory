# Runbook Ban tham mưu AI — hai prompt, hai giai đoạn

**Chế độ:** Manual-first · **PO chủ trì và quyết định cuối.**

## Luồng chuẩn

**PO Problem → tạo đồng thời đúng 2 prompt → chạy P1 NBLM → PO chọn SRC → đưa vấn đề + SRC vào AI Conversation → Giai đoạn 1 → gửi P2 → Giai đoạn 2 → DeepSeek Summary → PO quyết định.**

- **P1:** NBLM/Gemini Notebook tìm và đề xuất SRC.
- **P2:** AI Conversation tiếp tục từ history thực tế; tạo sẵn nhưng chỉ gửi sau Giai đoạn 1.
- Hai prompt dùng chung Research ID, mục tiêu và scope. Không tạo Contract/command/handoff riêng, Prompt 3 hoặc Research Command thứ hai.
- **Triết lý Tinh-gọn-mạnh:** P1 mục tiêu 2.500–2.700 ký tự, không vượt ngưỡng nội bộ 3.200; P2 không có trần kỹ thuật nhưng phải cô đọng, bỏ ý lặp/lời dẫn. [Đặc tả](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 1. Prompt 1 — SRC Discovery

PO chạy P1 trên Gemini Notebook. Ưu tiên nguồn chính thức/sơ cấp, documentation, specification, tiêu chuẩn, changelog, repository và nghiên cứu gốc; tìm cả bằng chứng ủng hộ/phản biện.

Mỗi nguồn cần: tên, tổ chức/tác giả, ngày/phiên bản, URL, loại nguồn, claim liên quan và giới hạn. Không tìm được nguồn thì xuất Search Brief có query/domain; không bịa nguồn.

PO kiểm tra xuất xứ, tính liên quan, ngày/phiên bản và URL. Chỉ chuyển nguồn PO chọn; SRC Discovery Results là danh sách ứng viên, không phải kết luận đã xác minh.

## 2. Giai đoạn 1 — AI Conversation

Đưa vào Conversation Topic/context:
1. Research ID và vấn đề PO.
2. Project Context, mục tiêu và scope cần thiết.
3. Toàn bộ SRC Discovery Results, metadata và URL.

**Chưa gửi P2.** Nếu chia SRC, đánh số PHẦN x/N, giữ nguyên nội dung và xác nhận participant nhận đủ trước rounds. Không giả định UI hỗ trợ multi-part khi chưa PoC.

Membership PO hiện muốn dùng: **ChatGPT** (Lead Deep Researcher/Analyst), **Gemini/Gehihi** (Independent Researcher/Challenger), **DeepSeek** (participant + Lead Synthesizer); AI khác do PO chọn. Nếu chọn Cassiopeia/DeepSeek làm Summarizer, vẫn phải thêm DeepSeek làm participant.

Khuyến nghị 3 rounds: Independent Position → Cross-Review → Rebuttal/Revision. Semantics rounds/final summary cần xác minh trên phiên thật. Lưu transcript + Summary Giai đoạn 1 trong kho phù hợp; không commit transcript riêng lên repository Public.

## 3. Giai đoạn 2 — Prompt 2 Continuation

Sau khi Giai đoạn 1 kết thúc, gửi nguyên văn P2 đã tạo từ đầu; không tạo lại hoặc đổi Research ID/scope.

Hội đồng đọc history thực tế, lập Continuity Map ngắn, xác định SRC/claims/evidence/consensus/dissent/việc còn mở; tập trung gap, nguồn mâu thuẫn và phản biện chưa giải quyết. Không reset hoặc lặp phần đã hoàn thành.

- **ChatGPT:** phân tích sâu; kiểm tra logic, giả định, phản ví dụ, trade-off và rủi ro.
- **Gemini:** nghiên cứu độc lập, thách thức kết luận, đề xuất phương án khác.
- **DeepSeek:** tiếp tục debate, sau đó tổng hợp.

Summary phân loại FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION; nêu evidence, dissent, trade-off, confidence, rủi ro/PoC và quyết định cần PO. Đồng thuận đa số không thay bằng chứng.

## 4. Mất history hoặc không gửi tiếp được

Ưu tiên gửi P2 trong conversation cũ nếu participant còn history. Nếu không, mở continuation session với Research Contract/Research ID, SRC Discovery Results, transcript đầy đủ + Summary Giai đoạn 1 và P2 nguyên văn.

Đối chiếu phần có/thiếu; không giả vờ đã đọc dữ liệu không được cấp. Không dùng riêng Summary khi cần truy vết chi tiết.

## 5. UI và truyền tải — chưa xác minh

- **Conversation Topic:** vấn đề + context + SRC để mở Giai đoạn 1.
- **Rounds:** mỗi AI trả lời một lượt/round theo nhãn UI; 3 rounds là khuyến nghị, cần PoC.
- **Summarizer:** DeepSeek/Cassiopeia; thêm DeepSeek làm participant nếu muốn nó debate.
- **Message to agents / delivery round:** phương án thử nghiệm đặt P2 theo lịch (ví dụ Round 4/6), không phải luồng chuẩn. Chỉ dùng sau PoC xác nhận timing, delivery, history và final-summary behavior.
- 5.000–8.000 ký tự/tin nhắn là heuristic, không phải hard limit. Log 32.777/36.399 không chứng minh giới hạn 32.777.
- Ngưỡng P1 NBLM 3.200 ký tự là thử nghiệm nội bộ, không phải giới hạn Google và không áp dụng cho AI Conversation.
- Khi partial input/mismatch/timeout: dừng, kiểm tra nội dung thực nhận, gửi lại đúng phần thiếu; không retry mù.

## 6. Đầu ra và quyết định

DeepSeek Summary gồm: kết luận; SRC/evidence; đóng góp từng AI; consensus/dissent; phản biện đã xử lý; phương án/trade-off; recommendation/confidence; rủi ro/assumption; PoC; quyết định cần PO.

Summary là đề xuất. PO approve/reject/defer; không dùng majority vote thay evidence.

## 7. Bảo mật và lưu trữ

PO duyệt nội dung trước khi gửi provider. Không gửi secret, cookie, password, token, dữ liệu cá nhân hoặc source private tới provider chưa được đánh giá. Lưu P1/P2, SRC và transcript trong kho PO kiểm soát; không commit nội dung riêng lên repo Public.

## Tài liệu chuẩn

[Thiết kế hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md) · [Đặc tả P2](../../research/prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md) · [Workflow Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md) · [Tầng 2](../../architecture/tiers/tier-2-ai-conversation.md).