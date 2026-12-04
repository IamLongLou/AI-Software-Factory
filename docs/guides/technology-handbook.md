# Cẩm nang kỹ thuật và kiến trúc — AI Software Factory / MultiAiChat

**Phiên bản:** 2.0  
**Ngày rà soát:** 2026-12-04  
**Đối tượng:** Nhà phát triển, người đóng góp, người vận hành và người muốn tìm hiểu kiến trúc dự án.  
**Phạm vi:** Ứng dụng MultiAiChat hiện có; các định hướng Media; bảo mật mạng; tích hợp công cụ và thực thi AI.

> **Lưu ý về trạng thái:** Đây là tài liệu giải thích kiến trúc và công nghệ. “Đang có trong source” không đồng nghĩa mọi hành vi đã được kiểm thử trên mọi máy. “Đã chọn hướng” hoặc “baseline POC” không có nghĩa đã triển khai. Video Downloader, Video Analysis, Media Gateway, AppContainer/WFP POC, Network Privacy Manager và Code Mode integration vẫn là các mục cần triển khai/PoC theo trạng thái dự án được rà soát ngày 2026-12-04.

---

## Mục lục

1. Cách đọc tài liệu và bức tranh kiến trúc
2. Nền tảng MultiAiChat đang có
3. Media Processing: tải, xử lý và phân tích video
4. Bảo mật Media trên Windows: Gateway, AppContainer và WFP
5. Quyền riêng tư mạng toàn hệ thống: VPN
6. Kết nối công cụ: MCP, Universal Tool Connector và Code Mode
7. Execution Gateway, MEM-007 và quản trị quyền
8. Các luồng hoạt động đầu-cuối
9. Danh mục quyết định công nghệ và trạng thái
10. Lộ trình học theo từng lớp
11. Từ điển thuật ngữ
12. Tài liệu và nguồn đọc chính thức

## 1. Cách đọc tài liệu và bức tranh kiến trúc

### 1.1 Vì sao dự án có nhiều công nghệ?

MultiAiChat là ứng dụng desktop phối hợp nhiều AI provider. Khi bổ sung Media, ứng dụng còn phải lấy dữ liệu từ các nền tảng video, xử lý các định dạng âm thanh/hình ảnh, chạy mô hình nhận dạng giọng nói, quản lý file trên máy và kiểm soát kết nối mạng.

Đây không phải một bài toán đơn lẻ. Mỗi nhóm trách nhiệm cần một lớp công nghệ khác nhau:

- Giao diện desktop cần framework để tạo cửa sổ, hiển thị trang web và gọi chức năng hệ điều hành.
- Workflow cần bộ điều phối các bước, trạng thái, provider và kết quả.
- Downloader cần hiểu cách các nền tảng phân phối media và cần extractor cập nhật theo từng website.
- Xử lý media cần công cụ hiểu container, codec, stream, resampling và chuyển đổi.
- Phân tích lời nói cần mô hình ASR và model weights.
- Bảo mật cần kiểm soát URL, DNS, địa chỉ IP, tiến trình con, filesystem và outbound network.
- Tool orchestration cần hợp đồng connector, xác thực quyền, audit và môi trường thực thi có giới hạn.

Điểm quan trọng của kiến trúc là **không gom tất cả vào một công cụ**. Mỗi thành phần chỉ nên sở hữu một trách nhiệm rõ ràng, giao tiếp qua hợp đồng có kiểu dữ liệu và quyền hạn giới hạn.

### 1.2 Sơ đồ tổng thể

```text
┌─────────────────────────────────────────────────────────────┐
│                MultiAiChat Desktop Application               │
│  Tauri 2 + React/TypeScript + Rust + Provider WebViews        │
│                                                             │
│  Existing workflows: Free / Debate / Consult / Coding /     │
│                      Roundtable / Brainstorm               │
│                                                             │
│  Planned workflows: Video Downloader / Video Analysis       │
└──────────────────────────────┬──────────────────────────────┘
                               │ typed host boundary
              ┌────────────────┴─────────────────┐
              │                                  │
       AI Provider Workflow              Shared Media Layer
       WebView + Adapter                  Rust Media Coordinator
              │                                  │
       Provider responses              ┌─────────┼──────────┐
              │                        │         │          │
       Collector / Synthesis         yt-dlp   FFmpeg   whisper.cpp
                                       │         │          │
                                       └───── Media Jobs ───┘
                                                  │
                                       Media Security Boundary
                                      AppContainer + WFP (POC)
                                                  │
                                          Local Egress Gateway
                                                  │
                                                Internet

Windows Network Layer: optional system-wide VPN tunnel
Cloud Tool Layer: MCP / Universal Connector / Code Mode / Executor
Authorization Layer: Execution Gateway + MEM-007 controls
```

Sơ đồ thể hiện các nhóm trách nhiệm, không phải một sơ đồ tiến trình đã được triển khai. Một số thành phần là định hướng hoặc POC; xem trạng thái từng công nghệ ở Phần 9.

### 1.3 Ba ranh giới bảo mật không được nhầm lẫn

| Ranh giới | Câu hỏi được giải quyết | Ví dụ |
|---|---|---|
| VPN cấp hệ điều hành | Traffic của máy tính đi qua đường truyền nào? | Mã hóa kết nối từ Windows tới VPN exit |
| Media Egress Gateway + network enforcement | Media Worker được phép kết nối tới đâu và có thể né Gateway không? | Chặn yt-dlp kết nối trực tiếp tới IP nội bộ hoặc Internet ngoài Gateway |
| Execution Gateway / MEM-007 | Ai được phép yêu cầu thực hiện thao tác nào, trên workspace nào? | Chặn tool ghi file hoặc sửa GitHub nếu chưa được cấp quyền |

VPN không tự chặn SSRF. Egress Gateway không tự mã hóa toàn bộ traffic của máy. AppContainer/WFP không thay thế quyền phê duyệt thao tác. Execution Gateway không tự bảo đảm đường mạng của Windows được định tuyến qua VPN.

## 2. Nền tảng MultiAiChat đang có

### 2.1 Tauri 2 — khung ứng dụng desktop

**Tauri là gì?**

Tauri là framework để đóng gói một giao diện web thành ứng dụng desktop và kết nối giao diện đó với code native. Trong dự án này, phần giao diện chạy trong WebView của hệ điều hành, còn các thao tác cần quyền hệ thống được xử lý ở backend Rust.

Có thể hình dung Tauri như một cây cầu được kiểm soát:

- Phía giao diện: React/TypeScript hiển thị cửa sổ, nút, form và trạng thái.
- Phía native: Rust xử lý lệnh, lưu dữ liệu, quản lý tiến trình và tích hợp hệ điều hành.
- Giữa hai phía: IPC (Inter-Process Communication) truyền yêu cầu và kết quả theo hợp đồng.

**Tauri command hoạt động ra sao?**

Một thao tác như “đọc trạng thái media job” có thể đi qua các bước:

1. Người dùng nhấn nút trong giao diện React.
2. Frontend gọi một command đã được đăng ký, ví dụ `get_media_job(jobId)`.
3. Tauri chuyển payload qua IPC.
4. Rust kiểm tra tham số, quyền và trạng thái.
5. Rust trả kết quả có cấu trúc; frontend cập nhật UI.

Một command không nên nhận những yêu cầu quá rộng như “chạy lệnh bất kỳ”, “mở file ở đường dẫn bất kỳ” hoặc “gọi URL bất kỳ”. Thay vào đó, mỗi command cần một mục đích, kiểu input/output và phạm vi quyền cụ thể.

**Commands và Events khác nhau thế nào?**

- Command giống một lời gọi hàm: gửi yêu cầu và nhận kết quả.
- Event giống thông báo: backend báo “job đã tải được 50%” hoặc “provider đã hoàn tất”.
- Với dữ liệu lớn hoặc tiến trình streaming, cần dùng cơ chế channel/stream phù hợp thay vì gửi một payload JSON khổng lồ.

**Security boundary của Tauri**

Tauri phân biệt code native đáng tin cậy với code frontend chạy trong WebView. Frontend chỉ được gọi những chức năng được cấp qua IPC và capability. Vì vậy, provider WebView không được nhận quyền Tauri tùy tiện. Các thao tác nhạy cảm như tiến trình, filesystem và mạng phải được backend kiểm tra lại.

**Ví dụ trong dự án**

Một provider WebView trả lời prompt không có nghĩa trang web đó được phép đọc file tải xuống hoặc gọi shell. Provider chỉ gửi/nhận nội dung trong phạm vi adapter/bridge; yêu cầu xử lý media phải đi qua host API đã được định nghĩa và xác thực ở Rust.

