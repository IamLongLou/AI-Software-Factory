# Tầng 3 — Builder & Prototype Handoff

**Trạng thái:** Google AI Studio Build là công cụ Builder ưu tiên PoC; tự động hóa/handoff trực tiếp chưa xác minh.

## Mục tiêu

Biến brief/thiết kế đã được PO duyệt thành prototype, scaffold hoặc initial source khi hữu ích. Không bắt buộc dùng Builder cho mọi project.

## Luồng

1. Tầng 2 tạo Advisory Report; PO duyệt Product Brief, scope, architecture và acceptance.
2. Workbench tạo Builder Brief ngắn, kèm context/artifact references và constraints.
3. PO dùng Google AI Studio Build hoặc Builder được chọn để tạo prototype/source.
4. Kiểm tra source, framework/version, dependencies, license, secrets, data handling và khả năng build/test.
5. Đưa artifact vào GitHub branch/repository đã xác minh; ghi commit, manifest, known limitations và evidence.
6. Tầng 5 nhận Builder Artifact như đầu vào tùy chọn; được phép sửa/thay thế theo scope đã duyệt.

## Vai trò Multi-AI Chat Workbench

Workbench quản lý brief, prompt, handoff, artifact metadata, review và GitHub linkage. Không giả định AI Studio có API, auto-sync hoặc connector trực tiếp nếu chưa PoC. Handoff thủ công vẫn là fallback hợp lệ.

## Cổng chấp nhận

- Artifact truy nguyên được về brief, prompt và revision.
- Source/dependency/license/secret được review.
- Build/test được chạy và ghi trạng thái PASS, FAIL, NOT_RUN, PREVIEW_ONLY hoặc UNVERIFIED.
- PO duyệt trước khi chuyển thành Product Intake.

Builder Artifact không phải sản phẩm production hoặc bằng chứng chất lượng cuối. Tầng 5 sở hữu SDLC, QA, security, release và maintenance.

**Nghiên cứu:** [Tier 3 Cloud Builder](../../research/ai-product-builder/tier-3-cloud-builder-research.md) · [Factory Workbench](../multi-ai-chat-workbench.md).
