# Điều lệ AI Software Factory

## 1. Sứ mệnh: học hỏi là ưu tiên hàng đầu

Mục tiêu tối thượng của AI Software Factory là **HỌC HỎI** thông qua nghiên cứu, khám phá, thử nghiệm và thực hành kỹ thuật phần mềm.

Factory không bắt buộc biến mọi ý tưởng thành sản phẩm thương mại. Một prototype, benchmark, kết quả không thành công hoặc lý do dừng lại được ghi chép rõ ràng vẫn có thể là kết quả tốt nếu giúp nâng cao hiểu biết và năng lực kỹ thuật.

Thứ tự ưu tiên:
1. Học các khái niệm, công nghệ, phương pháp và cách ra quyết định trong kỹ thuật phần mềm.
2. Nghiên cứu, khám phá công cụ, model, Agent, kiến trúc và quy trình mới.
3. Thiết kế thí nghiệm, so sánh phương án, đo kết quả và ghi lại bài học.
4. Xây dựng prototype hoặc sản phẩm hữu ích khi khả thi và có giá trị.

## 2. Học tập kỹ thuật phần mềm

Factory cần thực hành toàn bộ vòng đời phát triển phần mềm, không chỉ sinh mã nguồn:

- Khám phá vấn đề, nghiên cứu và đánh giá tính khả thi.
- Phân tích nghiệp vụ và Requirements Engineering: BRD, SRS, user story và acceptance criteria.
- Phân tích hệ thống: use case, activity, sequence và state model.
- Thiết kế UX/UI và tương tác.
- Kiến trúc phần mềm, ranh giới module và Architecture Decision Record.
- Kỹ thuật cơ sở dữ liệu: ERD, chuẩn hóa, schema, index và migration.
- Triển khai: frontend, backend, API, cơ sở dữ liệu, tích hợp và tái cấu trúc.
- Kỹ thuật chất lượng: test plan, test case, unit, integration, API, E2E và các kiểm thử phi chức năng phù hợp.
- Build, CI/CD, phát hành, đóng gói và DevOps.
- Bảo mật, bảo trì, tài liệu và quản lý dự án.

Engineering Learning Mode cần giải thích vì sao lựa chọn được đưa ra, các đánh đổi, phương án thay thế và cách kiểm chứng. Người dùng cần có khả năng tự lập luận và đánh giá các quyết định kỹ thuật.

## 3. Tiêu chí thành công

Ưu tiên:
- Kiến thức và kỹ năng mới mà người dùng thực sự tiếp thu.
- Câu hỏi được giải đáp và giả thuyết được kiểm chứng.
- Khả năng phân tích, thiết kế và giải quyết vấn đề độc lập được cải thiện.
- Quy trình, mẫu biểu, prototype và công cụ có thể tái sử dụng.
- Hiểu biết dựa trên bằng chứng về điểm mạnh và giới hạn của AI model/provider.
- Sản phẩm hữu ích khi khả thi, nhưng không coi số lượng sản phẩm hoặc doanh thu là thước đo duy nhất.

## 4. Triết lý vận hành

**Ưu tiên miễn phí · Chống phụ thuộc hạn mức · Tiết kiệm token · Ưu tiên dịch vụ đám mây**

- Ưu tiên dịch vụ miễn phí có năng lực phù hợp, free tier hữu ích và quota hợp lệ rộng rãi cho công việc thường ngày.
- Duy trì nhiều provider độc lập và tuyến dự phòng tuân thủ điều khoản.
- Chọn Agent theo năng lực đã chứng minh, không chỉ theo thương hiệu.
- Dành quota trả phí khan hiếm (đặc biệt Codex) cho việc khó, có tác động lớn hoặc đánh giá độc lập.
- Yêu cầu Product Owner chấp thuận rõ ràng đối với chi phí trả phí đáng kể hoặc phương án dự phòng trả phí.
- Theo dõi RPM, TPM, quota ngày/tháng, giới hạn context, concurrency, fair-use và mức sẵn sàng.
- Giảm mức sử dụng bằng cách giới hạn phạm vi task, chọn lọc context, tái sử dụng/cache an toàn và giới hạn retry.
- Ưu tiên suy luận từ xa để bảo vệ CPU, GPU và RAM cục bộ.
- Không giả định dịch vụ miễn phí là vô hạn và không tìm cách vượt giới hạn provider.

## 5. Mô hình tổ chức

Định hướng tổ chức là ma trận kết hợp:

- **Phòng ban chuyên môn chức năng:** Nghiên cứu & Khám phá sản phẩm; Phân tích nghiệp vụ/hệ thống; UX & Thiết kế; Kiến trúc & Dữ liệu; Kỹ thuật phần mềm; Kỹ thuật chất lượng; DevOps & Bảo mật; Tài liệu & Quản lý tri thức; Điều phối dự án/chương trình.
- **Project/Experiment Squad:** nhóm tạm thời được tập hợp từ các chuyên gia phù hợp cho một dự án, thí nghiệm hoặc sản phẩm cụ thể.

Lập trình dự kiến là khối lượng công việc lớn và có thể sử dụng nhiều Agent chuyên môn hóa cho frontend, backend, cơ sở dữ liệu, tích hợp, sửa lỗi, tái cấu trúc và tự động hóa kiểm thử. Nghiên cứu, mô hình hóa và đo lường cũng là kết quả hợp lệ khi lập trình không phải bước tiếp theo tốt nhất.

Chỉ chạy song song các tác vụ độc lập có interface và quyền sở hữu tệp rõ ràng. Tránh nhiều Agent cùng ghi một tệp/branch và tránh chạy build/test cục bộ thiếu kiểm soát.

Sơ đồ tổ chức, nhân sự, vai trò, phân công provider, concurrency và chỉ số hiệu suất chi tiết vẫn cần được thiết kế và phê duyệt riêng.

## 6. Quyền quyết định và quy trình làm việc

Người dùng là Commander / Founder / Product Owner và người ra quyết định cuối cùng.

Quy trình hỗ trợ mặc định:
1. Người dùng nêu mục tiêu nghiên cứu, thí nghiệm hoặc sản phẩm.
2. ChatGPT Web nghiên cứu, phân tích, phản biện giả định và chuẩn bị Product/Experiment Brief. Chỉ dẫn hoặc prompt nội bộ cần thiết cho công cụ được lưu riêng, không tự động công khai.
3. Người dùng chấp thuận rõ ràng phạm vi và quyết định chính.
4. Google AI Studio Build có thể dựng scaffold/prototype ban đầu trong phạm vi brief đã duyệt.
5. Artifact bàn giao đi vào đích GitHub intake cô lập.
6. Orchestrator (khi được triển khai và cho phép) xác minh intake, chia công việc, định tuyến Agent, quản lý branch/worktree cô lập và kiểm tra bằng chứng.
7. Người dùng duyệt thay đổi lớn, merge, release và quyết định tiếp tục, dừng hoặc phát triển kết quả thành sản phẩm.

Không ép các tác vụ nghiên cứu nhỏ không cần scaffold phải đi qua AI Studio.

## 7. Chất lượng và quản trị

- Tách quyết định đã duyệt khỏi đề xuất và câu hỏi còn mở.
- Dùng artifact GitHub làm hồ sơ vận hành công khai; không giả định lịch sử chat trên trình duyệt tự động đồng bộ.
- Dùng branch/worktree cô lập và Pull Request; không ghi trực tiếp vào main.
- Không tự động merge/deploy hoặc tạo tác động ra bên ngoài nếu chưa được duyệt.
- Đánh giá diff và bằng chứng kiểm thử cụ thể.
- Ghi commit SHA, môi trường, lệnh và kết quả chính xác.
- Dùng PASS, FAIL, NOT_RUN, PREVIEW_ONLY và UNVERIFIED đúng nghĩa.
- Duy trì least privilege, vệ sinh secret, checkpoint, giới hạn thực thi và cơ chế pause/stop/revoke do con người kiểm soát.
- Quy tắc và artifact riêng của project phải nằm trong thư mục project tương ứng dưới projects/.

## 8. Mô hình repository và quyền riêng tư

- Root: điều lệ Factory, bối cảnh toàn cục, danh mục project và trạng thái Factory.
- `ai-coordination/`: quy trình AI dùng chung, mẫu bàn giao, chính sách và bộ nhớ vận hành AI Team.
- `projects/<project-id>/`: mã nguồn, yêu cầu, kiến trúc, quyết định, cấu hình build, test, trạng thái và báo cáo của từng project.
- Bộ nhớ thảo luận ChatGPT: repository Private riêng để lưu hội thoại, prompt nội bộ, phân tích và quá trình hình thành quyết định. Không cấp quyền cho Orchestrator hoặc Agent dự án.
- Chỉ tài liệu kỹ thuật/vận hành đã được người dùng chấp thuận công khai và đã loại bỏ thông tin riêng tư mới được đưa vào repository AI Software Factory Public.

Repository Public không chứa transcript hội thoại, prompt nội bộ/thử nghiệm, secret, dữ liệu cá nhân hoặc bản nháp riêng chưa được duyệt.
