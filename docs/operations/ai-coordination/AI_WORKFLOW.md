# Quy trình phát triển sản phẩm bằng MultiAiChat

**Nguồn chuẩn:** [Product Development Workflow](../../product-development-workflow.md).

1. Người dùng nhập yêu cầu, dữ liệu, mục tiêu và ràng buộc.
2. Người dùng chọn các AI WebView/provider đã tích hợp và phân công nhiệm vụ riêng.
3. MultiAiChat điều phối, theo dõi và thu thập phản hồi.
4. Workspace tổng hợp kết quả, giữ nguồn gốc và chỉ ra mâu thuẫn.
5. Tạo tài liệu/artefact để người dùng kiểm tra.
6. Người dùng chọn thư mục local hoặc GitHub repo/branch làm đích bàn giao.
7. Mở dự án trong IntelliJ IDEA hoặc VS Code; dùng AI assistant trong IDE để triển khai.
8. Build, run, test; đưa lỗi/kết quả trở lại MultiAiChat để cải tiến.

Không áp dụng quy tắc cố định về số round, danh sách model, vai trò AI hay pipeline hai prompt. Người dùng chọn AI và cách phân công theo từng công việc.

Các tích hợp filesystem, GitHub write, IDE, terminal và build/test phải được xác minh bằng PoC. Không giả định AI WebView có quyền thao tác máy cục bộ.

Bảo mật: không commit credential, cookie, token, session secret, dữ liệu cá nhân hoặc transcript riêng vào repository public.
