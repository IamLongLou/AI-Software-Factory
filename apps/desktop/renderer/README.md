# React Renderer Module (`apps/desktop/renderer`)

> **Trạng thái:** Đã khởi tạo cấu trúc theo Bước 2. Giao diện sẽ được triển khai ở **Giai đoạn 5**.

## Quy tắc Single Source of Truth
- Đây là **vị trí duy nhất** chứa mã nguồn UI thực sự của **Telegram Auto Backup – Desktop Edition** (`apps/desktop/renderer/src/`).
- Thư mục `/src/` ở root repository chỉ là template mặc định của môi trường Google AI Studio Build và **không** được phát triển song song thành một bản frontend thứ hai.
- **Không** sử dụng `@google/genai`, `GEMINI_API_KEY`, `express` hay `APP_URL` trong Renderer.

## Ngăn xếp công nghệ
- React + TypeScript + Vite
- Tailwind CSS + `shadcn/ui` + Lucide Icons
- Hỗ trợ Dark Mode và Light Mode

## Danh sách 8 trang cần xây dựng ở Giai đoạn 5
1. **Dashboard**
2. **Backup**
3. **Task Manager**
4. **History**
5. **Restore**
6. **Telegram Configuration**
7. **Settings**
8. **Logs**
