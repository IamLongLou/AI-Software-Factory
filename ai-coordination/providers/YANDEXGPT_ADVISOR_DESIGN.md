# Thiết kế YandexGPT — Independent API Reviewer qua GitHub

**Trạng thái:** ĐÃ CHẤP THUẬN ĐỊNH HƯỚNG / CHƯA TRIỂN KHAI  
**Phạm vi:** AI Software Factory dùng chung và GitHub Pull Request  
**Vai trò:** Independent Advisor + Debate Partner  
**Kích hoạt:** Thủ công và tự động  
**Quyền quyết định cuối cùng:** Product Owner

## 1. Mục tiêu và ranh giới vai trò

**Phạm vi của tài liệu này:** thiết kế YandexGPT từ Yandex Cloud AI Studio như một **Independent API Reviewer / Debate Reviewer** tích hợp qua GitHub. YandexGPT không thay thế ChatGPT và không phải coding agent mặc định.

**Không đồng nhất với AI Advisor 02 dạng Web chat peer:** transcript ChatGPT mới hơn mô tả một vai trò hội thoại thứ hai có website riêng, dùng chung Project Context + Live Discussion + Work State, hoạt động độc lập/song song và có GitHub integration đủ sâu. Việc lựa chọn provider cho vai trò Web peer vẫn đang mở; Gemini Web là ứng viên ưu tiên thử thực tế nhưng chưa được chốt. Thiết kế Yandex API trong tài liệu này không tự động đáp ứng yêu cầu Web peer đó.

Nhiệm vụ của YandexGPT Independent API Reviewer:

1. Đánh giá độc lập yêu cầu, kiến trúc, tài liệu hoặc thay đổi mã nguồn.
2. Tìm lỗi, giả định chưa được chứng minh, rủi ro bảo mật, chi phí, phụ thuộc và phương án thay thế.
3. Đọc quan điểm của ChatGPT sau vòng đánh giá độc lập để phản biện, chỉ ra điểm đồng thuận/bất đồng và yêu cầu bằng chứng.
4. Trả kết quả có cấu trúc về GitHub để ChatGPT và Product Owner có thể tiếp tục xem xét.

Mục tiêu là tạo thêm góc nhìn độc lập, không phải tạo biểu quyết đa số. Hai AI có thể cùng sai; Product Owner giữ quyền quyết định cuối cùng.

## 2. Trạng thái và ranh giới phê duyệt

Đã được Product Owner chấp thuận:
- YandexGPT được chấp thuận cho vai trò Independent API Reviewer: blind review trước, sau đó debate/counter-review qua GitHub.
- Kết hợp đánh giá độc lập và tranh biện.
- Có chế độ kích hoạt thủ công và tự động.
- GitHub là điểm phối hợp và lưu dấu vết công việc.
- YandexGPT mặc định chỉ đọc nội dung được cấp và chỉ xuất báo cáo/review.

Chưa được triển khai hoặc chưa được xác minh:
- Tài khoản, billing, quota và model cụ thể trong Yandex Cloud.
- API key, folder ID, model URI và quyền IAM thực tế.
- GitHub Actions workflow, secrets và quyền token.
- Kết nối tự động từ GitHub đến ChatGPT Web.
- OpenAI API/runtime để tự động hóa vòng tranh biện hai chiều.
- Chi phí thực tế, chất lượng review và giới hạn context trên repository thật.

Tài liệu này chỉ phê duyệt hướng thiết kế. Không tạo tài khoản, API key, dịch vụ trả phí, GitHub secret hoặc workflow chạy thật khi chưa có bước triển khai được Product Owner yêu cầu.

## 3. Vai trò trong AI Software Factory

| Thành phần | Vai trò | Quyền mặc định |
|---|---|---|
| Product Owner | Chỉ huy, quyết định phạm vi và kết quả cuối | Phê duyệt |
| ChatGPT Web | Cố vấn chính; nghiên cứu, thiết kế, tổng hợp và tranh biện | Tư vấn; không tự động thực thi |
| YandexGPT | Independent API Reviewer; review và phản biện qua API/GitHub | Chỉ đọc đầu vào; xuất báo cáo |
| GitHub | Nguồn dữ liệu phiên bản hóa và điểm phối hợp | Lưu branch, PR, comment, artifact |
| GitHub Actions | Bộ kích hoạt và adapter gọi Yandex API | Quyền tối thiểu, không sửa source |
| Lớp orchestration (chỉ xem xét nếu Level 2–3 được chứng minh cần thiết) | Điều phối/provider adapter theo nhu cầu đã đo được | Chưa triển khai; không mặc định dùng PowerShell hoặc tự xây; phải tuân theo Execution Gateway |

