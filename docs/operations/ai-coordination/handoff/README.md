# Brief, Handoff và Task Continuity

Tài liệu mô tả cách chuyển yêu cầu thành task, theo dõi tiến độ và bàn giao kết quả giữa người dùng, AI và dự án.

## Luồng công việc

1. **Intake:** ghi nhận vấn đề, mục tiêu và Project ID.
2. **Advisory:** phân tích yêu cầu và lựa chọn hướng giải quyết.
3. **Preparation:** tạo Product/Experiment Brief hoặc Task Spec.
4. **Execution:** giao nghiên cứu, lập trình hoặc kiểm thử.
5. **Verification:** xem diff, commit, kết quả build/test và bằng chứng.
6. **Handoff:** cập nhật trạng thái, artifact, lỗi và bước tiếp theo.
7. **Integration:** đưa thay đổi vào dự án và cập nhật tài liệu liên quan.

## Task/Handoff Contract

| Nhóm | Trường |
|---|---|
| Identity | `task_id`, `project_id`, owner |
| Goal | `goal`, `scope`, `acceptance_criteria` |
| Dependency | Task hoặc quyết định liên quan |
| Workspace | `repository`, `branch`, `worktree`, `base_sha` |
| Execution | Provider/runtime/attempt, trạng thái, lỗi |
| Evidence | Artifact, diff/commit, kết quả kiểm thử |
| Continuity | Checkpoint, blocker, `next_action` |

## Trạng thái tham chiếu

`DRAFT → READY → IN_PROGRESS → VERIFYING → REVIEW → COMPLETED`

Các trạng thái phụ có thể gồm `BLOCKED`, `PAUSED`, `CANCELLED` hoặc `FAILED`.

## Tài liệu liên quan

[AI_WORKFLOW.md](../AI_WORKFLOW.md) · [File Map](../../../reference/file-map.md) · [Product Brief Template](templates/PRODUCT_BRIEF_TEMPLATE.md) · [Orchestrator Intake Template](templates/ORCHESTRATOR_INTAKE_TEMPLATE.md) · [AI Studio Build Prompt](templates/AI_STUDIO_BUILD_PROMPT.md).
