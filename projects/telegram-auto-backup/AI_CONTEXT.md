# AI_CONTEXT.md — Bối cảnh AI của project

**Mục đích:** tập hợp các ràng buộc kỹ thuật và bảo mật riêng mà mọi AI/agent phải tuân thủ khi làm việc trong Telegram Auto Backup. File này không mô tả trạng thái tiến độ; trạng thái lấy từ `PROJECT_STATE.md`. Mọi quy tắc quản trị và an toàn cấp Factory vẫn nằm trong `AI_CONTEXT.md` ở root và `ai-coordination/AI_WORKFLOW.md`. Tra [FILE_MAP.md](../../FILE_MAP.md) để biết vai trò các tài liệu project khác.

## 1. Định danh sản phẩm

- Sản phẩm: Telegram Auto Backup – Desktop Edition.
- Đối tượng: ứng dụng desktop Windows độc lập cho người dùng không chuyên.
- Mục đích: sao lưu thư mục/tệp lên Telegram Group bằng Bot Authentication, duy trì phiên bản SHA-256 bất biến và khôi phục an toàn.

## 2. Ranh giới kiến trúc — bắt buộc

1. **Java 21 Backend (`backend/java/`):** lõi nghiệp vụ duy nhất. Chịu trách nhiệm quét, quy tắc loại trừ, LastWriteTime, SHA-256 streaming, SQLite WAL, versioning, upload queue, retry, FloodWait, Crash Reconciliation, Telegram MTProto, xác minh khôi phục và bảo vệ credential.
2. **Electron (`apps/desktop/electron/`):** chỉ là desktop shell. Chịu trách nhiệm BrowserWindow, Tray, notifications, native folder dialog và vòng đời tiến trình Java. Giao tiếp bằng JSON-RPC 2.0 NDJSON qua stdin/stdout. Không được triển khai quét, hashing, nghiệp vụ Telegram hoặc truy cập SQLite trực tiếp.
3. **React Renderer (`apps/desktop/renderer/`):** nguồn UI sản phẩm duy nhất. Dùng React/TypeScript/Vite/Tailwind/shadcn/ui/Lucide. Không được truy cập Node fs/child_process, lưu secret hoặc kết nối trực tiếp tới Telegram/SQLite.
4. **Scaffold Google AI Studio:** `src/`, `package.json`, `vite.config.ts` và `.env.example` ở root project chỉ được giữ cho Build sandbox. Đây không phải UI production thứ hai. Không đóng gói @google/genai, express, dotenv, GEMINI_API_KEY hoặc APP_URL vào sản phẩm desktop.

## 3. Quy tắc sản phẩm và bảo mật

- Chỉ dùng Telegram Bot Authentication: Bot Token, API ID, API Hash và Group Chat ID. Không yêu cầu personal login, số điện thoại hoặc OTP.
- Không lưu token, API Hash hoặc session trong Git, log hoặc SQLite plaintext.
- Không gửi credential qua chat. Dùng cấu hình test cục bộ bên ngoài Git.
- Không tự động xóa backup cũ trên Telegram hoặc ghi đè đích khôi phục của người dùng nếu chưa xác nhận rõ.
- .gitignore không phải biện pháp bảo vệ secret hoàn chỉnh; kiểm tra git status và staged diff trước commit/push.
- Không tuyên bố TDLight tương thích, getChatHistory có quyền đọc hoặc hỗ trợ file 2 GB trước khi test thực tế trên Windows x64 + Java 21.

## 4. Tài liệu bắt buộc phải đọc cho project

1. AI_CONTEXT.md tại root repository.
2. `ai-coordination/AI_WORKFLOW.md` tại root repository.
3. `ai-coordination/memory/APPROVED_DECISIONS.md` tại root repository.
4. README.md và PROJECT_STATE.md của project này.
5. Các tệp kiến trúc, ADR, phát triển và kiểm thử liên quan trong project.

Task board riêng của project: `ai-coordination/TASK_BOARD.md`. Đường dẫn trong tài liệu project được tính tương đối từ thư mục project, trừ khi có tiền tố `projects/telegram-auto-backup/`.

## 5. Quy tắc Workspace

Không tạo nguồn UI trùng lặp. UI production chỉ nằm ở `apps/desktop/renderer/`. Thư mục scaffold `src/` của project vẫn riêng cho mẫu AI Studio và không được trở thành một bản triển khai ứng dụng song song.