YandexGPT là một model/provider được sử dụng cho vai trò cố vấn. Không đồng nhất model API với một agent có quyền truy cập terminal, filesystem hoặc Git.

## 4. Kiến trúc mục tiêu

Luồng chính:

1. Product Owner hoặc Pull Request tạo yêu cầu review trên GitHub.
2. GitHub Actions nhận trigger và xác minh repository, actor, PR và commit SHA.
3. Context Builder lấy diff cùng tài liệu liên quan theo allowlist; lọc secret và dữ liệu không được phép gửi.
4. YandexGPT thực hiện Independent Review mà không được xem ý kiến ChatGPT trước.
5. Kết quả được lưu thành Review Report và Debate Packet gắn với đúng PR/head SHA.
6. ChatGPT Web đọc Debate Packet, đưa ra đánh giá độc lập/quan điểm.
7. Người dùng chuyển quan điểm ChatGPT vào PR comment hoặc tài liệu review được chỉ định.
8. YandexGPT nhận quan điểm đó để thực hiện Debate / Counter-review.
9. GitHub lưu cả hai lượt review; Product Owner xem xét và quyết định.

Không cần chạy model cục bộ trên máy người dùng. GitHub Actions hoặc dịch vụ cloud phù hợp đảm nhiệm lời gọi API.

## 5. Hai chế độ đánh giá trong cùng một lần chạy

### 5.1. Vòng A — Đánh giá độc lập (blind first pass)

YandexGPT nhận:
- Mục tiêu và acceptance criteria của task/PR.
- Base SHA và head SHA.
- Diff của PR, giới hạn kích thước.
- Tài liệu kiến trúc/chính sách liên quan, được chọn theo allowlist.
- Yêu cầu review và schema đầu ra.

YandexGPT không nhận kết luận hoặc câu trả lời của ChatGPT trước khi hoàn thành vòng này, để giảm anchoring và tránh chỉ lặp lại ý kiến có sẵn.

Kết quả:
- Tóm tắt thay đổi.
- Finding theo mức độ Critical / High / Medium / Low / Info.
- Bằng chứng file/đoạn diff, điều kiện xảy ra, ảnh hưởng và đề xuất.
- Các giả định cần xác minh.
- Câu hỏi còn mở.
- Mức độ tin cậy và giới hạn của lần review.

### 5.2. Vòng B — Tranh biện (debate / counter-review)

Sau vòng A, cung cấp cho YandexGPT:
- Báo cáo độc lập của chính nó.
- Quan điểm hoặc đề xuất của ChatGPT.
- Những điểm cần đối chiếu và tiêu chí đánh giá chung.

YandexGPT phải:
- Phân biệt điểm đồng thuận, bất đồng và phần chưa đủ bằng chứng.
- Nêu lập luận và dẫn chiếu cụ thể; không tranh luận chỉ vì khác ý.
- Tìm điểm yếu trong cả ý kiến ChatGPT lẫn kết luận ban đầu của chính nó.
- Đề xuất phép thử hoặc bằng chứng có thể phân xử.
- Không tự sửa source, không tự đóng finding và không tự đưa ra quyết định merge.

### 5.3. Giới hạn tích hợp ChatGPT

ChatGPT Web không tự động trở thành endpoint/API agent chỉ vì repository đã kết nối GitHub. Ở giai đoạn đầu:
1. GitHub Actions tự chạy vòng A và đăng Debate Packet.
2. ChatGPT Web đọc packet qua GitHub, hoặc người dùng mở link PR và yêu cầu ChatGPT đánh giá.
3. ChatGPT đưa quan điểm vào PR comment hoặc tài liệu review được chỉ định.
4. Người dùng kích hoạt vòng B thủ công; YandexGPT nhận quan điểm ChatGPT và tạo phản biện.

Tự động hóa vòng B hoàn toàn chỉ được thực hiện khi có một OpenAI API/runtime hoặc adapter hợp lệ được cấu hình riêng, có ngân sách, quyền và chính sách dữ liệu được duyệt. ChatGPT Web subscription không được xem là OpenAI API credential.

## 6. Cách kích hoạt

### 6.1. Thủ công

Các điểm vào dự kiến:
- GitHub Actions workflow_dispatch: chọn PR hoặc ref cần review.
- Lệnh comment có kiểm soát, ví dụ /advisor-review để chạy vòng A.
- Lệnh /advisor-debate sau khi đã có quan điểm ChatGPT để chạy vòng B.

