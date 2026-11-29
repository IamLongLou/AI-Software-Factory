# README.md — Telegram Auto Backup – Desktop Edition

Phần mềm Windows desktop chuyên nghiệp giúp sao lưu tự động hoặc thủ công thư mục và tệp lên Telegram thông qua Bot Authentication & MTProto, hỗ trợ quản lý phiên bản bất biến theo SHA-256 và khôi phục an toàn.

> **Trạng thái hiện tại:** Đã hoàn thành **Bước 1 (Phân tích & Chốt Kiến trúc)** và **Bước 2 (Cấu trúc & Bộ nhớ Dự án)**. Chưa triển khai mã nguồn ứng dụng hoàn chỉnh. Xem chi tiết tại `CURRENT_STATUS.md`.

## Kiến trúc tổng quát
- **React Renderer (`apps/desktop/renderer/`):** React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide Icons.
- **Electron Desktop Shell (`apps/desktop/electron/`):** TypeScript Main & Preload, Windows System Tray, Notifications, quản lý tiến trình Java và cầu nối JSON-RPC.
- **Java 21 Core Backend (`backend/java/`):** Maven, SQLite (WAL), SHA-256 streaming, hàng đợi upload, retry/FloodWait, Windows Credential Manager/DPAPI, và Telegram MTProto Client (ưu tiên TDLight Java — chờ spike kiểm chứng).

## Cấu trúc thư mục
```text
TelegramAutoBackup/
├── apps/desktop/
│   ├── electron/        # Electron Main & Preload (Desktop shell & IPC)
│   └── renderer/        # React + Vite + Tailwind + shadcn/ui (8 pages)
├── backend/java/
│   ├── src/main/java/   # Java 21 Core Engine
│   └── src/test/java/   # JUnit 5 tests
├── docs/
│   ├── architecture/    # Kiến trúc hệ thống, JSON-RPC, MTProto, sơ đồ Mermaid
│   ├── database/        # Thiết kế SQLite & sơ đồ ERD
│   ├── decisions/       # Architecture Decision Records (ADR)
│   └── development/     # Phân chia module & quy ước phát triển
├── scripts/             # Script build/bundle JRE & đóng gói Windows
├── tests/               # Kế hoạch kiểm thử tích hợp & E2E
├── AI_CONTEXT.md
├── PROJECT_OVERVIEW.md
├── ARCHITECTURE.md
├── ROADMAP.md
├── CURRENT_STATUS.md
├── TECHNICAL_DECISIONS.md
├── NEXT_TASK.md
└── TEST_REPORT.md
```

## Tài liệu tham chiếu chính
- `AI_CONTEXT.md`: Ngữ cảnh cốt lõi & ranh giới kiến trúc.
- `PROJECT_OVERVIEW.md`: Mục tiêu, yêu cầu chức năng và 8 trang giao diện.
- `ARCHITECTURE.md`: Kiến trúc 3 tầng, luồng giao tiếp Electron ↔ Java và luồng sao lưu/khôi phục.
- `ROADMAP.md`: Lộ trình 6 giai đoạn và tiêu chí nghiệm thu.
- `TECHNICAL_DECISIONS.md`: Tóm tắt các ADR đã chốt và các mục chờ phê duyệt.

## Bảo mật
Không bao giờ commit Bot Token, API ID, API Hash, Group Chat ID, file `.db`, thư mục `tdlib-db/` hoặc log thực tế vào Git. Tham khảo `.gitignore` và `docs/architecture/risks-and-security.md`.
