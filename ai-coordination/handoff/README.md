# Quy trình Brief, Handoff và tiếp tục công việc

**Phiên bản:** 2.0  
**Trạng thái:** Quy trình tham chiếu dùng chung; Level 0–1 đã được chọn; Orchestrator riêng chưa triển khai.

Tài liệu này thay thế cách hiểu cũ rằng mọi công việc đều phải đi qua ba giai đoạn cố định ChatGPT → Google AI Studio → PowerShell Orchestrator. Builder chỉ là lựa chọn; task có thể đi thẳng từ brief đã duyệt sang coding/research agent phù hợp.

## 1. Mục đích

Chuẩn hóa cách chuyển một mục tiêu thành công việc có thể thực hiện, kiểm chứng và tiếp tục bởi công cụ hoặc agent khác mà không phụ thuộc vào transcript chat. Ở Level 0, GitHub Issues/Projects/PR là nơi ghi task và handoff; PoC Tầng 3 dùng IntelliJ IDEA + Cline/Roo Code với Gemini Free, Copilot là fallback. JetBrains Air không còn là baseline bắt buộc. Quy trình vẫn do con người điều phối và mọi local action vẫn phải qua MEM-007/Gateway.

Mỗi task có ý nghĩa cần làm rõ:
- Mục tiêu, phạm vi và phần nằm ngoài phạm vi.
- Acceptance criteria và dependency.
- Repository, branch/worktree và commit nền.
- File được phép thay đổi, quyền được cấp và điều kiện phải dừng.
- Kế hoạch test, bằng chứng và Learning Output mong đợi.
- Trạng thái, artifact, lỗi và bước tiếp theo.

## 2. Luồng tham chiếu

1. **Intake:** Product Owner nêu vấn đề, ý tưởng, lỗi hoặc mục tiêu.
2. **Advisory:** Advisor 01 phân tích. AI Advisor 02 dạng Web peer là lựa chọn đang nghiên cứu, cần shared Project Context + Live Discussion + Work State và hoạt động song song. Gemini Web là ứng viên ưu tiên thử, chưa được chọn. YandexGPT theo MEM-009 là luồng Independent API Review riêng: blind review trước, debate/counter-review sau. Không bắt buộc gọi reviewer cho mọi task.
3. **Approval:** Product Owner chọn hướng, duyệt phạm vi, kiến trúc quan trọng và tiêu chí nghiệm thu.
4. **Preparation:** tạo Product/Experiment Brief, Research Brief hoặc Task Spec. Builder như Google AI Studio Build chỉ được dùng khi thật sự hữu ích.
5. **Execution:** giao coding/research/test task cho agent/runtime phù hợp. Task độc lập có thể chạy song song trên worktree riêng; một workspace/branch chỉ có một writer.
6. **Verification:** reviewer/tester kiểm tra đúng diff, commit, lệnh, log và bằng chứng. Phân biệt PASS, FAIL, NOT_RUN, PREVIEW_ONLY và UNVERIFIED.
7. **Handoff and continuity:** cập nhật task state, artifact, side effect, lỗi và bước tiếp theo để agent khác có thể tiếp nhận sau khi đối chiếu trạng thái thực tế.
8. **Review and integration:** tạo PR; Product Owner quyết định merge/release/deploy.

Trong Level 0–1, các bước được thực hiện thủ công hoặc bằng cấu hình GitHub đã được kiểm chứng; chưa có Orchestrator riêng. Không được mô tả workflow như đã tự động hóa.

## 3. Builder tùy chọn

Google AI Studio Build có thể tạo scaffold/prototype khi:
- Brief đã được duyệt.
- Công cụ phù hợp với stack và loại sản phẩm.
- Việc scaffold tiết kiệm thời gian hơn giao trực tiếp cho coding agent.

Có thể bỏ qua builder đối với nghiên cứu nhỏ, backend/CLI, bug fix hoặc task có thể giao thẳng cho coding agent. Template `AI_STUDIO_BUILD_PROMPT.md` và các mẫu handoff chuyên biệt vẫn có thể dùng khi chọn AI Studio; chúng không áp dụng bắt buộc cho mọi task.

Khi dùng builder:
- Xác minh repository/branch đích trước khi sync.
- Không ghi trực tiếp vào `main` chuẩn.
- Không âm thầm thay đổi stack, kiến trúc hoặc phạm vi đã duyệt.
- Ghi đúng những gì đã chạy; preview không phải runtime test.
- Rà soát secret, dữ liệu riêng tư, manifest và commit SHA trước khi tiếp nhận.

## 4. Hợp đồng Task/Handoff

Mỗi handoff nên có các trường:

