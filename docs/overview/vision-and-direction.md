# AI Software Factory — Ý đồ và định hướng

**Phiên bản:** 1.1 · **Cập nhật:** 2026-12-01  
**Trạng thái:** Định hướng đã được Product Owner chấp thuận. Trạng thái công cụ/triển khai xem [Factory State](../operations/factory-state.md).

## Tóm tắt

AI Software Factory là workbench phát triển phần mềm **do con người chỉ huy**, phối hợp AI và công cụ để nghiên cứu, thiết kế, xây dựng, kiểm thử và cải tiến nhiều sản phẩm. Factory là lớp dùng chung; mỗi sản phẩm có source, tài liệu, test và trạng thái riêng trong `projects/<project-id>/`.

**Ưu tiên tối thượng: học hỏi và tích lũy năng lực.** Sản phẩm là kết quả cần tạo khi hữu ích, không phải nghĩa vụ của mọi thử nghiệm.

## 1. Vấn đề cần giải quyết

Công việc đa AI dễ phân tán context, task, source, quyền và bằng chứng; phiên bị gián đoạn khiến khó tiếp tục chính xác. Factory chuẩn hóa bốn năng lực:

- **Điều phối:** mục tiêu, project, task, owner, trạng thái và bước tiếp theo rõ ràng.
- **Phân vai:** advisor nghiên cứu/phản biện; builder tạo scaffold; coding agent thực thi; reviewer/QA kiểm chứng.
- **Task Continuity:** tiếp tục từ issue, branch, commit, diff, artifact và test evidence — không dựa vào trí nhớ của model.
- **Governance:** con người kiểm soát scope, quyền, dữ liệu, chi phí và quyết định.

## 2. Nguyên tắc công nghệ

**Adopt → Adapt → Build → Own**

1. **Adopt:** dùng công cụ/framework/dịch vụ có sẵn nếu đáp ứng yêu cầu.
2. **Adapt:** cấu hình hoặc tích hợp bằng plugin/adapter/workflow mỏng.
3. **Build:** chỉ tự xây phần thiếu đã được chứng minh.
4. **Own:** làm chủ dữ liệu, task state, policy, interface và khả năng thay thế.

Tự chủ không có nghĩa viết lại mọi framework, tự huấn luyện model hoặc self-host tất cả. Không xây phức tạp khi giải pháp sẵn có đáp ứng tốt hơn.

## 3. Vai trò và mô hình năm tầng

| Lớp | Trách nhiệm |
|---|---|
| **Product Owner** | Khởi tạo, chủ trì AI Council, duyệt scope/decision/quyền/chi phí và nghiệm thu/merge/release/deploy. |
| **Tầng 1 — Idea & SRC** | Chatbot tạo đúng 2 prompt; PO chọn SRC; NotebookLM nghiên cứu nguồn. |
| **Tầng 2 — AI Advisory Council** | AI Conversation điều phối Web participants; phân tích, phản biện và đề xuất; PO quyết định. |
| **Tầng 3 — Builder** | Google AI Studio Build hoặc công cụ phù hợp tạo scaffold/prototype khi cần. |
| **Tầng 4 — Platform Enablement** | Chuẩn bị host, tool, runtime, provider, Bridge và security cho Tầng 5; không làm backlog sản phẩm. |
| **Tầng 5 — AI Organization & SDLC** | Paperclip quản trị tổ chức/Agent; LangGraph điều phối SDLC; Workforce thực thi qua Runtime/AI Access; QA gates kiểm soát; Product Delivery bàn giao. |

NotebookLM là Knowledge & Memory Service; GitHub là System of Record; Execution Security là policy xuyên tầng. Chúng không phải tầng đánh số. Paperclip và LangGraph có trách nhiệm riêng, không thay thế nhau.

## 4. Hai luồng hội tụ ở Tầng 5

- **Luồng sản phẩm:** Tầng 1 research → Tầng 2 advisory/PO approval → GitHub → Tầng 3 nếu cần → Product Intake.
- **Luồng nền tảng:** Tầng 4 chuẩn bị và kiểm chứng môi trường/security → Operational Readiness Handover.

Tầng 4 không phát triển tính năng, sửa bug hoặc hoàn thiện source sản phẩm. Tầng 5 chỉ vận hành khi Product Intake và Operational Readiness đạt yêu cầu. Paperclip/LangGraph và các tích hợp liên quan chưa mặc nhiên được triển khai; xem [Factory State](../operations/factory-state.md).

## 5. Project và dữ liệu

- Root + `docs/`: quy tắc, kiến trúc, governance và vận hành Factory.
- `docs/operations/ai-coordination/`: workflow, handoff và bộ nhớ AI dùng chung.
- `projects/<project-id>/`: source, dependency, yêu cầu, kiến trúc, ADR, test và trạng thái riêng.

Telegram Auto Backup là case study đầu tiên, không phải mục tiêu duy nhất. Không trộn dữ liệu/source giữa các project.

## 6. Task Continuity, tài nguyên và bảo mật

GitHub là nền tảng quản lý task/source/evidence hiện tại: Issues cho task; Projects cho portfolio/board; Git/PR cho source và review; Actions/PR checks cho build/test. Không tạo database task riêng khi chưa có nhu cầu.

Khi tiếp quản task, đối chiếu issue, branch/base SHA, diff, filesystem/process, test và side effect trước khi sửa hoặc retry. Mỗi workspace/branch chỉ có một writer.

Phân biệt Chat AI Web, coding CLI/subscription và Provider API: auth, quota, terms và billing riêng; không coi quota có thể chuyển đổi hoặc né giới hạn. Ưu tiên cloud inference để giảm tải máy, nhưng cloud inference không đồng nghĩa cloud execution. Không tự bật billing hoặc dùng local model mặc định.

Không đưa secret, dữ liệu cá nhân, transcript riêng hoặc source private cho provider/repository khi chưa có quyền. Repository Factory Public chỉ nhận nội dung kỹ thuật đã làm sạch và được phép công bố; private context không tự động được cấp cho agent.

## 7. Tiêu chí thành công

- Task có mục tiêu, scope, acceptance criteria và owner rõ.
- AI/tool đúng vai trò, không vượt quyền.
- Công việc tiếp tục được sau gián đoạn nhờ state và evidence.
- Chất lượng được xác minh bằng test/review/artifact.
- Có thể thay công cụ mà không mất dữ liệu hoặc quy trình cốt lõi.
- Giảm việc lặp lại, tăng thời gian cho sản phẩm và học hỏi; Factory không phình to hơn nhu cầu.

## Đọc tiếp

[Factory State](../operations/factory-state.md) · [Operating Model](../operations/operating-model.md) · [AI Context](../../AI_CONTEXT.md) · [File Map](../reference/file-map.md) · [Tooling Landscape](../research/tooling-landscape.md) · [Projects](../operations/projects-index.md).