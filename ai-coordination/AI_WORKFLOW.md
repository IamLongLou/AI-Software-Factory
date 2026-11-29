# AI Workflow — Quy trình phối hợp

## 1. Nguồn dữ liệu chuẩn

Repository `IamLongLou/AI-Software-Factory` là monorepo chuẩn của toàn Factory. Quy tắc và tài liệu dùng chung nằm ở root và ai-coordination/; mỗi sản phẩm có ranh giới riêng tại projects/<project-id>/.

Nếu Google AI Studio cần một intake repository riêng để tránh ghi vào `main`, repository đó chỉ là **khu vực tiếp nhận**. Orchestrator phải xác minh và nhập thay đổi vào repository chuẩn qua branch/PR; không xem staging repository là nguồn chuẩn cuối cùng.

Mỗi lần bàn giao phải xác định:
- Repository, branch và commit SHA.
- Handoff ID và Task ID liên quan.
- Nhiệm vụ, phạm vi file và những điều ngoài phạm vi.
- Kết quả mong đợi và tiêu chí nghiệm thu.
- Lệnh kiểm thử đã chạy cùng kết quả thực tế.
- Vấn đề còn thiếu, rủi ro và quyết định cần Product Owner.

Mỗi task phải xác định project_id và giới hạn đường dẫn trong projects/<project-id>/, trừ khi Product Owner giao rõ nhiệm vụ Factory-wide. Quy trình ba giai đoạn và các mẫu bàn giao nằm tại ai-coordination/handoff/README.md.

## 2. Vai trò và quyền mặc định

| Vai trò | Công cụ | Quyền mặc định | Trách nhiệm |
|---|---|---|---|
| Product Owner / Tổng chỉ huy | Người dùng | Phê duyệt | Ra mục tiêu, duyệt phạm vi, quyết định sản phẩm, duyệt merge/deploy |
| Product Advisor | ChatGPT Web | Tư vấn, tạo brief | Phân tích, thiết kế, kiến trúc, tạo Product Brief và prompt cho AI Studio |
| Initial Builder | Google AI Studio Build | Ghi vào intake destination đã cô lập | Tạo nền tảng ban đầu, prototype, báo cáo và handoff package |
| Orchestrator | PowerShell trên máy người dùng | Điều phối trong phạm vi cấu hình | Đọc GitHub, xác minh handoff, lập kế hoạch, chọn model, quản lý worktree/branch, log và PR |
| AI Planner | Provider/model được cấu hình | Đề xuất kế hoạch có cấu trúc | Chia mục tiêu thành task; không có quyền tự merge hoặc đổi product scope |
| Coding Agents | OpenCode và/hoặc CLI/API provider | Chỉ ghi trong worktree/branch được giao | Đọc, sửa, tạo code và chạy kiểm thử theo phạm vi task |
| Independent QA | Codex 08 hoặc model reviewer được chọn | Mặc định chỉ đọc | Review diff, phát hiện lỗi, ghi finding và yêu cầu bằng chứng |
| Senior Architecture Review | Codex 01 hoặc chuyên gia được chọn | Mặc định chỉ đọc | Tham vấn cho quyết định kiến trúc hoặc vấn đề khó; không gọi cho tác vụ thường ngày |
| API/Research Assistants | Gemini API, Gehihi 01, Cohere và provider khác | Theo từng task | Nghiên cứu, phản biện, tìm kiếm, phân loại hoặc xử lý nội dung phụ trợ |

Các vai trò là chính sách điều phối, không phải quyền kỹ thuật tự động do GitHub cấp. Orchestrator phải thực thi giới hạn quyền bằng worktree, branch, sandbox và allowlist cấu hình.

## 3. Vòng đời từ định hướng đến hoàn thành