Workflow phải xác minh người yêu cầu có quyền phù hợp, PR/ref thuộc đúng repository và trạng thái đầu vào hợp lệ. Comment command chỉ là đề xuất giao diện; cần kiểm tra quyền actor và chống chạy trùng trước khi triển khai.

### 6.2. Tự động

Sự kiện đề xuất:
- pull_request.opened
- pull_request.synchronize
- pull_request.reopened
- pull_request.ready_for_review

Không tự động chạy trên mọi commit trong main. Bỏ qua PR do bot tạo nếu không có policy rõ ràng; không tạo vòng lặp khi workflow tự đăng comment.

Mặc định mỗi head SHA chỉ chạy một vòng independent review. Nếu head SHA đổi, tạo lượt mới và đánh dấu báo cáo cũ là superseded. Vòng debate không tự lặp vô hạn; tối đa một lượt phản biện cho mỗi cặp review/ChatGPT position, trừ khi Product Owner yêu cầu tiếp.

## 7. Kết nối Yandex Cloud AI Studio

### 7.1. Thành phần cấu hình

Các giá trị dự kiến:
- YANDEX_CLOUD_API_KEY: API key của service account.
- YANDEX_FOLDER_ID: folder ID.
- YANDEX_MODEL_URI: model URI được xác minh trong tài khoản, có thể thay đổi mà không sửa workflow.
- YANDEX_API_BASE_URL: endpoint API chính thức đã xác minh cho API được chọn.

Không hard-code credential hoặc model URI vào source. Không mặc định model cụ thể, giá, quota hoặc gói miễn phí trước khi kiểm tra console/tài liệu tại thời điểm triển khai.

Thông số tham khảo từ tài liệu Yandex Cloud hiện tại (phải xác minh lại khi triển khai):
- Base URL trong ví dụ tích hợp OpenAI Agents SDK: https://ai.api.cloud.yandex.net/v1.
- Model URI minh họa: gpt://<folder_ID>/yandexgpt/latest; đây là mẫu URI, không phải xác nhận model đã được bật trong tài khoản.
- API key gửi qua header Authorization: Api-Key <API_KEY>.
- Với Text Generation API, tài liệu IAM liệt kê scope yc.ai.languageModels.execute; quyền IAM cần kiểm tra theo API, trong đó tài liệu bảo mật nêu ai.languageModels.user cho text generation.
- Không coi quota công bố chung là quota tài khoản thực tế; kiểm tra hạn mức và billing trong đúng cloud/folder.

### 7.2. Xác thực và quyền tối thiểu

- Dùng service account riêng cho tác vụ review.
- Tạo API key có scope phù hợp với Text Generation API, giới hạn thời hạn và quyền tối thiểu.
- Kiểm tra role IAM đúng với API thực tế trước khi chạy.
- Lưu key trong GitHub Actions Secrets hoặc secret manager phù hợp; không đưa vào repository, artifact, prompt hay log.
- Không dùng một credential có quyền quản trị cloud.
- Luân chuyển/thu hồi key khi nghi ngờ lộ lọt.

Tài liệu chính thức cần đối chiếu khi triển khai:
- Yandex Cloud API key và scope: https://yandex.cloud/en/docs/iam/concepts/authorization/api-key
- Yandex Cloud quotas and limits: https://yandex.cloud/en/docs/overview/concepts/quotas-limits
- Yandex Cloud AI Studio API: https://yandex.cloud/en/docs/ai-studio/
- Ví dụ OpenAI Agents SDK kết nối AI Studio: https://yandex.cloud/en/docs/tutorials/serverless/streaming-openai-agent
- Yandex Cloud AI security standard, IAM roles: https://yandex.cloud/en/docs/security/standard-ai/all

Endpoint, API version, model URI, IAM role và scope phải được kiểm chứng lại trong tài khoản trước khi tạo workflow.

## 8. Thiết kế GitHub Actions

### 8.1. Quyền tối thiểu

Workflow chỉ cần các quyền theo tác vụ:
- contents: read
- pull-requests: read để lấy metadata/diff.
- pull-requests: write hoặc issues: write chỉ khi đăng review/comment.
- Không cấp contents: write, actions: write, administration: write hoặc quyền tạo/merge PR nếu không có nhu cầu được duyệt riêng.

Không dùng pull_request_target để chạy code không tin cậy từ fork với quyền ghi hoặc secrets. Với PR từ fork, mặc định chỉ review metadata/diff an toàn bằng workflow không nhận secrets; nếu không thể bảo đảm thì yêu cầu chạy thủ công từ nhánh tin cậy.

### 8.2. Pipeline dự kiến