| Trường | Ý nghĩa |
|---|---|
| `task_id`, `project_id` | Định danh công việc và project |
| `goal`, `scope`, `out_of_scope` | Mục tiêu và ranh giới |
| `acceptance_criteria` | Điều kiện hoàn thành |
| `dependencies` | Task hoặc quyết định cần trước |
| `repository`, `branch`, `worktree`, `base_sha` | Nguồn và vùng làm việc |
| `allowed_paths`, `permissions` | File và quyền được cấp |
| `provider`, `runtime`, `attempt` | Công cụ/agent và lần chạy |
| `step_status`, `errors`, `side_effects` | Tiến độ, lỗi và tác động đã xảy ra |
| `artifacts`, `test_evidence` | Kết quả và bằng chứng |
| `checkpoint`, `next_action` | Điểm tiếp tục và bước kế tiếp |
| `learning_output` | Kiến thức, trade-off và bài học |

Không coi transcript hoặc lời tóm tắt của agent là nguồn trạng thái duy nhất.

## 5. Task Continuity và takeover

Trước khi worker mới tiếp tục:
1. Đọc task spec, quyết định đã duyệt và checkpoint.
2. Kiểm tra repository, branch, base/head SHA và `git status`.
3. Kiểm tra filesystem, tiến trình còn chạy và các side effect có thể đã xảy ra.
4. Xem lại test evidence và artifact thực tế.
5. Xác nhận worker cũ không còn khả năng ghi trước khi cấp writer mới.
6. Đối soát trạng thái không rõ ràng; không retry mù quáng.

Khi nhiều worker hoạt động, cần cơ chế lease/lock/fencing phù hợp. Retry phải idempotent khi có thể. Không hứa exactly-once cho thao tác file/API tùy ý.

## 6. Trạng thái công việc tham chiếu

```text
DRAFT
  -> READY_FOR_APPROVAL
  -> APPROVED
  -> READY_FOR_EXECUTION
  -> IN_PROGRESS
  -> VERIFYING
  -> REVIEW
  -> WAITING_FOR_PRODUCT_OWNER
  -> ACCEPTED
```

Có thể chuyển sang `BLOCKED`, `PAUSED`, `CANCELLED` hoặc `FAILED` khi có lý do. Trạng thái phải phản ánh bằng chứng thực tế; không tự suy diễn task hoàn thành từ lời báo cáo AI.

## 7. Bằng chứng và Learning Output

Báo cáo tối thiểu:
- Commit SHA được kiểm tra.
- Môi trường/runtime/toolchain.
- Lệnh hoặc thao tác thực tế đã chạy.
- PASS / FAIL / NOT_RUN / PREVIEW_ONLY / UNVERIFIED.
- Diff, log hoặc artifact liên quan đã loại bỏ bí mật.
- Finding chưa giải quyết và bước tiếp theo.
- Bài học, trade-off và cách xác minh với task có ý nghĩa.

Không tuyên bố build/test thành công nếu chỉ đọc code, xem preview hoặc nhận báo cáo từ agent khác.

## 8. Bảo mật và phê duyệt

- Không commit API key, token, Telegram credential/session, dữ liệu người dùng hoặc backup thật.
- Không tắt Defender, Firewall, antivirus hoặc làm yếu bảo vệ Windows.
- Không cấp quyền ngoài phạm vi task; không thực thi lệnh phá hủy khi chưa được duyệt.
- Ưu tiên suy luận từ xa; không tải/chạy local model theo mặc định.
- Không tự merge, release, deploy hoặc thực hiện thao tác Telegram thật.
- Mọi thay đổi vào `main` qua PR và Product Owner phê duyệt.

## 9. Ranh giới Factory monorepo

- Mọi handoff phải nêu Project ID.
- Tài liệu và quy tắc Factory dùng chung ở root / `ai-coordination/`.
- Mã nguồn, build file, test, ADR, task board và trạng thái riêng của project nằm dưới `projects/<project-id>/`.
- Intake/staging của builder không phải nguồn dữ liệu chuẩn cuối cùng.
- Khi tiếp nhận, xác minh repository nguồn, branch, SHA, manifest, secret, kiến trúc và xung đột trước khi nhập thay đổi vào branch mới.

## 10. Tài liệu liên quan

- `AI_WORKFLOW.md` — vai trò, Git, QA, bảo mật và phối hợp.
- `../../FILE_MAP.md` — mục đích, chức năng và nguồn chuẩn của các file Markdown trong repository.
- `handoff/templates/PRODUCT_BRIEF_TEMPLATE.md` — brief cho sản phẩm/thử nghiệm.
- `handoff/templates/ORCHESTRATOR_INTAKE_TEMPLATE.md` — mẫu intake tham chiếu cho lớp điều phối tương lai.
- `handoff/templates/AI_STUDIO_BUILD_PROMPT.md` — chỉ dùng khi chọn Google AI Studio Build.
- `providers/YANDEXGPT_ADVISOR_DESIGN.md` — thiết kế Advisor 02.
