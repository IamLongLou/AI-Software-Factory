# Multi-AI Product Development Workflow

**Trạng thái:** Hướng phát triển mới do Product Owner xác định ngày 2026-12-03. Đây là định hướng sản phẩm; các tích hợp IDE/GitHub và tự động hóa phải được xác minh trước khi tuyên bố đã hoạt động.

## Mục tiêu

Phát triển chính ứng dụng **MultiAiChat@LongLou** thành trung tâm phối hợp để người dùng dùng các AI WebView/provider đã tích hợp, giao việc riêng cho từng AI, thu nhận và tổng hợp kết quả thành bộ tài liệu/artefact, sau đó bàn giao sang repository và IDE để tiếp tục lập trình, chạy thử và hoàn thiện sản phẩm.

Không xây một Factory Orchestrator tách rời, không thay thế AI WebView hiện có bằng API model mới, không tạo thêm tầng kiến trúc và không dựng một IDE mới bên trong ứng dụng.

## Luồng làm việc đầu-cuối

1. **User Input** — Người dùng tạo yêu cầu/dự án, nhập mục tiêu, bối cảnh, dữ liệu, phạm vi và ràng buộc.
2. **AI & Task Assignment** — Người dùng chọn các mô hình AI hiện có trong workspace và giao nhiệm vụ cụ thể cho từng AI. Mỗi nhiệm vụ có mục tiêu, đầu vào, đầu ra mong muốn và quan hệ phụ thuộc nếu có.
3. **Multi-AI Execution** — MultiAiChat điều phối các AI qua WebView/adapters và workflow hiện có; theo dõi trạng thái, giữ nguyên phản hồi gốc và nhận biết lỗi/thiếu phản hồi. Có thể chạy song song hoặc theo thứ tự phù hợp.
4. **Collect & Consolidate** — Thu thập câu trả lời, tài liệu, đề xuất, nội dung thiết kế và artefact từ từng AI. Tổng hợp, đối chiếu mâu thuẫn, chỉ ra phần thiếu/chưa xác minh; phân biệt nội dung gốc, suy luận, đề xuất và nội dung người dùng chấp thuận.
5. **Document & Artifact Output** — Tạo bộ đầu ra có cấu trúc, có thể gồm DOCX/Markdown, yêu cầu, đặc tả sản phẩm, kiến trúc, UI/UX, kế hoạch triển khai, test plan, source hoặc file hỗ trợ. Không mặc định mọi dự án đều cần mọi tài liệu.
6. **Project Handoff** — Người dùng chọn đích bàn giao: thư mục local, repository GitHub mới hoặc repository hiện có. Hiển thị trước danh sách file/thay đổi và đích ghi. Không ghi đè, push, commit hay thay đổi branch từ một thao tác mơ hồ; yêu cầu xác nhận rõ khi có tác động lên repository.
7. **IDE Development** — Người dùng mở project/tài liệu trong IDE như IntelliJ IDEA hoặc VS Code. AI coding assistant sẵn có trong IDE được dùng để đọc đặc tả, triển khai code, sửa lỗi và phát triển tiếp. MultiAiChat không giả định WebView AI tự có quyền truy cập filesystem hoặc điều khiển IDE.
8. **Build, Run & Test** — Chạy ứng dụng trong IDE/môi trường dự án, quan sát kết quả, thực hiện test và ghi nhận lỗi/bằng chứng.
9. **Feedback Loop** — Người dùng có thể đưa lỗi, kết quả chạy, diff hoặc yêu cầu mới trở lại MultiAiChat; phân công lại cho các AI phân tích, phản biện và đề xuất vòng cải tiến tiếp theo.

## Vai trò của các thành phần