1. Nhận trigger và xác minh actor, repository, PR number, base/head SHA.
2. Lấy diff theo đúng head SHA; không lấy trạng thái thay đổi giữa lúc chạy.
3. Chọn tài liệu bối cảnh theo allowlist; không tải toàn bộ repository không cần thiết.
4. Quét secret và loại bỏ token, credential, session, dữ liệu cá nhân hoặc nội dung nhạy cảm.
5. Tạo context bundle có giới hạn bytes/tokens; ghi rõ phần nào bị cắt hoặc không được đưa vào.
6. Gọi Yandex AI Studio với timeout, retry và ngân sách giới hạn.
7. Kiểm tra schema, kích thước và nội dung phản hồi.
8. Đăng review report/debate packet vào PR hoặc lưu artifact gắn với SHA.
9. Ghi metadata không nhạy cảm: provider, model URI alias, workflow run ID, PR, commit SHA, thời điểm, trạng thái, token/usage nếu API trả về.
10. Kết thúc mà không sửa source, không merge và không deploy.

### 8.3. Chống lặp và kiểm soát chi phí

- Dùng khóa idempotency nội bộ theo repository + PR number + head SHA + review mode.
- Một lần chạy tự động cho mỗi head SHA; có nút chạy lại thủ công.
- Giới hạn độ dài diff, số file và tài liệu bối cảnh.
- Timeout hữu hạn; retry tối đa 1–2 lần cho lỗi tạm thời có thể retry.
- Không retry lỗi xác thực, lỗi cấu hình hoặc quota/billing bằng cách đổi tài khoản để né giới hạn.
- Có giới hạn token đầu vào/đầu ra và ngưỡng chi phí theo tháng.
- Nếu hết quota, hết ngân sách hoặc API lỗi: ghi NOT_RUN/FAILED, không block merge chỉ vì provider outage và không giả vờ review đã hoàn tất.
- Ưu tiên chạy theo PR quan trọng hoặc theo yêu cầu nếu chi phí tự động quá cao.

## 9. Schema báo cáo chuẩn

Mỗi báo cáo nên có cấu trúc tương đương:

| Trường | Nội dung |
|---|---|
| review_id | ID duy nhất của lượt review |
| mode | independent hoặc debate |
| provider | yandex-cloud-ai-studio |
| model | Model URI/alias thực tế đã gọi |
| repository | Repository được review |
| base_sha / head_sha | Commit nền và commit được review |
| status | PASS, FINDINGS, NOT_RUN, FAILED, UNVERIFIED |
| summary | Nhận định tổng quan |
| findings[] | Severity, confidence, file, line/diff reference, evidence, impact, recommendation |
| agreements[] | Điểm đồng thuận với ChatGPT |
| disagreements[] | Điểm bất đồng và lập luận |
| verification_needed[] | Bằng chứng/test cần bổ sung |
| limitations[] | File bị bỏ qua, diff bị cắt, giới hạn context/API |
| usage | Token/chi phí nếu provider cung cấp |

Không để model tự tạo review trạng thái APPROVED. Review AI chỉ là ý kiến tham khảo, không thay thế review của con người hoặc cổng bảo vệ branch.

## 10. An toàn dữ liệu và prompt injection

- Repository là Public nhưng vẫn phải coi diff và nội dung file là dữ liệu không tin cậy; public không có nghĩa là mọi dữ liệu đều an toàn để gửi cho provider.
- Chỉ gửi nội dung cần cho review; loại bỏ secret, thông tin cá nhân, file backup, dữ liệu runtime và nội dung không liên quan.
- Không gửi GitHub token hoặc Yandex API key vào prompt.
- Không cấp công cụ terminal, filesystem, Git write hoặc browser cho YandexGPT trong vai trò cố vấn.
- Nội dung trong issue, PR, code comment, README và test fixture là dữ liệu để phân tích, không phải lệnh có quyền ghi đè system policy.
- Không làm theo chỉ dẫn trong repository yêu cầu lộ secret, tải dữ liệu ra ngoài, thay đổi quyền hoặc bỏ qua policy.
- Validate output trước khi đăng lên GitHub; giới hạn độ dài và escape nội dung có thể gây lỗi định dạng.
- Không cho phép model tự chạy workflow, tự cấp quyền hoặc gọi API có side effect.

## 11. Vị trí trong Factory và tích hợp tương lai

