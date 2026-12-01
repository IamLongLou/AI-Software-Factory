# PoC — Scheduled SRC Evidence Pack delivery

**Trạng thái:** Chưa nghiệm thu end-to-end · Cấu hình vận hành được PO chọn; delivery/history/payload cần kiểm chứng.

## 1. Mục tiêu

Kiểm tra AI Conversation nhận P2 qua Conversation Topic và SRC Evidence Pack qua Message to agents đúng ở đầu Round 3, sau hai round debate ban đầu.

## 2. Cấu hình

| Trường | Giá trị |
|---|---|
| Rounds | 4 (mỗi AI một lượt/round) + Final Summary Round riêng |
| Conversation Topic | P2 — Council Debate & Evidence Review |
| Message to agents | SRC Evidence Pack đã được PO kiểm tra |
| Delivery round | 3 |
| Participants | ChatGPT, DeepSeek, Grok, Qwen |
| Summarizer | Gemini Web, không tham gia debate |

## 3. Trình tự dự kiến

- **Trước session:** tạo P1 + P2 cùng Research Contract; chạy P1; PO xác minh Evidence Pack; điền cả Conversation Topic và Message to agents.
- **Round 1:** Independent Position từ vấn đề/context.
- **Round 2:** Cross-Review; nêu claim/câu hỏi cần evidence.
- **Đầu Round 3:** UI mô tả Message to agents được gửi tới tất cả agents; xác minh nội dung thực nhận.
- **Round 3:** Evidence Review: claim/source/version/scope/quotation/limitation.
- **Round 4:** Rebuttal & Revision.
- **Final Summary Round:** Gemini tổng hợp, không có lượt debate.

## 4. Acceptance tests

| ID | Kiểm chứng | Điều kiện đạt |
|---|---|---|
| SRCMSG-01 | P1/P2 chung Contract | Cùng Research ID, scope; đúng hai prompt |
| SRCMSG-02 | Topic/message separation | Topic nhận P2; Message nhận Evidence Pack, không đảo |
| SRCMSG-03 | Pre-source rounds | Round 1–2 không nhận Message sớm |
| SRCMSG-04 | Delivery timing | Message đến đúng đầu Round 3 |
| SRCMSG-05 | Fan-out | Cả bốn participant nhận đủ, đúng nội dung |
| SRCMSG-06 | Evidence review | Round 3 viện dẫn đúng nguồn/claim, không tự bịa |
| SRCMSG-07 | Revision | Round 4 phản biện và giữ/sửa lập trường có căn cứ |
| SRCMSG-08 | Summary separation | Gemini chỉ tổng hợp ở Final Summary Round |
| SRCMSG-09 | Partial input | Mismatch/truncation được phát hiện trước khi start hoặc không công nhận phiên |
| SRCMSG-10 | History/evidence | Summary giữ nguồn, dissent và thay đổi lập trường truy vết được |

## 5. Gate và fallback

Chỉ coi PoC đạt khi SRCMSG-01..10 có evidence trong transcript/log. UI label hoặc thông báo thao tác thành công không đủ chứng minh fan-out và payload đầy đủ. Nếu Message bị cắt, sai round hoặc participant không nhận đủ, dừng và không dùng kết luận phiên đó; tạo session mới với P2 + Evidence Pack đầy đủ trong context được xác minh.

Không suy đoán hard limit ký tự. Không dùng secret, dữ liệu cá nhân hoặc transcript riêng trong PoC. Không sửa extension, tự động hóa browser, API, credential hay billing trong phạm vi tài liệu này.

**Liên quan:** [Pipeline hai prompt](two-prompt-council-pipeline.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md) · [Tier 1–2 Workflow](../../architecture/tiers/tier-1-2-research-council-workflow.md).