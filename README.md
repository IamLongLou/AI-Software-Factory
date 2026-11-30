# AI Software Factory

**AI Software Factory** là workbench phát triển phần mềm do con người chỉ huy, phối hợp AI cố vấn, Builder tùy chọn và một AI Agent Organization để nghiên cứu, xây dựng, kiểm thử, nghiệm thu và hoàn thiện sản phẩm. Kiến trúc gồm năm tầng; Tầng 4 chuẩn bị nền tảng để Tầng 5 vận hành, còn Tầng 5 quản lý Agent Workforce và SDLC execution bằng Paperclip + LangGraph.

**Mục tiêu tối thượng: HỌC HỎI.** Prototype và sản phẩm là kết quả có thể đạt được khi khả thi và hữu ích, không phải nghĩa vụ của mọi thử nghiệm.

## Nguyên tắc chung

- **Con người giữ quyền chỉ huy:** Người dùng là Commander / Founder / Product Owner và có quyền quyết định cuối cùng.
- **Tận dụng trước, tự xây sau:** ưu tiên framework, phần mềm và agent đã có; chỉ tự xây phần thiếu; từng bước làm chủ và hướng tới tự chủ dài hạn.
- **Ưu tiên miễn phí, chống phụ thuộc hạn mức và tiết kiệm token:** Ưu tiên dịch vụ miễn phí hoặc hạn mức rộng, đa nhà cung cấp hợp lệ, kiểm soát quota và không tìm cách vượt giới hạn nhà cung cấp.
- **Ưu tiên dịch vụ đám mây:** Ưu tiên inference từ xa để bảo vệ CPU, GPU và RAM của máy người dùng.
- **Quyền tối thiểu cần thiết:** Agent chỉ nhận quyền cần thiết cho nhiệm vụ và project được giao.
- **Chất lượng và bằng chứng:** Không tuyên bố hoàn thành nếu chưa có bằng chứng; tách rõ đề xuất, quyết định đã duyệt và kết quả đã kiểm chứng.
- **Không tự ý thay đổi:** Không tự ý đổi phạm vi, kiến trúc, bảo mật, merge hoặc deploy.

Bắt đầu với [VISION_AND_DIRECTION.md](docs/factory/VISION_AND_DIRECTION.md) để hiểu ý đồ, mục đích và hướng phát triển; xem [FACTORY_ARCHITECTURE.md](docs/factory/FACTORY_ARCHITECTURE.md) về kiến trúc năm tầng và Tầng 5 AI Agent Organization & SDLC Execution; [TIER_2_AI_CONVERSATION.md](TIER_2_AI_CONVERSATION.md) về Tầng 2 AI Conversation; [docs/factory/CHARTER.md](docs/factory/CHARTER.md) về sứ mệnh; [docs/factory/OPERATING_MODEL.md](docs/factory/OPERATING_MODEL.md) về mô hình Human-led Multi-Agent; [docs/factory/TOOLING_LANDSCAPE.md](docs/factory/TOOLING_LANDSCAPE.md) về công cụ đang đánh giá.

## Cấu trúc repository

- [PROJECTS.md](PROJECTS.md) — danh mục project trong Factory.
- [projects/](projects/README.md) — mọi sản phẩm và thử nghiệm phần mềm được đặt trong thư mục riêng.
- [AI_CONTEXT.md](AI_CONTEXT.md) — quy tắc chung bắt buộc cho AI khi làm việc trong repository.
- [FACTORY_STATE.md](FACTORY_STATE.md) — trạng thái ở cấp Factory.
- [MIGRATION_MAP.md](MIGRATION_MAP.md) — hồ sơ lịch sử di chuyển cấu trúc.
- [FILE_MAP.md](FILE_MAP.md) — chức năng, phạm vi và nguồn chuẩn của từng file Markdown trong repository.
- [TIER_2_AI_CONVERSATION.md](TIER_2_AI_CONVERSATION.md) — đặc tả chuẩn Tầng 2 AI Conversation Web-tab first.
- [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](docs/factory/TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md) — kiến trúc chi tiết Tầng 5: Paperclip, LangGraph, Agent Workforce, Runtime/AI Access, QA/Quality Gates, Product Delivery và năng lực xuyên suốt; khung đã hình thành, chưa triển khai.
- [ai-coordination/](ai-coordination/README.md) — quy trình AI dùng chung, mẫu bàn giao và bộ nhớ vận hành của AI Team.

## Các project hiện có

| Project | Vai trò | Trạng thái |
|---|---|---|
| [Telegram Auto Backup](projects/telegram-auto-backup/README.md) | Dự án thử nghiệm / case study đầu tiên | Đã hoàn tất chuẩn bị kiến trúc và tài liệu; Technical Spike đang chờ Product Owner phê duyệt |

Project mới phải được tạo thành thư mục riêng dưới `projects/`, có README, AI_CONTEXT, PROJECT_STATE, tài liệu, mã nguồn và test riêng. Không đặt mã nguồn hoặc tài liệu sản phẩm trực tiếp ở root Factory.

## Cách bắt đầu

1. Đọc [`docs/factory/VISION_AND_DIRECTION.md`](docs/factory/VISION_AND_DIRECTION.md) để hiểu vì sao Factory tồn tại và hướng phát triển.
2. Đọc `AI_CONTEXT.md`, `PROJECTS.md` và `FACTORY_STATE.md`.
3. Tra `FILE_MAP.md` để biết file nào chịu trách nhiệm cho từng loại thông tin và tránh sửa sai chỗ.
4. Đọc `ai-coordination/AI_WORKFLOW.md` và các quyết định chung trong `ai-coordination/memory/`.
5. Khi được giao một project, đọc tiếp README, AI_CONTEXT và PROJECT_STATE của chính project đó.
6. Tuân thủ phạm vi project, branch/worktree, review, test, bảo mật và các cổng phê duyệt.
7. Mọi thay đổi vào `main` phải qua Pull Request và được Product Owner phê duyệt.

   
**Repository:** `IamLongLou/AI-Software-Factory`  
**Visibility:** Public  
**Mô hình repository:** Factory monorepo — lớp dùng chung + các project độc lập
