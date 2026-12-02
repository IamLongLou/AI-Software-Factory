# AI Software Factory — Ý đồ và định hướng

**Cập nhật:** 2026-12-02 · **Trạng thái:** Định hướng Workbench được PO chấp thuận; tích hợp/SDLC còn PoC.

## Tầm nhìn

AI Software Factory là workbench phát triển phần mềm **do PO điều hành**, dựa trên Multi-AI Chat Desktop và mở rộng thành trung tâm phối hợp toàn bộ vòng đời phần mềm.

Mục tiêu: giảm thao tác chuyển context thủ công giữa AI Web, Builder, GitHub và IDE Agents; giữ một luồng task/evidence có thể tiếp tục, kiểm tra và kiểm soát.

## Nguyên tắc

- **Reuse-first:** Adopt → Adapt → Build → Own.
- **Một workbench, năm tầng:** không tạo ứng dụng rời nếu module/connector đáp ứng.
- **Đúng vai:** AI Web phân tích; Builder tạo scaffold; IDE Agent coding/build/test; reviewer kiểm chứng.
- **GitHub là System of Record:** source, branch, commit, PR, approved brief/decision và evidence.
- **PO giữ quyền:** scope, kiến trúc trọng yếu, dữ liệu, quyền, chi phí, acceptance, merge/release/deploy.
- **Evidence-based:** không báo hoàn thành khi thiếu diff, test hoặc artifact phù hợp.
- **Secure by design:** least privilege, workspace isolation, audit, pause/stop/revoke.
- **Tinh-gọn-mạnh:** bỏ thao tác và thành phần trùng; không bỏ điều kiện, rủi ro hay bằng chứng.

## Kiến trúc năm tầng

| Tầng | Trách nhiệm |
|---|---|
| **1 — Idea & SRC** | Intake, làm rõ vấn đề, research, NotebookLM và SRC evidence |
| **2 — AI Advisory Council** | Multi-AI Chat Desktop điều phối AI Web, phân vai, debate và synthesis |
| **3 — Builder** | Google AI Studio Build/công cụ phù hợp tạo prototype hoặc scaffold |
| **4 — Platform Enablement** | Project Viewer, GitHub/IDE integration, workspace, runtime và Execution Gateway |
| **5 — AI Organization & SDLC** | Agent Workforce, task/workflow orchestration, coding, QA, security, rework và delivery |

Multi-AI Chat Desktop là **desktop workbench/control surface**, không mặc nhiên là IDE hoặc SDLC engine đã hoàn thiện. Chi tiết tại [Multi-AI Chat Workbench](../architecture/multi-ai-chat-workbench.md).

## Vòng lặp sản phẩm

Idea → SRC → AI Council → PO approval → Builder (optional) → GitHub → Project Viewer/IDE Agent → build/test → GitHub PR → AI review/QA → IDE rework → review lại → PO acceptance.

Không chuyển toàn bộ chat history; dùng Context Pack có nguồn, revision và quyền. Mỗi workspace/branch chỉ có một writer.

## Các ranh giới quan trọng

- Project Viewer đọc/hiển thị source và diff; IDE Agent mới thực thi code.
- AI Web không được tự chạy lệnh hoặc ghi source.
- IDE Agent chỉ thao tác workspace/task được cấp qua Gateway/sandbox đã kiểm chứng.
- LangGraph/Paperclip là các ứng viên cần đánh giá lại theo chức năng; không mặc định triển khai nếu Workbench đáp ứng.
- NotebookLM là Knowledge & Evidence Service; không phê duyệt.
- GitHub là source of truth; chat history không thay thế artifact/decision đã duyệt.

## Trạng thái và tiêu chí thành công

**Đã chọn hướng:** Multi-AI Chat Desktop làm nền tảng trung tâm; tích hợp GitHub, Project Viewer và IDE Agents là mục tiêu thiết kế.  
**Chưa xác minh:** connector, viewer, workspace execution, IDE/ACP/Junie control, AI Studio handoff, SDLC orchestration và security end-to-end.

Thành công khi giảm copy/paste, không mất traceability, task tiếp tục được sau gián đoạn, reviewer xác minh được đúng revision và PO kiểm soát mọi cổng quan trọng.

**Đọc tiếp:** [Workbench Architecture](../architecture/multi-ai-chat-workbench.md) · [Factory State](../operations/factory-state.md) · [Operating Model](../operations/operating-model.md) · [AI Context](../../AI_CONTEXT.md).
