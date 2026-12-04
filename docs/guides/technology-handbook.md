# Tổng quan công nghệ và kiến trúc — AI Software Factory / MultiAiChat

**Phiên bản tài liệu:** 1.0  
**Ngày rà soát:** 2026-12-04  
**Đối tượng đọc:** Nhà phát triển, người đóng góp và người vận hành dự án.  
**Mục đích:** Cung cấp bản đồ tham khảo về công nghệ nền tảng, các tích hợp Media và bảo mật được định hướng, cùng những phương án đang ở mức POC hoặc được hoãn. Tài liệu giúp tra cứu kiến trúc, quan hệ giữa các thành phần và nguồn học tập; không hàm ý mọi công nghệ đã được tích hợp.

> **Cách đọc:** Cột trạng thái là quan trọng nhất. “Đang có” nghĩa là được ghi nhận trong source/tài liệu dự án hiện tại; “Đã chọn hướng/POC” không có nghĩa đã triển khai hay vượt kiểm thử; “Ứng viên” cần nghiên cứu thêm; “Hoãn” không thuộc MVP.

## 1. Bức tranh tổng thể

Dự án có ba nhóm năng lực chính:

1. **MultiAiChat hiện có:** giao diện desktop, AI Provider WebView, các adapter, workflow và lưu phiên.
2. **Media được định hướng bổ sung:** tải media đa nền tảng, xử lý âm thanh/video, phiên âm và phân tích nội dung.
3. **Bảo mật và điều phối công cụ:** VPN toàn hệ thống cho đường truyền desktop, Egress Gateway và cưỡng chế outbound cho Media, cùng MCP/Code Mode và Execution Gateway cho các công cụ được cấp quyền.

Không phải tất cả chạy trong cùng một tiến trình hoặc cùng một môi trường. VPN trên Windows bảo vệ traffic của máy; Media Gateway kiểm soát đích outbound của worker; Execution Gateway kiểm soát quyền của tool operation; Code Mode có thể chạy trên cloud. Các lớp này có nhiệm vụ khác nhau và không thay thế lẫn nhau.

## 2. Bảng công nghệ và trạng thái

### 2.1 Nền tảng MultiAiChat

| Công nghệ/thành phần | Trạng thái | Dùng để làm gì |
|---|---|---|
| Tauri 2 | Đang có trong source V2 | Khung desktop; kết nối giao diện web với backend Rust qua host commands có kiểm soát |
| React | Đang có trong source V2 | Xây màn hình và các thành phần giao diện |
| TypeScript | Đang có trong source V2 | Kiểu dữ liệu và logic frontend |
| Rust | Đang có trong source V2 | Backend desktop, lệnh host, lưu trữ và các tác vụ cục bộ |
| WebView / WebView2 trên Windows | Đang có trong kiến trúc ứng dụng | Hiển thị trang ChatGPT, Claude, Gemini và provider khác trong các vùng riêng |
| Provider DOM Adapter | Đang có trong source V2 | Nhận biết giao diện từng provider để điền prompt, gửi và thu nhận câu trả lời; dễ bị ảnh hưởng khi website thay đổi |
| Host API / Tauri IPC | Đang có trong source V2 | Ranh giới có kiểu giữa giao diện điều khiển và backend; chỉ phần app-owned control pane được gọi host commands |
| Bridge / message contracts | Đang có trong source V2 | Chuyển trạng thái và phản hồi giữa provider WebView, backend và workflow |
| Workflow Graph Engine | Đang có trong source V2 | Điều phối Free, Debate, Consult, Coding, Roundtable và Brainstorm; không cần tạo workflow engine thứ hai |
| Session / snapshot / replay | Đang có trong source V2 | Tiếp nối cuộc trò chuyện, lưu snapshot theo chính sách riêng tư và hỗ trợ replay/diagnostics |
| Node.js + pnpm + Rust toolchain | Công cụ phát triển hiện dùng | Cài dependency, kiểm tra, build và chạy source; không phải runtime của media extractor |