1. **Define:** Product Owner trao đổi với ChatGPT Web. ChatGPT tạo Product Brief và một prompt hoàn chỉnh để dán vào Google AI Studio. Brief chỉ ở trạng thái được duyệt khi Product Owner xác nhận rõ.
2. **Bootstrap:** Google AI Studio tạo cấu trúc nền tảng theo brief, tạo `AI_STUDIO_HANDOFF.md` và `manifest.json`, rồi đồng bộ vào intake destination cô lập.
3. **Intake:** Product Owner mở Orchestrator và nêu mục tiêu tiếp theo. Orchestrator lấy đúng commit, xác minh gói bàn giao, kiểm tra secret, kiến trúc và xung đột file; mọi source/project artifact được nhập vào projects/<project-id>/, không nhập ở root Factory.
4. **Plan:** AI Planner chia mục tiêu thành task có ID, phạm vi file, acceptance criteria, phụ thuộc và kế hoạch test. Orchestrator áp dụng giới hạn chi phí/quota và chọn model phù hợp.
5. **Assign:** Orchestrator cấp worktree/branch riêng cho coding agent. Mặc định chỉ một coding agent chạy tại một thời điểm để hạn chế tài nguyên máy.
6. **Implement:** Agent đọc context, thực hiện đúng phạm vi, cập nhật tài liệu và báo cáo commit/test thực tế.
7. **Review:** Reviewer độc lập kiểm tra đúng diff/commit. Dùng Codex cho phần khó hoặc quan trọng, không tiêu quota Codex cho công việc lặp lại.
8. **Fix & Verify:** Agent xử lý finding; chạy lại test và ghi bằng chứng. Finding chưa giải quyết phải được giữ ở trạng thái mở.
9. **Report:** Orchestrator cập nhật task board, handoff receipt, trạng thái hiện tại, log đã lọc bí mật và PR.
10. **Approve & integrate:** Product Owner duyệt PR và quyết định merge vào `main`. Không auto-merge.

## 4. Quy tắc Git và cô lập AI Studio

- `main` là nhánh ổn định; không dùng để thử nghiệm trực tiếp.
- Đề xuất branch: `feat/<task-id>-<short-name>`, `fix/<task-id>-<short-name>`, `docs/<short-name>`, `handoff/<handoff-id>`.
- AI Studio chỉ được ghi vào intake branch riêng khi giao diện xác nhận đúng branch. Nếu không thể xác nhận branch đích, dùng private staging/intake repository; không kết nối AI Studio vào canonical `main`.
- Orchestrator phải lưu chính xác source repo/branch/SHA và canonical base SHA trước khi nhập.
- Mọi thay đổi được nhập vào branch/worktree mới. Không ghi đè file trùng nếu chưa so sánh và có quyết định rõ.
- Ưu tiên Pull Request để review trước khi merge.
- Không force-push, không reset lịch sử dùng chung, không xóa branch của người khác.
- Trước khi sửa phải fetch/pull và kiểm tra commit nền.
- Chỉ một writer được sửa một branch tại một thời điểm.
- Không merge khi còn finding Critical/High chưa xử lý hoặc chưa được Product Owner chấp nhận bằng văn bản.

## 5. Quy tắc review

Mỗi finding phải có:
- Mức độ: Critical / High / Medium / Low / Info.
- File và vị trí/đoạn liên quan.
- Điều kiện tái hiện hoặc lập luận.
- Hậu quả.
- Đề xuất sửa.
- Test xác nhận.

Phân biệt rõ:
- **Confirmed:** đã tái hiện hoặc có test/bằng chứng.
- **Likely:** có lập luận kỹ thuật mạnh nhưng chưa tái hiện.
- **Needs verification:** cần môi trường, tài khoản hoặc dữ liệu thử nghiệm.

Reviewer phải đọc code/diff thực tế, không suy đoán chỉ từ tên file hoặc tài liệu.

## 6. Quy tắc kiểm thử

Mỗi báo cáo phải ghi:
- Commit SHA được kiểm thử.
- Hệ điều hành và phiên bản runtime/toolchain.
- Lệnh hoặc thao tác đã chạy.
- `PASS` / `FAIL` / `NOT_RUN` / `PREVIEW_ONLY` / `UNVERIFIED`.
- Output hoặc đường dẫn log đã loại bỏ bí mật.

Không dùng các câu “đã chạy thành công”, “đã hoạt động” nếu chỉ mới đọc code hoặc xem preview. Không gộp preview với runtime test.

## 7. Bảo mật và giới hạn tài nguyên

