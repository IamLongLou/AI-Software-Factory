# AI Software Factory

**AI Software Factory** là nhà máy phát triển phần mềm do một người điều hành, với các AI Agent đảm nhận những vai trò chuyên môn trong toàn bộ vòng đời kỹ thuật phần mềm.

- **Founder / CEO / Product Owner:** Người dùng — xác định mục tiêu, quyết định phạm vi và phê duyệt kết quả cuối cùng.
- **AI workforce:** Các Agent chuyên môn — hỗ trợ phân tích, thiết kế, lập trình, kiểm thử, bảo mật, triển khai và tài liệu.
- **Orchestrator:** Bộ điều phối trung tâm dự kiến — phân rã công việc, chọn Agent/provider phù hợp, kiểm soát quyền, theo dõi chất lượng và ghi nhận kết quả.
- **Sản phẩm thí điểm đầu tiên:** Telegram Auto Backup – Desktop Edition.

> Đây là định hướng và nền tảng đang được xây dựng. Không nên hiểu rằng toàn bộ AI workforce hoặc Orchestrator đã được triển khai hoàn chỉnh.

## 1. Sứ mệnh và phạm vi

Mục tiêu không chỉ là tạo ra một ứng dụng, mà là xây dựng một quy trình phát triển phần mềm có thể tái sử dụng cho nhiều sản phẩm. Nhà máy hướng tới thực hành đầy đủ Software Development Life Cycle (SDLC):

1. Khám phá vấn đề, nghiên cứu tính khả thi và phân tích nghiệp vụ.
2. Requirements Engineering: BRD, SRS, User Stories và Acceptance Criteria.
3. System Analysis: Use Case, Activity, Sequence và State Diagrams.
4. UX/UI và thiết kế tương tác.
5. Software Architecture, module boundaries và Architecture Decision Records (ADR).
6. Database Engineering: ERD, chuẩn hóa, schema, index và migration.
7. Implementation: frontend, backend, API, database, integration và refactoring.
8. Quality Engineering: test plan, test cases, unit, integration, API, E2E và kiểm thử phi chức năng khi phù hợp.
9. Build, CI/CD, release, packaging và DevOps.
10. Security, maintenance, documentation và project management.

Mỗi giai đoạn cần có sản phẩm bàn giao và tiêu chí kiểm tra phù hợp. AI không chỉ tạo kết quả; các Agent cần giải thích những quyết định kỹ thuật quan trọng để Product Owner có thể học, đánh giá và đưa ra quyết định.

## 2. Nguyên tắc vận hành: Free-first

**Free-first · Quota-resilient · Token-efficient · Cloud-first**

Nhà máy ưu tiên tận dụng tối đa các AI Agent và mô hình AI miễn phí hoặc có hạn mức sử dụng rộng rãi, đồng thời giảm sự phụ thuộc vào một nhà cung cấp hay một tài khoản duy nhất.

- Ưu tiên dịch vụ miễn phí, free tier có giá trị sử dụng thực tế, hạn mức rộng hoặc mô hình tính phí không dựa trên từng token/lượt gọi khi phù hợp.
- Duy trì nhiều nhà cung cấp độc lập và cơ chế chuyển tuyến dự phòng hợp lệ khi dịch vụ bị giới hạn hoặc gián đoạn.
- Chọn Agent theo năng lực đã kiểm chứng và loại công việc, không chọn chỉ dựa vào tên thương hiệu/model.
- Bảo toàn quota trả phí khan hiếm (đặc biệt là Codex) cho công việc khó, rủi ro cao hoặc đánh giá độc lập.
- Mọi trường hợp sử dụng dịch vụ trả phí đáng kể phải theo chính sách được Product Owner phê duyệt.
- Theo dõi giới hạn thực tế: RPM, TPM, quota ngày/tháng, context/token cap, concurrency, fair-use và tình trạng khả dụng.
- Tiết kiệm tài nguyên bằng cách chia task vừa đủ, chỉ cung cấp context cần thiết, tái sử dụng kết quả an toàn, giới hạn retry và tránh gọi model không cần thiết.
- Ưu tiên inference trên cloud; không chạy local model mặc định để bảo vệ CPU, GPU và RAM của máy tính.

**Lưu ý thực tế:** “Free-first” không có nghĩa là giả định dịch vụ miễn phí sẽ vô hạn. Các nhà cung cấp có thể áp dụng rate limit, quota, context limit, concurrency cap hoặc thay đổi điều khoản. Nhà máy phải xử lý bằng cách lập lịch, tối ưu mức sử dụng và chuyển sang nhà cung cấp dự phòng theo đúng điều khoản; không tìm cách né hoặc vượt giới hạn của nhà cung cấp.

## 3. Mô hình tổ chức AI workforce

Định hướng tổ chức là mô hình kết hợp:

- **Functional Departments:** các nhóm chuyên môn như Product & Business Analysis, System Design & UX, Architecture & Data, Software Engineering, Quality Engineering, DevOps & Security, Documentation.
- **Project Squads:** tập hợp các Agent từ nhiều nhóm chuyên môn thành đội dự án theo từng sản phẩm hoặc mục tiêu cụ thể.

Coding là workstream có khối lượng lớn nhất và cần nhiều Agent phù hợp với frontend, backend, database, integration, bug fixing, refactoring và test automation. Các Agent phân tích, kiến trúc, QA, bảo mật và DevOps hỗ trợ kiểm soát chất lượng xuyên suốt.

Có thể chạy song song các task độc lập sau khi đã thống nhất interface và quyền sở hữu file. Không chạy song song thiếu kiểm soát trên cùng file/branch hoặc làm quá tải máy tính.

