# Mô hình vận hành AI Software Factory — năm tầng

**Ngày cập nhật:** 2026-11-30  
**Trạng thái:** Luồng Tầng 1–4 được Product Owner làm rõ; Tầng 5 đang thiết kế. Gateway và các năng lực tự động hóa chưa mặc nhiên được triển khai.

## 1. Vai trò của Product Owner

Product Owner là người khởi tạo ý tưởng, điều hành Ban tham mưu, duyệt brief/decision, kiểm tra đầu ra Builder, cấp quyền cho local agents và phê duyệt bàn giao/merge/release/deploy. AI không được tự đổi scope, tự cấp quyền hoặc tự thực hiện thao tác rủi ro ngoài policy.

## 2. Luồng vận hành chuẩn

### Tầng 1 — Khởi tạo ý tưởng và nghiên cứu SRC
1. Product Owner trao đổi ý tưởng với ChatGPT Web.
2. ChatGPT giúp làm rõ vấn đề và gợi ý các nguồn SRC cần tìm.
3. Product Owner tự tải/chọn nguồn SRC.
4. Đưa nguồn SRC lên NotebookLM để nghiên cứu, tổng hợp, tra cứu và ghi nhận phần chưa rõ.
5. Chuyển ý tưởng và bối cảnh nghiên cứu sang Tầng 2.

### Tầng 2 — Ban tham mưu AI
1. Dùng AI Conversation mở cuộc họp giữa ChatGPT, Gemini, DeepSeek và các AI Web phù hợp.
2. Đưa ý tưởng, mục tiêu và bối cảnh SRC vào cuộc họp.
3. Các AI phân tích, tranh luận, phản biện, đánh giá chéo và tổng hợp.
4. Product Owner xem xét, đánh giá, điều chỉnh và phê duyệt.
5. Lưu raw transcript, advisory report và approved decision thành các loại artifact riêng.
6. Đưa báo cáo/kết luận đã duyệt vào NotebookLM để đối chiếu với nguồn SRC.
7. Nếu có mâu thuẫn/thiếu bằng chứng: quay lại Ban tham mưu. Nếu ổn: chốt bộ tài liệu chính thức.
8. ChatGPT hỗ trợ cập nhật approved brief/decisions lên GitHub; chỉ đưa nội dung được phép công khai lên repository Public.

### Tầng 3 — Builder
1. Dùng Google AI Studio Build khi cần tạo scaffold/prototype/nền móng hoặc initial source.
2. Kiểm tra source, dependency, license, secrets, kiến trúc và build/test.
3. Đưa kết quả đã kiểm tra lên GitHub bằng branch/commit; không ghi thẳng vào main.
4. Có thể bỏ qua Builder nếu không cần.

### Tầng 4 — Local AI Engineering
1. Dùng IntelliJ IDEA làm IDE ưu tiên; VS Code là môi trường có thể dùng khi phù hợp.
2. Đánh giá/PoC Cline và Roo Code; Gemini Free ưu tiên nếu xác minh được model, quota, terms và data policy; Copilot dự phòng.
3. Agent kiểm kê môi trường trước, không tự cài đặt ngay.
4. Agent lập plan nêu file, command, permission, side effect và rollback.
5. Chỉ sau approval, agent mới thao tác trong workspace/command scope được phép.
6. Agent cài/configure tool, chạy build/test, đọc log, chẩn đoán và sửa lỗi trong scope.
7. Product Owner xem diff, log đã lọc secret, test evidence và quyết định bước tiếp.
8. Chuẩn bị Product Handover Package cho Tầng 5.

### Tầng 5 — Orchestrated Product Factory (đang thiết kế)
Dự kiến Orchestrator tiếp nhận handover đạt DoR, phân tích gap, lập kế hoạch, gọi phòng ban/agent phù hợp, điều phối engineering, QA, security, DevOps, documentation, integration và release readiness. Đây là blueprint, chưa triển khai.

## 3. NotebookLM và GitHub

**NotebookLM** là Knowledge & Memory Service hỗ trợ xuyên suốt: nghiên cứu SRC ở Tầng 1, đối chiếu kết luận Tầng 2 và tra cứu tài liệu ở các giai đoạn sau. Nó không có quyền phê duyệt, không tự sửa GitHub và không mặc định có sync trực tiếp.

**GitHub** là System of Record cho approved brief/decisions, source code, branch, commit, PR, Issues, Projects, Actions và evidence. Không đưa raw transcript private, secrets, credentials hoặc dữ liệu cá nhân lên Factory Public.

## 4. Quy tắc artifact

| Artifact | Nội dung | Nơi lưu/đích |
|---|---|---|
| Raw SRC | Nguồn gốc được tải/chọn | Kho nguồn phù hợp; NotebookLM dùng bản được chọn |
| Research Notes | Tóm tắt có trích nguồn, câu hỏi còn mở | NotebookLM / Knowledge Pack |
| Raw Transcript | Nội dung cuộc họp AI | Kho hội thoại phù hợp quyền riêng tư |
| Advisory Report | Phân tích, phương án, bất đồng, rủi ro | Để Product Owner xem xét; NotebookLM đối chiếu khi được phép |
| Approved Decision / Brief | Nội dung đã được Product Owner duyệt | GitHub sau khi làm sạch và cho phép công khai |
| Builder Output | Scaffold/prototype/source ban đầu | GitHub branch/commit sau review |
| Local Engineering Evidence | Diff, command, build/test, issue, rollback | GitHub và handover package |
| Product Handover Package | Scope, repo revision, kiến trúc, backlog, tests, risks | Đầu vào Tầng 5 |

## 5. Kiểm soát Local Engineering

- L0 Inspect: chỉ kiểm tra/đọc trong phạm vi cho phép.
- L1 Workspace: ghi file trong workspace được giao.
- L2 Execute: chạy lệnh qua Gateway/allowlist và approval phù hợp.
- L3 System: thay đổi hệ thống máy, cần approval riêng theo từng nhóm tác động.

Không tự nâng quyền/UAC/admin, không tắt/gỡ Defender/antivirus/Firewall, không sửa/xóa file ngoài scope, không chạy lệnh phá hủy, không gửi secret/private data đến provider chưa duyệt. Git worktree không phải sandbox OS. Execution Gateway hiện chưa triển khai; chưa mở quyền L1–L3 trên máy thật nếu chưa có Gateway hoặc sandbox được kiểm chứng.

## 6. Nguyên tắc vận hành Tầng 5

Tầng 5 phải theo Adopt → Adapt → Build → Own. Bắt đầu bằng manual operation trên GitHub; chỉ thêm configuration/automation khi có bottleneck đo được. Orchestrator không điều khiển các công cụ Tầng 1–4 trước handover và không tự phê duyệt thay đổi scope, quyền nhạy cảm, chi phí, merge/release/deploy.

## 7. Tài liệu chuẩn

- Kiến trúc và thứ tự năm tầng: [FACTORY_ARCHITECTURE.md](FACTORY_ARCHITECTURE.md).
- Blueprint Orchestrator Tầng 5: [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md).
- Baseline công cụ/provider: [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md).
- Quyết định được duyệt: [APPROVED_DECISIONS.md](../../ai-coordination/memory/APPROVED_DECISIONS.md).
