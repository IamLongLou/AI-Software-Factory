# Hướng dẫn chạy và cập nhật

Tài liệu này mô tả cách chạy, kiểm tra và đóng gói Multi-AI Chat Desktop. Tổng quan sản phẩm nằm trong [README](../README.md).

## Yêu cầu

- Node.js `^22.13.0` hoặc `>=24.0.0`.
- pnpm (dự án ghim `pnpm@11`; có thể bật Corepack bằng `corepack enable`).
- Rust stable; trên Windows cần MSVC và Visual Studio Build Tools với workload **Desktop development with C++**.
- Windows 10/11 thường đã có WebView2.

## Chạy ứng dụng

### Chạy trực tiếp ở chế độ phát triển

```sh
pnpm install
pnpm build:injected   # Tạo các script được chèn trong src-tauri/gen/injected
pnpm tauri dev        # Lần biên dịch Rust đầu tiên có thể mất thời gian
```

### Chạy bằng script agent

```sh
node scripts/agent/doctor.mjs --json
node scripts/agent/launch.mjs --wait --timeout-ms 600000 --json
node scripts/agent/status.mjs --json --lines 80   # Chỉ xem là sẵn sàng khi state là "ready"
node scripts/agent/stop.mjs --json
```

Trong Claude Code, `/launch-multi-ai-chat` chạy cùng quy trình và bổ sung kiểm tra trước/sau.

### Dùng bản cài đặt

Ứng viên `v1.9.9-beta.2` hiện là Draft Release, chưa tải công khai được. Sau khi maintainer kiểm tra và publish, tải Windows `x64-setup.exe`, macOS `.dmg`, hoặc Linux `.AppImage` từ [GitHub Releases](https://github.com/IamLongLou/Dev_Forge-/releases).

## Cập nhật

### Cập nhật mã nguồn

```sh
git pull
pnpm install          # Chạy khi lockfile hoặc dependency thay đổi
pnpm build:injected   # Bắt buộc nếu script injected thay đổi
pnpm tauri dev
```

### Kiểm tra sau cập nhật

```sh
pnpm verify   # build:injected, typecheck, lint, test, agent:verify và kiểm tra adapter
```

Có thể chạy riêng các kiểm tra nhanh:

```sh
pnpm typecheck
pnpm test
```

Bản cài Windows/macOS/Linux đã cài đặt sẽ kiểm tra bản cập nhật có chữ ký khi khởi động. Khi có bản mới, chọn **Cập nhật ngay** để tải/cài và khởi động lại, hoặc **Để sau** để hoãn đến lần kiểm tra tiếp theo. Draft Release chưa dùng được cho updater; maintainer phải xuất bản release sau khi kiểm tra. Workflow sẽ đưa `latest.json` sang manifest riêng của app để không bị release của project khác trong monorepo ghi đè. Bản đầu tiên có updater cần cài thủ công; portable Windows, nếu được phát hành riêng, vẫn phải cập nhật thủ công. Cấu hình và hồ sơ đăng nhập provider được giữ cục bộ.

## Đóng gói

### Build cục bộ

```powershell
$env:TAURI_SIGNING_PRIVATE_KEY = 'src-tauri\updater.key'
$env:TAURI_SIGNING_PRIVATE_KEY_PASSWORD = ''
pnpm tauri build --ci # Build frontend, injected scripts, Rust release và gói updater có chữ ký
```

Không đưa `src-tauri/updater.key` vào Git hoặc file cấu hình; GitHub Actions dùng secret cùng tên để build release. File `.env` không được Tauri CLI dùng cho việc ký.

Đầu ra thường nằm tại:

- Executable: `src-tauri/target/release/*.exe`.
- Bộ cài NSIS: `src-tauri/target/release/bundle/nsis/*-setup.exe`.

Tạo portable ZIP có marker `PORTABLE` để tắt giao diện cập nhật trong ứng dụng:

```sh
pnpm pack:portable    # Đóng gói từ src-tauri/target/release vào dist/portable/
```

Build cục bộ dùng phiên bản `0.0.0`; CI lấy phiên bản phát hành từ Git tag.

### Phát hành qua CI

Đẩy tag `multi-ai-chat-desktop-v*` với phiên bản trùng `package.json`, `src-tauri/tauri.conf.json` và `src-tauri/Cargo.toml`. CI kiểm tra project, tạo gói updater cho Windows/macOS/Linux và gắn `latest.json` vào Draft Release; maintainer cần kiểm tra rồi publish. Cần cấu hình GitHub Actions secret `TAURI_SIGNING_PRIVATE_KEY`; private key không được commit. Workflow cấp gốc trong monorepo kích hoạt quá trình này; sau khi release được xuất bản, workflow cập nhật manifest riêng `multi-ai-chat-desktop-updates`.

## Lệnh thường dùng

| Lệnh | Mục đích |
|---|---|
| `pnpm tauri dev` | Chạy chế độ phát triển |
| `pnpm build` | Build frontend bằng Vite |
| `pnpm build:injected` | Build injected scripts |
| `pnpm verify` | Chạy đầy đủ kiểm tra trước khi gửi thay đổi |
| `pnpm test` | Chạy kiểm thử Vitest |
| `pnpm typecheck` | Kiểm tra kiểu TypeScript |
| `pnpm lint` | Chạy ESLint |
| `pnpm tauri build` | Tạo executable và bộ cài release |
| `pnpm pack:portable` | Tạo portable ZIP |
