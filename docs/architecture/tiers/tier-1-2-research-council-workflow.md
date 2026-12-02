# Workflow nghiên cứu và Ban tham mưu — Tầng 1–2

**Chế độ:** Manual-first · **PO chủ trì, duyệt và quyết định cuối.**  
**Nguồn chuẩn tạo prompt:** [TWO_PROMPT_GENERATION_SPEC.md](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 1. Luồng đã chốt

**PO Problem → chatbot tạo P1 + P2 đồng thời → chạy P1/NotebookLM → PO kiểm tra SRC Evidence Pack → Conversation Topic = P2; Message to agents = SRC Evidence Pack; delivery Round 3 → 4 rounds debate → Gemini Final Summary → PO decision.**

| Thành phần | Vai trò | Thời điểm |
|---|---|---|
| **P1 — NotebookLM SRC Evidence Discovery** | Tìm SRC, trích xuất/map bằng chứng, phát hiện conflict/gap | Chạy trước AI Conversation |
| **P2 — Council Debate & Evidence Review** | Mở hội đồng; định hướng debate và evidence review | Tạo cùng P1; đặt ở Conversation Topic |
| **Message to agents** | Chứa SRC Evidence Pack PO đã kiểm tra | Gửi đầu Round 3 |

Hai prompt dùng chung Research ID/Contract. Chỉ xuất P1 và P2; không thêm P3, Research Command thứ hai hoặc Council Handoff.

## 2. Research Contract

Tích hợp gọn vào cả hai prompt: Research ID, vấn đề nguyên văn, context cần thiết, objective/questions, in/out of scope, constraints/assumptions, freshness/version, deliverables/decision PO cần hỗ trợ và data-sharing boundary. Không biến giả định/đề xuất thành fact hoặc quyết định đã duyệt.

## 3. Vai trò và ranh giới

- **PO:** chọn SRC, cấu hình cuộc họp, kiểm tra kết quả và quyết định cuối.
- **NotebookLM:** Research Evidence Assistant; tìm nguồn, trích xuất bằng chứng, Claim–Source Map, Conflicts & Gaps. Không lập proposal/kết luận/khuyến nghị kiến trúc.
- **ChatGPT:** Lead Analyst.
- **DeepSeek:** Critical Reviewer.
- **Grok:** Independent Challenger.
- **Qwen:** Technical Reviewer.
- **Gemini Web:** Final Summarizer-only, không tham gia debate. Phân biệt Gemini Web với NotebookLM.

Vai trò là phân công, không phải bảo đảm năng lực nội tại. PO có thể thay membership theo phiên.

## 4. P1 — SRC Evidence Pack

P1 ưu tiên nguồn sơ cấp/chính thức: documentation, specifications, standards, API/SDK docs, changelog/release notes, repository chính chủ và nghiên cứu gốc; dùng secondary sources khi cần.

Đầu ra:
1. **Source Register:** tên/tổ chức/tác giả, loại nguồn, URL trực tiếp, ngày/version/status, primary/secondary và lý do liên quan.
2. **Claim–Evidence Map:** câu hỏi/claim → nguồn → bằng chứng hỗ trợ/phản bác/giới hạn → vị trí trích dẫn → điều nguồn chưa chứng minh.
3. **Conflicts & Gaps:** mâu thuẫn, khác version/thời điểm/phạm vi, gap và search query/domain.
4. **Handoff Notes:** tối đa 5 câu hỏi/bằng chứng cần hội đồng kiểm tra; không kết luận thay hội đồng.

PO kiểm tra xuất xứ, tính liên quan, ngày/version, URL và độ đầy đủ trước khi đưa pack vào Message to agents. NotebookLM không tự xác minh thay PO; không bịa nguồn/quote/capability.

## 5. P2 và cấu hình AI Conversation

Conversation Topic chỉ chứa P2 cùng vấn đề/context/scope cần thiết; không nhét SRC Evidence Pack vào đây. Message to agents chứa toàn bộ SRC Evidence Pack đã được PO kiểm tra.

| Trường UI | Cấu hình |
|---|---|
| Rounds | **4**, mỗi AI trả lời một lượt trong mỗi round, cộng Final Summary Round riêng |
| Conversation Topic | P2 — Council Debate & Evidence Review |
| Message to agents | SRC Evidence Pack từ NotebookLM |
| Round in which message is delivered | **3** |
| Participants | ChatGPT, DeepSeek, Grok, Qwen |
| Summarizer | **Gemini Web**, không tham gia debate |

Theo mô tả UI, Message tới tất cả agents ở đầu round được chọn. Phải điền trước khi bắt đầu; không giả định có thể sửa/chèn tự do giữa phiên.

## 6. Diễn tiến cuộc họp

1. **Round 1 — Independent Position:** mỗi AI hình thành nhận định riêng từ vấn đề/context; không giả định SRC chưa được chuyển.
2. **Round 2 — Cross-Review:** chất vấn các lập luận, nêu claim cần nguồn kiểm tra; chưa kết luận bằng nguồn NotebookLM.
3. **Đầu Round 3 — SRC delivery:** extension gửi Message to agents cho tất cả agents; từng AI đối chiếu claim với Evidence Pack, kiểm tra nguồn/version/phạm vi và phân loại supported/contradicted/limited/unverified.
4. **Round 4 — Rebuttal & Revision:** trả lời phản biện, sửa hoặc bảo vệ lập trường có căn cứ, giữ dissent chưa giải quyết.
5. **Final Summary Round:** Gemini Web tổng hợp kết luận, evidence, đóng góp từng AI, consensus/dissent, trade-off, confidence, risk, open issues và quyết định cần PO. Summarizer không được tính là participant.

Không dùng majority vote thay evidence; không mặc định NotebookLM đúng hoặc hội đồng đúng. PO có quyền dừng, yêu cầu kiểm tra nguồn hoặc chưa chấp nhận kết luận.

## 7. Tính toàn vẹn và fallback

- P1 mục tiêu 2.500–2.700 ký tự; ngưỡng nội bộ 3.200, không phải giới hạn chính thức của Google.
- AI Conversation payload limit chưa được xác minh; 5.000–8.000 ký tự chỉ là heuristic cũ, không phải hard limit.
- PO phải kiểm tra toàn bộ SRC Evidence Pack đã nằm trong Message to agents trước khi bắt đầu. Partial input/mismatch/timeout → dừng, không start và không retry mù.
- Delivery/history visibility/payload/final-summary semantics cần PoC. UI label không tự chứng minh mọi agent đã nhận đúng.
- Nếu Message bị cắt hoặc delivery sai, không coi phiên là hợp lệ; tạo lại phiên với P2 + Evidence Pack được chuyển đầy đủ trong context có thể kiểm chứng. Không bịa history.

## 8. State machine

PREPARED → P1_RUNNING → SRC_PACK_READY → COUNCIL_READY → ROUND_1_2_DEBATE → ROUND_3_EVIDENCE_REVIEW → ROUND_4_REBUTTAL → FINAL_SYNTHESIS → PO_DECISION.

Không chuyển trạng thái chỉ vì UI báo thao tác hoàn tất; xác minh nội dung/participant nhận được.

## 9. PoC và nghiệm thu

| ID | Kiểm chứng | Điều kiện đạt |
|---|---|---|
| POC-01 | Sinh P1 + P2 | Đúng hai prompt, cùng Research ID/Contract |
| POC-02 | P1 output | SRC Evidence Pack có Source Register, Claim–Evidence Map, Conflicts & Gaps; không có kết luận kiến trúc |
| POC-03 | Message setup | P2 ở Conversation Topic; Evidence Pack ở Message to agents; delivery Round 3 |
| POC-04 | Round semantics | 4 rounds độc lập, cộng Final Summary Round |
| POC-05 | Pre-SRC debate | Round 1–2 không bị Message đưa vào sớm |
| POC-06 | Evidence delivery | Tất cả 4 agents nhận đủ pack ở đầu Round 3 |
| POC-07 | Evidence review | Round 3 đối chiếu claim/nguồn, giữ nguồn phản chứng |
| POC-08 | Revision | Round 4 phản biện và cập nhật/giữ lập trường có căn cứ |
| POC-09 | Summarizer | Gemini chỉ tổng hợp cuối, không có lượt debate |
| POC-10 | Integrity/fallback | Phát hiện payload thiếu/trùng/sai; không công nhận phiên lỗi |

POC chưa đạt thì giữ human verification/manual fallback; không tuyên bố extension flow đã được nghiệm thu.

## 10. Phạm vi và tài liệu liên quan

Chỉ thay đổi quy trình nghiên cứu và điều phối AI Conversation; không triển khai extension/browser automation/API/credential/billing/runtime.

[Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md) · [Hướng dẫn PO](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md) · [Tier 2 AI Conversation](tier-2-ai-conversation.md) · [Pipeline hai prompt](../../research/ai-coordination/two-prompt-council-pipeline.md).

## 11. Nghiên cứu mở: tự động hóa NotebookLM

Manual-first vẫn là baseline hiện hành. Phương án tool tự gửi P1, thu nguyên văn câu trả lời/citations và chuyển Evidence Pack sang Tầng 2 đang ở trạng thái **OPEN / PROPOSED**, chưa được triển khai hoặc phê duyệt thay thế quy trình hiện tại. Nghiên cứu năng lực API/MCP, browser automation, PO gate và PoC tại [Tầng 1 — NotebookLM automation](tier-1-notebooklm-automation.md). Phần connector/orchestration dùng chung thuộc [nghiên cứu Universal AI Connector Tầng 2](../../research/ai-coordination/tier-2-universal-ai-connectors.md).


## 12. Tích hợp vào Multi-AI Chat Workbench

Workbench là nền tảng mục tiêu để host/điều phối workflow Tầng 1–2. Quy trình P1/P2 ở trên vẫn là baseline manual-first cho tới khi NotebookLM connector, evidence handoff và delivery integrity được PoC. Không coi hướng tích hợp mới là automation đã hoạt động.

[Workbench Architecture](../multi-ai-chat-workbench.md) · [Tier 2](tier-2-ai-conversation.md).
