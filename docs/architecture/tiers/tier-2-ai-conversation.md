# Tầng 2 — AI Advisory Council

**Nền tảng:** Multi-AI Chat Desktop · **PO chủ trì và quyết định cuối.**  
**Trạng thái:** Dùng làm workbench nền; Factory-specific provider mapping và các mở rộng cần PoC.

## 1. Vai trò

Multi-AI Chat Desktop là phòng điều hành đa AI Web cho Tầng 2. PO có thể chat riêng từng AI hoặc chạy workflow nhiều AI để phân tích độc lập, phản biện, debate và tổng hợp.

Ưu tiên reuse workflow engine, WebView/provider adapters, bridge, persistence và UI hiện có. Không xây lại một AI Conversation Manager song song nếu core hiện tại đáp ứng.

## 2. Provider và capability

Upstream README hiện mô tả ChatGPT, Claude, Gemini, Grok và Meta AI standby; Factory council có nhu cầu ChatGPT, DeepSeek, Grok, Qwen và Gemini Summarizer. Hai lineup **không đồng nhất**.

| Năng lực | Trạng thái |
|---|---|
| Multi-AI WebView/workflow | Có trong nền tảng tham chiếu; kiểm tra đúng fork/commit |
| Factory provider adapters | Cần mapping, bổ sung và PoC |
| Participant roles/rounds | Reuse workflow; cấu hình theo Research/Task Contract |
| Context handoff | Cần chuẩn hóa packet, provenance và privacy |
| Final synthesis | Có thể giao participant/summarizer phù hợp; phải kiểm tra workflow thực tế |
| API providers | Channel riêng; approval, credential, quota và billing riêng |

Role không bảo đảm năng lực nội tại của model. Chỉ đánh dấu participant active khi connector/endpoint thực sự khả dụng.

## 3. Modes và workflow

Giữ các khả năng đã có trong core khi source xác nhận: direct chat, parallel/sequential workflow, roundtable/debate/consult/coding presets, role assignment, checkpoint/snapshot/replay nếu tương ứng version còn hỗ trợ.

Không khẳng định mọi mode, replay, resume, cancel hoặc delivery đã hoạt động trong Factory fork nếu chưa chạy PoC. Các workflow hội thoại không tự động tương đương SDLC orchestration.

## 4. Context và evidence

Mỗi phiên nhận Context Pack tối thiểu:
- Project/Research ID, mục tiêu, scope và câu hỏi cần giải quyết.
- Approved brief/decision, nguồn SRC và artifact references.
- Discussion state, claim, phản biện và open issues cần xử lý.
- Data classification, quyền chia sẻ và thời hạn/giới hạn sử dụng.

Lưu nguồn message, participant, thời điểm, status và artifact reference. Không phát tán toàn bộ private transcript mặc định; không gửi secret hoặc private source tới provider chưa được duyệt.

## 5. Quy trình hai prompt hiện hành

Luồng P1 NotebookLM SRC Evidence Discovery → PO kiểm tra Evidence Pack → P2 đặt ở Conversation Topic → Message to agents ở Round 3 → debate/review → summary → PO decision vẫn là quy trình nghiên cứu hiện hành. Workbench là nơi có thể tích hợp luồng này; tự động hóa NotebookLM/delivery chưa được nghiệm thu.

Chi tiết: [Tier 1–2 Workflow](tier-1-2-research-council-workflow.md) · [Two-prompt Spec](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md) · [Runbook](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).

## 6. Handoff sang Tầng 3–5

Council output chỉ là đề xuất đến khi PO duyệt. Sau approval, Workbench tạo Product Brief/Task Contract và chuyển artifact reference tới Builder, GitHub hoặc IDE Agent theo đúng gate. AI Web participant không có quyền local execution/GitHub write mặc định.

Vòng review source: GitHub cung cấp revision/diff → AI Council/Reviewer đánh giá → finding thành task → IDE Agent sửa → commit/PR mới → review lại.

## 7. Quota, security và fallback

- Quota thuộc account/provider/access mode, không phải số tab.
- Không dùng nhiều tab để né rate limit, CAPTCHA, subscription hoặc anti-abuse.
- Không lấy/lưu password, cookie, token hoặc session secret.
- API không mặc định thay Web; auth, quota, billing và data policy tách biệt.
- Khi adapter lỗi/không được phép, giữ history, đánh dấu unavailable và dùng human-mediated fallback.
- Mọi thao tác filesystem/CLI/Git/package/GUI thuộc Gateway/sandbox ở Tầng 4–5, không phải quyền của Web AI.

## 8. PoC bắt buộc

1. Audit đúng Factory fork/commit và upstream license/notices.
2. Kiểm tra từng provider adapter, send/receive, timeout, cancellation và lỗi.
3. Kiểm tra workflow roles/rounds, context delivery và transcript integrity.
4. Kiểm tra pause/stop/recovery, snapshot/replay nếu dùng.
5. Kiểm tra redaction, permissions, quota behavior và human fallback.

**Tài liệu liên quan:** [Workbench Architecture](../multi-ai-chat-workbench.md) · [Factory Architecture](../factory-architecture.md) · [Universal Connector Research](../../research/ai-coordination/tier-2-universal-ai-connectors.md).
