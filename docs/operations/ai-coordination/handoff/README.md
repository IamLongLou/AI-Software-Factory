# Brief, Handoff và Task Continuity

**Trạng thái:** Quy trình tham chiếu Level 0–1; Orchestrator riêng chưa triển khai.  
Dùng GitHub Issues/Projects/PR làm task record hiện tại; con người điều phối. Builder là tùy chọn, không phải bước bắt buộc.

## 1. Mục tiêu

Chuyển yêu cầu thành task có thể giao, kiểm chứng và tiếp tục mà không phụ thuộc transcript chat. Mỗi task phải rõ **goal, scope, acceptance, workspace, quyền, evidence và next action**.

## 2. Luồng chuẩn

1. **Intake:** PO nêu vấn đề/mục tiêu và Project ID.
2. **Advisory:** advisor phân tích; reviewer Web/API là tùy chọn và theo luồng đã duyệt.
3. **Approval:** PO duyệt scope, kiến trúc, acceptance và quyền.
4. **Preparation:** tạo Product/Experiment Brief hoặc Task Spec.
5. **Execution:** giao research/code/test cho worker phù hợp; worktree riêng cho task song song.
6. **Verification:** reviewer kiểm diff, commit, test và evidence.
7. **Handoff:** cập nhật state, artifact, error, side effect và next action.
8. **Integration:** PR; PO duyệt merge/release/deploy.

Trong Level 0–1, thao tác thủ công hoặc cấu hình GitHub đã được xác minh; không mô tả workflow tương lai như đã tự động hóa.

## 3. Builder (tùy chọn)

Dùng AI Studio Build khi brief đã duyệt, stack phù hợp và scaffold giúp tiết kiệm thời gian. Bỏ qua với nghiên cứu nhỏ, backend/CLI, bug fix hoặc task giao trực tiếp coding agent.

Khi dùng Builder: xác minh repository/branch đích; không ghi vào `main`; không tự đổi stack/scope; phân biệt preview với runtime test; rà secret, manifest, source SHA và conflict trước khi tiếp nhận.

## 4. Task/Handoff Contract

| Nhóm | Trường bắt buộc |
|---|---|
| Identity | `task_id`, `project_id`, owner |
| Goal | `goal`, `scope`, `out_of_scope`, `acceptance_criteria` |
| Dependency | Task/decision cần trước |
| Workspace | `repository`, `branch`, `worktree`, `base_sha`, `allowed_paths` |
| Policy | `permissions`, context, quota/resource limits, stop conditions |
| Execution | Provider/runtime/attempt, step/status, errors/side effects |
| Evidence | Artifact, diff/commit, test evidence, reviewer |
| Continuity | Checkpoint, blocker, `next_action`, Learning Output |

Không dùng transcript hoặc lời tóm tắt của agent làm nguồn state duy nhất.

## 5. Takeover và recovery

Worker mới phải:
1. Đọc task spec, decision đã duyệt và checkpoint.
2. Xác minh repo, branch, base/head SHA, `git status` và diff.
3. Kiểm tra process, filesystem, artifact và side effect.
4. Đọc test evidence và lỗi hiện có.
5. Xác nhận worker cũ không còn khả năng ghi trước khi cấp writer mới.
6. Đối soát trạng thái chưa rõ; không retry mù.

Dùng lease/lock/fencing khi có nhiều worker. Retry phải idempotent khi có thể; không hứa exactly-once cho side effect tùy ý.

## 6. Trạng thái tham chiếu

`DRAFT → READY_FOR_APPROVAL → APPROVED → READY_FOR_EXECUTION → IN_PROGRESS → VERIFYING → REVIEW → WAITING_FOR_PRODUCT_OWNER → ACCEPTED`

Có thể chuyển `BLOCKED`, `PAUSED`, `CANCELLED` hoặc `FAILED`. State phải dựa trên evidence, không dựa vào lời tự báo cáo.

## 7. Verification và Learning Output

Báo cáo ghi commit SHA, môi trường/toolchain, lệnh thực chạy, trạng thái `PASS/FAIL/NOT_RUN/PREVIEW_ONLY/UNVERIFIED`, diff/log/artifact đã redacted, finding và next action. Với task có ý nghĩa, giữ thêm giả thuyết, phương án, trade-off, cách kiểm chứng và bài học.

Không tuyên bố build/test thành công nếu chỉ đọc code hoặc xem preview.

## 8. Security và approval

Không commit credential/token/session, dữ liệu cá nhân hoặc backup thật. Không tắt Defender/Firewall/antivirus, tự nâng quyền, thực thi lệnh phá hủy, thao tác Telegram thật hoặc bật billing khi chưa được duyệt. Không auto-merge/release/deploy. Mọi local action tuân MEM-007; Execution Gateway chưa triển khai.

## 9. Ranh giới monorepo

- Tài liệu/policy/workflow dùng chung: root và `docs/`.
- Source, dependency, build, test, ADR, task board, state của sản phẩm: `projects/<project-id>/`.
- Intake/staging không phải source of truth. Khi nhập phải xác minh nguồn, branch/SHA, manifest, secret, kiến trúc và conflict.

## Tài liệu liên quan

[AI_WORKFLOW.md](../AI_WORKFLOW.md) · [File Map](../../../reference/file-map.md) · [Product Brief Template](templates/PRODUCT_BRIEF_TEMPLATE.md) · [Orchestrator Intake Template](templates/ORCHESTRATOR_INTAKE_TEMPLATE.md) · [AI Studio Build Prompt](templates/AI_STUDIO_BUILD_PROMPT.md).