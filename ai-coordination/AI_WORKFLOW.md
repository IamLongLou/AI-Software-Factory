# Quy trình phối hợp AI

## 1. Nguồn dữ liệu chuẩn

Repository `IamLongLou/AI-Software-Factory` là monorepo chuẩn của toàn Factory và đang ở chế độ Public. Quy tắc, tài liệu dùng chung nằm ở root và `ai-coordination/`; mỗi sản phẩm có ranh giới riêng tại `projects/<project-id>/`.

Repository này là hồ sơ công khai về kỹ thuật và vận hành. Chỉ đưa vào đây tài liệu, trạng thái, kết quả và artifact đã được Product Owner chấp thuận. Mọi nội dung được commit phải được xem là thông tin công khai.

Nếu Google AI Studio cần một intake repository riêng để tránh ghi vào `main`, repository đó chỉ là **khu vực tiếp nhận**. Orchestrator phải xác minh và nhập thay đổi vào repository chuẩn qua branch/PR; không xem staging repository là nguồn chuẩn cuối cùng.

Mỗi lần bàn giao phải xác định:
- Repository, branch và commit SHA.
- Handoff ID và Task ID liên quan.
- Nhiệm vụ, phạm vi file và những điều ngoài phạm vi.
- Kết quả mong đợi và tiêu chí nghiệm thu.
- Lệnh kiểm thử đã chạy cùng kết quả thực tế.
- Vấn đề còn thiếu, rủi ro và quyết định cần Product Owner.

Mỗi task phải xác định `project_id` và giới hạn đường dẫn trong `projects/<project-id>/`, trừ khi Product Owner giao rõ nhiệm vụ Factory-wide. Quy trình ba giai đoạn và các mẫu bàn giao nằm tại `ai-coordination/handoff/README.md`.

## 2. Vai trò và quyền mặc định

| Vai trò | Công cụ | Quyền mặc định | Trách nhiệm |
|---|---|---|---|
| Product Owner / Tổng chỉ huy | Người dùng | Phê duyệt | Ra mục tiêu, duyệt phạm vi, quyết định sản phẩm, duyệt merge/deploy |
| Cố vấn chính / Advisor 01 | ChatGPT Web hoặc runtime được duyệt | Tư vấn, tạo brief | Phân tích, kiến trúc, giải thích kỹ thuật và chuẩn bị Product/Experiment Brief |
| Cố vấn độc lập / Advisor 02 | YandexGPT theo thiết kế đã duyệt | Chỉ đọc đầu vào; xuất báo cáo | Đánh giá độc lập, tìm giả định yếu/rủi ro, sau đó tranh biện khi cần |
| Builder tùy chọn | Google AI Studio Build hoặc công cụ phù hợp | Ghi vào intake destination đã cô lập | Tạo scaffold/prototype khi hữu ích; không bắt buộc mọi task |
| Orchestrator / Control Plane | Chưa lựa chọn; đánh giá framework và công cụ có sẵn | Điều phối trong phạm vi đã cấu hình | Quản lý task, phân công runtime/provider, workspace, checkpoint, handoff và báo cáo |
| AI Planner | Provider/model được cấu hình | Đề xuất kế hoạch có cấu trúc | Chia mục tiêu thành task; không có quyền tự merge hoặc đổi product scope |
| Coding Agents | Coding runtime/CLI/API đã được duyệt | Chỉ ghi trong worktree/branch được giao | Đọc, sửa, tạo code và chạy kiểm thử theo phạm vi task |
| Independent QA | Model reviewer được lựa chọn | Mặc định chỉ đọc | Review diff, phát hiện lỗi, ghi finding và yêu cầu bằng chứng |
| Senior Architecture Review | Model/chuyên gia được lựa chọn | Mặc định chỉ đọc | Tham vấn cho quyết định kiến trúc hoặc vấn đề khó |
| Trợ lý nghiên cứu/API | Gemini API và provider khác sau khi kiểm chứng | Theo từng task | Nghiên cứu, phản biện, tìm kiếm, phân loại hoặc xử lý nội dung phụ trợ |

