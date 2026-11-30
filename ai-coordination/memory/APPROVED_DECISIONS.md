# Các quyết định đã được chấp thuận — AI Software Factory

Chỉ các quyết định Product Owner đã chấp thuận rõ ràng mới được ghi tại đây. Ý tưởng đề xuất phải nằm ngoài tệp này cho đến khi được chấp thuận.

## MEM-003 — AI Software Factory là nguồn dữ liệu vận hành chuẩn

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Repository AI Software Factory là nguồn dữ liệu chuẩn cho triển khai và vận hành của AI Team. Lưu trạng thái hiện tại, quyết định đã duyệt, handoff, task, báo cáo test và tham chiếu commit/PR tại đây. Chỉ ghi thông tin kỹ thuật/vận hành đã được phép công bố.

## MEM-004 — Quy trình sản phẩm ba giai đoạn

**Trạng thái:** ĐÃ CHẤP THUẬN TẠI THỜI ĐIỂM BAN ĐẦU; TRÌNH TỰ VẬN HÀNH ĐÃ ĐƯỢC LÀM RÕ LẠI BỞI MEM-010.  
**Quyết định lịch sử:**
1. Người dùng + ChatGPT Web xác định sản phẩm, yêu cầu và phạm vi.
2. Google AI Studio tạo nền tảng ban đầu theo brief đã được duyệt và bàn giao qua GitHub intake cô lập.
3. Người dùng mở PowerShell Orchestrator và nêu mục tiêu tiếp theo; Orchestrator xác minh, phân rã, định tuyến, điều phối và báo cáo.

**Hiệu lực hiện tại:** đây không còn là pipeline bắt buộc ba giai đoạn. Theo MEM-010, Google AI Studio là builder tùy chọn; task có thể đi trực tiếp từ brief đã duyệt tới coding/research agent. Orchestrator chưa được lựa chọn hoặc triển khai; PowerShell không mặc định là nền tảng điều phối cuối cùng.

## MEM-005 — Quyền kiểm soát của con người và bảo vệ tài nguyên

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:**
- Người dùng là Product Owner và người phê duyệt cuối cùng.
- Không ghi trực tiếp vào `main` chuẩn, không tự động merge/deploy và không thao tác Telegram thật khi chưa duyệt.
- Ưu tiên suy luận model từ xa; mặc định không chạy model cục bộ.
- Quy tắc lịch sử về một coding agent tại một thời điểm đã được làm rõ bởi MEM-010: cho phép chạy song song task độc lập trên worktree/workspace riêng, nhưng mỗi workspace/branch chỉ có một writer tại một thời điểm.
- Dành quota Codex cho công việc khó hoặc có tác động lớn.
- Không để lộ API key hoặc dữ liệu nhạy cảm trong log/artifact công khai.

## MEM-007 — Ranh giới kiểm soát Execution Gateway

**Trạng thái:** ĐÃ CHẤP THUẬN — chỉ giới hạn trong ba ranh giới dưới đây  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng đã chọn Workspace isolation, Gateway-only execution và Restricted GUI trong buổi thảo luận thiết kế.

**Quyết định:**
1. **Workspace isolation:** Agent chỉ được làm việc trong Workspace dự án/lần chạy được cấp quyền rõ ràng; không được truy cập tự do toàn bộ ổ đĩa.
2. **Gateway-only execution:** mọi hành động trên máy tính (CLI, filesystem, Git, package manager và GUI) phải đi qua Execution Gateway. Agent không được có đường thực thi riêng để vượt Gateway.
3. **Restricted GUI:** tự động hóa GUI chỉ trong ứng dụng/cửa sổ được cho phép rõ ràng; không mặc định cho phép điều khiển toàn bộ Desktop.

**Giới hạn phạm vi:** Chấp thuận này không phê duyệt toàn bộ đề xuất Execution Gateway v0.2, việc viết code, cơ chế bảo mật Windows, ngôn ngữ/framework triển khai, cài package hoặc bất kỳ thay đổi hệ thống Windows nào. Cơ chế kỹ thuật và policy chi tiết vẫn là đề xuất cho đến khi được rà soát và chấp thuận riêng.

**Hồ sơ quyết định:** `ai-coordination/memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md`

## MEM-008 — Factory Monorepo và cô lập project

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng đồng ý kế hoạch hợp nhất repository và yêu cầu tài liệu/quy định Factory dùng chung nằm ở root, còn Telegram và mọi project tương lai nằm trong thư mục `projects/` riêng.

**Quyết định:**
- `IamLongLou/AI-Software-Factory` là Factory monorepo bao trùm.
- Root và `ai-coordination/` chứa quản trị Factory, quy tắc, trạng thái, quy trình, mẫu biểu và bộ nhớ vận hành AI Team dùng chung.
- Mỗi sản phẩm/thử nghiệm nằm dưới `projects/<project-id>/`.
- Telegram Auto Backup là project đầu tiên tại `projects/telegram-auto-backup/`.
- Mã nguồn, dependency, build/scaffold, tài liệu, kiểm thử, task board và trạng thái riêng phải nằm trong thư mục project.
- Project tương lai phải đăng ký trong PROJECTS.md, không được đặt tệp đặc thù sản phẩm trực tiếp tại root.