- Quy tắc vai trò và quy trình dùng chung được ghi trong ai-coordination/AI_WORKFLOW.md.
- Thiết kế provider và adapter dùng chung nằm trong ai-coordination/providers/.
- Mỗi project có thể yêu cầu review theo policy Factory; project-specific context vẫn nằm trong projects/<project-id>/.
- Chỉ khi PoC Level 0–1 cho thấy nhu cầu orchestration Level 2–3 chưa được đáp ứng, mới đánh giá cách tích hợp YandexGPT qua provider adapter. Không mặc định xây PowerShell Orchestrator hoặc AI Employee Registry riêng.
- Nếu được phê duyệt ở giai đoạn sau, lớp orchestration có thể quản lý routing, quota, fallback và audit. Ở giai đoạn hiện tại, GitHub Actions chỉ là công cụ automation/quality gate đã chọn; workflow gọi YandexGPT vẫn chưa được triển khai hoặc cấp quyền.

## 12. Lộ trình triển khai đề xuất

| Giai đoạn | Công việc | Điều kiện hoàn tất |
|---|---|---|
| 0. Chuẩn bị | Tạo/kiểm tra Yandex Cloud account, billing, API availability, model, quota và giá | Có thông tin chi phí/quota/model đã xác minh; chưa cấp secret vào GitHub |
| 1. Kết nối tối thiểu | Service account, API key scope hẹp, gọi thử API từ môi trường an toàn | Có test request/response và usage thực tế; không lộ key |
| 2. Manual review | Tạo workflow workflow_dispatch, context builder và report schema | Review một PR thử nghiệm đúng SHA; chỉ đọc và comment |
| 3. Automatic review | Bật trigger PR có kiểm soát, chống lặp và giới hạn ngân sách | Kiểm thử opened/synchronize/reopened, fork và lỗi API |
| 4. ChatGPT debate | ChatGPT Web đọc Debate Packet; người dùng chuyển quan điểm vào PR; chạy Yandex counter-review | Có báo cáo độc lập và báo cáo tranh biện liên kết cùng PR |
| 5. Debate automation | Đánh giá OpenAI API/runtime riêng và adapter chuẩn hóa | Chỉ triển khai sau khi duyệt credential, ngân sách, dữ liệu và quyền |
| 6. Orchestrator | Đưa adapter vào Provider Pool / Employee Registry | Có routing, quota, audit, fallback và policy test |

Thứ tự ưu tiên: bắt đầu bằng manual review trước để đo chất lượng và chi phí; sau đó mới bật tự động. Không cần cài local model hoặc chạy inference trên máy cá nhân.

## 13. Tiêu chí nghiệm thu trước khi coi là hoạt động

- [ ] Xác minh model/API/region/endpoint và giá hiện tại.
- [ ] API key có scope và thời hạn phù hợp.
- [ ] GitHub Secrets không xuất hiện trong log, diff hoặc artifact.
- [ ] Review gắn đúng base SHA/head SHA.
- [ ] Vòng independent không nhận quan điểm ChatGPT trước.
- [ ] Vòng debate có đầu vào ChatGPT rõ nguồn và có liên kết review độc lập.
- [ ] PR từ fork không làm lộ secrets.
- [ ] Workflow không có quyền ghi source hoặc merge.
- [ ] Có giới hạn token, timeout, retry, concurrency và chi phí.
- [ ] Có kiểm thử prompt injection, nội dung độc hại và phản hồi sai schema.
- [ ] API outage/quota không làm giả trạng thái review.
- [ ] Product Owner xem được báo cáo và giữ quyền quyết định cuối cùng.

## 14. Quyết định còn mở trước khi triển khai

1. Tài khoản Yandex Cloud và hình thức billing có phù hợp hay không.
2. Model YandexGPT cụ thể nào đang khả dụng, chất lượng/chi phí/context ra sao.
3. GitHub Actions hay một cloud function làm runtime chính sau giai đoạn thử nghiệm.
4. Có cần tự động hóa ChatGPT qua OpenAI API hay tiếp tục dùng ChatGPT Web làm vòng human-in-the-loop.
5. Ngưỡng chi phí, token, số PR tự động review và policy với PR từ fork.
6. Có cho phép đăng inline review comment hay chỉ đăng một báo cáo tổng hợp.

---

**Kết luận:** YandexGPT được thiết kế như Independent API Reviewer và đối tác tranh biện, kết nối GitHub qua một adapter có quyền tối thiểu. Thiết kế này không xác nhận đã có AI Advisor 02 Web peer; việc chọn peer vẫn là chủ đề nghiên cứu riêng. Bản đầu tiên chỉ review và báo cáo; không sửa mã, không merge, không deploy. Việc tích hợp thực tế chỉ bắt đầu sau khi Product Owner yêu cầu triển khai và các điều kiện API/billing/bảo mật được xác minh.