Các vai trò là chính sách điều phối, không phải quyền kỹ thuật tự động do GitHub cấp. Orchestrator phải thực thi giới hạn quyền bằng worktree, branch, sandbox và allowlist cấu hình.

### Công cụ và AI đã dùng / trạng thái tích hợp

- ChatGPT Web đã được sử dụng làm cố vấn chính.
- Google AI Studio Build đã được sử dụng cho việc dựng scaffold/prototype ban đầu.
- Codex CLI đã được dùng làm công cụ hỗ trợ coding/review; không công khai mã profile hoặc thông tin tài khoản.
- Gemini API gọi REST trực tiếp đã được kiểm thử; một lần kiểm tra ghi nhận model `gemini-3.6-flash`.
- YandexGPT đã được chấp thuận về vai trò và kiến trúc cố vấn số 2; chưa có API/account/workflow nào được xác minh hoặc triển khai.
- PowerShell Orchestrator và Execution Gateway vẫn là thành phần đang thiết kế, chưa triển khai.
- DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter và Ollama Cloud vẫn là ứng viên nghiên cứu cho đến khi được kết nối và kiểm chứng.

Không nhầm provider/model với một AI Agent hoàn chỉnh. API model có thể cần coding-agent runtime riêng để đọc/ghi tệp, chạy terminal và kiểm thử.

## 3. Vòng đời từ định hướng đến hoàn thành

1. **Xác định:** Product Owner nêu mục tiêu. ChatGPT Web hỗ trợ phân tích và chuẩn bị Product Brief. Brief chỉ ở trạng thái đã duyệt khi Product Owner xác nhận rõ.
2. **Dựng nền tảng (khi hữu ích):** Google AI Studio Build hoặc builder phù hợp có thể tạo scaffold/prototype theo brief đã duyệt. Có thể bỏ qua bước này với nghiên cứu nhỏ, backend/CLI hoặc task mà coding agent thực hiện trực tiếp nhanh hơn.
3. **Tiếp nhận:** Product Owner mở Orchestrator và nêu mục tiêu tiếp theo. Orchestrator lấy đúng commit, xác minh gói bàn giao, kiểm tra secret, kiến trúc và xung đột file; mọi source/project artifact được nhập vào `projects/<project-id>/`, không nhập ở root Factory.
4. **Lập kế hoạch:** AI Planner chia mục tiêu thành task có ID, phạm vi file, acceptance criteria, phụ thuộc và kế hoạch test. Orchestrator áp dụng giới hạn chi phí/quota và chọn model phù hợp.
5. **Phân công:** Orchestrator cấp worktree/branch riêng cho task độc lập. Có thể chạy nhiều agent song song khi dependency và quyền sở hữu file rõ; mỗi workspace/branch chỉ có một writer.
6. **Triển khai:** Agent đọc context, thực hiện đúng phạm vi, cập nhật tài liệu và báo cáo commit/test thực tế.
7. **Đánh giá:** Reviewer độc lập kiểm tra đúng diff/commit. YandexGPT có thể thực hiện vòng review độc lập trước khi được cung cấp quan điểm ChatGPT; sau đó có thể tranh biện theo thiết kế YandexGPT Advisor. Dành quota trả phí khan hiếm cho phần khó hoặc quan trọng, không dùng cho tác vụ lặp lại không cần thiết.
8. **Sửa và xác minh:** Agent xử lý finding; chạy lại test và ghi bằng chứng. Finding chưa giải quyết phải được giữ ở trạng thái mở.
9. **Báo cáo:** Orchestrator cập nhật task board, handoff receipt, trạng thái hiện tại, log đã lọc bí mật và PR.
10. **Duyệt và tích hợp:** Product Owner duyệt PR và quyết định merge vào `main`. Không auto-merge.

## 4. Quy tắc Git và cô lập AI Studio

