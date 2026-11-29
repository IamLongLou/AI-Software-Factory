# Module React Renderer (\`apps/desktop/renderer\`)

> **Trạng thái:** Đã khởi tạo cấu trúc ở Bước 2. Giao diện dự kiến được triển khai trong Giai đoạn 5.

## Quy tắc Single Source of Truth

- Đây là vị trí duy nhất chứa mã nguồn UI thực tế của **Telegram Auto Backup – Desktop Edition** (\`apps/desktop/renderer/src/\`).
- Thư mục \`/src/\` ở root project chỉ là template mặc định của Google AI Studio Build và không được phát triển song song thành frontend thứ hai.
- Không sử dụng \`@google/genai\`, \`GEMINI_API_KEY\`, \`express\` hoặc \`APP_URL\` trong Renderer.

## Ngăn xếp công nghệ

- React + TypeScript + Vite
- Tailwind CSS + \`shadcn/ui\` + Lucide Icons
- Hỗ trợ chế độ Sáng và Tối

## Danh sách 8 màn hình dự kiến xây dựng ở Giai đoạn 5

1. Dashboard
2. Backup
3. Task Manager
4. History
5. Restore
6. Telegram Configuration
7. Settings
8. Logs
