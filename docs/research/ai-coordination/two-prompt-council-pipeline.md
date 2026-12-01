# Pipeline hai prompt — NotebookLM Evidence Discovery và AI Council

**Trạng thái:** PO đã chấp thuận luồng vận hành; manual-first; extension delivery cần PoC.  
**Phạm vi:** PO Problem → P1/P2 → NotebookLM Evidence Pack → AI Conversation Round 1–4 → Gemini Summary → PO decision.  
**Chuẩn sinh prompt:** [TWO_PROMPT_GENERATION_SPEC.md](../prompts/TWO_PROMPT_GENERATION_SPEC.md).

## 1. Quyết định

Mỗi vấn đề tạo đúng hai prompt cùng lúc từ một Research Contract:
- **P1 — NotebookLM SRC Evidence Discovery:** chạy trước, tìm nguồn và lập Evidence Pack.
- **P2 — AI Council Debate & Evidence Review:** đặt ở Conversation Topic.
- Kết quả P1 đã được PO kiểm tra được đặt vào Message to agents, delivery ở đầu Round 3.

Không tạo P3, command, Research Command thứ hai hoặc Council Handoff. NotebookLM cung cấp bằng chứng, không sinh kết luận kiến trúc cạnh tranh với hội đồng.

## 2. Research Contract

Hai prompt dùng chung Research ID, câu hỏi nguyên văn, project context, objective/questions, scope/out-of-scope, constraints/assumptions, tiêu chí thành công, freshness/version, deliverables/decision cần PO và data-sharing boundary. Contract tích hợp gọn vào hai prompt, không xuất khối riêng.

## 3. P1 — NotebookLM SRC Evidence Discovery

NotebookLM là Research Evidence Assistant:
- Tìm nguồn sơ cấp/chính thức và nguồn thứ cấp uy tín khi cần.
- Trích xuất nội dung nguồn thực sự nói, capability, điều kiện, version/status, giới hạn và trade-off.
- Lập Claim–Source Map để hội đồng truy vết claim và evidence.
- Phát hiện nguồn mâu thuẫn, khác version/time/scope, evidence gap và câu hỏi chưa có nguồn đủ mạnh.

**SRC Evidence Pack:** Source Register; Claim–Evidence Map; Conflicts & Gaps; tối đa 5 Handoff Notes. Mỗi nguồn cần tên, tác giả/tổ chức, ngày/version/status, URL trực tiếp, loại nguồn, vị trí trích dẫn, giá trị liên quan và giới hạn.

NotebookLM không viết executive summary, proposal, ranking, architecture choice hoặc recommendation cuối. Không suy rộng ngoài nguồn và không bịa citation. PO kiểm tra trước khi chuyển. P1 mục tiêu 2.500–2.700 ký tự, ngưỡng nội bộ 3.200; không phải giới hạn chính thức Google.

## 4. P2 — AI Council Debate & Evidence Review

P2 là prompt khởi tạo cuộc họp, không phải continuation. Conversation Topic nhận P2 và vấn đề/context/scope cần thiết; không chứa SRC Evidence Pack. Prompt yêu cầu:
- Round 1: các AI lập trường độc lập từ vấn đề/context.
- Round 2: cross-review và xác định claim cần kiểm chứng.
- Round 3: tiếp nhận Message to agents (SRC Evidence Pack), kiểm tra source, evidence, version, scope và giới hạn; phân biệt source fact với inference.
- Round 4: rebuttal/revision, sửa hoặc giữ lập trường có căn cứ, bảo toàn dissent.
- Final Summary Round: Gemini Web tổng hợp, không tham gia debate.

## 5. Membership

- ChatGPT — Lead Analyst.
- DeepSeek — Critical Reviewer.
- Grok — Independent Challenger.
- Qwen — Technical Reviewer.
- Gemini Web — Summarizer-only.
- NotebookLM — công cụ P1; không phải Gemini Web participant.

Roles là nhiệm vụ, không phải bảo đảm năng lực nội tại. PO có thể thay membership nhưng phải ghi rõ participant và summarizer riêng.

## 6. Cấu hình extension đã chốt để PoC

| Trường | Giá trị |
|---|---|
| Rounds | 4 (mỗi AI một lượt/round) + Final Summary Round riêng |
| Conversation Topic | P2 + vấn đề/context/scope |
| Message to agents | SRC Evidence Pack đã được PO kiểm tra |
| Delivery round | 3 |
| Participants | ChatGPT, DeepSeek, Grok, Qwen |
| Summarizer | Gemini Web |

UI mô tả Message được gửi cho tất cả agents ở đầu round được chọn. Message phải được nhập trước khi bắt đầu; không giả định có thể sửa/chèn sau khi phiên đã chạy. Cấu hình/nhãn UI chưa thay thế PoC kiểm tra delivery, history, payload và tính toàn vẹn.

## 7. Evidence discipline và final output

Hội đồng đánh giá từng nguồn, không mặc định NotebookLM hoặc nhận định ban đầu là đúng; không dùng majority vote thay evidence. Phân loại FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION. Kết quả cuối gồm conclusion, evidence, đóng góp từng AI, consensus/dissent, claim đã đổi và lý do, trade-off, confidence, risk, open issues, PoC và quyết định cần PO. PO quyết định cuối.

## 8. State và fallback

PREPARED → P1_RUNNING → SRC_PACK_READY → COUNCIL_READY → ROUND_1_2_DEBATE → ROUND_3_EVIDENCE_REVIEW → ROUND_4_REBUTTAL → FINAL_SYNTHESIS → PO_DECISION.

Nếu Message thiếu/cắt, sai round hoặc participant không nhận đủ, dừng coi phiên là hợp lệ. Lưu nội dung đã kiểm tra; fallback bằng phiên mới với P2 + Evidence Pack đầy đủ và xác minh được. Không giả vờ đã nhận đủ history.

## 9. PoC

| ID | Mục tiêu |
|---|---|
| POC-01 | Hai prompt chung Contract |
| POC-02 | NotebookLM trả đúng SRC Evidence Pack, không kết luận kiến trúc |
| POC-03 | Conversation Topic và Message to agents được điền đúng vai trò |
| POC-04 | Round 1–2 diễn ra trước khi Message được giao |
| POC-05 | Tất cả bốn participant nhận đủ pack ở đầu Round 3 |
| POC-06 | Round 3 kiểm chứng evidence, Round 4 rebuttal/revision |
| POC-07 | Gemini chỉ tổng hợp trong Final Summary Round |
| POC-08 | Partial/mismatch/missing delivery bị phát hiện và fallback |

## 10. Phạm vi

Chỉ là quy trình manual-first và PoC extension; không triển khai browser automation, API, credential, billing, agent runtime hoặc local execution.

**Tài liệu liên quan:** [Tier 1–2 Workflow](../../architecture/tiers/tier-1-2-research-council-workflow.md) · [P2 Generation Spec](../prompts/TWO_PROMPT_GENERATION_SPEC.md) · [Tier 2 AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).