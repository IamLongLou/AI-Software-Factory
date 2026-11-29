# Các quyết định đã được chấp thuận — AI Memory và Orchestrator

Chỉ các quyết định Product Owner đã chấp thuận rõ ràng mới được ghi tại đây. Ý tưởng đề xuất phải nằm ngoài tệp này cho đến khi được chấp thuận.

## MEM-001 — Hai không gian bộ nhớ tách biệt

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Duy trì hai không gian bộ nhớ độc lập, có mục đích và quyền truy cập khác nhau.

1. **Bộ nhớ thảo luận ChatGPT:** repository Private riêng, dành cho hội thoại dài hạn giữa người dùng và ChatGPT Web, ý tưởng, phương án, phân tích, prompt nội bộ, chủ đề còn mở và điểm lưu.
2. **AI Software Factory:** repository Public và cũng là hồ sơ vận hành AI Team, lưu tài liệu kỹ thuật/vận hành, yêu cầu đã duyệt, trạng thái triển khai, task, code, bằng chứng test, handoff và báo cáo đã được phép công khai.

**Ranh giới:** Agent và Orchestrator không được truy cập Bộ nhớ thảo luận ChatGPT. Chỉ quyết định/yêu cầu đã duyệt và đã làm sạch được chuyển qua cầu nối. Không đưa transcript hoặc prompt nội bộ lên Public.

## MEM-002 — Cách tạo điểm lưu cho Bộ nhớ thảo luận ChatGPT

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Ưu tiên điểm lưu theo cột mốc và tóm tắt phiên có cấu trúc thay vì lưu nguyên văn mọi tin nhắn.

Điều kiện tạo điểm lưu:
- Quyết định quan trọng đã được duyệt.
- Cột mốc thiết kế hoặc nghiên cứu có ý nghĩa.
- Thay đổi nội dung công việc đang thực hiện.
- Trở ngại quan trọng hoặc cách giải quyết đã xác minh.
- Người dùng báo hiệu phiên sắp kết thúc.

**Giới hạn:** ChatGPT Web không thể chắc chắn phát hiện thời điểm đóng tab hoặc chạy đồng bộ nền sau khi phiên kết thúc. Khi GitHub integration khả dụng, lưu qua kết nối trong lúc phiên còn hoạt động; nếu không, thông báo rõ bước thủ công cần làm.

## MEM-003 — AI Software Factory là nguồn dữ liệu vận hành chuẩn

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Repository AI Software Factory là nguồn dữ liệu chuẩn cho triển khai và vận hành của AI Team. Lưu trạng thái hiện tại, quyết định đã duyệt, handoff, task, báo cáo test và tham chiếu commit/PR tại đây. Vì repository Public, chỉ ghi thông tin đã được phép công khai.

## MEM-004 — Quy trình sản phẩm ba giai đoạn

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:**
1. Người dùng + ChatGPT Web xác định sản phẩm và yêu cầu đã duyệt; prompt trao đổi/thử nghiệm nội bộ được lưu riêng.
2. Google AI Studio tạo nền tảng ban đầu và bàn giao qua GitHub intake cô lập.
3. Người dùng mở PowerShell Orchestrator và nêu mục tiêu tiếp theo; Orchestrator xác minh, phân rã, định tuyến, điều phối và báo cáo.