**Tóm tắt kiến trúc:** Tauri cung cấp khung desktop; React/TypeScript tạo giao diện; Rust xử lý các thao tác hệ thống; WebView hiển thị trang của AI provider; Adapter và Bridge kết nối các trang này với workflow.

### 2.2 Media — tải và xử lý media

| Công nghệ/thành phần | Trạng thái | Dùng để làm gì |
|---|---|---|
| yt-dlp | Đã chọn làm extractor chính cho định hướng Media; chưa tích hợp vào source V2 | Nhận diện nền tảng, lấy metadata, danh sách định dạng/phụ đề và tải nội dung được phép |
| FFmpeg | Đã chọn làm media processor chính; chưa tích hợp | Ghép luồng audio/video, remux, tách âm thanh và chuyển đổi định dạng |
| ffprobe | Dùng cùng hệ FFmpeg; chưa tích hợp | Đọc codec, container, thời lượng và thông tin kỹ thuật của media |
| whisper.cpp | Đã chọn làm phương án ASR chạy cục bộ; chưa tích hợp | Chuyển lời nói thành văn bản có timestamp khi không có phụ đề phù hợp |
| Streamlink | Hoãn/ứng viên chuyên biệt | Chỉ xem xét khi có nhu cầu live-stream cụ thể; không phải downloader tổng quát thay yt-dlp |
| PySceneDetect | Hoãn, ngoài MVP | Phát hiện ranh giới cảnh và chọn keyframe cho phân tích hình ảnh về sau |
| OCR / visual analysis | Hoãn, ngoài MVP | Đọc chữ trong khung hình và hiểu nội dung hình ảnh; không được tuyên bố có nếu chưa có pipeline image-capable thực tế |

**Luồng Media dự kiến:**

```text
Video Downloader ─┐
                  ├─ Shared Media Processing Layer (Rust)
Video Analysis ───┘          |
                             ├─ URL / SSRF Guard
                             ├─ yt-dlp extractor
                             ├─ FFmpeg / ffprobe
                             ├─ whisper.cpp (Video Analysis fallback)
                             ├─ Job / Progress / Cancel
                             └─ Temporary artifacts / Media references
```

Downloader và Video Analysis là hai workflow riêng nhưng sử dụng chung lớp xử lý media. Downloader tập trung lấy tệp; Video Analysis ưu tiên phụ đề có sẵn, chỉ trích xuất âm thanh và chạy Whisper khi cần. Việc chuyển kết quả giữa hai workflow được thực hiện qua thao tác rõ ràng của người dùng.

### 2.3 Bảo mật Media trên Windows

| Công nghệ/thành phần | Trạng thái | Dùng để làm gì |
|---|---|---|
| Rust HTTPS Egress Gateway | Hướng kiến trúc được chọn cho tải đa nền tảng; chưa triển khai | Cửa outbound tập trung, kiểm tra hostname, DNS, IP đích, redirect và request do media worker gửi |
| DNS/IP/SSRF Guard | Yêu cầu bảo mật bắt buộc; chưa chứng minh trong implementation | Chặn loopback, private, link-local, địa chỉ nội bộ/metadata và DNS rebinding; kiểm tra tại thời điểm kết nối |
| Windows AppContainer | Đã chọn làm baseline POC | Cô lập Media Worker bằng danh tính/container riêng và quyền tối thiểu |
| Windows Filtering Platform (WFP ALE) | Đã chọn cùng AppContainer làm baseline POC; chưa kiểm chứng bypass | Áp chính sách outbound theo AppContainer SID/package identity; mặc định chặn kết nối trực tiếp và chỉ cho Gateway local theo rule hẹp |
| Media Broker / Worker | Vai trò kiến trúc dự kiến | Broker quản lý job, tạo worker trong ranh giới cô lập và bàn giao yêu cầu qua Gateway |
| WFP Callout Driver | Phương án dự phòng nếu POC AppContainer + WFP không đạt | Lọc ở tầng kernel với logic tùy biến mạnh hơn, nhưng cần phát triển/ký/bảo trì driver; chưa được chọn làm baseline |
| Isolated VM | Phương án dự phòng/đánh giá sau | Cô lập extractor bằng VM; phức tạp khi bàn giao file, tài nguyên và hỗ trợ edition Windows |
| Fail-closed enforcement | Điều kiện nghiệm thu bắt buộc | Gateway hoặc policy lỗi thì worker mất mạng; tuyệt đối không tự chuyển sang direct egress |

