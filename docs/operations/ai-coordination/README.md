# Điều phối AI — AI Software Factory

Thư mục này chứa workflow, brief/handoff, template, bộ nhớ vận hành và thiết kế provider dùng chung. Không đặt source hoặc task board sản phẩm tại đây; tra [File Map](../../reference/file-map.md).

## Ranh giới

- Root + `docs/`: policy, kiến trúc, vận hành Factory.
- `projects/<project-id>/`: source, dependency, yêu cầu, test, task board và trạng thái sản phẩm.
- Repository Public: chỉ commit nội dung kỹ thuật đã làm sạch và được PO cho phép.
- Mọi task/handoff phải nêu Project ID và phạm vi đường dẫn; không sửa project khác hoặc policy chung nếu chưa được giao.

## Tầng 1–2: đúng hai prompt

**Luồng:** PO Problem → tạo P1 + P2 → chạy P1/NotebookLM → PO kiểm tra SRC Evidence Pack → Conversation Topic = P2; Message to agents = Evidence Pack, delivery Round 3 → 4 rounds debate + Final Summary Round → PO quyết định.

- **P1 NotebookLM:** Research Evidence Assistant; Source Register, Claim–Evidence Map, Conflicts & Gaps, Handoff Notes. Không tự kết luận/đề xuất kiến trúc. Mục tiêu 2.500–2.700 ký tự; ngưỡng nội bộ 3.200.
- **P2 AI Conversation:** Council Debate & Evidence Review; được tạo cùng P1 và đặt trong Conversation Topic.
- **UI:** Rounds = 4 (mỗi AI một lượt/round) cộng Final Summary Round riêng; Message to agents chứa SRC Evidence Pack, giao đầu Round 3.
- **Hội đồng:** ChatGPT (Lead Analyst), DeepSeek (Critical Reviewer), Grok (Independent Challenger), Qwen (Technical Reviewer); Gemini Web chỉ là Summarizer.
- **Phân biệt:** NotebookLM làm P1; Gemini Web làm final summary. Đây là hai vai trò khác nhau.
- Message phải nhập trước khi start; delivery/history/payload cần PoC. Kiểm tra partial input; không giả định đã gửi đủ.

Áp dụng [AI Rulebook](../../governance/AI_RULEBOOK.md), [Two-prompt spec](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md) và [runbook](QUY_TRINH_BAN_THAM_MUU.md). Quy trình chi tiết: [Workflow Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md) · [Hướng dẫn PO](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).

## Bộ nhớ vận hành

| File | Chức năng |
|---|---|
| [memory/README.md](memory/README.md) | Quy tắc và cấu trúc bộ nhớ |
| [SESSION_STATE.md](memory/SESSION_STATE.md) | Snapshot khôi phục phiên |
| [APPROVED_DECISIONS.md](memory/APPROVED_DECISIONS.md) | Quyết định PO đã duyệt |
| [BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md) | Làm sạch thông tin trước khi công bố |
| [bridge-records/](memory/bridge-records/) | Hồ sơ cập nhật được phép công bố |

Task state, ADR và evidence riêng nằm trong project tương ứng.

## Vai trò và baseline

- **Product Owner:** chủ trì và quyết định cuối.
- **AI Conversation:** Web-tab first; pool ChatGPT, Gemini, DeepSeek, Qwen, Kimi. Participant active phụ thuộc tab đã bind và khả dụng.
- **AI Conversation Manager:** thiết kế mục tiêu, chưa triển khai.
- **YandexGPT:** Independent API Reviewer theo MEM-009; chưa triển khai, không phải Web peer.
- **Builder:** Google AI Studio Build, tùy chọn.
- **Điều phối hiện tại:** manual/GitHub; Cline/Roo Code + Gemini Free là baseline PoC, Copilot fallback. Orchestrator riêng chưa triển khai.
- **GitHub:** lưu source, decision đã duyệt, PR và evidence.

## Bắt đầu phiên mới

1. Đọc [AI Context](../../../AI_CONTEXT.md), [README](../../../README.md), [Projects Index](../projects-index.md) và [Factory State](../factory-state.md).
2. Đọc [AI Workflow](AI_WORKFLOW.md), [Handoff](handoff/README.md) và [Memory](memory/README.md).
3. Xác định Project ID; đọc README, AI_CONTEXT, PROJECT_STATE và task board của project đó.
4. Đọc kiến trúc/ADR/test liên quan; xác minh branch, base SHA và scope trước khi sửa.

## An toàn

PO duyệt scope, kiến trúc trọng yếu, chi phí, tác động bên ngoài, merge và release. Không ghi thẳng `main`, force-push, auto-merge/deploy, lưu secret/dữ liệu riêng lên repo Public, thao tác Telegram thật hoặc làm yếu Windows Security. Chỉ báo test PASS khi có lệnh và evidence thực tế.