- Không commit token, API Hash, Telegram session, credential, private key, dữ liệu người dùng hoặc file DB thực.
- Dùng dữ liệu giả lập trong test.
- Kiểm tra `git status`, staged diff và secret scan trước push.
- Nếu phát hiện credential đã lộ, dừng push, thu hồi/rotate credential và làm sạch lịch sử theo kế hoạch được Product Owner duyệt.
- Không tắt antivirus, không tạo exclusion để né bảo vệ hệ thống.
- Không thực hiện upload/download Telegram thật nếu chưa được Product Owner duyệt rõ.
- Không tải hoặc chạy local model mặc định. Ưu tiên inference qua API trên hạ tầng provider.
- Mặc định một coding agent tại một thời điểm; không chạy nhiều build/test nặng cùng lúc nếu chưa được cho phép.
- Không ghi API key vào log. Ghi provider/model, task và usage/cost metadata nếu provider cung cấp.

## 8. Giới hạn tự động hóa

- ChatGPT Web và Google AI Studio Web không tự chia sẻ lịch sử hội thoại. Người dùng chuyển giao giữa hai giao diện bằng Product Brief/prompt và GitHub handoff package.
- GitHub sync chỉ đồng bộ file/commit; nó không tự động chuyển lịch sử chat hoặc ý định chưa được ghi thành tài liệu.
- PowerShell Orchestrator có thể tự gọi các provider API và CLI đã cấu hình, nhưng chỉ trong phạm vi quyền, quota, chi phí và sandbox được cho phép.
- Không tuyên bố một chatbot đã gọi hoặc giao việc cho chatbot khác nếu chưa có integration thực tế.
- Khi API lỗi, hết quota hoặc model không phù hợp, Orchestrator dùng fallback đã cấu hình; nếu không có fallback an toàn thì báo Product Owner.

## 9. Mẫu giao việc

“Đọc root AI_CONTEXT.md, PROJECTS.md, FACTORY_STATE.md, ai-coordination/AI_WORKFLOW.md; sau đó đọc projects/<project-id>/AI_CONTEXT.md, PROJECT_STATE.md và Product Brief/handoff liên quan. Làm TASK-XXX cho project <project-id> trong projects/<project-id>/ trên branch/worktree được cấp, dựa trên commit <sha>. Chỉ sửa các file trong phạm vi. Không thay đổi quyết định kiến trúc đã duyệt. Khi xong, ghi file thay đổi, lệnh test và kết quả thực tế; dừng chờ review, không tự merge vào main.”

## 10. Bộ nhớ liên tục và phân tách phạm vi

- `ai-coordination/memory/` là **AI Team Memory**: chỉ lưu bối cảnh vận hành đã duyệt, quyết định chính thức, công việc, kết quả code/test, handoff và trạng thái cần các AI thực thi.
- **ChatGPT Web Memory** là một repository Private riêng: chỉ lưu thảo luận dài hạn với ChatGPT Web, ý tưởng, phương án, bối cảnh, câu hỏi mở và checkpoint hội thoại. Repository này không được cấp cho Orchestrator, AI Studio hoặc coding agents.
- Chỉ chuyển các yêu cầu/decision đã được Product Owner chấp thuận, sau khi loại bỏ bí mật và dữ liệu riêng tư, từ ChatGPT Web Memory sang AI Team Memory qua bridge contract.
- Không đồng bộ toàn bộ transcript chat vào repository đội AI.
- Tạo checkpoint sau quyết định quan trọng, milestone, thay đổi trạng thái, blocker được xử lý và khi người dùng yêu cầu tổng kết phiên.
- Orchestrator khi khởi động phải đọc `ai-coordination/memory/SESSION_STATE.md`, `APPROVED_DECISIONS.md`, `BRIDGE_CONTRACT.md`, sau đó đối chiếu với trạng thái code/task hiện tại.
- Không tuyên bố có thể phát hiện thời điểm đóng tab hoặc đồng bộ nền từ ChatGPT Web. Nếu không có kết nối GitHub cho repository ChatGPT Web Memory, phải báo rõ và cung cấp bước thủ công thay thế.

Xem `ai-coordination/memory/README.md` để biết cấu trúc và quy trình phục hồi.


## 11. Monorepo project boundary

- Shared Factory governance, reusable handoff templates and AI Team Memory stay at repository root / ai-coordination/.
- Every product or experiment is contained in projects/<project-id>/.
- Project-specific manifests, build files, source, tests, architecture, ADRs, reports, task board and state must not be placed at Factory root.
- A project Agent's default write scope is only its assigned project folder plus its assigned branch/worktree. Changes to shared policy or another project need explicit scope.
- AI Studio Build may not understand a nested project directory as its working root. Use a separate private intake repository or isolated handoff branch; the Orchestrator must validate and map accepted files into the correct project directory.
