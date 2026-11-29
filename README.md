# AI Software Factory

**AI Software Factory** là một dự án cá nhân nhằm mục đích chính là nghiên cứu, khám phá và thử nghiệm phát triển phần mềm với sự hỗ trợ của nhiều AI Agent chuyên môn. Đây trước hết là một hành trình học tập và tích lũy năng lực kỹ thuật; việc tạo ra sản phẩm là kết quả có thể đạt được khi ý tưởng, điều kiện và nguồn lực cho phép, chứ không phải nghĩa vụ bắt buộc.

- **Người dùng — Commander / Founder / Product Owner:** Người chỉ huy, đặt mục tiêu và định hướng; có quyền quyết định và phê duyệt cuối cùng đối với mọi lựa chọn quan trọng. AI không được tự ý quyết định thay người dùng.
- **ChatGPT Web — Cố vấn chính:** Cùng người dùng nghiên cứu, phân tích, phản biện, giải thích kiến thức và làm rõ yêu cầu; sau đó chuẩn bị Product/Experiment Brief cùng prompt hoàn chỉnh để người dùng xem xét, phê duyệt và chuyển cho Google AI Studio.
- **Google AI Studio Build — Đơn vị dựng khung ban đầu:** Nhận brief/prompt đã được người dùng phê duyệt để dựng bộ khung dự án, cấu trúc nền tảng hoặc prototype ban đầu; bàn giao qua GitHub để tiếp tục phát triển. Không tự ý thay đổi mục tiêu hay kiến trúc đã được duyệt.
- **PowerShell Orchestrator — Bộ điều phối dự kiến:** Sau khi có nền tảng/handoff, tiếp nhận mục tiêu tiếp theo, tổ chức và điều phối các AI Agent chuyên môn, theo dõi kiểm thử và tổng hợp kết quả.
- **AI Agents:** Các trợ lý nghiên cứu và nhân sự chuyên môn — hỗ trợ tìm hiểu, phân tích, thiết kế, lập trình, kiểm thử, phản biện và tài liệu hóa theo nhiệm vụ được giao.
- **Case study ban đầu:** Telegram Auto Backup – Desktop Edition, dùng để thực hành và kiểm chứng các phương pháp phát triển phần mềm.

> AI Software Factory không đặt mục tiêu chạy theo số lượng sản phẩm hay doanh thu. Giá trị cốt lõi là hiểu sâu hơn, học được kỹ năng mới, kiểm chứng giả thuyết và tích lũy kinh nghiệm thông qua thực hành.

## 1. Mục tiêu tối thượng và sứ mệnh

**Mục tiêu tối thượng: HỌC HỎI.**

AI Software Factory được xây dựng để nghiên cứu, khám phá và thử nghiệm cách sử dụng AI trong kỹ thuật phần mềm. Thứ tự ưu tiên:

1. **Học hỏi và phát triển năng lực:** Hiểu nguyên lý, công nghệ, phương pháp và quy trình; học cách đưa ra, giải thích và đánh giá quyết định kỹ thuật.
2. **Nghiên cứu và khám phá:** Tìm hiểu công nghệ mới, mô hình AI, Agent, công cụ, kiến trúc, phương pháp làm việc và khả năng kết hợp chúng.
3. **Thử nghiệm và kiểm chứng:** Đặt giả thuyết, thiết kế thử nghiệm, so sánh phương án, đo lường kết quả, ghi lại thất bại và rút ra bài học.
4. **Tạo ra prototype hoặc sản phẩm khi có thể:** Biến những ý tưởng và kết quả nghiên cứu có giá trị thành công cụ, ứng dụng hoặc sản phẩm có thể sử dụng. Không ép mọi nghiên cứu phải trở thành sản phẩm hoàn chỉnh.

Một thử nghiệm được xem là có giá trị ngay cả khi kết quả là không khả thi, không tốt hơn phương án cũ hoặc cần dừng lại — miễn là kết quả được ghi nhận và giúp chúng ta hiểu rõ hơn.

### Những lĩnh vực muốn thực hành và khám phá

AI Software Factory là môi trường thực hành toàn bộ vòng đời kỹ thuật phần mềm (SDLC), không chỉ tập trung vào việc viết code:

1. Khám phá vấn đề, nghiên cứu, đánh giá tính khả thi và phân tích nghiệp vụ.
2. Requirements Engineering: BRD, SRS, User Stories và Acceptance Criteria.
3. System Analysis: Use Case, Activity, Sequence và State Diagrams.
4. UX/UI và thiết kế tương tác.
5. Software Architecture, module boundaries và Architecture Decision Records (ADR).
6. Database Engineering: ERD, chuẩn hóa, schema, index và migration.
7. Implementation: frontend, backend, API, database, integration và refactoring.
8. Quality Engineering: test plan, test cases, unit, integration, API, E2E và kiểm thử phi chức năng khi phù hợp.
9. Build, CI/CD, release, packaging và DevOps.
10. Security, maintenance, documentation và project/project-team management.

Điều quan trọng không chỉ là AI tạo ra artifact hay code, mà là người dùng hiểu được **vì sao** một phương án được chọn, nó có ưu nhược điểm gì, có phương án thay thế nào và cách kiểm chứng ra sao.

### Tiêu chí đánh giá thành công

Ưu tiên đánh giá theo:
- Kiến thức và kỹ năng mới mà người dùng thực sự tiếp thu được.
- Giả thuyết được kiểm chứng, câu hỏi được giải đáp và bài học được ghi lại.
- Khả năng tự phân tích, thiết kế, đánh giá và giải quyết vấn đề ngày càng tốt hơn.
- Kinh nghiệm phối hợp nhiều Agent và hiểu rõ giới hạn của từng model/tool.
- Các quy trình, template, prototype và công cụ có thể tái sử dụng.
- Sản phẩm hữu ích được tạo ra, khi điều đó khả thi — đây là kết quả đáng khuyến khích, không phải thước đo duy nhất.

## 2. Nguyên tắc vận hành: Free-first

**Free-first · Quota-resilient · Token-efficient · Cloud-first**

Ưu tiên tận dụng tối đa các AI Agent và mô hình AI miễn phí hoặc có hạn mức sử dụng rộng rãi, đồng thời giảm sự phụ thuộc vào một nhà cung cấp hay một tài khoản duy nhất.

- Ưu tiên dịch vụ miễn phí, free tier có giá trị sử dụng thực tế, hạn mức rộng hoặc mô hình tính phí không dựa trên từng token/lượt gọi khi phù hợp.
- Duy trì nhiều nhà cung cấp độc lập và cơ chế chuyển tuyến dự phòng hợp lệ khi dịch vụ bị giới hạn hoặc gián đoạn.
- Chọn Agent theo năng lực đã kiểm chứng và loại công việc, không chọn chỉ dựa vào tên thương hiệu/model.
- Bảo toàn quota trả phí khan hiếm (đặc biệt là Codex) cho công việc khó, rủi ro cao hoặc đánh giá độc lập.
- Mọi trường hợp sử dụng dịch vụ trả phí đáng kể phải theo chính sách được người dùng phê duyệt.
- Theo dõi giới hạn thực tế: RPM, TPM, quota ngày/tháng, context/token cap, concurrency, fair-use và tình trạng khả dụng.
- Tiết kiệm tài nguyên bằng cách chia task vừa đủ, chỉ cung cấp context cần thiết, tái sử dụng kết quả an toàn, giới hạn retry và tránh gọi model không cần thiết.
- Ưu tiên inference trên cloud; không chạy local model mặc định để bảo vệ CPU, GPU và RAM của máy tính.

**Lưu ý thực tế:** “Free-first” không có nghĩa là giả định dịch vụ miễn phí sẽ vô hạn. Các nhà cung cấp có thể áp dụng rate limit, quota, context limit, concurrency cap hoặc thay đổi điều khoản. Cần xử lý bằng cách lập lịch, tối ưu mức sử dụng và chuyển sang nhà cung cấp dự phòng theo đúng điều khoản; không tìm cách né hoặc vượt giới hạn của nhà cung cấp.

## 3. Mô hình tổ chức AI workforce

Định hướng tổ chức là mô hình kết hợp:

- **Functional Departments:** các nhóm chuyên môn như Research & Product Discovery, Business/System Analysis, UX & Design, Architecture & Data, Software Engineering, Quality Engineering, DevOps & Security, Documentation & Knowledge Management.
- **Project / Experiment Squads:** tập hợp các Agent từ nhiều nhóm chuyên môn cho một câu hỏi nghiên cứu, thử nghiệm, prototype hoặc sản phẩm cụ thể.

Coding là một workstream quan trọng và có thể có khối lượng lớn, với các Agent phù hợp frontend, backend, database, integration, bug fixing, refactoring và test automation. Tuy nhiên, không mặc định mọi hoạt động đều phải dẫn đến code: có những câu hỏi được giải quyết tốt hơn bằng nghiên cứu, phân tích, benchmark, mô hình hóa hoặc một thử nghiệm nhỏ.

