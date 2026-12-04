# AI_CONTEXT.md — Repository Context

Repository `IamLongLou/AI-Software-Factory` là nơi lưu tài liệu định hướng và nhiều project. Repository hiện ở chế độ Public; mọi nội dung commit phải được xem là công khai.

## Hướng sản phẩm hiện tại

**MultiAiChat@LongLou là công cụ chính để điều phối quá trình phát triển sản phẩm bằng nhiều AI.** Workflow chuẩn nằm tại [docs/product-development-workflow.md](docs/product-development-workflow.md).

Luồng: người dùng nhập yêu cầu → chọn các AI WebView/provider đã tích hợp → giao nhiệm vụ riêng → điều phối và thu thập phản hồi → tổng hợp/đối chiếu → tạo tài liệu và artefact → bàn giao vào local folder hoặc GitHub → mở bằng IntelliJ IDEA/VS Code → dùng AI assistant trong IDE để phát triển → build/run/test → đưa kết quả về MultiAiChat để cải tiến.

## Nguyên tắc làm việc

- Tận dụng MultiAiChat hiện có: WebView/providers, workflow modes, cơ chế gửi/nhận, UI và persistence. Không viết lại các phần đã có nếu không có yêu cầu cụ thể.
- Không dùng mô hình 5 tầng hoặc các quy trình cũ làm kiến trúc hiện hành.
- Không dựng một Builder, Factory Orchestrator hoặc IDE riêng để thay thế MultiAiChat và IDE người dùng đang sử dụng.
- Code Mode (định hướng chọn: tích hợp SDK/runtime sau workflow và connector boundary) là năng lực thực thi/điều phối công cụ tùy chọn, không phải MCP replacement, workflow engine mới hay Factory Orchestrator riêng. Chi tiết: [Cloudflare Code Mode Integration](docs/architecture/cloudflare-code-mode-integration.md).
- MCP vẫn là giao thức connector được hỗ trợ; giữ direct MCP cho công cụ nhỏ/chuyên biệt và dùng Code Mode khi cần phối hợp nhiều thao tác qua code.
- Người dùng chọn AI, giao nhiệm vụ, kiểm tra kết quả và quyết định nơi bàn giao.
- Giữ phản hồi gốc và nguồn gốc của từng kết quả; bản tổng hợp phải thể hiện mâu thuẫn, thiếu sót và nội dung chưa xác minh.
- Phân biệt ý tưởng, đề xuất, quyết định đã chấp thuận và khả năng đã được kiểm chứng.
- Mọi tích hợp local filesystem, GitHub write, IDE launch/control, terminal, build/run/test cần PoC thực tế và quyền rõ ràng. Không giả định WebView AI tự có quyền truy cập máy hoặc IDE.
- Không tự sửa project khác ngoài phạm vi task được giao.

## Bảo toàn project và Git

- Giữ nguyên source code, license, notices, dependencies, build/test configuration và lịch sử Git của mọi project hiện có.
- Mỗi project nằm dưới `projects/<project-id>/`; tuân theo README, AI_CONTEXT và PROJECT_STATE riêng của project.
- Không ghi trực tiếp lên `main`; dùng branch và Pull Request.
- Không force-push, viết lại lịch sử, auto-merge, release hoặc deploy nếu không được yêu cầu rõ.
- Trước khi ghi vào repository đích, xác minh owner/repo/branch, hiển thị danh sách file thay đổi và yêu cầu xác nhận khi có ghi đè hoặc push.

## Bảo mật

- Không commit API key, password, token, cookie, private key, session, browser profile, transcript riêng, dữ liệu người dùng thật hoặc file backup chứa dữ liệu riêng.
- Không bypass login, paywall, rate limit, quota hoặc cơ chế bảo vệ của provider.
- Không tự cấp thêm quyền, bật billing hoặc gửi private context sang dịch vụ ngoài khi chưa được phép.
- Code Mode chỉ được gọi typed connector được inject; không cấp arbitrary network, shell hoặc local filesystem. Gateway phải xác thực từng operation, phê duyệt side effect, audit, giới hạn tài nguyên và hỗ trợ pause/stop/revoke.
- Không bật local process/filesystem/IDE execution trước khi Gateway đáp ứng MEM-007: workspace isolation và gateway-only execution cùng least privilege, approval, audit, pause/stop/revoke và recovery.
- Quyền riêng tư mạng toàn hệ thống dùng VPN full-tunnel ở cấp Windows để bảo vệ đường truyền chung của các workflow local; MultiAiChat chỉ có thể bổ sung Network Privacy Manager theo hướng đọc trạng thái, độc lập nhà cung cấp, không tự cài/cấu hình VPN. VPN Windows không bao phủ executor chạy trên cloud và không thay thế Egress Gateway/MEM-007. Chi tiết: [System-wide Network Privacy](docs/architecture/system-wide-network-privacy.md).
- Dùng dữ liệu giả lập trong kiểm thử nếu không có kế hoạch dữ liệu an toàn được duyệt.

## Cập nhật tài liệu

Khi hướng phát triển thay đổi, cập nhật workflow trung tâm, README và project state có liên quan. Không duy trì nhiều tài liệu kiến trúc mâu thuẫn hoặc tái lập mô hình tầng đã bị thay thế.