**Baseline POC đã chọn:** AppContainer + WFP. Đây chỉ là hướng thử nghiệm. Chỉ được bật extractor đa nền tảng trong bản phát hành khi đã chứng minh tiến trình chính và mọi tiến trình con (bao gồm FFmpeg) không thể đi vòng qua Gateway, loopback chỉ tới Gateway đúng đích, IPv4/IPv6 và TCP/UDP đều bị kiểm soát, và lỗi policy/Gateway dẫn đến fail-closed.

Nếu POC thất bại ở bất kỳ điều kiện bắt buộc nào, dừng và đánh giá WFP Callout Driver; không tự hạ tiêu chuẩn. Isolated VM vẫn là lựa chọn nghiên cứu khác, không phải phương án mặc định.

### 2.4 Quyền riêng tư mạng của toàn bộ Windows

| Công nghệ/thành phần | Trạng thái | Dùng để làm gì |
|---|---|---|
| VPN full-tunnel cấp Windows | Đã chọn làm định hướng vận hành | Đưa traffic của các workflow chạy cục bộ qua tunnel chung của hệ điều hành, không cần VPN riêng từng workflow |
| Proton VPN Free | VPN client khuyến nghị ban đầu; dịch vụ ngoài ứng dụng, có thể thay thế | Phương án sử dụng không phí định kỳ theo chính sách gói Free tại thời điểm rà soát; người dùng tự cài và quản lý |
| Kill Switch / Always-on | Cấu hình vận hành được khuyến nghị | Chặn traffic Internet nếu VPN bị ngắt, tùy chế độ do người dùng bật |
| Network Privacy Manager | Định hướng tích hợp trong MultiAiChat; chưa triển khai | Đọc trạng thái VPN/route, hiển thị Connected / Disconnected / Unknown, cảnh báo và Privacy Preflight |
| Require VPN | Chính sách tùy chọn do người dùng bật | Có thể cảnh báo/chặn workflow chạy local khi VPN không đạt điều kiện; không tự bật hoặc đổi cấu hình Windows |

VPN desktop bảo vệ đường truyền tới VPN exit, giúp Wi-Fi/ISP khó quan sát nội dung traffic bên trong tunnel. VPN **không** che prompt, file hoặc dữ liệu khỏi ChatGPT/Claude/Gemini hay website/API đích mà người dùng chủ động gửi tới. Nhà cung cấp VPN trở thành bên trung gian mạng có thể thấy metadata/đích ở điểm thoát. VPN trên desktop cũng không bảo vệ Worker chạy ở Cloudflare hoặc máy chủ từ xa.

### 2.5 Tool connector, Code Mode và thực thi

| Công nghệ/thành phần | Trạng thái | Dùng để làm gì |
|---|---|---|
| MCP | Giao thức connector tiếp tục được hỗ trợ | Kết nối công cụ theo giao thức MCP; direct MCP vẫn phù hợp với thao tác nhỏ, đơn lẻ |
| Universal Tool Connector | Định hướng; cần thiết kế/POC | Chuẩn hóa MCP, API và agent adapters thành các hàm typed, quyền hạn hẹp |
| Cloudflare Code Mode SDK/runtime | Đã chọn làm hướng tích hợp Option B; chưa tích hợp | Cho phép AI phối hợp nhiều thao tác công cụ bằng JavaScript trong sandbox |
| Cloudflare Dynamic Workers | Ứng viên executor POC đầu tiên; có thể thay thế | Môi trường chạy code từ xa cô lập; không mặc định có quyền trên Windows local |
| Executor interface | Định hướng kiến trúc | Tách workflow khỏi nhà cung cấp runtime để có thể đổi executor |
| Execution Gateway | Ranh giới bảo mật bắt buộc; implementation/readiness cần đánh giá | Xác thực từng operation, workspace scope, approval, audit, giới hạn tài nguyên, pause/cancel/revoke |
| Typed connectors | Hướng bắt buộc | Code sinh chỉ được gọi những hàm cụ thể đã inject; không cấp arbitrary fetch, shell, filesystem, cookie hay credential |
| Local Agent | Chưa bật; bị chặn bởi MEM-007 | Nếu về sau cần công cụ local, phải là agent/gateway tin cậy riêng, có cô lập workspace và quyền tối thiểu |

