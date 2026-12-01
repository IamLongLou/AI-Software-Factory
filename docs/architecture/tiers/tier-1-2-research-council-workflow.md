# Workflow nghiên cứu và Ban tham mưu — Tầng 1–2

**Chế độ:** Manual-first · **PO chủ trì, duyệt và quyết định cuối.**  
**Nguồn chuẩn tạo prompt:** [TWO_PROMPT_GENERATION_SPEC.md](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 1. Luồng bắt buộc

**PO Problem → chatbot tạo đồng thời P1 + P2 → P1 tìm SRC → PO chọn nguồn → vấn đề + SRC mở AI Conversation Giai đoạn 1 → gửi P2 → Giai đoạn 2 → DeepSeek tổng hợp → PO quyết định.**

| Prompt | Đích | Thời điểm |
|---|---|---|
| **P1 — SRC Discovery** | Gemini Notebook (NotebookLM/NBLM) tìm và đề xuất nguồn | Chạy trước AI Conversation |
| **P2 — Council Continuation** | AI Conversation tiếp tục phân tích/phản biện từ history thật | Tạo cùng P1, chỉ gửi sau Giai đoạn 1 |

Hai prompt dùng chung Research ID, vấn đề, mục tiêu, context và scope. Chỉ xuất hai khối; không tạo Prompt 3, command, Research Command thứ hai hoặc Council Handoff. P2 không dự đoán SRC/transcript tương lai.

## 2. Research Contract tối thiểu

Tích hợp gọn vào cả hai prompt: Research ID; vấn đề nguyên văn; project context; objective/questions; in/out of scope; constraints/assumptions; source freshness/version; deliverables/decision cần PO; dữ liệu được phép chia sẻ.

Contract là dữ liệu nền, không phải khối đầu ra thứ ba. Phân biệt quyết định đã duyệt với giả thuyết/đề xuất.

## 3. Vai trò

- **PO:** chọn SRC, khởi tạo/điều khiển AI Conversation, xác nhận chuyển pha, lưu dữ liệu và duyệt kết quả.
- **NBLM:** SRC Discovery; đề xuất nguồn/metadata/URL hoặc Search Brief, không xác minh thay PO.
- **ChatGPT:** Lead Deep Researcher/Analyst; phân tích sâu, kiểm tra logic, giả định, phản ví dụ, trade-off và rủi ro.
- **Gemini/Gehihi:** Independent Researcher/Challenger; nghiên cứu độc lập, đưa phương án khác và phản biện.
- **DeepSeek:** participant bình đẳng, sau debate viết Summary cuối.
- AI khác: PO chọn theo từng phiên; không hard-code membership.

DeepSeek phải vừa là participant vừa là Summarizer nếu PO muốn nó tranh luận và tổng hợp.

## 4. Giai đoạn 1 — SRC-informed discussion

Conversation Topic/context gồm:
1. Research ID + vấn đề PO.
2. Context, objective và scope cần thiết.
3. Toàn bộ SRC Discovery Results do PO chọn, gồm metadata/URL và nhãn phần nếu chia.

**Chưa gửi P2.** Hội đồng thảo luận theo 3 vòng khuyến nghị: Independent Position → Cross-Review → Rebuttal/Revision; sau đó final summary theo semantics UI thực tế. Lưu transcript và Summary phase 1 trong kho phù hợp; không commit dữ liệu riêng lên repo Public.

## 5. Giai đoạn 2 — Continuation

Sau khi Giai đoạn 1 kết thúc, gửi nguyên văn P2 đã tạo từ đầu. AI phải:
1. Đọc history thực tế và đối chiếu Research ID/SRC/phase status.
2. Lập Continuity Map ngắn: claims, evidence, phản biện, consensus/dissent, kết luận tạm và open issues.
3. Chỉ xử lý gap, evidence yếu/mâu thuẫn và phản biện chưa trả lời; không reset/lặp nội dung đã hoàn tất.
4. Bổ sung nguồn hiện hành, kiểm tra ngày/phiên bản và đánh dấu UNVERIFIED khi không truy cập được.
5. Giữ dissent có căn cứ; không dùng majority vote thay evidence.

Summary cuối phân loại FACT/SOURCE-VERIFIED, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION; nêu evidence, trade-off, confidence, risk/PoC và quyết định cần PO. Summary là đề xuất, không phải approval.

## 6. Continuation khi mất history

Ưu tiên P2 trong conversation cũ nếu participant còn history. Nếu không, tạo continuation session với **Research Contract + SRC đầy đủ + transcript phase 1 + summary phase 1 + P2 nguyên văn**. Đối chiếu phần có/thiếu; không giả vờ đã đọc dữ liệu không được cấp. Không dùng summary đơn lẻ khi cần truy vết phản biện/nguồn.

## 7. Extension: giới hạn chưa xác minh

- **Conversation Topic:** nơi nạp vấn đề + SRC.
- **Rounds:** nhãn UI cho số lượt/AI; 3 vòng là khuyến nghị, cần PoC.
- **Summarizer:** Cassiopeia/DeepSeek; vẫn thêm DeepSeek làm participant.
- **Message to agents / delivery round:** chỉ là phương án PoC đặt P2 theo lịch (ví dụ Round 4/6), không phải luồng chuẩn.
- Resume sau final summary, history visibility, timing/delivery, giới hạn payload và multi-part đều cần kiểm thử; không coi là năng lực đã xác minh.
- Log 32.777/36.399 và heuristic 5.000–8.000 ký tự/tin nhắn không chứng minh hard limit.
- P1 NBLM có ngưỡng nội bộ 3.200 ký tự (mục tiêu 2.500–2.700); không áp dụng cho AI Conversation.

## 8. State machine

| State | Sự kiện / điều kiện chuyển |
|---|---|
| PREPARED | PO cung cấp vấn đề; chatbot tạo đủ P1 + P2 cùng Contract |
| SRC_RUNNING | PO chạy P1 |
| SRC_REVIEWED | PO kiểm tra/chọn SRC hoặc nhận Search Brief |
| COUNCIL_PHASE_1 | Nạp vấn đề + SRC; thảo luận khi chưa gửi P2 |
| CONTINUATION_READY | Giai đoạn 1 kết thúc; PO gửi P2 |
| COUNCIL_PHASE_2 | AI đọc history/Continuity Map và tiếp tục |
| FINAL_SYNTHESIS | Debate kết thúc; DeepSeek viết Summary |
| PO_DECISION | PO approve/reject/defer và chọn bước tiếp theo |

## 9. PoC và nghiệm thu

| ID | Kiểm chứng | Điều kiện đạt |
|---|---|---|
| POC-01 | Sinh P1 + P2 | Đúng 2 prompt, cùng Research ID/scope |
| POC-02 | Sinh P2 trước SRC | Không chứa dữ liệu tương lai |
| POC-03 | Mở phase 1 | Participant nhận đủ vấn đề + SRC; P2 chưa gửi |
| POC-04 | Membership | ChatGPT, Gemini, DeepSeek đều có lượt |
| POC-05 | Summarizer | DeepSeek tổng hợp và vẫn tham gia debate |
| POC-06 | Gửi P2 | AI đọc đúng history/SRC đã có |
| POC-07 | Continuation | Không reset; tập trung gap và phản biện mở |
| POC-08 | New session fallback | Nhận đủ Contract, SRC, transcript, summary, P2 |
| POC-09 | Payload lỗi | Phát hiện thiếu/trùng; retry đúng phần lỗi |
| POC-10 | Final Summary | Có evidence, dissent, trade-off, risk và PO decisions |

POC-03/06/08 chưa đạt thì chưa nghiệm thu khả năng continuation tự động.

## 10. Nguồn và phạm vi

- Google Workspace Updates — [NotebookLM is now Gemini Notebook](https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html), 2026-07-16.
- Google Help — [Add or discover new sources for your notebook](https://support.google.com/gemininotebook/answer/16215270).
- OpenAI Help — [Context window / chat memory](https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full).

Hành vi AI Conversation extension, payload, resume, participant history và Summarizer semantics chưa được xác minh từ tài liệu công khai; phải PoC.

Không bao gồm triển khai extension/browser automation/API, credential, billing, local execution hoặc GitHub write.

**Tài liệu liên quan:** [Tier 2 AI Conversation](tier-2-ai-conversation.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md) · [P2 Spec](../../research/prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md).