Có thể chạy song song các task độc lập sau khi đã thống nhất interface và quyền sở hữu file. Không chạy song song thiếu kiểm soát trên cùng file/branch hoặc làm quá tải máy tính. Mọi thử nghiệm nên có mục tiêu, giả thuyết, phạm vi, cách đo và kết luận để rút kinh nghiệm.

## 4. Quy trình phối hợp và học tập dự kiến

1. **Người dùng ra lệnh và xác định mục tiêu:** Người dùng là người chỉ huy, chọn vấn đề cần nghiên cứu/thử nghiệm hoặc sản phẩm muốn xây dựng; quyền quyết định cuối cùng luôn thuộc về người dùng.
2. **ChatGPT Web tư vấn và chuẩn bị hồ sơ:** ChatGPT cùng người dùng nghiên cứu, phân tích yêu cầu, phản biện lựa chọn, giải thích trade-offs và thiết kế hướng thực hiện. Khi đã đủ rõ, ChatGPT chuẩn bị Product/Experiment Brief và prompt Build hoàn chỉnh.
3. **Người dùng xem xét và phê duyệt:** Không chuyển sang bước dựng khung cho đến khi người dùng chấp thuận mục tiêu, phạm vi và phương án cần thiết.
4. **Google AI Studio Build dựng khung:** Người dùng chuyển brief/prompt đã duyệt cho Google AI Studio Build để tạo bộ khung dự án, cấu trúc nền tảng hoặc prototype ban đầu theo định hướng đã chốt. AI Studio có thể nêu phản biện, nhưng không được tự ý đổi mục tiêu/phạm vi/kiến trúc đã duyệt.
5. **GitHub tiếp nhận bàn giao:** Lưu code, báo cáo, manifest và commit SHA trong nhánh hoặc khu vực intake cô lập; không ghi trực tiếp vào canonical `main`.
6. **PowerShell Orchestrator điều phối giai đoạn tiếp theo:** Khi được xây dựng và bật, Orchestrator xác minh handoff, phân rã công việc, chọn Agent/provider, quản lý thực thi, kiểm tra chất lượng và tổng hợp kết quả.
7. **Người dùng tiếp tục phê duyệt các cổng quyết định:** AI tư vấn và thực thi trong phạm vi được giao; người dùng giữ quyền chấp thuận thay đổi quan trọng, merge/release và quyết định có tiếp tục thành sản phẩm hay dừng ở kết quả nghiên cứu.

Đây là luồng chuẩn cho những nhiệm vụ cần dựng nền tảng phần mềm. Với câu hỏi nghiên cứu nhỏ hoặc thử nghiệm không cần tạo project scaffold, có thể chỉ thực hiện các bước tư vấn/nghiên cứu phù hợp mà không ép buộc phải dùng AI Studio.

GitHub là nơi lưu trữ các artifact và trạng thái được chủ động ghi nhận; GitHub không tự đồng bộ nội dung chat riêng giữa các nền tảng AI.

Tài liệu handoff hiện có: [ai-coordination/handoff/README.md](ai-coordination/handoff/README.md). Quy trình này là một công cụ phối hợp có thể dùng khi phù hợp, không phải khuôn mẫu bắt buộc cho mọi thử nghiệm.

## 5. Case study ban đầu: Telegram Auto Backup – Desktop Edition

Telegram Auto Backup là dự án ban đầu được dùng làm case study để thực hành phân tích yêu cầu, thiết kế kiến trúc, lập trình, tích hợp, kiểm thử và đóng gói. Dự án có thể tiếp tục phát triển thành một sản phẩm hữu ích nếu quá trình thử nghiệm cho thấy điều đó khả thi. Nó không định nghĩa toàn bộ phạm vi của AI Software Factory và cũng không bắt buộc phải là sản phẩm thương mại.

Ứng dụng Windows desktop hướng tới sao lưu tự động hoặc thủ công thư mục và tệp lên Telegram thông qua Bot Authentication và MTProto, quản lý phiên bản bất biến bằng SHA-256 và hỗ trợ khôi phục an toàn.

### Kiến trúc sản phẩm hiện tại

