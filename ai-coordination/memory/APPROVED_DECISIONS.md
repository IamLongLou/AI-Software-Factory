# Các quyết định đã được chấp thuận — AI Software Factory

Chỉ các quyết định Product Owner đã chấp thuận rõ ràng mới được ghi tại đây. Ý tưởng đề xuất phải nằm ngoài tệp này cho đến khi được chấp thuận.

## MEM-003 — AI Software Factory là nguồn dữ liệu vận hành chuẩn

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Repository AI Software Factory là nguồn dữ liệu chuẩn cho triển khai và vận hành của AI Team. Lưu trạng thái hiện tại, quyết định đã duyệt, handoff, task, báo cáo test và tham chiếu commit/PR tại đây. Chỉ ghi thông tin kỹ thuật/vận hành đã được phép công bố.

## MEM-004 — Quy trình sản phẩm ba giai đoạn

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:**
1. Người dùng + ChatGPT Web xác định sản phẩm, yêu cầu và phạm vi.
2. Google AI Studio tạo nền tảng ban đầu theo brief đã được duyệt và bàn giao qua GitHub intake cô lập.
3. Người dùng mở PowerShell Orchestrator và nêu mục tiêu tiếp theo; Orchestrator xác minh, phân rã, định tuyến, điều phối và báo cáo.

## MEM-005 — Quyền kiểm soát của con người và bảo vệ tài nguyên

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:**
- Người dùng là Product Owner và người phê duyệt cuối cùng.
- Không ghi trực tiếp vào \`main\` chuẩn, không tự động merge/deploy và không thao tác Telegram thật khi chưa duyệt.
- Ưu tiên suy luận model từ xa; mặc định không chạy model cục bộ.
- Mặc định một coding agent hoạt động tại một thời điểm.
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

**Hồ sơ quyết định:** \`ai-coordination/memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md\`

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