**Nguyên tắc:** Code Mode không thay MCP và không thay Workflow Engine. Workflow hiện tại vẫn quản lý yêu cầu, task/run, WebView, trạng thái và tổng hợp. Code Mode chỉ là năng lực tùy chọn để phối hợp nhiều tool calls. Cloudflare là executor ứng viên, không phải nhà cung cấp bắt buộc lâu dài.

### 2.6 Những tham chiếu nghiên cứu không phải dependency

| Dự án | Mục đích tham khảo | Trạng thái |
|---|---|---|
| MeTube | Tham khảo giao diện yt-dlp, queue và progress | Chỉ tham khảo UX |
| Cobalt | Tham khảo trải nghiệm dán URL và API boundary | Chỉ tham khảo kiến trúc/UX |
| Streamlink | Hỗ trợ một số luồng live/stream chuyên biệt | Hoãn |
| Portmaster / simplewall | Tham khảo cách quan sát và tạo firewall rules | Không phải dependency của ứng dụng |
| OpenZiti / NetBird | Tham khảo Zero Trust/mesh VPN cho mạng riêng | Không phải VPN mặc định của sản phẩm |
| WFP Callout Driver / Isolated VM | Phương án thay thế nếu baseline POC không đạt | Chưa chọn triển khai |

## 3. Những ranh giới cần nhớ

| Ranh giới | Câu hỏi nó trả lời | Không thay thế |
|---|---|---|
| System VPN | Traffic từ máy Windows đi qua đường hầm nào? | Egress Gateway, Execution Gateway |
| Media Egress Gateway | Media Worker được phép kết nối tới hostname/IP nào? | System VPN, quyền filesystem |
| AppContainer + WFP | Media Worker có thể tạo kết nối trực tiếp để bỏ qua Gateway không? | URL validation, approval |
| Execution Gateway / MEM-007 | Ai được phép thực hiện operation nào, trong workspace nào? | VPN hoặc media network guard |
| MCP / Universal Tool Connector | Ứng dụng gọi tool bằng giao diện/kiểu dữ liệu nào? | Authentication/authorization policy |
| Code Mode / Executor | Nhiều tool call được phối hợp và chạy ở đâu? | Workflow Engine, Gateway policy |

## 4. Lộ trình sử dụng công nghệ theo thứ tự

| Giai đoạn | Công việc | Công nghệ chính |
|---|---|---|
| A. Bảo toàn nền tảng | Giữ nguyên ứng dụng và workflow hiện có | Tauri 2, React, TypeScript, Rust, WebView, adapters |
| B. Media foundation | Tạo lớp media dùng chung, job, progress, cancellation, artifact reference | Rust Media Coordinator, URL/SSRF Guard |
| C. Security POC | Chứng minh worker không bypass Gateway trước khi bật extractor | AppContainer, WFP ALE, Local Gateway, Media Broker |
| D. Downloader | Inspect và tải URL đa nền tảng được phép | yt-dlp, FFmpeg/ffprobe |
| E. Video Analysis | Phụ đề trước; audio + ASR khi cần; đưa transcript qua workflow AI hiện có | yt-dlp, FFmpeg, whisper.cpp, Workflow Engine |
| F. Privacy toàn hệ thống | Người dùng tự bật VPN full-tunnel; ứng dụng nhận biết trạng thái | Proton VPN hoặc VPN tương thích, Network Privacy Manager |
| G. Tool orchestration | Thử Code Mode phía sau connector boundary; direct MCP vẫn chạy | MCP, Universal Tool Connector, Code Mode SDK, Dynamic Workers, Execution Gateway |
| H. Mở rộng | Nâng mức cô lập nếu POC baseline không đạt; bổ sung visual processing khi có nhu cầu | WFP Callout Driver hoặc VM; PySceneDetect/OCR |