- `main` là nhánh ổn định; không dùng để thử nghiệm trực tiếp.
- Branch có thể dùng quy ước: `feat/<task-id>-<short-name>`, `fix/<task-id>-<short-name>`, `docs/<short-name>`, `handoff/<handoff-id>`.
- AI Studio chỉ được ghi vào intake branch riêng khi giao diện xác nhận đúng branch. Nếu không thể xác nhận branch đích, dùng kho tiếp nhận tách biệt; không kết nối AI Studio vào canonical `main`.
- Orchestrator phải lưu source repository/branch/SHA và canonical base SHA trước khi nhập.
- Mọi thay đổi được nhập vào branch/worktree mới. Không ghi đè file trùng nếu chưa so sánh và có quyết định rõ.
- Ưu tiên Pull Request để review trước khi merge.
- Không force-push, không reset lịch sử dùng chung, không xóa branch của người khác.
- Trước khi sửa phải fetch/pull và kiểm tra commit nền.
- Chỉ một writer được sửa một branch tại một thời điểm.
- Không merge khi còn finding Critical/High chưa xử lý hoặc chưa được Product Owner chấp nhận bằng văn bản.

## 5. Quy tắc đánh giá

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
- Mỗi workspace/branch chỉ có một writer. Có thể chạy nhiều agent ở worktree riêng khi task không xung đột và concurrency/build-test load đã được giới hạn.
- Không ghi API key vào log. Ghi provider/model, task và usage/cost metadata nếu provider cung cấp.

## 8. Giới hạn tự động hóa

- Việc chuyển giao giữa các công cụ AI phải dựa trên brief, task specification và artifact có phiên bản rõ ràng.
- GitHub sync chỉ đồng bộ file/commit; nó không tự động chuyển ý định hoặc quyết định chưa được ghi thành tài liệu.
- PowerShell Orchestrator có thể tự gọi provider API và CLI đã cấu hình, nhưng chỉ trong phạm vi quyền, quota, chi phí và sandbox được cho phép.
- Không tuyên bố chatbot đã gọi hoặc giao việc cho chatbot khác nếu chưa có integration thực tế.
- Khi API lỗi, hết quota hoặc model không phù hợp, Orchestrator dùng fallback đã cấu hình; nếu không có fallback an toàn thì báo Product Owner.

## 9. Thành phần bắt buộc của phiếu giao việc

Mỗi task cần có một phiếu giao việc với các trường sau:

- Project ID và Task ID.
- Mục tiêu, kết quả cần bàn giao và tiêu chí chấp nhận.
- Repository, branch/worktree và commit nền.
- Phạm vi tệp được phép sửa và phần nằm ngoài phạm vi.
- Tài liệu bối cảnh và quyết định kiến trúc đã duyệt cần tuân theo.
- Kế hoạch kiểm thử và bằng chứng phải nộp.
- Quyền được cấp, giới hạn tài nguyên và điều kiện phải dừng.
- Người đánh giá và cổng phê duyệt tiếp theo.

## 10. Cập nhật và phục hồi trạng thái vận hành

- `ai-coordination/memory/` lưu trạng thái vận hành toàn Factory, quyết định đã duyệt, kết quả đã xác minh và các cập nhật có ý nghĩa.
- `projects/<project-id>/PROJECT_STATE.md` là trạng thái chuẩn của từng project.
- Task board của project nằm trong `projects/<project-id>/ai-coordination/`.
- Tạo checkpoint sau quyết định quan trọng, milestone, thay đổi trạng thái, blocker được xử lý và khi Product Owner yêu cầu tổng kết.
- Khi bắt đầu task mới, đối chiếu trạng thái, task board, branch và commit hiện tại trước khi tiếp tục.

## 11. Ranh giới project trong Monorepo

- Quy định Factory, quy trình dùng chung, mẫu handoff và bộ nhớ AI Team nằm ở root / `ai-coordination/`.
- Mỗi sản phẩm hoặc thử nghiệm nằm trong `projects/<project-id>/`.
- Manifest, build file, source, test, kiến trúc, ADR, báo cáo, task board và trạng thái riêng của project không được đặt tại root Factory.
- Quyền ghi mặc định của Agent chỉ giới hạn trong thư mục project và branch/worktree được giao. Thay đổi policy chung hoặc project khác cần cấp phạm vi rõ ràng.
- Google AI Studio Build có thể không hiểu thư mục project lồng nhau là working root. Dùng intake repository riêng hoặc branch bàn giao cô lập; Orchestrator xác minh rồi ánh xạ tệp vào đúng thư mục project.


