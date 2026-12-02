# Quy trình phối hợp AI

**Phạm vi:** toàn Factory. Quy tắc bắt buộc: [AI Context](../../../AI_CONTEXT.md), [AI Rulebook](../../governance/AI_RULEBOOK.md).

## 1. Vai trò

| Vai trò | Trách nhiệm |
|---|---|
| Product Owner | Mục tiêu, scope, context/data, quyền, budget, approval và acceptance |
| Multi-AI Chat Workbench | AI sessions, Web participants, workflow, context và handoff |
| AI Web participants | Research, analysis, debate, review và synthesis |
| Builder | Prototype/scaffold khi hữu ích |
| IDE Agent | Coding/build/test trong workspace được cấp |
| QA/Security Reviewer | Review độc lập, test và evidence |
| GitHub | Source of truth cho brief/decision đã duyệt, source, task refs và evidence |

LangGraph/Paperclip là ứng viên orchestration/organization cần đánh giá lại; không mặc định đã triển khai.

## 2. Vòng đời

1. **Intake:** PO tạo Idea/Project, mục tiêu, scope và acceptance.
2. **Research:** SRC discovery, NotebookLM và evidence; manual-first khi chưa có connector.
3. **Advisory:** Multi-AI Chat điều phối AI Web; giữ dissent và nguồn.
4. **Approval:** PO duyệt brief, requirement, architecture và acceptance.
5. **Builder:** tạo prototype/scaffold nếu phù hợp; review artifact.
6. **Workspace:** GitHub connector lấy đúng repo/branch/revision; Viewer đọc source/diff.
7. **Execution:** Task Contract/context chuyển tới IDE Agent; workspace cô lập, single-writer.
8. **Verification:** build/test, independent review, security checks và evidence.
9. **Rework:** finding tạo task; IDE Agent sửa; commit/PR mới; review lại.
10. **Delivery:** PO nghiệm thu và quyết định merge/release/deploy.

## 3. Context và Task Contract

Không chuyển toàn bộ chat history. Context Pack chỉ gồm thông tin cần thiết, có nguồn, revision, quyền và artifact references.

Task Contract tối thiểu: Project/Task ID, goal, scope/out-of-scope, acceptance, dependencies, repo/branch/base SHA, allowed paths, context refs, assignee/capability, execution policy, stop conditions, outputs và evidence.

Phân biệt CREATED, DISPATCHED, ACCEPTED, RUNNING, COMPLETED, FAILED, BLOCKED và CANCELLED. Dispatch không chứng minh endpoint nhận; completion không chứng minh acceptance đạt.

## 4. Git và workspace

- Mọi thay đổi qua branch/PR; không ghi thẳng main.
- Mỗi workspace/branch chỉ một writer.
- Trước takeover/retry, đối chiếu task, branch/base/head SHA, process, filesystem, side effect và evidence.
- Không force-push, rewrite history hoặc merge khi còn finding chưa xử lý/được PO chấp thuận.
- GitHub lưu source và evidence chuẩn; Workbench lưu orchestration/session state và references.

## 5. Verification

Mỗi finding ghi severity, file/location, điều kiện, impact, evidence và retest. Báo cáo test phải nêu commit SHA, OS/runtime, lệnh thực sự chạy, trạng thái PASS/FAIL/NOT_RUN/PREVIEW_ONLY/UNVERIFIED và logs đã redacted.

Đọc code/preview không chứng minh build/runtime/test. Không báo PASS nếu chưa chạy và có evidence.

## 6. Security, quota và fallback

- Web AI không có local execution/GitHub write mặc định.
- IDE Agent chỉ thao tác workspace/task được cấp qua Gateway/sandbox theo MEM-007.
- Không commit secret, personal data, backup thật hoặc private transcript.
- Không tự bật billing, né quota, lấy cookie/token hoặc nâng quyền.
- Khi connector lỗi/không được phép, giữ state và dùng manual handoff; không retry mù.

**Tài liệu liên quan:** [Workbench](../../architecture/multi-ai-chat-workbench.md) · [Handoff](handoff/README.md) · [File Map](../../reference/file-map.md) · [Factory State](../factory-state.md).