Các giai đoạn có thể được nghiên cứu song song, nhưng các điều kiện bảo mật là cổng bắt buộc: không chạy extractor đa nền tảng trước khi POC outbound đạt; không bật local execution trước MEM-007; không coi cloud runtime có quyền local.

## 5. Độ phức tạp và thứ tự nên học

| Mức | Nhóm | Vì sao |
|---|---|---|
| Cơ bản | React, TypeScript, UI workflow | Hiểu màn hình, kiểu dữ liệu và luồng thao tác |
| Cơ bản–trung bình | Tauri, Rust host API, WebView, DOM adapter | Hiểu desktop app tương tác với provider web như thế nào |
| Trung bình | Workflow graph, Bridge, MCP, typed API | Hiểu phối hợp AI và gọi công cụ |
| Trung bình | yt-dlp, FFmpeg, whisper.cpp | Hiểu extraction, codec/container, audio và speech-to-text |
| Nâng cao | DNS, HTTPS, SSRF, redirect, egress proxy | Hiểu đường đi của request và cách ngăn truy cập mạng nội bộ |
| Nâng cao | AppContainer, WFP ALE, process token/SID, fail-closed | Hiểu cô lập tiến trình và chứng minh không bypass |
| Nâng cao | Code Mode, executor sandbox, Execution Gateway, MEM-007 | Hiểu thực thi code và authorization theo từng operation |

**Lộ trình đọc khuyến nghị:** Phần 1 → 2.1 → 2.2 → 3 → 2.3 → 2.4 → 2.5. Nên nắm luồng Media và vai trò của Gateway trước khi đi sâu vào WFP driver.

## 6. Từ điển thuật ngữ ngắn

- **WebView:** vùng trình duyệt nhúng trong ứng dụng desktop.
- **DOM:** cấu trúc của một trang web mà adapter có thể quan sát/tương tác.
- **Adapter:** lớp chuyển đổi giữa giao diện riêng của từng provider và hợp đồng chung của ứng dụng.
- **Bridge:** kênh trao đổi message/state giữa các thành phần.
- **Workflow Engine:** bộ điều phối các bước và trạng thái công việc.
- **Extractor:** công cụ nhận diện và lấy thông tin/tài nguyên từ URL nền tảng.
- **Codec:** cách mã hóa/giải mã âm thanh hoặc hình ảnh.
- **Container/format:** vỏ tệp như MP4, MKV, MP3; không đồng nghĩa codec.
- **Remux:** đổi container hoặc ghép luồng mà không nhất thiết mã hóa lại.
- **ASR:** Automatic Speech Recognition — nhận dạng tiếng nói thành văn bản.
- **Transcript:** nội dung lời nói đã được phiên âm, có thể kèm timestamp.
- **SSRF:** Server-Side Request Forgery — lợi dụng request do ứng dụng thực hiện để truy cập đích mạng không được phép.
- **DNS rebinding:** thay đổi kết quả DNS để đánh lừa kiểm tra hostname/IP.
- **Egress:** lưu lượng kết nối đi ra khỏi một tiến trình/môi trường.
- **Fail-closed:** khi cơ chế kiểm soát lỗi, mặc định từ chối thay vì mở quyền.
- **AppContainer:** cơ chế cô lập ứng dụng của Windows với danh tính và quyền hạn hạn chế.
- **WFP:** Windows Filtering Platform — nền tảng lọc mạng của Windows.
- **ALE:** Application Layer Enforcement — các lớp WFP có thể áp chính sách tại lúc ứng dụng thiết lập kết nối.
- **SID:** Security Identifier — định danh bảo mật của Windows; AppContainer SID dùng nhận diện ranh giới container.
- **MCP:** Model Context Protocol — giao thức kết nối ứng dụng AI với công cụ/nguồn dữ liệu.
- **Code Mode:** cách dùng code để khám phá và phối hợp nhiều tool calls đã được cấp quyền.
- **Executor:** môi trường thực thi code (ví dụ worker/sandbox).
- **Gateway:** điểm trung gian có trách nhiệm kiểm tra, cho phép/từ chối và ghi audit operation/request.
- **Full-tunnel VPN:** định tuyến traffic qua VPN tunnel ở cấp hệ điều hành thay vì chỉ một ứng dụng.
- **Kill Switch:** cơ chế chặn traffic khi VPN ngắt để tránh rò rỉ đường mạng thường.