## 12. Thiết kế YandexGPT Advisor

YandexGPT được chấp thuận làm Cố vấn AI số 2 với hai lượt: đánh giá độc lập trước (không xem quan điểm ChatGPT), sau đó tranh biện dựa trên quan điểm ChatGPT và báo cáo ban đầu. Kích hoạt thủ công và tự động qua GitHub được định hướng; chưa có workflow, secret, API key hoặc tài khoản nào được triển khai/xác minh.

Giai đoạn đầu:
- GitHub Actions gọi Yandex Cloud AI Studio cho independent review khi được kích hoạt thủ công hoặc theo sự kiện Pull Request đã cấu hình.
- Báo cáo và Debate Packet được gắn với PR/head SHA.
- ChatGPT Web đọc packet và đưa ra quan điểm qua GitHub; người dùng kích hoạt Yandex counter-review.
- Chỉ tự động hóa cả hai chiều khi có OpenAI API/runtime riêng được duyệt.

YandexGPT chỉ đọc context được cấp và xuất báo cáo. Không sửa source, không tạo commit, không merge, không deploy. Quyền GitHub, secrets, quota, context filtering, prompt-injection protection và giới hạn chi phí phải theo tài liệu [YANDEXGPT_ADVISOR_DESIGN.md](providers/YANDEXGPT_ADVISOR_DESIGN.md).


## 13. Free-first: ba phương thức truy cập AI

Phân biệt Chat AI Web (người dùng tương tác, không mặc định có API), coding CLI/agent đăng nhập tài khoản hoặc subscription (chỉ dùng phương thức chính thức; quota theo gói), và Provider API (endpoint, credential, usage, quota, billing riêng). Không coi quota giữa các phương thức là có thể chuyển đổi; không coi subscription web là API credit; không né giới hạn bằng cách xoay tài khoản.

## 14. Engineering Learning Loop

Với task có ý nghĩa, ngoài Product Output cần lưu Learning Output phù hợp: vấn đề/giả thuyết, kiến thức nền, phương án và trade-off, cách kiểm chứng, test/evidence, kết quả và bài học. Mức ghi chép tương xứng với giá trị task.

## 15. Task Continuity là tiêu chí kiến trúc ưu tiên

Worker tiếp quản phải đối chiếu task state với branch, commit, filesystem, process và test evidence trước khi sửa. Không tự retry side effect chưa rõ; không cấp writer mới khi tiến trình cũ còn khả năng ghi. Công nghệ Orchestrator/workflow engine chưa được lựa chọn.


## 16. Tận dụng trước, tự xây sau, hướng tới tự chủ

Trước khi đề xuất viết một thành phần mới, Agent/Planner phải kiểm tra tính năng đã có trong công cụ hiện dùng, framework và dự án mã nguồn mở được duy trì, SDK/API hoặc adapter phù hợp. Thứ tự ưu tiên là Adopt → Adapt → Build → Own.

- Ưu tiên dùng giải pháp có sẵn nếu đáp ứng yêu cầu chất lượng, bảo mật, quyền kiểm soát và Task Continuity.
- Ưu tiên cấu hình/adapter/plugin mỏng trước khi fork hoặc sửa sâu.
- Chỉ tự xây khi ghi rõ khoảng trống, phương án có sẵn đã khảo sát, lý do không phù hợp và chi phí bảo trì dự kiến.
- Lựa chọn nên giữ khả năng thay thế: interface rõ, dữ liệu và task state có thể export, tránh gắn chặt vào API/format độc quyền khi có lựa chọn hợp lý.
- Tự chủ dài hạn là khả năng hiểu, kiểm soát, thay thế và tự vận hành phần cốt lõi khi cần; không phải tự viết lại mọi thứ hoặc self-host bằng mọi giá.

Mục tiêu là dành thời gian cho sản phẩm và học hỏi, không tiêu hao thời gian xây lại những thành phần đã có. Xem [OPERATING_MODEL.md](../docs/factory/OPERATING_MODEL.md).
