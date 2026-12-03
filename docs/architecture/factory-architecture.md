# Kiến trúc AI Software Factory

**Mô hình hiện hành:** MultiAiChat@LongLou là công cụ trung tâm để phối hợp nhiều AI và điều hành workflow phát triển sản phẩm. Không sử dụng mô hình kiến trúc năm tầng.

## Kiến trúc sản phẩm

- **MultiAiChat@LongLou:** ứng dụng desktop hiện có; giữ WebView/providers, adapters, workflow modes, UI, session và cơ chế gửi/nhận.
- **Task Assignment:** người dùng chọn AI và giao nhiệm vụ riêng.
- **Response Collection & Consolidation:** thu thập phản hồi có nguồn gốc, đối chiếu, tổng hợp và giữ lại bất đồng.
- **Document & Artifact Output:** tạo bộ tài liệu và file phục vụ phát triển.
- **Project Handoff:** bàn giao có kiểm soát đến thư mục local hoặc repository GitHub.
- **IDE Development:** tiếp tục làm việc trong IntelliJ IDEA hoặc VS Code, tận dụng AI coding assistant có sẵn.
- **Build/Run/Test & Feedback:** chạy thử, ghi nhận lỗi và quay lại MultiAiChat để cải tiến.

## Workflow chuẩn

Xem [Multi-AI Product Development Workflow](../product-development-workflow.md).

## Nguyên tắc kiến trúc

1. Không thay thế MultiAiChat bằng một hệ thống AI Builder khác.
2. Không tạo thêm tầng kiến trúc hoặc các ứng dụng điều phối song song.
3. Không xây IDE riêng; IDE của người dùng là nơi phát triển và chạy sản phẩm.
4. Tận dụng code và chức năng hiện có; chỉ bổ sung năng lực còn thiếu.
5. Chỉ coi tích hợp IDE, filesystem, GitHub write, terminal và build/test là đã có sau khi PoC thành công.
6. Giữ nguyên các project và source code hiện có trong monorepo.
