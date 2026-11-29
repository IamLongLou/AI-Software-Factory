# README.md — Telegram Auto Backup – Desktop Edition

Phần mềm Windows desktop chuyên nghiệp giúp sao lưu tự động hoặc thủ công thư mục và tệp lên Telegram thông qua Bot Authentication & MTProto, hỗ trợ quản lý phiên bản bất biến theo SHA-256 và khôi phục an toàn.

> **Trạng thái hiện tại:** Đã hoàn thành Bước 1, Bước 2 và khắc phục các phát hiện đánh giá độc lập (`QA_CORRECTIONS.md`), đồng thời chuẩn bị xong kế hoạch Technical Spike (`docs/development/technical-spike-plan.md`). Xem chi tiết tại `CURRENT_STATUS.md`.

## Kiến trúc tổng quát
- **React Renderer (`apps/desktop/renderer/`):** Nguồn mã giao diện duy nhất — React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
- **Electron Desktop Shell (`apps/desktop/electron/`):** TypeScript Main & Preload, Windows System Tray, Notifications, quản lý tiến trình Java và cầu nối JSON-RPC (`stdin/stdout`).
- **Java 21 Core Backend (`backend/java/`):** Maven, SQLite (WAL), SHA-256 streaming, hàng đợi upload, retry/FloodWait, Crash Reconciliation (`correlation_id`), Windows Credential Manager/DPAPI, và Telegram MTProto Client (ưu tiên TDLight Java — chờ Spike kiểm chứng).

## Lưu ý về Workspace & Dependencies
- Người dùng cuối **không** cần Gemini API Key hay dịch vụ AI ngoài để chạy phần mềm.
- Các dependency/biến môi trường tại root (`@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL`) chỉ là phần khởi tạo mặc định của sandbox Google AI Studio Build và **không** được đóng gói vào ứng dụng desktop `apps/desktop/`.

## Bảo mật & Quy trình trước khi Commit / Push
`.gitignore` giúp giảm thiểu rủi ro nhưng **không** bảo vệ tuyệt đối mọi bí mật (ví dụ bí mật viết trực tiếp vào source code hoặc file đã từng `git add`). Trước mỗi lần commit/push, bắt buộc:
1. Chạy `git status` kiểm tra không có `*.db`, `tdlib-db/`, `secrets.dat`, `*.session`, `.env`, `logs/`.
2. Chạy `git diff --cached` kiểm tra không có Bot Token, API ID, API Hash, Chat ID hay đường dẫn cá nhân thật.
3. Nếu phát hiện rò rỉ token, thu hồi ngay lập tức với `@BotFather` và dọn lịch sử Git.