## 4. Quy trình phối hợp dự kiến

1. **ChatGPT Web:** cùng Product Owner khám phá vấn đề, phân tích, thiết kế, phản biện lựa chọn và chuẩn bị Product Brief cùng prompt đã được duyệt.
2. **Google AI Studio Build:** nghiên cứu/phản biện khi phù hợp, tạo nền tảng hoặc prototype theo brief đã duyệt và bàn giao qua GitHub trong khu vực cô lập.
3. **PowerShell Orchestrator:** tiếp nhận handoff, xác minh nguồn và commit, đọc ngữ cảnh đội AI, chia task, chọn provider/Agent, điều phối thực thi, kiểm tra kết quả và tạo báo cáo/PR.

GitHub là nơi lưu trữ các artifact và trạng thái vận hành được chủ động ghi nhận. GitHub không tự đồng bộ nội dung chat riêng giữa các nền tảng AI.

Tài liệu quy trình handoff: [ai-coordination/handoff/README.md](ai-coordination/handoff/README.md).

## 5. Sản phẩm thí điểm: Telegram Auto Backup – Desktop Edition

Telegram Auto Backup là sản phẩm đầu tiên dùng để kiểm chứng quy trình của AI Software Factory; nó không phải toàn bộ phạm vi của nhà máy.

Ứng dụng Windows desktop hướng tới sao lưu tự động hoặc thủ công thư mục và tệp lên Telegram thông qua Bot Authentication và MTProto, quản lý phiên bản bất biến bằng SHA-256 và hỗ trợ khôi phục an toàn.

### Kiến trúc sản phẩm hiện tại

- **React Renderer (`apps/desktop/renderer/`):** React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
- **Electron Desktop Shell (`apps/desktop/electron/`):** TypeScript Main & Preload, Windows System Tray, Notifications, quản lý tiến trình Java và cầu nối JSON-RPC (`stdin/stdout`).
- **Java 21 Core Backend (`backend/java/`):** Maven, SQLite (WAL), SHA-256 streaming, hàng đợi upload, retry/FloodWait, Crash Reconciliation (`correlation_id`), Windows Credential Manager/DPAPI và Telegram MTProto Client (ưu tiên TDLight Java — cần Spike kiểm chứng).

**Trạng thái sản phẩm:** Đã hoàn thành Bước 1, Bước 2 và khắc phục các phát hiện đánh giá độc lập (`QA_CORRECTIONS.md`); kế hoạch Technical Spike đã được chuẩn bị. Xem [CURRENT_STATUS.md](CURRENT_STATUS.md) và [docs/development/technical-spike-plan.md](docs/development/technical-spike-plan.md) để biết trạng thái chi tiết.

### Lưu ý về workspace và dependencies

- Người dùng cuối **không** cần Gemini API Key hoặc dịch vụ AI bên ngoài để chạy ứng dụng desktop.
- Các dependency/biến môi trường tại root (`@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL`) chỉ thuộc phần khởi tạo mặc định của sandbox Google AI Studio Build và **không** được đóng gói vào ứng dụng desktop trong `apps/desktop/`.

## 6. Quyền kiểm soát và ranh giới an toàn

- Product Owner là người phê duyệt cuối cùng đối với phạm vi sản phẩm và các thay đổi quan trọng.
- Không ghi trực tiếp vào nhánh `main` theo quy trình handoff; thay đổi cần được cô lập, kiểm tra và đưa qua Pull Request.
- Không tự động merge, deploy hoặc thực hiện thao tác Telegram thật khi chưa được cho phép.
- Agent chỉ nhận quyền truy cập tối thiểu cần thiết cho task được giao.
- Không lưu API keys, Bot Tokens, API hashes, Telegram sessions, dữ liệu sao lưu thật, dữ liệu cá nhân hoặc bí mật trong GitHub.
- Không coi `.gitignore` là lớp bảo vệ duy nhất cho secrets.

### Kiểm tra bảo mật trước khi commit/push

1. Chạy `git status` và xác nhận không có `*.db`, `tdlib-db/`, `secrets.dat`, `*.session`, `.env`, `logs/` hoặc dữ liệu riêng tư ngoài ý muốn.
2. Chạy `git diff --cached` để kiểm tra Bot Token, API ID, API Hash, Chat ID, credentials và đường dẫn cá nhân thật.
3. Nếu phát hiện token/credential bị lộ, thu hồi hoặc xoay vòng ngay và xử lý lịch sử Git theo quy trình bảo mật phù hợp.

## 7. Trạng thái xây dựng nhà máy

- [x] Xác định AI Software Factory là định hướng tổng thể.
- [x] Xác định Telegram Auto Backup là sản phẩm thí điểm đầu tiên.
- [x] Thống nhất nguyên tắc Free-first, quota-resilient và token-efficient.
- [x] Thiết lập quy trình handoff ba giai đoạn ở mức tài liệu.
- [ ] Hoàn thiện Company Structure và danh mục vai trò AI Agent.
- [ ] Hoàn thiện AI Employee Registry và ma trận năng lực/provider.
- [ ] Thiết kế SDLC workflow, Definition of Ready/Done và quality gates.
- [ ] Thiết kế chính sách Planner, Model Router, quota và fallback.
- [ ] Triển khai PowerShell Orchestrator sau khi thiết kế được Product Owner phê duyệt.

Các mục chưa đánh dấu hoàn tất là công việc thiết kế/triển khai còn mở; không được hiểu là tính năng đã hoạt động.

---

**Project identity:** AI Software Factory  
**First pilot product:** Telegram Auto Backup – Desktop Edition  
**Operating philosophy:** Free-first · Quota-resilient · Token-efficient · Cloud-first
