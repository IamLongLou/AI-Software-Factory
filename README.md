# AI Software Factory

**AI Software Factory** là môi trường nghiên cứu, học hỏi, khám phá và thử nghiệm kỹ thuật phần mềm bằng lực lượng AI Agent chuyên môn hóa, dưới quyền chỉ huy của một Product Owner là con người.

**Mục tiêu tối thượng: HỌC HỎI.** Prototype và sản phẩm là kết quả có thể đạt được khi khả thi và hữu ích, không phải nghĩa vụ của mọi thử nghiệm.

## Nguyên tắc chung

- **Con người giữ quyền chỉ huy:** Người dùng là Commander / Founder / Product Owner và có quyền quyết định cuối cùng.
- **Ưu tiên miễn phí, chống phụ thuộc hạn mức và tiết kiệm token:** Ưu tiên dịch vụ miễn phí hoặc hạn mức rộng, đa nhà cung cấp hợp lệ, kiểm soát quota và không tìm cách vượt giới hạn nhà cung cấp.
- **Ưu tiên dịch vụ đám mây:** Ưu tiên inference từ xa để bảo vệ CPU, GPU và RAM của máy người dùng.
- **Quyền tối thiểu cần thiết:** Agent chỉ nhận quyền cần thiết cho nhiệm vụ và project được giao.
- **Chất lượng và bằng chứng:** Không tuyên bố hoàn thành nếu chưa có bằng chứng; tách rõ đề xuất, quyết định đã duyệt và kết quả đã kiểm chứng.
- **Không tự ý thay đổi:** Không tự ý đổi phạm vi, kiến trúc, bảo mật, merge hoặc deploy.

Xem [docs/factory/CHARTER.md](docs/factory/CHARTER.md) để đọc sứ mệnh, quy trình học tập, mô hình tổ chức và nguyên tắc vận hành.

## Cấu trúc repository

- [PROJECTS.md](PROJECTS.md) — danh mục project trong Factory.
- [projects/](projects/README.md) — mọi sản phẩm và thử nghiệm phần mềm được đặt trong thư mục riêng.
- [AI_CONTEXT.md](AI_CONTEXT.md) — quy tắc chung bắt buộc cho AI khi làm việc trong repository.
- [FACTORY_STATE.md](FACTORY_STATE.md) — trạng thái ở cấp Factory.
- [MIGRATION_MAP.md](MIGRATION_MAP.md) — bản đồ hợp nhất tài liệu và project.
- [ai-coordination/](ai-coordination/README.md) — quy trình AI dùng chung, mẫu bàn giao và bộ nhớ vận hành của AI Team.

## Các project hiện có

| Project | Vai trò | Trạng thái |
|---|---|---|
| [Telegram Auto Backup](projects/telegram-auto-backup/README.md) | Dự án thử nghiệm / case study đầu tiên | Đã hoàn tất chuẩn bị kiến trúc và tài liệu; Technical Spike đang chờ Product Owner phê duyệt |

Project mới phải được tạo thành thư mục riêng dưới `projects/`, có README, AI_CONTEXT, PROJECT_STATE, tài liệu, mã nguồn và test riêng. Không đặt mã nguồn hoặc tài liệu sản phẩm trực tiếp ở root Factory.

## Cách bắt đầu

1. Đọc `AI_CONTEXT.md`, `PROJECTS.md` và `FACTORY_STATE.md`.
2. Đọc `ai-coordination/AI_WORKFLOW.md` và các quyết định chung trong `ai-coordination/memory/`.
3. Khi được giao một project, đọc tiếp README, AI_CONTEXT và PROJECT_STATE của chính project đó.
4. Tuân thủ phạm vi project, branch/worktree, review, test, bảo mật và các cổng phê duyệt.
5. Mọi thay đổi vào `main` phải qua Pull Request và được Product Owner phê duyệt.

## Mô hình công khai và riêng tư

**Repository này là Public.** Đây là hồ sơ công khai về:
- Kiến trúc, thiết kế, công nghệ, quy trình kỹ thuật và mô hình làm việc.
- AI Agent, provider, model và runtime thực sự được sử dụng hoặc đang được đánh giá, kèm trạng thái rõ ràng.
- Mục tiêu, tiến độ, kết quả đã hoàn thành, bằng chứng kiểm thử, bài học và các quyết định được phép chia sẻ.
- Tài liệu hướng dẫn, mẫu biểu và quy trình dùng chung đã được rà soát để công khai.

Không đưa vào đây:
- Hội thoại riêng với ChatGPT, transcript từng phiên hoặc ghi chú suy nghĩ nội bộ.
- Prompt trao đổi/thử nghiệm nội bộ hoặc bản nháp chưa được duyệt công khai.
- API key, mật khẩu, token, session, dữ liệu người dùng, bản sao lưu thật hoặc thông tin cá nhân.
- Thông tin nhận diện máy/tài khoản không cần thiết cho tài liệu kỹ thuật.

Bộ nhớ thảo luận với ChatGPT được lưu trong một repository **Private** riêng, không cấp quyền cho Orchestrator hoặc các Agent. Chỉ tài liệu kỹ thuật đã chọn lọc, được người dùng cho phép công khai và đã loại bỏ thông tin riêng tư mới được chuyển vào repository này.

**Repository:** `IamLongLou/AI-Software-Factory`  
**Visibility:** Public  
**Mô hình repository:** Factory monorepo — lớp dùng chung + các project độc lập