Nguồn đọc:
- [Tauri Security](https://v2.tauri.app/security/)
- [Tauri Capabilities](https://v2.tauri.app/security/capabilities/)
- [Calling Rust from the Frontend](https://v2.tauri.app/develop/calling-rust/)
- [Tauri IPC](https://v2.tauri.app/concept/inter-process-communication/)

### 2.2 React — xây dựng giao diện theo component

React là thư viện giao diện. Thay vì viết toàn bộ màn hình thành một khối lớn, UI được chia thành các component có trách nhiệm nhỏ.

Ví dụ UI Media có thể được chia thành:

- `UrlInput`: nhập URL.
- `SourcePreview`: hiển thị tên video, nền tảng và thời lượng.
- `FormatSelector`: chọn chất lượng và định dạng.
- `DownloadQueue`: danh sách job.
- `ProgressPanel`: tiến độ, tốc độ và lỗi.
- `TranscriptViewer`: hiển thị transcript và timestamp.

**Props và State**

- Props là dữ liệu/thiết lập component nhận từ component cha.
- State là dữ liệu thay đổi theo thời gian, ví dụ URL hiện tại, job đang chạy hoặc provider được chọn.
- Khi state thay đổi, React render lại phần UI phụ thuộc vào state.

Không nên để component giao diện tự thực hiện tác vụ có quyền hệ thống. React chỉ gửi yêu cầu qua host API; backend Rust chịu trách nhiệm xác thực và thực hiện.

**Ví dụ**

Khi một download job thay đổi từ `QUEUED` sang `RUNNING`, backend phát event tiến độ. UI nhận event, cập nhật state của job và thanh tiến độ render lại. UI không cần biết yt-dlp đã tạo socket hay FFmpeg đang chạy ra sao.

Nguồn đọc: [React — Describing the UI](https://react.dev/learn/describing-the-ui).

### 2.3 TypeScript — kiểm tra kiểu trước khi chạy

JavaScript linh hoạt nhưng có thể khiến dữ liệu sai hình dạng chỉ phát hiện khi ứng dụng chạy. TypeScript bổ sung hệ thống kiểu để công cụ phát triển kiểm tra nhiều lỗi trước runtime.

Ví dụ, kết quả kiểm tra URL có thể có các trạng thái:

```ts
type SourceStatus =
  | "SUPPORTED"
  | "PARTIAL"
  | "UNSUPPORTED"
  | "ACCESS_RESTRICTED"
  | "DEPENDENCY_MISSING"
  | "TEMPORARY_FAILURE";
```

Kiểu dữ liệu giúp UI xử lý rõ từng trường hợp. Nhưng TypeScript không phải lớp bảo mật: dữ liệu nhận từ WebView, file, website hoặc process vẫn phải được xác thực lại ở Rust. Type assertion như `as TrustedUrl` không biến dữ liệu không đáng tin thành dữ liệu an toàn.

**TypeScript hữu ích ở đâu trong dự án?**

- Mô tả hợp đồng giữa component UI và host API.
- Phân loại trạng thái workflow và media job.
- Giúp refactor an toàn hơn khi một field đổi tên hoặc thêm trạng thái.
- Giảm nhầm lẫn giữa đường dẫn file, media reference, URL và job ID.

Nguồn đọc: [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html).

### 2.4 Rust — backend và các thao tác hệ thống

Rust là ngôn ngữ hệ thống. Trong MultiAiChat, Rust được dùng cho phần native của Tauri; theo định hướng Media, Rust tiếp tục là nơi quản lý extractor, tiến trình, file và bảo mật.

**Vì sao Rust phù hợp?**

Rust cung cấp quyền kiểm soát tài nguyên và bộ nhớ, đồng thời dùng ownership/borrowing để ngăn nhiều nhóm lỗi bộ nhớ phổ biến. Nó không tự động làm ứng dụng an toàn: logic quyền, xác thực input, xử lý lỗi và quản lý tiến trình vẫn phải được thiết kế đúng.

**Ownership và borrowing hiểu đơn giản**

- Mỗi giá trị có một chủ sở hữu xác định.
- Khi chuyển quyền sở hữu, chủ sở hữu cũ không còn sử dụng giá trị theo cách thông thường.
- Borrowing cho phép mượn tham chiếu trong những giới hạn được compiler kiểm tra.
- Quy tắc này giúp tránh nhiều lỗi dùng sau giải phóng, data race và aliasing không an toàn.

**Trong Media, Rust làm gì?**

1. Nhận request có kiểu từ frontend.
2. Kiểm tra URL, lựa chọn format và destination.
3. Tạo media job và cấp job ID.
4. Khởi chạy executable đã được xác minh bằng argument array, không ghép chuỗi shell.
5. Đọc stdout/stderr có giới hạn, cập nhật tiến độ.
6. Hủy toàn bộ process tree khi timeout/cancel.
7. Kiểm tra output và lưu media reference.
8. Dọn temporary files khi hoàn tất hoặc thất bại.

**Điểm cần tránh**

Không nên để frontend React gọi trực tiếp hệ điều hành hoặc chạy tiến trình. Không nên nhận executable path, shell command hay filesystem path tùy ý từ provider WebView.

Nguồn đọc: [The Rust Programming Language](https://doc.rust-lang.org/book/).

### 2.5 WebView / WebView2 — hiển thị AI provider

**WebView là gì?**

WebView là thành phần trình duyệt được nhúng trong một ứng dụng khác. Thay vì mở mỗi AI ở một cửa sổ trình duyệt riêng, MultiAiChat hiển thị trang provider trong các vùng WebView thuộc ứng dụng.

Trên Windows, WebView2 dựa trên Microsoft Edge WebView2 Runtime. Một ứng dụng host tạo và quản lý WebView control; phần web bên trong vẫn chạy HTML/CSS/JavaScript và dùng các API web được hỗ trợ.

**WebView không phải API model**

Khi ứng dụng mở trang ChatGPT trong WebView, nó đang tương tác với website ChatGPT bằng giao diện web. Đây khác với việc gọi API model chính thức. Người dùng đăng nhập trên trang provider; cookie/profile nằm trong vùng lưu trữ của WebView tương ứng.

**Vì sao mỗi provider cần adapter?**

Mỗi website có DOM, composer, nút Send, loading state và cách hiển thị câu trả lời khác nhau. Adapter riêng đảm nhiệm:

1. Nhận biết trang đã sẵn sàng hay chưa.
2. Tìm composer phù hợp.
3. Đưa nội dung prompt vào đúng vùng nhập.
4. Gửi prompt theo cách tương thích với trang.
5. Xác định câu trả lời mới và thời điểm hoàn tất.
6. Trích xuất nội dung trong phạm vi đã được cho phép.

**Giới hạn quan trọng**

DOM là chi tiết triển khai của website, có thể đổi mà không báo trước. Một selector đúng hôm nay có thể hỏng sau khi provider cập nhật giao diện. Vì vậy adapter cần smoke test thật, timeout, phân biệt lỗi đăng nhập/lỗi gửi/lỗi lấy kết quả và không giả vờ rằng câu trả lời đã hoàn tất khi chỉ thấy prompt echo.

**Bảo mật**

Provider WebView được xem là vùng không đáng tin. Nó không được cấp Tauri commands, quyền filesystem hay quyền thực thi tiến trình chỉ vì đang nằm trong cùng desktop app. Mọi bridge từ provider về app phải có schema, xác thực nguồn và giới hạn dữ liệu.

Nguồn đọc:
- [Microsoft WebView2 platform components](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/platform-components)
- [WebView2 API overview](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/overview-features-apis)

### 2.6 DOM Adapter, Bridge và Workflow Engine

**DOM Adapter**

Adapter là lớp chuyển đổi giữa giao diện riêng của từng AI provider và hợp đồng thống nhất trong ứng dụng. Adapter không phải model AI và không quyết định quyền của ứng dụng.

**Bridge**

Bridge vận chuyển message/state giữa provider WebView, host và workflow. Ví dụ:

```text
Workflow yêu cầu gửi prompt
        ↓
Host/Bridge chuyển lệnh tới provider adapter
        ↓
Adapter thao tác với DOM của provider
        ↓
Provider tạo câu trả lời
        ↓
Adapter nhận diện câu trả lời hoàn tất
        ↓
Bridge gửi RESPONSE_DONE về workflow
```

Bridge cần gắn mỗi lượt gửi với định danh turn/run, tránh response cũ hoặc callback trễ làm kết thúc nhầm turn mới.

**Workflow Graph Engine**

Workflow Engine điều phối thứ tự các provider và các bước. Ví dụ Debate có thể gồm lượt lập luận, phản biện, đánh giá và tổng hợp. Roundtable có nhiều vòng, Brainstorm có nhiều lượt phát biểu. Engine quản lý state, dependencies, timeout, lỗi và khả năng tiếp tục/hủy.

Workflow Engine khác Code Mode:
- Workflow Engine điều hành **quy trình sản phẩm và tương tác AI**.
- Code Mode (nếu tích hợp) điều phối **nhiều lời gọi công cụ** bằng code.
Không tạo Code Mode thành workflow engine thứ hai.

**Session, snapshot và replay**

Session giữ ngữ cảnh công việc. Snapshot ghi lại dữ liệu phục vụ khôi phục hoặc replay theo một mức riêng tư được chọn. Replay dùng để tái dựng/kiểm tra hành vi; không có nghĩa mọi nội dung hội thoại được tự động upload ra ngoài.

### 2.7 Trạng thái nền tảng hiện tại

Theo tài liệu dự án V2 được rà soát ngày 2026-12-04:

- Ứng dụng source dựa trên Tauri 2, React/TypeScript và Rust.
- Có provider WebViews, adapters, workflow, session và các cơ chế snapshot/replay.
- V2 hiện là source beta, chưa có release V2 được xác nhận trong Project State.
- Video Downloader và Video Analysis hiện là tài liệu định hướng; chưa có media workflow được triển khai trong source.
- Kết quả `pnpm verify` được ghi trong Project State là bằng chứng automated checks của snapshot được nêu, không phải bằng chứng mọi provider hoặc mọi nền tảng đã được kiểm thử end-to-end.

Tham khảo: [V2 README](../../projects/multi-ai-chat-desktop-v2/README.md) · [V2 Project State](../../projects/multi-ai-chat-desktop-v2/PROJECT_STATE.md).

## 3. Media Processing: tải, xử lý và phân tích video

### 3.1 Hai workflow riêng, một lớp xử lý dùng chung

**Video Downloader** giải quyết câu hỏi: “Lấy nội dung media từ URL được phép và lưu thành file nào?”

**Video Analysis** giải quyết câu hỏi: “Lấy transcript hoặc audio cần thiết, sau đó dùng AI phân tích nội dung gì?”

Chúng khác mục tiêu nên không nên nhập thành một màn hình/mega-workflow. Nhưng chúng có thể dùng chung:
- URL/SSRF guard.
- Extractor adapter và metadata normalization.
- Process runner.
- Media job/progress/cancel.
- Temporary artifact manager.
- Media reference/cache.
- Dependency diagnostics.

### 3.2 yt-dlp — extractor và downloader đa nền tảng

**yt-dlp là gì?**

yt-dlp là công cụ dòng lệnh mã nguồn mở để trích xuất thông tin và tải media từ nhiều website. Nó có một catalog extractor: mỗi extractor hiểu cấu trúc hoặc cách phân phối nội dung của một website/nền tảng.

Khi nhận URL, yt-dlp có thể:
1. Phân tích hostname/path để chọn extractor.
2. Truy cập trang hoặc endpoint mà extractor cần.
3. Lấy metadata như title, duration, uploader, thumbnail.
4. Liệt kê các format/stream mà nguồn trả về.
5. Chọn format theo yêu cầu.
6. Tải một hoặc nhiều stream/fragment.
7. Gọi công cụ hậu xử lý khi cần.

**Extractor không đồng nghĩa “hỗ trợ mọi video”**

Một domain có extractor không bảo đảm mọi nội dung trên domain tải được. Kết quả phụ thuộc:
- Loại URL và loại nội dung.
- Region và chính sách của nền tảng.
- Nội dung công khai hay bị giới hạn.
- Thay đổi website/API.
- Rate limit, lỗi mạng, quota hoặc yêu cầu xác thực.
- Khả năng định dạng và codec.

Do đó UI cần hiển thị trạng thái theo URL thực tế: supported, partial, unsupported, access restricted, dependency missing hoặc temporary failure. Không nên hiển thị logo nền tảng như một cam kết mọi URL đều tải được.

**Format selector**

Một video có thể có:
- Một stream chứa cả hình và tiếng.
- Hai stream riêng: một stream video-only và một stream audio-only.
- Nhiều độ phân giải, bitrate, codec và container.

Nếu người dùng chọn chất lượng cao, extractor có thể phải tải riêng video và audio rồi ghép lại. Đây là một lý do FFmpeg thường cần thiết.

**Các dependency hiện đại của yt-dlp**

README upstream hiện khuyến nghị FFmpeg/ffprobe, yt-dlp-ejs và một JavaScript runtime/engine tương thích; yt-dlp-ejs cần thiết cho một số luồng hỗ trợ YouTube đầy đủ. Vì vậy, khi chốt phiên bản phải ghi rõ phiên bản yt-dlp, EJS component và runtime JavaScript cần có. Không được suy luận rằng chỉ có một file yt-dlp là đủ cho mọi extractor.

**Giới hạn pháp lý và truy cập**

Không thiết kế để vượt DRM, paywall, login/age gate, CAPTCHA, rate limit, quota hoặc quyền riêng tư của nội dung. Không âm thầm nhập cookie/profile của trình duyệt. Chỉ xử lý nội dung mà người vận hành được phép truy cập và tải.

Nguồn:
- [yt-dlp repository and README](https://github.com/yt-dlp/yt-dlp)
- [yt-dlp supported sites](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md)

### 3.3 FFmpeg — bộ công cụ xử lý audio/video

FFmpeg không phải một định dạng file và cũng không phải extractor website. Đây là bộ công cụ xử lý media với các thành phần để đọc, chuyển đổi và ghi luồng âm thanh/hình ảnh.

Các khái niệm cần phân biệt:

- **Container:** cấu trúc bao quanh các stream, ví dụ MP4, MKV, WebM.
- **Codec:** cách nén/giải nén dữ liệu, ví dụ H.264, AV1, AAC, Opus.
- **Stream:** luồng video, audio, subtitle hoặc data bên trong container.
- **Demuxer:** đọc container và tách các stream.
- **Decoder:** giải mã stream thành dữ liệu có thể xử lý.
- **Filter:** biến đổi dữ liệu, ví dụ resize, resample, normalize âm lượng.
- **Encoder:** mã hóa dữ liệu đã xử lý thành codec đầu ra.
- **Muxer:** đóng các stream vào container đầu ra.

**Remux khác Transcode**

- Remux đổi container hoặc ghép các stream mà không nhất thiết giải mã rồi mã hóa lại. Thường nhanh hơn và tránh suy giảm chất lượng do encode lại.
- Transcode giải mã media, xử lý rồi mã hóa lại bằng codec/thiết lập khác. Việc này tốn CPU/GPU và có thể giảm chất lượng nếu thiết lập không phù hợp.

Ví dụ:
- Nguồn có video H.264 và audio AAC tách rời: có thể ghép vào MP4 mà không cần encode lại nếu thông số tương thích.
- Muốn tạo MP3 từ audio AAC/Opus: cần decode và encode sang MP3, do đó đây là chuyển đổi lossy.
- Chỉ đổi đuôi file từ .webm sang .mp4 không chuyển đổi codec và không bảo đảm tương thích.

**FFmpeg trong dự án**

- Merge stream video/audio mà yt-dlp tải riêng.
- Remux sang container được hỗ trợ.
- Tách audio từ video.
- Chuyển audio sang định dạng phù hợp với Whisper.
- Giới hạn duration, kích thước, concurrency và dung lượng tạm.

**ffprobe là gì?**

ffprobe là công cụ đi kèm hệ FFmpeg để đọc thông tin media. Nó báo container, stream, codec, duration, sample rate, channel, resolution và nhiều metadata khác. Ứng dụng có thể dùng ffprobe để kiểm tra output thay vì tin vào tên file hoặc extension.

Nguồn:
- [FFmpeg documentation](https://www.ffmpeg.org/documentation.html)
- [ffprobe documentation](https://ffmpeg.org/ffprobe.html)

### 3.4 whisper.cpp — nhận dạng giọng nói chạy cục bộ

**ASR là gì?**

ASR (Automatic Speech Recognition) là công nghệ chuyển tiếng nói thành văn bản. Whisper là mô hình speech recognition; whisper.cpp là một triển khai C/C++ tối ưu để chạy mô hình Whisper trên nhiều nền tảng, bao gồm Windows.

**Pipeline dự kiến**

```text
Video URL
   ↓
yt-dlp: kiểm tra phụ đề/caption
   ├─ Có transcript phù hợp → tải phụ đề
   └─ Không có transcript phù hợp
             ↓
       Lấy audio bằng yt-dlp/FFmpeg
             ↓
       Chuẩn hóa audio (ví dụ mono PCM, sample rate phù hợp)
             ↓
       whisper.cpp + model weights
             ↓
       Transcript segments + timestamps
             ↓
       Chuẩn hóa/chia chunk
             ↓
       AI provider workflow hiện có
```

**Vì sao ưu tiên phụ đề trước?**

Nếu nguồn đã có phụ đề phù hợp, dùng phụ đề có thể:
- Tiết kiệm thời gian xử lý.
- Không cần chạy ASR.
- Giữ được nội dung caption do nguồn cung cấp.

Tuy nhiên cần ghi rõ nguồn transcript: phụ đề do nền tảng cung cấp khác với transcript do ASR tự nhận dạng. Cả hai đều có thể sai.

**Model weights**

whisper.cpp cần model file (weights) để suy luận. Binary chương trình không tự chứa mọi model. Model có nhiều kích thước; model lớn thường tốn bộ nhớ hơn và có thể nhận dạng tốt hơn ở một số trường hợp, nhưng kết quả còn phụ thuộc ngôn ngữ, âm thanh, thiết bị và thiết lập.

Model phải được chọn/tải rõ ràng, hiển thị dung lượng, xác minh checksum nếu upstream cung cấp và xin xác nhận trước khi tải. Không tải model ngầm.

**Offline không có nghĩa miễn phí tài nguyên**

Sau khi có binary và model, suy luận có thể chạy cục bộ mà không cần gọi API trả phí. Nhưng nó vẫn tiêu thụ CPU, RAM, GPU, pin và thời gian. Cấu hình máy ảnh hưởng rõ tới tốc độ. Không hứa một thời lượng xử lý cố định cho mọi video.

**Giới hạn**

Whisper có thể nghe nhầm tên riêng, số, tiếng ồn, giọng vùng miền hoặc người nói chồng lấn. Transcript không phải bằng chứng tuyệt đối. Nên giữ timestamp, ngôn ngữ phát hiện, trạng thái confidence nếu có và nhãn “ASR-generated”. Không tự suy đoán speaker identity.

Nguồn:
- [whisper.cpp README](https://github.com/ggml-org/whisper.cpp)
- [whisper.cpp model catalogue and sizes](https://github.com/ggml-org/whisper.cpp/blob/master/models/README.md)

### 3.5 Media reference, temporary artifact và job lifecycle

Không nên đưa đường dẫn file tùy ý vào session hoặc gửi absolute path cho AI provider WebView. Thay vào đó, backend quản lý một media reference opaque.

Một media reference có thể liên kết:
- Media ID.
- Session ID và job ID sở hữu.
- Loại artifact (video, audio, subtitle, transcript, thumbnail).
- File identity/path nội bộ do backend giữ.
- Kích thước, MIME/container và thời điểm tạo.
- Trạng thái expiry/cleanup.

Job lifecycle dự kiến:

```text
QUEUED → INSPECTING → WAITING_FOR_SELECTION → DOWNLOADING
      → PROCESSING → VERIFYING → COMPLETED
      ↘ FAILED / CANCELLED / EXPIRED
```

UI nhận trạng thái đã được chuẩn hóa. Backend giữ quyền đối với process, file path và cleanup. Khi cancel, phải dừng cả tiến trình con, không chỉ đóng progress panel.

## 4. Bảo mật Media trên Windows: Gateway, AppContainer và WFP

### 4.1 Vì sao URL là dữ liệu không đáng tin?

Người dùng nhập URL, nhưng URL cũng có thể được lấy từ trang web, metadata, manifest, subtitle hoặc extractor output. Một URL có vẻ công khai có thể redirect tới địa chỉ nội bộ. Đây là nhóm rủi ro thường được gọi là SSRF (Server-Side Request Forgery): ứng dụng bị lợi dụng làm cầu nối để truy cập nơi mà người gửi request không được phép truy cập.

Ví dụ rủi ro:
- `http://127.0.0.1` hoặc `localhost`.
- IP private trong mạng LAN.
- Link-local hoặc địa chỉ metadata của cloud.
- Hostname công khai nhưng DNS trả về IP nội bộ.
- Redirect từ URL hợp lệ sang địa chỉ bị cấm.
- Manifest chứa các URL con trỏ tới host khác.
- IPv6 literal hoặc dạng địa chỉ IPv4-mapped IPv6 bị bỏ qua do chỉ kiểm tra IPv4.

Vì vậy không thể chỉ kiểm tra chuỗi URL. Cần kiểm tra scheme, hostname, DNS answers, IP thực tại kết nối, port và từng request/redirect.

### 4.2 DNS resolution, pinning và rebinding

DNS chuyển hostname thành địa chỉ IP. Một kiểm tra ngây thơ có thể:
1. Ứng dụng resolve hostname.
2. Thấy IP công khai và chấp nhận.
3. Sau đó HTTP client resolve hostname lần nữa.
4. DNS trả về IP khác, có thể là IP nội bộ.

Đây là vấn đề time-of-check/time-of-use (TOCTOU). “DNS pinning” trong bối cảnh này có nghĩa request phải sử dụng đúng IP đã được kiểm tra, thay vì kiểm tra một lần nhưng để thư viện mạng tự resolve lại một địa chỉ khác lúc kết nối.

Thiết kế cần:
- Parse hostname chuẩn hóa.
- Resolve A và AAAA.
- Loại bỏ tất cả đích IP không được phép.
- Giữ bản ghi IP đã được phê duyệt gắn với request.
- Kết nối tới IP đã phê duyệt trong khi vẫn giữ hostname/SNI phù hợp cho TLS.
- Revalidate khi tạo kết nối mới.
- Không tin redirect chỉ vì request ban đầu hợp lệ.

### 4.3 Redirect và HTTPS

Redirect là phản hồi yêu cầu client truy cập URL khác. Có thể xảy ra qua nhiều bước và đổi hostname. Nếu tự động follow redirect mà không kiểm tra lại, chính sách URL ban đầu có thể bị vượt qua.

Với HTTPS proxy kiểu CONNECT, Gateway có thể thấy hostname:port trong yêu cầu CONNECT nhưng không đọc path/HTTP header bên trong TLS nếu không giải mã TLS. Một cách tránh MITM là để client theo redirect; mỗi kết nối mới lại đi qua Gateway, nơi hostname/IP đích được kiểm tra lại. Cách triển khai cụ thể cần xác định rõ Gateway nhìn thấy và kiểm soát phần nào. Không được tuyên bố “đã kiểm tra mọi redirect” nếu proxy chỉ nhìn thấy CONNECT tới host mà không chứng minh client không có đường network khác.

Không tự cài chứng chỉ MITM vào máy người dùng chỉ để quan sát HTTPS. TLS interception có rủi ro bảo mật, riêng tư và vận hành riêng; nếu không có yêu cầu rõ ràng thì không nên đưa vào baseline.

### 4.4 Local HTTPS Egress Gateway

Gateway là cửa ra Internet của Media Worker. Vai trò không chỉ là nhận proxy request mà còn:
- Xác thực worker nào đang gửi request.
- Áp dụng allow/deny policy cho hostname/port.
- Kiểm tra DNS và IP đích.
- Chặn private/loopback/link-local/metadata/reserved IP.
- Revalidate mỗi lần có kết nối mới.
- Giới hạn redirect/request size/timeout/concurrency.
- Ghi audit metadata đã redaction.
- Fail-closed khi policy hoặc Gateway không hoạt động.

Gateway **không nên là open proxy**. Nếu bất kỳ process local nào có thể gửi URL tùy ý, Gateway phải có cơ chế xác thực caller và kiểm tra policy. Một proxy chỉ forward mọi CONNECT sẽ không đạt mục tiêu bảo mật.

### 4.5 Vì sao chỉ cấu hình proxy cho yt-dlp là không đủ?

Cấu hình proxy bảo yt-dlp gửi các request hỗ trợ proxy qua một địa chỉ trung gian. Nhưng nó không tự chứng minh:
- Mọi extractor và thư viện phụ đều dùng proxy.
- JavaScript runtime hoặc tiến trình helper không tạo kết nối riêng.
- FFmpeg không mở URL riêng.
- Tiến trình con không đổi proxy hoặc bỏ qua proxy.
- Không có IPv6/UDP/QUIC hoặc raw socket đi ra ngoài.
- Khi proxy lỗi, client không fallback sang direct connection.

Do đó cần thêm network enforcement ở hệ điều hành để chặn direct egress của worker. Gateway kiểm tra request; WFP/AppContainer cưỡng chế đường ra.

### 4.6 AppContainer — vùng cô lập tiến trình

AppContainer là cơ chế cô lập ứng dụng của Windows. Process chạy trong AppContainer có identity riêng và bị giới hạn khả năng truy cập tài nguyên so với process desktop thông thường.

Trong POC này, mục tiêu là tạo một Media Worker với quyền tối thiểu:
- Chỉ nhìn thấy vùng file tạm được cấp.
- Không đọc profile/cookie của provider WebView.
- Không có quyền rộng lên home directory hoặc project workspace.
- Không có quyền network tùy ý.
- Chỉ được gọi Local Gateway theo rule được thiết kế.

Cần phân biệt AppContainer với Windows Sandbox:
- AppContainer là một security isolation model có thể dùng cho process.
- Windows Sandbox là môi trường desktop/VM-like disposable, có chi phí và cách vận hành khác.

**Không giả định tiến trình con tự động đáp ứng chính sách chỉ vì tiến trình cha chạy trong container.** POC phải tạo process theo đúng token/attribute, sau đó mở từng process trong cây bằng công cụ kiểm tra token và xác minh AppContainer SID/capabilities thực tế. Những cách tạo child process khác nhau có thể thay đổi token, vì vậy bằng chứng runtime là bắt buộc.

### 4.7 WFP và ALE — bộ lọc mạng của Windows

Windows Filtering Platform (WFP) là nền tảng lọc mạng của Windows, được Windows Firewall và các sản phẩm bảo mật sử dụng. WFP có các layer khác nhau cho các thời điểm/loại traffic khác nhau.

ALE (Application Layer Enforcement) là nhóm layer WFP có trạng thái, có thể kiểm tra việc tạo kết nối và một số thao tác socket. Khác với lọc packet đơn thuần, ALE có thể xét identity của ứng dụng và người dùng ở thời điểm cấp phép kết nối.

Trong POC:
- Xác định identity của AppContainer (package/SID).
- Tạo policy outbound theo identity đó.
- Mặc định block kết nối trực tiếp.
- Chỉ cho phép kết nối tới endpoint/port của Local Gateway đã định.
- Áp dụng cả IPv4 và IPv6.
- Kiểm tra TCP và UDP; không chỉ kiểm thử một đường HTTP.
- Kiểm tra policy còn hiệu lực khi Gateway dừng, worker restart hoặc service quản lý bị lỗi.

WFP cung cấp nhiều filter layer và điều kiện khác nhau; không phải mọi điều kiện đều có ở mọi layer. Thiết kế phải chọn đúng ALE layer/condition và kiểm thử bằng traffic thật. Tài liệu Microsoft liệt kê các filtering conditions hỗ trợ ở từng layer, trong đó một số ALE layers có `ALE_PACKAGE_ID`.

Nguồn:
- [Microsoft — Application Layer Enforcement](https://learn.microsoft.com/windows/win32/fwp/application-layer-enforcement--ale-)
- [Microsoft — WFP filtering conditions per layer](https://learn.microsoft.com/windows/win32/fwp/filtering-conditions-available-at-each-filtering-layer)
- [Microsoft — Windows 11 Application Isolation](https://learn.microsoft.com/windows/security/book/application-security-application-isolation)

### 4.8 Loopback và Local Gateway

AppContainer bị giới hạn một số kết nối loopback theo mặc định. Nếu worker phải gọi Gateway qua localhost, cần xử lý rõ cơ chế cho phép loopback và đảm bảo ngoại lệ không mở quyền truy cập rộng tới dịch vụ localhost khác.

Các hướng có thể nghiên cứu:
- Loopback endpoint cụ thể với rule WFP giới hạn destination port/process identity.
- Named pipe/IPC broker thay cho HTTP loopback nếu kiến trúc và mô hình xác thực cho phép.
- Một local broker có protocol hẹp, chỉ nhận các operation đã định nghĩa.

Dù chọn cách nào, Gateway phải xác minh caller và worker identity. Không dựa duy nhất vào việc “request đến từ 127.0.0.1”, vì nhiều ứng dụng khác trên máy cũng có thể gọi localhost.

### 4.9 Fail-closed và cách chứng minh

Fail-closed nghĩa là khi hệ thống kiểm soát không hoạt động, quyền bị từ chối thay vì mở rộng. Ví dụ:
- Gateway không chạy → worker không thể truy cập Internet.
- WFP policy không nạp được → worker không được phép bắt đầu job.
- Broker crash → worker dừng và không có fallback direct.
- Worker bị restart → policy tiếp tục chặn trước khi worker chạy.
- IPv6 không được cấu hình → không được bỏ qua IPv6 mà phải block hoặc cấu hình policy tương đương.

**Bộ kiểm thử bypass tối thiểu**

| Nhóm kiểm thử | Điều cần chứng minh |
|---|---|
| Direct TCP | Worker không kết nối Internet trực tiếp |
| IPv4 / IPv6 | Không có đường bypass qua một họ địa chỉ bị bỏ quên |
| UDP / QUIC | UDP không tự đi ra ngoài policy |
| DNS | Worker không gửi truy vấn DNS trực tiếp; DNS do Gateway xử lý theo thiết kế |
| Redirect | Host đích mới phải được kiểm tra lại |
| DNS rebinding | Địa chỉ tại lúc connect không thể khác IP đã được phê duyệt |
| Child process | yt-dlp helper, JS runtime và FFmpeg đều nằm trong ranh giới |
| Proxy bypass | Bỏ cấu hình proxy không tạo được kết nối trực tiếp |
| Gateway shutdown | Mọi outbound của worker bị chặn |
| Policy/service restart | Restart không tạo cửa sổ direct egress |
| Localhost | Worker chỉ gọi đúng Gateway, không truy cập dịch vụ localhost khác |
| Raw socket/alternate protocol | Không có giao thức khác để bỏ qua chính sách |

Chỉ khi có test log và bằng chứng quan sát network/process thực tế mới được đánh dấu POC đạt.

### 4.10 Vì sao WFP Callout Driver và Isolated VM là phương án dự phòng?

**WFP Callout Driver**

Callout driver cho phép bổ sung logic lọc ở kernel. Nó có thể cần thiết nếu WFP filters/conditions tiêu chuẩn không đáp ứng chính sách. Nhưng phát triển kernel driver đòi hỏi kiến thức driver model, signing, cài đặt đặc quyền, compatibility và xử lý lỗi nghiêm ngặt. Một bug có thể ảnh hưởng toàn hệ thống hoặc gây crash. Vì thế đây là phương án dự phòng, không phải lựa chọn mặc định cho POC ban đầu.

**Isolated VM**

VM tạo một ranh giới kernel khác so với process isolation. Nếu cấu hình NIC/network policy đúng, có thể giới hạn VM chỉ giao tiếp với Gateway. Đổi lại:
- Tốn RAM/CPU/disk và thời gian khởi động.
- Cần cơ chế chia sẻ file an toàn.
- Cần quản lý image, patch và vòng đời VM.
- Không khả dụng đồng nhất trên mọi edition Windows.
- Cần cấu hình network tường minh; không giả định môi trường VM tự động không có Internet.

### 4.11 Quyết định baseline Windows

Baseline POC được chọn: **AppContainer + WFP ALE**.

Đây là hướng thử nghiệm nhẹ hơn custom callout driver. Điều kiện:
1. Xác minh token/SID của worker và mọi child process.
2. Chặn direct egress IPv4/IPv6 và TCP/UDP.
3. Chỉ allow endpoint Gateway đã định.
4. Xử lý loopback bằng rule hẹp, không exemption rộng.
5. Gateway/broker/policy lỗi thì fail-closed.
6. Có kiểm thử bypass tự động và kiểm tra thủ công bằng công cụ giám sát network/process.

Nếu không thể chứng minh các điều kiện trên, dừng POC và đánh giá callout driver hoặc VM. Không được bật yt-dlp đa nền tảng chỉ vì một vài test URL chạy thành công.

## 5. Quyền riêng tư mạng toàn hệ thống: VPN

### 5.1 VPN giải quyết điều gì?

VPN tạo một đường hầm mã hóa giữa thiết bị và VPN server. Khi cấu hình full-tunnel, traffic mạng của Windows được định tuyến qua đường hầm đó. Nhờ vậy, người cùng mạng Wi-Fi hoặc ISP khó đọc được nội dung traffic bên trong tunnel.

VPN không khiến người dùng vô danh hoàn toàn:
- Nhà cung cấp VPN có thể thấy metadata và đích kết nối tại điểm thoát.
- Website/API/AI provider vẫn nhận request và dữ liệu mà ứng dụng gửi cho họ.
- VPN không ngăn website nhận diện account/session hoặc fingerprint.
- VPN không thay HTTPS/TLS, mã hóa file hoặc quản lý credential.

### 5.2 Full-tunnel và split-tunnel

- **Full-tunnel:** mặc định định tuyến traffic Internet qua VPN.
- **Split-tunnel:** chỉ một số ứng dụng/đích đi qua VPN; phần còn lại đi mạng thường hoặc theo route khác.

Định hướng của dự án là full-tunnel cấp Windows cho workflow chạy cục bộ, không thiết kế VPN riêng từng workflow. Không loại trừ WebView, helper process, API client hay Media process khỏi tunnel nếu mục tiêu là mọi workflow cùng được bảo vệ.

### 5.3 Proton VPN Free và tính trung lập nhà cung cấp

Proton VPN Free được ghi nhận là lựa chọn client khuyến nghị ban đầu theo mục tiêu chi phí bằng 0. Tuy nhiên:
- Đây là phần mềm/dịch vụ cài độc lập trên máy, không phải thư viện của MultiAiChat.
- Ứng dụng không bundle client, không lưu credential và không tự kết nối/ngắt kết nối.
- Điều kiện gói Free, giới hạn máy chủ và tính năng có thể thay đổi; phải kiểm tra nguồn nhà cung cấp trước khi triển khai hoặc hướng dẫn.
- Thiết kế Network Privacy Manager phải provider-neutral, không khóa vào một tên adapter hoặc process cố định.

### 5.4 Kill Switch

Kill Switch chặn traffic Internet nếu VPN bị ngắt để IP/DNS thực không bị lộ qua đường mạng thường. Có khác biệt giữa cơ chế chỉ kích hoạt khi tunnel rớt ngoài ý muốn và chế độ nâng cao luôn chặn khi không kết nối VPN. Cấu hình này có thể khiến Internet bị chặn hoàn toàn cho tới khi VPN kết nối lại.

### 5.5 Network Privacy Manager

Đây là định hướng thành phần read-only trong MultiAiChat:
- Đọc trạng thái VPN và route ở mức hệ điều hành có thể kiểm chứng.
- Hiển thị Connected, Disconnected hoặc Unknown.
- Không kết luận full-tunnel chỉ từ sự tồn tại của VPN adapter.
- Có thể cung cấp Privacy Preflight.
- Người vận hành chủ động bật Require VPN nếu muốn workflow local cảnh báo/chặn khi VPN không đạt điều kiện.

Không được tự cài VPN, đổi DNS, thay route, bật Kill Switch hoặc sửa firewall. VPN trên desktop không bảo vệ Worker/Agent chạy từ xa trên Cloudflare; cloud egress phải có policy riêng.

Nguồn:
- [Proton VPN — Windows application](https://protonvpn.com/support/install-windows-vpn)
- [Proton VPN — Kill Switch](https://protonvpn.com/support/what-is-kill-switch)
- [Proton VPN — Split tunneling](https://protonvpn.com/support/protonvpn-split-tunneling)

## 6. Kết nối công cụ: MCP, Universal Tool Connector và Code Mode

### 6.1 MCP là gì?

MCP (Model Context Protocol) là giao thức mở chuẩn hóa cách một ứng dụng AI kết nối tới công cụ và nguồn dữ liệu. Có thể hình dung MCP như chuẩn cổng kết nối chung: host/client có thể kết nối nhiều server, thay vì mỗi công cụ phải tích hợp theo một giao thức riêng.

Các vai trò chính:
- **Host:** ứng dụng điều phối AI, ví dụ một desktop app hoặc IDE.
- **Client:** phần giao tiếp MCP do host quản lý.
- **Server:** cung cấp tool hoặc context.
- **Tools:** thao tác có thể được gọi, ví dụ tìm kiếm issue hoặc đọc file.
- **Resources:** dữ liệu/context mà client có thể đọc.
- **Prompts:** mẫu hướng dẫn hoặc luồng prompt được server cung cấp.

MCP chuẩn hóa giao thức, nhưng không tự quyết định user có quyền đọc/ghi dữ liệu nào. Authorization, secret management, approval và audit vẫn thuộc ứng dụng/Gateway.

### 6.2 Direct MCP và Universal Tool Connector

Direct MCP phù hợp khi:
- Chỉ có một vài thao tác.
- Người dùng cần biết rõ tool nào đang được gọi.
- Một request đơn giản không cần vòng lặp/transform phức tạp.

Universal Tool Connector là lớp chuẩn hóa cao hơn của dự án. Nó có thể bọc MCP server, REST API/OpenAPI hoặc adapter cho agent khác thành typed capability thống nhất.

Ví dụ cùng một giao diện logic:
- `github.list_pull_requests(input)`
- `github.read_file(input)`
- `media.inspect_source(input)`

Mỗi function có schema, scope và policy. Connector không nên phơi một generic `fetch(url)` hoặc `run(command)` nếu không có kiểm soát rất chặt.

### 6.3 Code Mode là gì?

Code Mode là mẫu tương tác trong đó model viết một đoạn code để phối hợp nhiều tool calls. Thay vì model gọi từng tool, nhận kết quả, rồi mới quyết định bước tiếp theo qua nhiều vòng, code có thể:
- Gọi nhiều tool theo thứ tự.
- Lặp qua một tập dữ liệu.
- Lọc và tổng hợp kết quả.
- Rẽ nhánh theo điều kiện.
- Chỉ trả dữ liệu kết quả cần thiết.

Ví dụ khái niệm:
1. Tìm pull request.
2. Đọc metadata của các PR liên quan.
3. Lọc PR đang mở.
4. Đọc file được thay đổi.
5. Trả một bản tóm tắt ngắn có nguồn.

Code Mode không phải model mới và không phải workflow engine. Model vẫn phân tích; Code Mode là cách viết logic để phối hợp công cụ.

### 6.4 Executor, Connector và Runtime

Theo tài liệu Cloudflare Code Mode hiện tại, ba vai trò cần phân biệt:

- **Executor:** chạy một pass của code trong môi trường cô lập; nhận các connector function và trả kết quả/error/log.
- **Connector:** bridge từ sandbox tới service có quyền; ví dụ MCP server hoặc API. Credential nằm phía connector trusted, không đưa vào generated code.
- **Runtime:** giữ execution record, pending approvals, call logs, replay/rollback state và nối executor với connector.

Cloudflare DynamicWorkerExecutor là ứng viên POC; tài liệu hiện hành mô tả outbound network bị chặn mặc định ở executor nếu không cấu hình thêm. Nhưng Code Mode đang được đánh dấu experimental; cần kiểm tra API, limits, pricing và breaking changes. Không coi một ví dụ docs là bằng chứng đã tích hợp.

### 6.5 Code Mode không thay MCP và Workflow Engine

MCP là giao thức connector. Code Mode là lớp điều phối nhiều lời gọi tool bằng code. Workflow Engine sở hữu task/run, provider interaction, trạng thái workflow và tổng hợp kết quả. Ba vai trò khác nhau.

Sơ đồ:
```text
Existing Workflow Engine
       │
       ├── Direct MCP (small/simple operation)
       │
       └── Optional Code Mode
                │
             Executor
                │
       Injected typed connectors
                │
        Execution Gateway
                │
          External services
```

Nếu task chỉ cần đọc một file hoặc lấy một issue, direct MCP có thể đơn giản hơn. Nếu task cần nhiều bước phụ thuộc nhau và transform dữ liệu, Code Mode có thể hữu ích.

### 6.6 Bridge từ AI WebView tới tool

Các provider WebView hiện tại tương tác với website. Chúng không mặc định phát ra một event tool-call chuẩn cho ứng dụng. Vì vậy cần bridge có cấu trúc:
- AI/provider tạo Tool Plan theo schema được định nghĩa; hoặc người dùng chủ động yêu cầu gọi công cụ.
- Adapter/host nhận, xác thực schema và gắn request với user/workspace/task/run.
- Gateway kiểm tra quyền và yêu cầu approval nếu cần.
- Code Mode/connector thực hiện đúng capability được cấp.
- Kết quả và provenance quay lại workflow để AI phân tích tiếp.

Không được tự động chạy code chỉ vì model viết một đoạn text trông giống lệnh. Natural language hoặc code trong câu trả lời không phải authorization.

Nguồn:
- [MCP Architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [MCP Introduction](https://modelcontextprotocol.io/introduction)
- [Cloudflare Code Mode](https://developers.cloudflare.com/agents/tools/codemode/)
- [How Code Mode works](https://developers.cloudflare.com/agents/tools/codemode/how-it-works/)

## 7. Execution Gateway, MEM-007 và quản trị quyền

### 7.1 Vì sao cần Gateway?

Một sandbox hoặc tool connector không tự quyết định toàn bộ quyền của sản phẩm. Gateway là điểm enforce policy trước khi operation được thực hiện.

Ví dụ:
- Đọc file public có thể được cho phép trong scope read-only.
- Tạo branch mới có thể cần approval.
- Ghi đè file hoặc push lên protected branch cần quy trình phê duyệt chặt hơn.
- Merge PR, release hoặc deploy không được tự động thực hiện nếu PO chưa phê duyệt.

### 7.2 Approval phải gắn với thao tác cụ thể

Một approval không nên là câu “cho phép AI dùng GitHub”. Approval cần được ràng buộc với:
- Người dùng.
- Workspace/project.
- Task và run ID.
- Connector và operation.
- Tham số đầu vào.
- Target cụ thể (repository, branch, file, resource).
- Policy version và thời hạn.

Nếu code sinh thay đổi target hoặc tham số quan trọng sau khi được duyệt, phải xin duyệt lại.

### 7.3 Audit, replay và idempotency

- **Audit:** ghi operation nào được yêu cầu, ai yêu cầu, policy nào áp dụng, kết quả ra sao; redaction secret và dữ liệu nhạy cảm.
- **Idempotency:** retry không tạo side effect lặp ngoài ý muốn. Ví dụ retry tạo issue không được tạo hai issue trùng.
- **Replay:** nếu execution bị pause chờ approval, kết quả connector đã ghi nhận phải được dùng đúng cách khi tiếp tục. Không tự chạy lại side effect đã được thực hiện.
- **Cancellation/revocation:** khi hủy hoặc thu hồi quyền, execution không được tiếp tục side effect còn lại.

### 7.4 MEM-007

MEM-007 là cổng an toàn trước khi bật local execution:
- Workspace isolation.
- Gateway-only execution.
- Least privilege.
- Approval gắn với operation cụ thể.
- Audit và redaction.
- Pause, stop, cancel và revoke.
- Recovery sau crash/restart.
- Không cho React hoặc provider WebView gọi trực tiếp shell/process/filesystem.
- Không cho cloud Worker truy cập mặc định vào Windows filesystem, IntelliJ, terminal hoặc local Git workspace.

Code Mode chạy cloud và Media Worker chạy local là hai môi trường riêng. Muốn cloud agent truy cập tài nguyên local phải thiết kế một local agent/gateway tin cậy với policy riêng; không mở một đường network tùy ý từ cloud vào máy.

## 8. Các luồng hoạt động đầu-cuối

### 8.1 Video Downloader

1. Người dùng dán URL.
2. React gửi request có kiểu tới Tauri host.
3. Rust kiểm tra URL, scheme, hostname và chính sách.
4. Media Coordinator tạo job và worker cô lập.
5. Worker gửi network request qua Local Egress Gateway.
6. Gateway kiểm tra DNS/IP và policy; WFP chặn đường trực tiếp của worker.
7. yt-dlp inspect metadata/formats; UI hiển thị các format thực sự có.
8. Người dùng chọn video/audio, quality và destination.
9. yt-dlp tải stream; FFmpeg ghép/remux/chuyển đổi khi cần.
10. Backend kiểm chứng file, đăng ký media reference và cập nhật job.
11. UI cung cấp Open file / Show in folder / Analyze video theo hành động người dùng.

### 8.2 Video Analysis

1. Người dùng chọn Video Analysis và dán URL.
2. Extractor đọc metadata và subtitle tracks.
3. Nếu có phụ đề phù hợp, lấy phụ đề trước.
4. Nếu không có, lấy audio được phép và chuẩn hóa bằng FFmpeg.
5. whisper.cpp chạy local với model đã được người dùng tải/cho phép.
6. Transcript được chuẩn hóa thành segments có timestamp.
7. Workflow gửi transcript/context giới hạn tới các AI provider được chọn.
8. Collector giữ nguồn, timestamp và phân biệt transcript với suy luận của AI.
9. Kết quả được lưu trong session và có thể đưa vào workflow khác theo thao tác rõ ràng.

### 8.3 Multi-AI workflow có dùng tool

1. Người dùng tạo task trong workflow hiện tại.
2. AI WebView phân tích yêu cầu và đề xuất tool plan có cấu trúc.
3. Host xác thực plan và gắn identity task/run.
4. Với tác vụ nhỏ, workflow gọi direct MCP.
5. Với tác vụ nhiều bước, có thể dùng Code Mode (sau khi POC).
6. Connector gọi Gateway để authorization từng operation.
7. Gateway yêu cầu approval đối với side effect.
8. Kết quả có provenance quay lại workflow.
9. AI tiếp tục phân tích, phản biện và tổng hợp.
10. PO xem xét kết quả và quyết định handoff.

### 8.4 VPN cho workflow cục bộ

1. Người vận hành cài và kết nối VPN ở cấp Windows.
2. Windows route traffic qua VPN tunnel theo cấu hình full-tunnel.
3. WebView, API client, MCP và Media process chạy local sử dụng network stack của Windows.
4. Kill Switch có thể chặn traffic nếu tunnel rớt (tùy cấu hình).
5. Network Privacy Manager (nếu được triển khai) chỉ đọc trạng thái/route và cảnh báo.
6. Worker hoặc Code Mode chạy trên cloud không nằm trong phạm vi VPN desktop; cần egress policy riêng.

## 9. Danh mục quyết định công nghệ và trạng thái

| Công nghệ/thành phần | Vai trò | Trạng thái tại 2026-12-04 |
|---|---|---|
| Tauri 2 | Desktop shell + IPC | Có trong source V2 |
| React + TypeScript | UI, component, state, typed contracts | Có trong source V2 |
| Rust | Backend desktop và system operations | Có trong source V2 |
| WebView / WebView2 | Provider pages | Có trong source V2 |
| DOM adapters + Bridge | Gửi/nhận nội dung provider | Có trong source V2 |
| Workflow Graph Engine | Free, Debate, Consult, Coding, Roundtable, Brainstorm | Có trong source V2 |
| Session / snapshot / replay | Persistence và diagnostics | Có trong source V2 |
| yt-dlp | Extractor/downloader | Đã chọn; chưa tích hợp Media |
| yt-dlp-ejs + JS runtime | Một số extractor flow, gồm hỗ trợ YouTube đầy đủ | Cần xác minh phiên bản/requirements khi đóng gói hoặc phát hiện dependency |
| FFmpeg / ffprobe | Media processing và probing | Đã chọn; chưa tích hợp |
| whisper.cpp | Local ASR | Đã chọn; chưa tích hợp |
| Rust Media Coordinator | Shared Media job/process/file layer | Thiết kế; chưa triển khai |
| Rust HTTPS Egress Gateway | Outbound media proxy/guard | Đã chọn hướng; chưa triển khai |
| DNS/IP/SSRF Guard | Destination validation | Yêu cầu bắt buộc; chưa chứng minh trong implementation |
| AppContainer + WFP ALE | Media worker isolation/network enforcement | Baseline POC đã chọn; chưa chứng minh bypass |
| WFP Callout Driver | Kernel-level alternative | Dự phòng nếu baseline không đạt |
| Isolated VM | Stronger environment boundary | Phương án nghiên cứu, chưa chọn làm baseline |
| System-wide VPN | Full-tunnel desktop traffic | Đã chọn hướng vận hành |
| Proton VPN Free | VPN client ban đầu | Khuyến nghị ngoài ứng dụng; điều kiện dịch vụ phải kiểm tra lại |
| Network Privacy Manager | VPN/route status và Privacy Preflight | Định hướng; chưa triển khai |
| MCP | Tool connector protocol | Được giữ và hỗ trợ |
| Universal Tool Connector | Chuẩn hóa MCP/API/agent capabilities | Định hướng; cần thiết kế/POC |
| Cloudflare Code Mode SDK/runtime | Code-driven tool orchestration | Đã chọn hướng Option B; chưa tích hợp |
| Cloudflare Dynamic Workers | Executor POC candidate | Ứng viên thay thế được; cần kiểm tra limits/cost/experimental status |
| Execution Gateway | Authorization/approval/audit | Ranh giới bắt buộc; readiness cần đánh giá |
| Local Agent | Local IDE/terminal/filesystem operations | Chưa bật; bị chặn bởi MEM-007 |
| Streamlink / PySceneDetect / OCR | Mở rộng live-stream/visual analysis | Hoãn, ngoài MVP |

### 9.1 Chiến lược dependency và cài đặt

Định hướng hiện tại là **Detect & Verify Existing Tools**:
- Phát hiện executable/model người vận hành đã cài.
- Đọc version/build info; xác minh checksum/provenance khi có thông tin đáng tin.
- Kiểm tra tính tương thích và hiển thị dependency missing/outdated.
- Không bundle hoặc tự tải/cài binary hay model âm thầm.

Nếu sau này có managed installation, đó phải là tùy chọn rõ ràng, có user consent, pinned version, checksum/signature, license và third-party notices. yt-dlp, FFmpeg build variants, JS runtime và Whisper model weights có điều kiện giấy phép/kích thước/phần cứng khác nhau; phải đánh giá từng bản cụ thể.

## 10. Lộ trình học theo từng lớp

Tài liệu này không yêu cầu học tất cả cùng lúc. Thứ tự dưới đây giúp hiểu từ phần người dùng nhìn thấy tới phần bảo mật hệ điều hành.

### Chặng 1 — Hiểu desktop app
Học React component/state, TypeScript types, Tauri windows/commands/events, Rust command handlers và WebView2. Mục tiêu: giải thích được một thao tác UI đi qua IPC tới Rust rồi quay lại như thế nào.

### Chặng 2 — Hiểu AI provider automation
Học DOM, selector, contenteditable, event dispatch, adapter contracts, bridge messages, run/turn identity và workflow graph. Mục tiêu: hiểu vì sao website provider thay đổi có thể làm adapter hỏng và cách tránh response cũ ghi nhầm turn.

### Chặng 3 — Hiểu Media pipeline
Học URL parsing, yt-dlp extractors/formats, container/codec, FFmpeg demux/decode/filter/encode/mux, ffprobe và ASR. Mục tiêu: giải thích được khi nào chỉ cần remux, khi nào phải transcode, khi nào dùng subtitle và khi nào chạy Whisper.

### Chặng 4 — Hiểu bảo mật mạng
Học HTTP(S), DNS, IP ranges, TLS/SNI, redirect, proxy CONNECT, SSRF, DNS rebinding, process identity, AppContainer và WFP ALE. Mục tiêu: hiểu tại sao proxy config không chứng minh no-bypass và vì sao cần test cả IPv4/IPv6, TCP/UDP và process tree.

### Chặng 5 — Hiểu tool orchestration
Học MCP host/client/server, tool schemas, API connectors, JSON Schema/TypeScript contracts, Code Mode executor/runtime, approval, audit, replay và idempotency. Mục tiêu: phân biệt workflow của sản phẩm với code điều phối tool.

### Chặng 6 — Hiểu privacy và governance
Học full-tunnel VPN, Kill Switch, split tunnel, DNS/IPv6 leaks, cloud/local boundary, least privilege, workspace isolation và MEM-007. Mục tiêu: xác định một lớp bảo vệ đang giải quyết vấn đề nào và điều gì nó không bảo vệ.

## 11. Từ điển thuật ngữ

| Thuật ngữ | Giải thích |
|---|---|
| API | Giao diện để một thành phần yêu cầu chức năng/dữ liệu từ thành phần khác |
| ASR | Automatic Speech Recognition, nhận dạng giọng nói thành văn bản |
| Adapter | Lớp chuyển đổi giữa một hệ thống bên ngoài và hợp đồng nội bộ |
| ALE | Application Layer Enforcement, nhóm layer WFP lọc kết nối ở cấp ứng dụng |
| AppContainer | Mô hình cô lập ứng dụng của Windows với identity/capabilities riêng |
| Artifact | File/kết quả được tạo trong một job, ví dụ video, audio, transcript |
| Audit | Dấu vết ghi nhận operation, actor, policy và kết quả |
| Bridge | Kênh message giữa các thành phần |
| Codec | Cách mã hóa/giải mã audio hoặc video |
| Connector | Adapter cung cấp capability/tool tới runtime |
| Container (media) | Vỏ tệp chứa một hoặc nhiều stream, ví dụ MP4/MKV |
| DOM | Cấu trúc tài liệu web mà browser expose cho script |
| DNS | Hệ thống phân giải hostname thành địa chỉ IP |
| DNS rebinding | Kỹ thuật thay đổi DNS answer để vượt qua kiểm tra hostname/IP |
| Egress | Lưu lượng mạng đi ra khỏi process hoặc môi trường |
| Executor | Môi trường chạy code/tool plan |
| Extractor | Thành phần nhận diện website và lấy metadata/stream |
| Fail-closed | Khi cơ chế bảo vệ lỗi thì mặc định từ chối, không mở đường dự phòng |
| Full-tunnel VPN | Định tuyến traffic qua VPN ở cấp hệ điều hành |
| IPC | Inter-Process Communication, giao tiếp giữa các process/boundaries |
| Kill Switch | Chặn traffic khi VPN ngắt theo chính sách được bật |
| MCP | Model Context Protocol, giao thức kết nối AI host với tool/context server |
| Metadata | Dữ liệu mô tả một nội dung, ví dụ title/duration/codec |
| Mux/Demux | Ghép/tách stream vào/ra container |
| POC | Proof of Concept, thử nghiệm để xác minh khả thi |
| Process tree | Process cha và các process con được tạo ra |
| Remux | Đổi/ghép container mà không nhất thiết encode lại |
| Replay | Tiếp tục/tái dựng execution dựa trên lịch sử call/step đã ghi |
| SSRF | Lợi dụng request của ứng dụng để truy cập địa chỉ mạng không được phép |
| SID | Security Identifier, định danh bảo mật của Windows |
| SNI | Server Name Indication, hostname TLS client gửi trong handshake |
| Snapshot | Bản ghi trạng thái tại một thời điểm |
| Stream | Luồng audio, video, subtitle hoặc data bên trong media |
| TOCTOU | Time-of-check to time-of-use, trạng thái thay đổi giữa lúc kiểm tra và lúc sử dụng |
| Transcode | Giải mã rồi mã hóa lại bằng codec/thiết lập khác |
| Typed capability | Hàm/tool có schema input-output và phạm vi quyền rõ |
| WFP | Windows Filtering Platform, nền tảng lọc mạng của Windows |
| WebView | Trình duyệt nhúng trong ứng dụng desktop |
| Worker | Process hoặc môi trường thực thi một job cụ thể |

## 12. Tài liệu và nguồn đọc chính thức

### Repository
- [Product Development Workflow](../product-development-workflow.md)
- [Factory Architecture](../architecture/factory-architecture.md)
- [Cloudflare Code Mode Integration](../architecture/cloudflare-code-mode-integration.md)
- [System-wide Network Privacy](../architecture/system-wide-network-privacy.md)
- [Factory State](../operations/factory-state.md)
- [V2 Project README](../../projects/multi-ai-chat-desktop-v2/README.md)
- [V2 AI Context](../../projects/multi-ai-chat-desktop-v2/AI_CONTEXT.md)
- [V2 Project State](../../projects/multi-ai-chat-desktop-v2/PROJECT_STATE.md)
- [Shared Media Processing Architecture](../../projects/multi-ai-chat-desktop-v2/docs/MEDIA_PROCESSING_ARCHITECTURE.md)
- [Video Downloader Workflow](../../projects/multi-ai-chat-desktop-v2/docs/VIDEO_DOWNLOADER_WORKFLOW.md)
- [Video Analysis Workflow](../../projects/multi-ai-chat-desktop-v2/docs/VIDEO_ANALYSIS_WORKFLOW.md)

### Nền tảng ứng dụng
- [Tauri 2 Security](https://v2.tauri.app/security/)
- [Tauri Capabilities](https://v2.tauri.app/security/capabilities/)
- [Tauri IPC](https://v2.tauri.app/concept/inter-process-communication/)
- [Tauri Calling Rust](https://v2.tauri.app/develop/calling-rust/)
- [React Learn](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [The Rust Programming Language](https://doc.rust-lang.org/book/)
- [Microsoft WebView2 platform components](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/platform-components)

### Media
- [yt-dlp](https://github.com/yt-dlp/yt-dlp)
- [yt-dlp supported sites](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md)
- [FFmpeg documentation](https://www.ffmpeg.org/documentation.html)
- [ffprobe documentation](https://ffmpeg.org/ffprobe.html)
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp)
- [whisper.cpp models](https://github.com/ggml-org/whisper.cpp/blob/master/models/README.md)

### Windows security and network privacy
- [Microsoft Application Layer Enforcement](https://learn.microsoft.com/windows/win32/fwp/application-layer-enforcement--ale-)
- [Microsoft WFP filtering conditions](https://learn.microsoft.com/windows/win32/fwp/filtering-conditions-available-at-each-filtering-layer)
- [Microsoft Windows application isolation](https://learn.microsoft.com/windows/security/book/application-security-application-isolation)
- [Proton VPN Windows app](https://protonvpn.com/support/install-windows-vpn)
- [Proton VPN Kill Switch](https://protonvpn.com/support/what-is-kill-switch)

### Tool integration
- [MCP Architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [MCP Introduction](https://modelcontextprotocol.io/introduction)
- [Cloudflare Code Mode](https://developers.cloudflare.com/agents/tools/codemode/)
- [How Code Mode works](https://developers.cloudflare.com/agents/tools/codemode/how-it-works/)

## 13. Quy tắc duy trì tài liệu

1. Khi công nghệ được triển khai thật, cập nhật trạng thái kèm PR/commit và bằng chứng test.
2. Khi chỉ vượt POC, ghi “POC đạt”; không đổi thành “Production” khi chưa có kiểm thử đóng gói/vận hành.
3. Khi đổi quyết định, ghi rõ công nghệ bị thay thế, lý do, ngày và tác động migration.
4. Ghi phiên bản đã pin và license của binary/model thực tế, không chỉ link tới upstream project.
5. Không đưa credential, token, cookie, browser profile, transcript riêng, media cá nhân hoặc dữ liệu người dùng vào repository public.
6. Rà soát link và trạng thái theo chu kỳ; đặc biệt những dự án có API experimental, extractor và policy thay đổi nhanh.

---

**Trạng thái phát hành tài liệu:** Bản tham khảo kiến trúc. Không phải cam kết tính năng, security certification hay bằng chứng tích hợp thực tế.