**Giới hạn phạm vi:** Quyết định này chấp thuận ranh giới tổ chức monorepo. Không đồng nghĩa với việc thay đổi kiến trúc sản phẩm, bắt đầu Telegram Technical Spike, triển khai Orchestrator/Gateway hoặc tự động phê duyệt các thao tác merge khác.

**Triển khai di chuyển:** PR #4 đã merge vào `main`; merge commit `4353e18fd59646e8c43b4d0796c4382c94582601`.


## MEM-009 — YandexGPT là Cố vấn AI số 2

**Trạng thái:** ĐÃ CHẤP THUẬN ĐỊNH HƯỚNG / CHƯA TRIỂN KHAI  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng chọn kết hợp đánh giá độc lập và tranh biện; kích hoạt cả thủ công và tự động; GitHub là điểm kết nối và lưu dấu vết.

**Quyết định:**
- YandexGPT được bổ sung vào mô hình vai trò AI Software Factory với tư cách Cố vấn AI số 2.
- Một lượt review gồm hai giai đoạn logic: independent review trước (không được xem quan điểm ChatGPT), sau đó debate/counter-review khi có quan điểm ChatGPT.
- Hỗ trợ kích hoạt thủ công và tự động qua GitHub; triển khai ban đầu ưu tiên GitHub Actions.
- YandexGPT chỉ đọc context được cấp và xuất báo cáo. Không sửa source, không tạo commit, không merge và không deploy.
- GitHub lưu báo cáo, Debate Packet và tham chiếu PR/commit SHA để ChatGPT Web và Product Owner xem xét.
- Product Owner giữ quyền quyết định cuối cùng; ý kiến AI không phải biểu quyết hoặc phê duyệt.

**Giới hạn phạm vi:**
- Quyết định này chỉ duyệt vai trò và kiến trúc mục tiêu, không xác nhận đã có tài khoản Yandex Cloud, billing, model, API key, quota, GitHub Secrets hoặc workflow hoạt động.
- ChatGPT Web không tự động trở thành API endpoint. Giai đoạn đầu dùng human-in-the-loop qua GitHub để chuyển quan điểm ChatGPT sang vòng phản biện của YandexGPT.
- Tự động hóa tranh biện hai chiều cần OpenAI API/runtime riêng, được đánh giá và phê duyệt riêng.
- Việc tạo tài khoản, phát sinh chi phí, cấp credential và bật workflow thực tế cần yêu cầu triển khai tiếp theo.

**Tài liệu thiết kế:** ai-coordination/providers/YANDEXGPT_ADVISOR_DESIGN.md


## MEM-010 — Định hướng Human-led Multi-Agent và Reuse-first

**Trạng thái:** ĐÃ CHẤP THUẬN Ở CẤP NGUYÊN TẮC; CÔNG NGHỆ CHƯA CHỐT  
**Ngày:** 2026-11-30

**Quyết định:**
- Factory là workbench phát triển phần mềm do con người chỉ huy, không phải hệ thống AI tự trị.
- Product Owner giữ quyền cuối cùng về mục tiêu, phạm vi, ngân sách, quyền thực thi, merge và release.
- Kết hợp nhiều AI cố vấn/coding agent khi có lợi; vai trò logic không gắn cứng với provider/model.
- Mục tiêu kép là tăng tốc hoàn thiện sản phẩm và tích lũy kiến thức/phương pháp; học hỏi là ưu tiên tối thượng.
- Free-first phân biệt Chat AI Web, coding CLI/subscription và Provider API; không coi quota web là API credit, không né giới hạn.
- Reuse-first: ưu tiên framework, coding agent và dự án mã nguồn mở phù hợp trước khi tự xây.
- Google AI Studio Build là builder tùy chọn.
- Task Continuity là tiêu chí kiến trúc ưu tiên hàng đầu. Cho phép song song trên worktree riêng; mỗi workspace/branch chỉ có một writer.

**Chưa quyết định:** Orchestrator, workflow engine, provider/runtime mapping, concurrency limit và cloud/local worker topology.

**Giới hạn:** MEM-010 không phê duyệt cài đặt, tạo API key, phát sinh chi phí, thay đổi Windows, triển khai Orchestrator/Gateway hoặc auto-merge/deploy.


### Làm rõ thêm MEM-010 — Tận dụng trước, tự xây sau, hướng tới tự chủ

Thứ tự ưu tiên áp dụng là **Adopt → Adapt → Build → Own**:
- Ưu tiên sử dụng giải pháp đã có và đã chứng minh phù hợp.
- Tích hợp bằng cấu hình, adapter hoặc plugin mỏng trước khi tự viết hệ thống riêng.
- Chỉ tự xây phần còn thiếu khi có khoảng trống/yêu cầu đặc thù rõ ràng và có so sánh chi phí vòng đời.
- Từng bước làm chủ dữ liệu, task state, policy, interface và khả năng thay thế/tự vận hành thành phần cốt lõi.

Tự chủ không đồng nghĩa tự viết lại mọi framework, huấn luyện model nền hoặc self-host tất cả. Không xây trước những gì chưa cần; ưu tiên thời gian cho sản phẩm, nghiên cứu và học hỏi.