| Thành phần | Vai trò |
|---|---|
| MultiAiChat@LongLou | Trung tâm nhập yêu cầu, chọn AI, giao việc, điều phối, thu thập và tổng hợp |
| AI WebView/providers hiện có | Nghiên cứu, phân tích, thiết kế, phản biện và tạo nội dung theo nhiệm vụ |
| Collector & Consolidator | Lưu phản hồi theo từng AI/nhiệm vụ, đối chiếu và tạo đầu ra hợp nhất |
| Document/Artifact output | Tài liệu và file có thể kiểm tra, chỉnh sửa, xuất hoặc bàn giao |
| Local folder / GitHub | Nơi lưu dự án, tài liệu, source và lịch sử phiên bản |
| IntelliJ IDEA / VS Code | IDE thực thi phát triển, build, run, debug và test |
| AI assistant trong IDE | Hỗ trợ coding trực tiếp trong ngữ cảnh dự án |
| Người dùng | Chọn nhiệm vụ, kiểm tra kết quả, quyết định bàn giao và nghiệm thu |

## Nguyên tắc thiết kế

- **Reuse-first:** giữ nguyên ứng dụng, WebView/provider adapters, các chế độ workflow, cơ chế gửi/nhận và UI hiện có; chỉ bổ sung phần còn thiếu.
- **User-directed assignment:** người dùng chọn AI và phân công; hệ thống không tự áp đặt danh sách mô hình hay vai trò cố định.
- **Traceable outputs:** mỗi phần tổng hợp phải truy ngược được về AI/nhiệm vụ/phản hồi nguồn; không làm mất câu trả lời gốc.
- **No false consensus:** phát hiện và thể hiện mâu thuẫn; không tự biến nhiều ý kiến khác nhau thành một kết luận giả.
- **Human-controlled handoff:** xem trước nội dung và đích đến trước khi ghi file/push Git.
- **IDE is the development environment:** tận dụng IDE và AI assistant người dùng đang có; không xây IDE thay thế.
- **Capability honesty:** mọi khả năng kết nối, tự động ghi file, mở IDE, chạy lệnh hoặc lấy kết quả phải được PoC trên môi trường thật. Nếu chưa xác minh thì ghi rõ là chưa triển khai/chưa xác minh.
- **Keep project code intact:** thay đổi định hướng Factory không được xóa, di chuyển hoặc viết lại source code của các project đang có.
- **Security:** không đưa credential, cookie, token, session secret, dữ liệu cá nhân hoặc transcript riêng vào repository public. Tôn trọng quyền truy cập và điều khoản của từng AI provider.

## Các năng lực cần phát triển trong MultiAiChat

1. Task assignment UI: chọn AI, tạo nhiệm vụ riêng, xác định đầu ra và theo dõi trạng thái.
2. Response collection: thu thập phản hồi đầy đủ, gắn với đúng AI, nhiệm vụ và lượt chạy.
3. Consolidation workspace: xem từng kết quả, so sánh, xử lý mâu thuẫn và tạo bản tổng hợp.
4. Document/artifact generation: xuất DOCX/Markdown và các file dự án phù hợp.
5. Project destination: chọn local folder hoặc GitHub repo/branch, xem trước thay đổi.
6. IDE handoff: mở đúng project/thư mục/tài liệu trong IDE; xác minh phương thức tích hợp trên IntelliJ và VS Code.
7. Feedback import: đưa kết quả build/test, lỗi và yêu cầu sửa trở lại workspace.

## Phạm vi chưa được mặc định

Chưa chốt công nghệ kết nối IDE, giao thức extension/agent, cách tự động mở IDE, quyền filesystem/terminal, cơ chế tạo/sửa file trực tiếp, đồng bộ GitHub hay cách lấy trạng thái chạy thử. Những điểm này cần được nghiên cứu và thử nghiệm riêng; không được coi là tính năng đã có chỉ vì đã mô tả trong workflow.

## Tiêu chí hoàn thành một vòng phát triển

- Người dùng giao được các nhiệm vụ riêng cho các AI đã chọn.
- Workspace thu được phản hồi đúng AI/nhiệm vụ và giữ được nguồn gốc.
- Có bản tổng hợp thể hiện điểm chung, khác biệt, mâu thuẫn và phần còn mở.
- Xuất được tài liệu/artefact để người dùng kiểm tra.
- Bàn giao đúng thư mục/repository/branch mà người dùng chọn.
- Mở được project trong IDE mục tiêu và tiếp tục làm việc bằng AI assistant trong IDE.
- Có thể chạy thử, ghi nhận kết quả và quay lại workspace để cải tiến.