## 7. Những điều dự án không được giả định

1. Công nghệ có tên trong tài liệu không có nghĩa đã được cài đặt hoặc tích hợp.
2. yt-dlp hỗ trợ một extractor không có nghĩa mọi video trên nền tảng đó đều tải được.
3. Cấu hình proxy trong yt-dlp không chứng minh tiến trình không thể kết nối trực tiếp.
4. Có VPN adapter hoặc trạng thái “Connected” không tự chứng minh không có DNS/IPv6 leak hay full-tunnel.
5. VPN không giấu nội dung prompt khỏi nhà cung cấp AI nhận prompt đó.
6. Cloudflare Worker không tự có quyền trên Windows, filesystem, IDE hoặc terminal.
7. WFP AppContainer POC chỉ được coi là đạt khi có kiểm thử bypass và bằng chứng thực tế.
8. Tài liệu kiến trúc không phải bằng chứng tính năng đã chạy.

## 8. Bản đồ tài liệu và nguồn đọc tiếp

### Repository-level
- [Product Development Workflow](../product-development-workflow.md)
- [Factory Architecture](../architecture/factory-architecture.md)
- [Cloudflare Code Mode Integration](../architecture/cloudflare-code-mode-integration.md)
- [System-wide Network Privacy](../architecture/system-wide-network-privacy.md)
- [Factory State](../operations/factory-state.md)

### V2 Media
- [V2 Project README](../../projects/multi-ai-chat-desktop-v2/README.md)
- [V2 AI Context](../../projects/multi-ai-chat-desktop-v2/AI_CONTEXT.md)
- [V2 Project State](../../projects/multi-ai-chat-desktop-v2/PROJECT_STATE.md)
- [Shared Media Processing Architecture](../../projects/multi-ai-chat-desktop-v2/docs/MEDIA_PROCESSING_ARCHITECTURE.md)
- [Video Downloader Workflow](../../projects/multi-ai-chat-desktop-v2/docs/VIDEO_DOWNLOADER_WORKFLOW.md)
- [Video Analysis Workflow](../../projects/multi-ai-chat-desktop-v2/docs/VIDEO_ANALYSIS_WORKFLOW.md)

### Dự án upstream
- [Tauri](https://tauri.app/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [yt-dlp](https://github.com/yt-dlp/yt-dlp)
- [FFmpeg](https://ffmpeg.org/)
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp)
- [MCP](https://modelcontextprotocol.io/)
- [Cloudflare Code Mode](https://developers.cloudflare.com/agents/guides/codemode/)
- [Cloudflare Agents SDK](https://github.com/cloudflare/agents)
- [Proton VPN Windows app source](https://github.com/ProtonVPN/win-app)
- [Microsoft AppContainer](https://learn.microsoft.com/windows/security/application-security/application-isolation/appcontainer)
- [Windows Filtering Platform](https://learn.microsoft.com/windows-hardware/drivers/network/windows-filtering-platform)

## 9. Quy tắc cập nhật sổ tay

- Khi một công nghệ được triển khai thật, cập nhật trạng thái thành “Đã triển khai” kèm link commit/PR và bằng chứng test.
- Khi một công nghệ chỉ vượt POC, ghi “POC đạt” chứ chưa đổi thành “Production”.
- Khi quyết định đổi công nghệ, giữ lại công nghệ cũ trong phần lịch sử/quyết định thay thế; không âm thầm xóa.
- Cập nhật ngày rà soát và các tài liệu liên quan; tránh để README, Project State và sổ tay mâu thuẫn.
- Không commit credential, token, cookie, profile, transcript riêng hoặc dữ liệu người dùng vào repository.
