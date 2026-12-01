# Quy trình phối hợp AI

**Phạm vi:** toàn Factory. Quy tắc bắt buộc cấp cao nhất nằm trong [AI_CONTEXT.md](../../../AI_CONTEXT.md); trạng thái triển khai xem [Factory State](../../operations/factory-state.md).

## 1. Nguồn chuẩn và phạm vi

- Factory root và `docs/operations/ai-coordination/`: policy, workflow, template và bộ nhớ dùng chung.
- `projects/<project-id>/`: source, dependency, kiến trúc, ADR, test, task board và trạng thái riêng.
- Mọi task/handoff phải ghi Project ID, repository, branch, base SHA, phạm vi file và acceptance criteria.
- Repository Factory Public: chỉ commit nội dung kỹ thuật đã làm sạch và được PO cho phép. Intake/staging repository không phải source of truth.

## 2. Vai trò và quyền mặc định

| Vai trò | Quyền / trách nhiệm |
|---|---|
| Product Owner | Chủ trì, chọn participant/context, duyệt scope, quyền, ngân sách, risk exception, acceptance và merge/release/deploy. |
| AI Conversation Manager | Mục tiêu kiến trúc, chưa triển khai; điều phối room/tab/turn/context/status/event và pause/stop. |
| AI Web participants | ChatGPT, Gemini, DeepSeek, Qwen, Kimi hoặc tab do PO bind; chỉ tư vấn trong context được cấp. |
| API participant / reviewer | Chỉ sau approval; quota/billing riêng, không mặc định thay Web tab. |
| Builder | AI Studio hoặc công cụ phù hợp; chỉ scaffold/prototype khi hữu ích, dùng intake/branch cô lập. |
| Coding Agent | Cline/Roo Code và runtime được duyệt; thao tác trong workspace theo MEM-007. |
| Reviewer / QA / Security | Độc lập đủ với người tạo output; mặc định read-only, kiểm tra diff và evidence. |
| Orchestrator / Control Plane | Thành phần tương lai; không coi là đã triển khai. |

Provider, model, participant role, tab/channel và runtime là các lớp riêng. Một tab bound, available là một Web participant active; nhiều tab cùng account không nhân quota.

## 3. Vòng đời công việc

1. **Intake:** PO xác định mục tiêu, project, scope và kết quả mong đợi.
2. **Advisory:** AI phân tích/phản biện; PO chọn membership và context.
3. **Approval:** PO duyệt scope, kiến trúc, acceptance, quyền và chi phí.
4. **Preparation:** tạo Brief/Task Spec; Builder là tùy chọn.
5. **Execution:** giao coding/research/test task cho worker phù hợp; workspace riêng, single-writer.
6. **Verification:** reviewer kiểm tra diff, commit, lệnh, log và test evidence.
7. **Handoff:** cập nhật trạng thái, artifact, side effect, blocker và next action.
8. **Integration:** tạo PR; PO quyết định merge/release/deploy.

Không bắt buộc gọi mọi provider. Nếu browser connector chưa khả dụng, dùng copy/paste thủ công. Tab lỗi/hết quota thì đánh dấu status, giữ history và dừng; không xoay account/bypass.

## 4. Git và cô lập thay đổi

- `main` là nhánh ổn định; mọi thay đổi qua branch/PR.
- Quy ước branch: `feat/<task-id>-<name>`, `fix/<task-id>-<name>`, `docs/<name>`, `handoff/<id>`.
- Trước khi sửa: xác minh repository, branch, base SHA, working tree và quyền.
- Chỉ một writer trên mỗi branch/workspace; task độc lập chạy song song trên worktree riêng.
- Builder chỉ ghi intake branch/repository đã xác minh; không ghi trực tiếp canonical `main`.
- Khi nhập thay đổi, so sánh source repo/branch/SHA, base SHA, manifest, secret, kiến trúc và conflict.
- Không force-push, rewrite history, xóa branch người khác hoặc merge khi còn finding Critical/High chưa xử lý/được PO chấp thuận.

## 5. Review và test evidence

Mỗi finding ghi: severity (Critical/High/Medium/Low/Info), file/vị trí, điều kiện/lập luận, tác động, đề xuất và test xác nhận. Phân biệt **Confirmed**, **Likely** và **Needs verification**.

Mỗi báo cáo test phải nêu:
- Commit SHA, OS và runtime/toolchain.
- Lệnh/thao tác thực sự đã chạy.
- Trạng thái: `PASS`, `FAIL`, `NOT_RUN`, `PREVIEW_ONLY` hoặc `UNVERIFIED`.
- Output/log/artifact đã loại bỏ secret.

Đọc code hoặc xem preview không chứng minh runtime/build/test thành công.

## 6. Security, quota và automation

