# Thiết kế pipeline hai prompt và AI Council hai giai đoạn

**Trạng thái:** PO chấp thuận · Manual-first · Extension cần PoC.  
**Phạm vi:** PO Problem → SRC Discovery → AI Conversation phase 1 + phase 2 → PO decision.  
**Chuẩn viết prompt:** [TWO_PROMPT_GENERATION_SPEC.md](../prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 1. Quyết định thiết kế

Mỗi vấn đề tạo **đúng hai prompt cùng lúc** từ một Research Contract:

| Prompt | Nhiệm vụ | Thời điểm |
|---|---|---|
| **P1 — NBLM SRC Discovery** | Tìm/đề xuất nguồn sơ cấp và thứ cấp | Chạy trước AI Conversation |
| **P2 — AI Council Continuation** | Tiếp tục nghiên cứu, phân tích và phản biện dựa trên history thật | Tạo sẵn; chỉ gửi sau phase 1 |

**Luồng:** PO Problem → P1 + P2 → P1/NBLM → PO chọn SRC → vấn đề + SRC vào AI Conversation → phase 1 → P2 → phase 2 → DeepSeek Summary → PO decision.

Không có P3, Research Command thứ hai hoặc Council Handoff. Conversation Topic chỉ chứa vấn đề/context/SRC để mở phase 1.

## 2. Research Contract

Hai prompt dùng chung:
- Research ID và câu hỏi nguyên văn của PO.
- Project context, objective, research questions và scope/out-of-scope.
- Constraints, assumptions, success criteria và freshness/version.
- Deliverables, decision PO cần đưa ra và data-sharing boundary.

Contract được tích hợp gọn vào P1/P2, không xuất thành khối riêng. Không biến giả định thành fact hoặc đề xuất thành quyết định đã duyệt.

## 3. Nhiệm vụ từng prompt

### P1 — NBLM SRC Discovery

Tìm nguồn sơ cấp/thứ cấp liên quan; ưu tiên official docs, specifications, standards, changelogs, repositories và original research. Tìm cả bằng chứng ủng hộ/phản biện. Trả tên, tác giả/tổ chức, ngày/phiên bản, URL, loại nguồn, claim liên quan và giới hạn. Nếu không tìm được, xuất Search Brief có query/domain; không bịa nguồn.

Kết quả là SRC ứng viên; PO kiểm tra và chọn trước khi chuyển.

### P2 — AI Council Continuation

P2 tạo trước khi có SRC và transcript nên không được dự đoán nguồn, luận điểm, dissent hoặc kết luận phase 1. Nó tự chứa context đã biết và chỉ dẫn:
- CONTINUE, không restart; đọc history thực tế khi nhận.
- Kiểm tra Research ID, SRC, phase status và context visibility.
- Lập Continuity Map ngắn: evidence, claims, phản biện, consensus/dissent, kết luận tạm và open issues.
- Tiếp tục gap/rebuttal/verification; không lặp nội dung đã hoàn tất.
- Báo thiếu context; không giả vờ nhớ hoặc truy cập nguồn chưa mở.
- Phân loại FACT/SOURCE-VERIFIED, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED, RECOMMENDATION.

## 4. AI Council

PO hiện ưu tiên:
- **ChatGPT:** Lead Deep Researcher/Analyst; phân tích sâu, kiểm tra logic, phản ví dụ, edge cases, trade-offs và risk.
- **Gemini/Gehihi:** Independent Researcher/Challenger; nghiên cứu độc lập, thách thức giả định và đề xuất phương án khác.
- **DeepSeek:** participant toàn debate và Lead Synthesizer; viết Summary sau khi các AI hoàn tất.

PO có thể thêm/thay participant. Nếu chọn Cassiopeia/DeepSeek làm Summarizer, vẫn phải thêm DeepSeek vào participant list. Vai trò là chỉ định công việc, không phải bảo đảm năng lực nội bộ model.

## 5. Hai giai đoạn AI Conversation

### Phase 1 — SRC-informed baseline

Nạp Research ID, vấn đề PO, context/scope và toàn bộ SRC Discovery Results (kèm metadata/URL). Chưa gửi P2. Khuyến nghị 3 rounds: Independent Position → Cross-Review → Rebuttal/Revision; semantics phải xác minh trên extension thật. Lưu transcript và Summary phase 1 trong kho phù hợp.

### Phase 2 — Deep continuation

Sau phase 1, gửi P2 nguyên văn. Hội đồng:
1. Đọc history được cấp và lập Continuity Map.
2. Xác định claim/evidence yếu, nguồn mâu thuẫn, assumption và dissent chưa xử lý.
3. Nghiên cứu bổ sung; kiểm tra ngày/phiên bản/trạng thái released/preview/experimental/deprecated.
4. Trả lời phản biện mạnh nhất, giữ dissent có căn cứ; không ép đồng thuận.
5. DeepSeek tổng hợp: kết luận, evidence, vai trò từng AI, consensus/dissent, trade-off, confidence, risk, PoC và quyết định cần PO.

DeepSeek đề xuất; PO duyệt. Majority vote không thay evidence.

## 6. Continuity / Resume

Ưu tiên tiếp tục trong conversation cũ nếu participant còn history đầy đủ. Nếu extension không nhận P2 hoặc thiếu history, tạo session mới với:
**Research Contract + SRC đầy đủ + transcript phase 1 + Summary phase 1 + P2 nguyên văn.**

Giữ Research ID; xác định rõ phần có/thiếu; không dùng summary đơn lẻ để thay transcript khi cần truy vết phản biện/nguồn. Nếu thiếu dữ liệu trọng yếu, dừng và yêu cầu phục hồi.

## 7. Extension và giới hạn

Các semantics sau chưa được xác minh, không được mô tả như capability đã có:
- Resume sau final summary và history visibility của từng participant.
- Timing/delivery của Message to agents, Summarizer và round semantics.
- Payload limit, multi-part input và partial input behavior.

Scheduled P2 ở Round 4 trong cấu hình 6 rounds chỉ là PoC; luồng chuẩn vẫn gửi P2 thủ công sau phase 1. Log 32.777/36.399 không chứng minh hard limit 32.777; 5.000–8.000 ký tự/tin nhắn là heuristic. P1 NBLM dùng ngưỡng nội bộ 3.200 ký tự (mục tiêu 2.500–2.700); không áp dụng cho AI Conversation.

## 8. State machine

`PREPARED → SRC_RUNNING → SRC_REVIEWED → COUNCIL_PHASE_1 → CONTINUATION_READY → COUNCIL_PHASE_2 → FINAL_SYNTHESIS → PO_DECISION`

Không chuyển state chỉ vì UI báo gửi thành công; xác minh participant nhận đúng nội dung.

## 9. PoC

| ID | Mục tiêu |
|---|---|
| POC-01/02 | Đúng hai prompt, cùng contract; P2 không đoán SRC/history |
| POC-03/04/05 | Nạp SRC phase 1; participant/Summarizer nhận đúng vai trò |
| POC-06/07 | P2 đọc history và tiếp tục không reset |
| POC-08 | Fallback new session có đủ packet |
| POC-09 | Phát hiện payload thiếu/trùng, retry đúng phần |
| POC-10 | Summary có evidence, dissent, trade-off và PO decision |

Chưa nghiệm thu continuation tự động nếu POC-03/06/08 chưa đạt.

## 10. Ngoài phạm vi và nguồn

Không triển khai extension, browser automation, API, credential, billing, agent runtime hoặc local execution trong thiết kế này.

Nguồn: [Google — Gemini Notebook rename](https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html) · [Google Help — Notebook sources](https://support.google.com/gemininotebook/answer/16215270) · [OpenAI Help — context window](https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full).

**Tài liệu liên quan:** [Tier 1–2 Workflow](../../architecture/tiers/tier-1-2-research-council-workflow.md) · [P2 Spec](../prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).