- **React Renderer (`apps/desktop/renderer/`):** React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
- **Electron Desktop Shell (`apps/desktop/electron/`):** TypeScript Main & Preload, Windows System Tray, Notifications, quản lý tiến trình Java và cầu nối JSON-RPC (`stdin/stdout`).
- **Java 21 Core Backend (`backend/java/`):** Maven, SQLite (WAL), SHA-256 streaming, hàng đợi upload, retry/FloodWait, Crash Reconciliation (`correlation_id`), Windows Credential Manager/DPAPI và Telegram MTProto Client (ưu tiên TDLight Java — cần Spike kiểm chứng).

**Trạng thái dự án:** Đã hoàn thành Bước 1, Bước 2 và khắc phục các phát hiện đánh giá độc lập (`QA_CORRECTIONS.md`); kế hoạch Technical Spike đã được chuẩn bị. Xem [CURRENT_STATUS.md](CURRENT_STATUS.md) và [docs/development/technical-spike-plan.md](docs/development/technical-spike-plan.md) để biết trạng thái chi tiết.

### Lưu ý về workspace và dependencies

- Người dùng cuối **không** cần Gemini API Key hoặc dịch vụ AI bên ngoài để chạy ứng dụng desktop.
- Các dependency/biến môi trường tại root (`@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL`) chỉ thuộc phần khởi tạo mặc định của sandbox Google AI Studio Build và **không** được đóng gói vào ứng dụng desktop trong `apps/desktop/`.

## 6. Quyền kiểm soát và ranh giới an toàn

- Người dùng là người quyết định cuối cùng đối với hướng nghiên cứu, phạm vi thử nghiệm và việc có phát triển một ý tưởng thành sản phẩm hay không.
- Thay đổi code cần được cô lập, kiểm tra và đưa qua Pull Request theo quy trình của repository; không tự ý ghi trực tiếp vào nhánh `main` khi quy trình handoff yêu cầu nhánh riêng.
- Không tự động merge, deploy hoặc thực hiện thao tác Telegram thật khi chưa được cho phép.
- Agent chỉ nhận quyền truy cập tối thiểu cần thiết cho nhiệm vụ được giao.
- Không lưu API keys, Bot Tokens, API hashes, Telegram sessions, dữ liệu sao lưu thật, dữ liệu cá nhân hoặc bí mật trong GitHub.
- Không coi `.gitignore` là lớp bảo vệ duy nhất cho secrets.

### Kiểm tra bảo mật trước khi commit/push

1. Chạy `git status` và xác nhận không có `*.db`, `tdlib-db/`, `secrets.dat`, `*.session`, `.env`, `logs/` hoặc dữ liệu riêng tư ngoài ý muốn.
2. Chạy `git diff --cached` để kiểm tra Bot Token, API ID, API Hash, Chat ID, credentials và đường dẫn cá nhân thật.
3. Nếu phát hiện token/credential bị lộ, thu hồi hoặc xoay vòng ngay và xử lý lịch sử Git theo quy trình bảo mật phù hợp.

## 7. Trạng thái xây dựng AI Software Factory

- [x] Xác định mục tiêu tối thượng là học hỏi thông qua nghiên cứu, khám phá và thử nghiệm.
- [x] Xác định việc tạo prototype/sản phẩm là hướng đi khi khả thi, không phải nghĩa vụ bắt buộc.
- [x] Xác định Telegram Auto Backup là case study ban đầu.
- [x] Thống nhất nguyên tắc Free-first, quota-resilient và token-efficient.
- [x] Thiết lập tài liệu handoff ba giai đoạn để sử dụng khi phù hợp.
- [ ] Hoàn thiện mô hình tổ chức và danh mục vai trò AI Agent.
- [ ] Hoàn thiện AI Employee Registry và ma trận năng lực/provider.
- [ ] Thiết kế phương pháp quản lý nghiên cứu, thử nghiệm, bằng chứng và bài học.
- [ ] Thiết kế SDLC workflow và quality gates phù hợp cho cả prototype lẫn sản phẩm.
- [ ] Thiết kế chính sách Planner, Model Router, quota và fallback.
- [ ] Triển khai PowerShell Orchestrator sau khi thiết kế được người dùng phê duyệt.

Các mục chưa đánh dấu hoàn tất là công việc nghiên cứu/thiết kế/triển khai còn mở; không được hiểu là tính năng đã hoạt động.

---

**Project:** AI Software Factory  
**Ultimate objective:** Learn through research, exploration and experimentation  
**Possible outcome:** Useful prototypes and products when feasible  
**Operating philosophy:** Free-first · Quota-resilient · Token-efficient · Cloud-first
