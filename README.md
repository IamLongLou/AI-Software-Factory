# AI Software Factory

**AI Software Factory** là môi trường nghiên cứu, học hỏi, khám phá và thử nghiệm kỹ thuật phần mềm bằng một đội ngũ AI Agent chuyên môn, dưới quyền chỉ huy của một Product Owner là con người.

**Mục tiêu tối thượng: HỌC HỎI.** Prototype và sản phẩm là kết quả có thể đạt được khi khả thi, không phải nghĩa vụ của mọi thử nghiệm.

## Nguyên tắc chung

- **Human-led:** Người dùng là Commander / Founder / Product Owner và có quyền quyết định cuối cùng.
- **Free-first, quota-resilient, token-efficient:** Ưu tiên dịch vụ miễn phí hoặc hạn mức rộng, đa nhà cung cấp hợp lệ, kiểm soát quota và không tìm cách vượt giới hạn nhà cung cấp.
- **Cloud-first:** Ưu tiên inference từ xa để bảo vệ CPU, GPU và RAM của máy người dùng.
- **Least privilege:** Agent chỉ nhận quyền tối thiểu cho nhiệm vụ và project được giao.
- **Quality and evidence:** Không tuyên bố hoàn thành nếu chưa có bằng chứng; tách rõ đề xuất, quyết định đã duyệt và kết quả đã kiểm chứng.
- **No silent changes:** Không tự ý đổi phạm vi, kiến trúc, bảo mật, merge hoặc deploy.

Xem [docs/factory/CHARTER.md](docs/factory/CHARTER.md) để đọc đầy đủ sứ mệnh, quy trình học tập, mô hình tổ chức và nguyên tắc vận hành.

## Cấu trúc repository

- [PROJECTS.md](PROJECTS.md) — danh mục các project trong Factory.
- [projects/](projects/README.md) — mọi sản phẩm và thử nghiệm phần mềm được đặt trong thư mục riêng.
- [AI_CONTEXT.md](AI_CONTEXT.md) — quy tắc chung bắt buộc cho AI khi làm việc trong repository.
- [FACTORY_STATE.md](FACTORY_STATE.md) — trạng thái ở cấp Factory.
- [MIGRATION_MAP.md](MIGRATION_MAP.md) — bản đồ chuyển đổi tài liệu và project.
- [ai-coordination/](ai-coordination/README.md) — quy trình AI dùng chung, handoff templates và AI Team Memory.

## Các project hiện có

| Project | Vai trò | Trạng thái |
|---|---|---|
| [Telegram Auto Backup](projects/telegram-auto-backup/README.md) | Case study / pilot project đầu tiên | Đang ở giai đoạn thiết kế và chuẩn bị Technical Spike |

Project mới phải được tạo thành thư mục riêng dưới projects/, có README, AI_CONTEXT, PROJECT_STATE, tài liệu, source code và test riêng. Không đặt code hoặc tài liệu sản phẩm trực tiếp ở root Factory.

## Bắt đầu làm việc

1. Đọc AI_CONTEXT.md, PROJECTS.md và FACTORY_STATE.md.
2. Đọc ai-coordination/AI_WORKFLOW.md và các quyết định chung trong ai-coordination/memory/.
3. Khi được giao một project, đọc tiếp README.md, AI_CONTEXT.md và PROJECT_STATE.md của chính project đó.
4. Tuân thủ phạm vi project, branch/worktree, review, test, bảo mật và các cổng phê duyệt.
5. Mọi thay đổi vào main phải qua Pull Request và Product Owner phê duyệt.

## Quyền kiểm soát

GitHub là nơi lưu các artifact và trạng thái đã được ghi nhận. ChatGPT Web Memory là repository Private riêng, không được Orchestrator hoặc Agent đọc. Chỉ quyết định được Product Owner phê duyệt mới được chuyển sang AI Team Memory theo Bridge Contract.

**Repository:** IamLongLou/AI-Software-Factory  
**Visibility:** Private  
**Repository model:** Factory monorepo — shared factory layer + isolated projects
