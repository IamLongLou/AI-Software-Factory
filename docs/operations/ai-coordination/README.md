# Điều phối AI — AI Software Factory

Thư mục này chứa workflow, brief/handoff, template, bộ nhớ vận hành và thiết kế provider dùng chung. Không đặt source hoặc task board sản phẩm tại đây; tra [File Map](../../reference/file-map.md).

## Ranh giới

- Root + `docs/`: policy, kiến trúc, vận hành Factory.
- `projects/<project-id>/`: source, dependency, yêu cầu, test, task board và trạng thái sản phẩm.
- Repository Public: chỉ commit nội dung kỹ thuật đã làm sạch và được PO cho phép.
- Mọi task/handoff phải nêu Project ID và phạm vi đường dẫn; không sửa project khác hoặc policy chung nếu chưa được giao.

## Tầng 1–2: đúng hai prompt

**Luồng:** PO Problem → tạo P1 + P2 → chạy P1 (NBLM SRC Discovery) → đưa vấn đề + SRC vào AI Conversation → Giai đoạn 1 → gửi P2 → Giai đoạn 2 → DeepSeek Summary → PO quyết định.

- P2 tạo sẵn nhưng chỉ gửi sau Giai đoạn 1; AI phải đọc history thật, lập Continuity Map và tiếp tục, không reset.
- **P1 NBLM:** mục tiêu 2.500–2.700 ký tự; ngưỡng nội bộ 3.200.
- **P2 AI Conversation:** không có trần kỹ thuật; phải ngắn, giàu thông tin.
- Chỉ xuất đúng hai prompt; không Contract, command, handoff hoặc khối phụ.
- Hội đồng mặc định: ChatGPT (Lead Deep Researcher), Gemini/Gehihi (Challenger), DeepSeek (participant + Lead Synthesizer); PO quyết định membership.
- Mất history: dùng Continuation Packet gồm Contract, SRC, transcript + Summary Giai đoạn 1 và P2.

Áp dụng [Triết lý Tinh-gọn-mạnh / đặc tả sinh prompt](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md). Quy trình: [Workflow Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md) · [Runbook](QUY_TRINH_BAN_THAM_MUU.md) · [Hướng dẫn PO](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).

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