- Không commit API key, token, API Hash, session, private key, dữ liệu cá nhân, file DB/backup thật hoặc transcript riêng.
- Dùng synthetic data; kiểm tra staged diff và secret scan trước push.
- Credential lộ: dừng push, thu hồi/rotate và xử lý lịch sử theo kế hoạch PO duyệt.
- Không tắt Defender/Firewall/antivirus, tự nâng quyền hoặc chạy lệnh phá hủy.
- Không upload/download Telegram thật, bật billing hoặc tạo API key nếu chưa được PO duyệt.
- Phân biệt Chat AI Web, coding CLI/subscription và Provider API; auth/quota/terms/billing riêng.
- Không mặc định chạy local model; ưu tiên remote inference. Giới hạn retry, concurrency, runtime và tài nguyên máy.
- GitHub sync chỉ đồng bộ file/commit; không chuyển ý định hoặc quyết định chưa được ghi thành artifact.
- Không tuyên bố AI đã gọi/điều phối AI khác nếu integration chưa tồn tại. Khi API/provider lỗi hoặc hết quota, dùng fallback đã allowlist; nếu không có thì dừng và báo PO.

## 7. Task Spec tối thiểu

Mỗi task phải có:

| Nhóm | Trường |
|---|---|
| Identity | Project ID, Task ID, owner |
| Goal | Mục tiêu, scope, out-of-scope, deliverables, acceptance criteria |
| Dependency | Task/decision cần trước |
| Workspace | Repository, branch/worktree, base SHA, allowed paths |
| Policy | Context, quyền, giới hạn tài nguyên, stop condition |
| Execution | Provider/runtime/attempt nếu được phép ghi; step/status |
| Verification | Test plan, evidence, reviewer |
| Continuity | Artifact, error/side effect, checkpoint, blocker, next action, Learning Output |

## 8. Trạng thái và phục hồi

- Factory-wide memory: `docs/operations/ai-coordination/memory/`.
- Project state: `projects/<project-id>/PROJECT_STATE.md`.
- Project task board: `projects/<project-id>/ai-coordination/`.
- Checkpoint sau quyết định/milestone, thay đổi trạng thái, xử lý blocker hoặc khi PO yêu cầu.

Worker takeover phải kiểm tra issue/task, branch/base/head SHA, filesystem, process, side effect và test evidence. Không retry mù; không cấp writer mới khi tiến trình cũ còn khả năng ghi. Handoff cần idempotency/lease/fencing phù hợp với side effect.

## 9. Technical Knowledge Retention và Git sync

- Mỗi AI trong mỗi phiên rà soát tri thức kỹ thuật đáng lưu: vấn đề mới/tồn đọng, finding, giả thuyết, trade-off, thử nghiệm, kết quả và bài học. Lưu cả OPEN và RESOLVED; bỏ qua trao đổi vụn vặt.
- Kiểm tra hồ sơ, Issue, PR và tài liệu chuẩn trước khi tạo; cập nhật đúng nguồn, tránh trùng. Factory-wide lưu tại `docs/research/technical-knowledge/`; project-specific tại `projects/<project-id>/docs/research/`. Không sao chép ADR/test report/state; research record liên kết tới nguồn chuẩn.
- Record có ID/slug, ngày, Project ID, status, problem/context, finding, source/evidence, giả định, decision/approval (nếu có), câu hỏi mở, next action và liên kết Issue/PR/commit.
- Status: OPEN, INVESTIGATING, BLOCKED, RESOLVED, VERIFIED, SUPERSEDED. RESOLVED không đồng nghĩa VERIFIED; VERIFIED cần evidence.
- Standing approval của PO cho phép AI/Bridge tạo branch → commit → push → PR với hồ sơ kỹ thuật đã redacted. Branch/PR là đề xuất; PO review/merge. AI không tự approve/merge.
- Trước push, kiểm tra secret/PII, transcript/private prompt, dữ liệu khách hàng/backup và phạm vi công bố. Nếu không chắc an toàn, không push; hỏi PO.
- Chỉ dùng connector/Bridge có quyền hẹp; không cấp GitHub write trực tiếp mặc định cho mọi Web participant. Không ghi main, force-push, auto-merge, release hoặc deploy.
- Nếu thiếu quyền/công cụ, tạo handoff chưa đồng bộ và nói rõ; không tuyên bố đã lưu. Sau PR ghi URL, branch, base SHA và trạng thái; sau merge cập nhật liên kết commit.

## 10. Monorepo và các thiết kế chuyên biệt

- Agent chỉ ghi trong project/branch được giao; sửa policy chung hoặc project khác cần scope rõ.
- Tầng 4 chỉ chuẩn bị nền tảng; Tầng 5 mới thực thi SDLC/sản phẩm.
- **YandexGPT Independent API Review** là thiết kế riêng theo MEM-009, chưa triển khai; không đồng nhất với Web peer. Xem [YANDEXGPT_ADVISOR_DESIGN.md](providers/YANDEXGPT_ADVISOR_DESIGN.md).
- Engineering Learning Output gồm giả thuyết, phương án/trade-off, cách kiểm chứng, evidence và bài học; mức ghi chép tương xứng giá trị task.

## 10. Nguyên tắc công nghệ

Áp dụng **Adopt → Adapt → Build → Own**: kiểm tra công cụ/SDK/framework sẵn có trước; ưu tiên cấu hình hoặc adapter mỏng; chỉ tự xây khi có gap và chi phí/lợi ích được chứng minh. Giữ dữ liệu, task state, policy và interface có thể thay thế.

Tài liệu liên quan: [Handoff](handoff/README.md) · [File Map](../../reference/file-map.md) · [Factory State](../factory-state.md) · [AI Context](../../../AI_CONTEXT.md).