## MEM-005 — Quyền kiểm soát của con người và bảo vệ tài nguyên

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:**
- Người dùng là Product Owner và người phê duyệt cuối cùng.
- Không ghi trực tiếp vào \`main\` chuẩn, không tự động merge/deploy và không thao tác Telegram thật khi chưa duyệt.
- Ưu tiên suy luận model từ xa; mặc định không chạy model cục bộ.
- Mặc định một coding agent hoạt động tại một thời điểm.
- Dành quota Codex cho công việc khó hoặc có tác động lớn.
- Không để lộ API key hoặc dữ liệu riêng tư trong log/artifact công khai.

## MEM-006 — Không tự động sao chép toàn bộ hội thoại thô

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Không đồng bộ từng tin nhắn chat riêng lên GitHub. Lưu bản tóm tắt hữu ích, có cấu trúc, phân biệt rõ quyết định đã duyệt, đề xuất, câu hỏi còn mở và bối cảnh lịch sử trong repository Private.

## MEM-007 — Ranh giới kiểm soát Execution Gateway

**Trạng thái:** ĐÃ CHẤP THUẬN — chỉ giới hạn trong ba ranh giới dưới đây  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng đã chọn Workspace isolation, Gateway-only execution và Restricted GUI trong buổi thảo luận thiết kế.

**Quyết định:**
1. **Workspace isolation:** AI Agent chỉ làm việc trong Workspace dự án/lần chạy được cấp quyền rõ ràng; không được truy cập tự do toàn bộ ổ đĩa.
2. **Gateway-only execution:** mọi hành động trên máy tính (CLI, filesystem, Git, package manager và GUI) phải đi qua Execution Gateway. Agent không được có đường thực thi riêng để vượt Gateway.
3. **Restricted GUI:** tự động hóa GUI chỉ trong ứng dụng/cửa sổ đã được allowlist rõ ràng; không mặc định cho phép điều khiển toàn bộ Desktop.

**Giới hạn phạm vi:** Chấp thuận này không phê duyệt toàn bộ đề xuất Execution Gateway v0.2, việc viết code, cơ chế bảo mật Windows, ngôn ngữ/framework triển khai, cài package hoặc bất kỳ thay đổi hệ thống Windows nào. Cơ chế kỹ thuật và policy chi tiết vẫn là đề xuất cho đến khi được rà soát và chấp thuận riêng.

**Bridge record:** \`ai-coordination/memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md\`

## MEM-008 — Factory Monorepo và cô lập project

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng đồng ý kế hoạch hợp nhất repository và yêu cầu tài liệu/quy định Factory dùng chung nằm ở root, còn Telegram và mọi project tương lai nằm trong thư mục \`projects/\` riêng.

**Quyết định:**
- \`IamLongLou/AI-Software-Factory\` là Factory monorepo bao trùm.
- Root và \`ai-coordination/\` chứa quản trị Factory, quy tắc, trạng thái, quy trình, mẫu biểu và bộ nhớ vận hành AI Team dùng chung.
- Mỗi sản phẩm/thử nghiệm nằm dưới \`projects/<project-id>/\`.
- Telegram Auto Backup là project đầu tiên tại \`projects/telegram-auto-backup/\`.
- Mã nguồn, dependency, build/scaffold, tài liệu, kiểm thử, task board và trạng thái riêng phải nằm trong thư mục project.
- Project tương lai phải đăng ký trong PROJECTS.md, không được đặt tệp đặc thù sản phẩm trực tiếp tại root.

**Giới hạn phạm vi:** Quyết định này chấp thuận ranh giới tổ chức monorepo. Không đồng nghĩa với việc thay đổi kiến trúc sản phẩm, bắt đầu Telegram Technical Spike, triển khai Orchestrator/Gateway hoặc tự động phê duyệt các thao tác merge khác.

**Triển khai di chuyển:** PR #4 đã merge vào \`main\`; merge commit \`4353e18fd59646e8c43b4d0796c4382c94582601\`.

## MEM-009 — Chính sách công khai và riêng tư của hai repository

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Ngày:** 2026-11-30

**Quyết định:**
- \`AI-Software-Factory\` được để Public theo chủ ý người dùng. Nội dung công khai gồm tài liệu kỹ thuật, kiến trúc, quy trình, AI Agent/provider thực sự sử dụng, mô hình làm việc, trạng thái project, mục tiêu hoàn thành, kết quả kiểm thử, bằng chứng và bài học có thể chia sẻ.
- Repository Bộ nhớ thảo luận ChatGPT giữ Private. Nơi này lưu hội thoại theo phiên, prompt trao đổi/thử nghiệm nội bộ, bản nháp, ý tưởng, phân tích riêng và quá trình hình thành quyết định.
- Không đưa transcript hoặc prompt nội bộ lên repository Public.
- Chỉ chuyển tài liệu kỹ thuật/vận hành đã được người dùng chấp thuận công khai và đã loại bỏ nội dung riêng tư.
- Không lưu credential thô trong cả hai repository; secret xác thực phải được bảo vệ bằng cơ chế quản lý secret phù hợp.

Tên repository và tên dự án được giữ nguyên.
