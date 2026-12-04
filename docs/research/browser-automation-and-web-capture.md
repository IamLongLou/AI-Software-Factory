# Browser Automation & Web Capture Research

**Ngày kiểm tra:** 2026-12-05  
**Phạm vi:** Ui.Vision RPA và PrprprWarp; khảo sát giao diện website bằng trình duyệt trên Windows.  
**Trạng thái:** Nghiên cứu nguồn công khai; chưa có benchmark thực tế trên SciSpace và chưa phê duyệt tích hợp vào MultiAiChat@LongLou.

## Kết luận nhanh

Hai công cụ giải quyết hai bài toán khác nhau và có thể phối hợp:

- **Ui.Vision RPA:** điều khiển trình duyệt theo macro/workflow; phù hợp để điều hướng, click và thử các luồng UI có kiểm soát.
- **PrprprWarp:** ghi lại trang đang mở và các route cùng host đã đi qua, cùng DOM và tài nguyên phản hồi; phù hợp để tạo bộ capture/offline mirror phục vụ phân tích frontend.
- **Kết hợp:** dùng Ui.Vision để đi qua các luồng cần khảo sát, đồng thời dùng PrprprWarp ghi lại các route/trạng thái được truy cập. Đây là phương án PoC đề xuất, chưa phải quyết định kiến trúc hay tích hợp đã được kiểm chứng.

Không công cụ nào tự bảo đảm khám phá toàn bộ chức năng hoặc mọi trạng thái của một website. Cần thiết kế danh sách luồng, giới hạn hành động và kiểm tra kết quả.

## 1. Ui.Vision RPA

**Repository:** [A9T9/RPA](https://github.com/A9T9/RPA)  
**Tài liệu:** [Ui.Vision](https://ui.vision/) · [AI authoring guide](https://ui.vision/ai/ai-system-prompt) · [MCP setup](https://ui.vision/mcp) · [MCP source/docs](https://github.com/A9T9/RPA/tree/master/mcp)

### Năng lực liên quan

- Browser automation bằng macro: điều hướng, thao tác DOM, nhập liệu và chạy lại quy trình.
- Ghi và phát lại thao tác; hỗ trợ Selenium IDE-style commands và JavaScript qua API `uiv.*`.
- OCR và image recognition cho những tình huống không thể dựa hoàn toàn vào selector/DOM.
- AI assistant có thể hỗ trợ soạn/sửa macro; kết quả macro và log cần được kiểm tra trước khi chạy.
- Có MCP bridge `uivision-mcp-bridge`: MCP client có thể tạo/sửa/chạy macro và đọc snapshot, log, screenshot qua extension. Bridge giao tiếp với extension qua WebSocket local; cần chủ động bật trong Ui.Vision Settings → AI.

### License và ranh giới sử dụng

- Repository công bố **dual licensing: GNU AGPLv3 hoặc commercial license**; đây là thông tin trong `LICENSE.txt` của upstream.
- Theo FAQ trong license upstream, sử dụng Ui.Vision không sửa đổi trong môi trường thương mại và phân phối bản không sửa đổi, giữ riêng biệt có thể được phép; sửa đổi hoặc nhúng Ui.Vision Core vào sản phẩm không muốn phát hành theo AGPL cần xem xét commercial license.
- Không sao chép source vào MultiAiChat hoặc phân phối bản sửa đổi trước khi rà soát license, notices và ranh giới thành phần. Đây không phải tư vấn pháp lý.

### Hạn chế / điểm cần PoC

- Macro chỉ khám phá những luồng đã được mô tả hoặc được agent xây dựng; AI assistant không đồng nghĩa với crawler tự hiểu toàn bộ website.
- Kết quả phụ thuộc selector, trạng thái đăng nhập, nội dung trang, timing và cấu hình model/AI assistant.
- MCP bridge là tích hợp local có quyền điều khiển browser; cần giữ xác nhận người dùng, nút Stop và giới hạn thao tác. Không cấp quyền cho macro thực hiện hành động tài khoản không thể đảo ngược.
- Nếu dùng AI/provider bên ngoài, cần kiểm tra dữ liệu trang, ảnh và log nào được gửi ra ngoài, endpoint, retention và điều khoản của cấu hình cụ thể. Không mặc định AI Chat là local hoặc miễn phí/API-key-free.

## 2. PrprprWarp

**Repository:** [StarsailsClover/PrprprWarp](https://github.com/StarsailsClover/PrprprWarp)  
**Tài liệu:** [README](https://github.com/StarsailsClover/PrprprWarp/blob/main/README.md) · [Archive format](https://github.com/StarsailsClover/PrprprWarp/blob/main/docs/capture-format.md) · [Security & privacy](https://github.com/StarsailsClover/PrprprWarp/blob/main/docs/security-and-privacy.md)

### Năng lực đã mô tả trong upstream

- Chrome/Edge Manifest V3 extension, local-first.
- **Capture this page:** capture một trang tại thời điểm hiện tại.
- **Record domain:** bắt đầu ghi từ route hiện tại; các route cùng host được thêm khi người dùng điều hướng bình thường, bao gồm SPA history changes.
- Thu thập response bodies/tài nguyên như HTML, CSS, JS, JSON, WASM, ảnh, font và media trong phạm vi quan sát được.
- Serialize DOM theo frame; có inventory phần tử, trạng thái input, open shadow roots và canvas rasterization.
- Tạo route graph, network metadata, DOM element inventory và phân tích React ở mức cơ học (roots, Fiber/component hints, props keys, hook shapes, version hints).
- Xuất ZIP gồm snapshot viewer và live replay; snapshot là bản tĩnh/inert, live replay khôi phục runtime/tài nguyên đã capture.

### License và trạng thái

- Upstream `LICENSE` ghi **MIT**.
- Package tại source đang khai báo phiên bản `26.0.0-alpha.1`; xem đây là alpha theo metadata repository, không mặc định là bản production ổn định.
- Phải kiểm tra release/build đang cài thực tế trước khi dựa vào một hành vi cụ thể.

### Giới hạn quan trọng

- **Không tự crawl route chưa truy cập.** Chỉ các route đã được ghé thăm trong phiên record mới được ghi nhận; cần một công cụ điều hướng/crawl riêng để mở các route.
- Closed shadow roots và nội dung nội bộ cross-origin frames không thể đọc trực tiếp; WebSocket, WebRTC, DRM, service workers và một số trạng thái server không replay đầy đủ.
- DevTools `debugger` permission có thể xung đột với DevTools đang attach vào tab mục tiêu.
- Live replay thực thi script đã capture; chỉ mở archive từ nguồn đáng tin cậy. Snapshot inert an toàn hơn để kiểm tra bố cục.
- Không telemetry/backend theo tài liệu upstream, nhưng archive vẫn có thể chứa authenticated HTML, API response, page text, URL query, headers và dữ liệu cá nhân. Header nhạy cảm và một số storage key được redacted mặc định; không đồng nghĩa archive đã sạch hoàn toàn.

## 3. So sánh theo use case

| Tiêu chí | Ui.Vision RPA | PrprprWarp |
|---|---|---|
| Điều khiển browser/click | Năng lực chính | Không phải mục tiêu chính |
| Ghi/phát lại workflow | Có | Ghi lại phiên điều hướng/capture |
| Tự mở route chưa truy cập | Có thể xây macro/crawler có giới hạn | Không |
| Capture DOM và assets | Có thể trích xuất qua automation; độ sâu tùy macro | Năng lực capture cốt lõi |
| Response body/network inventory | Không phải trọng tâm chính | Có |
| React structural analysis | Không phải trọng tâm chính | Có phân tích cơ học |
| Offline mirror | Không phải mục tiêu chính | Có Snapshot và Live Replay |
| License | AGPLv3 hoặc commercial | MIT |

## 4. Phương án PoC cho khảo sát SciSpace

### Luồng đề xuất

1. Người dùng mở SciSpace và tự đăng nhập trong browser profile riêng.
2. Ui.Vision chạy macro khám phá có giới hạn: mở navigation, menu, tab, dropdown, sidebar và dialog an toàn; ghi lại URL và trạng thái sau mỗi bước.
3. PrprprWarp chạy **Record domain** trong cùng phiên để ghi các route cùng host được điều hướng tới; dùng **Capture this page** cho một trang/trạng thái cần capture riêng.
4. Dừng recording, xuất ZIP vào thư mục local riêng, không đưa archive hoặc profile vào Git.
5. Kiểm tra snapshot, route graph, DOM inventory, assets và báo cáo; đánh dấu route/trạng thái thiếu để chạy vòng tiếp theo.
6. Chỉ chuyển các artifact đã được redaction/review sang bộ dữ liệu nghiên cứu được PO duyệt.

### Hàng rào an toàn bắt buộc

- Chỉ khảo sát tài khoản và nội dung mà người dùng có quyền truy cập; không bypass login, paywall, quota, rate limit hoặc cơ chế bảo vệ.
- Không click payment, subscription/upgrade, delete, logout, thay đổi security/account settings hoặc thao tác không thể đảo ngược.
- Không tự gửi prompt/chat, submit form có side effect, upload tài liệu riêng tư hoặc tiêu thụ credit khi chưa được người dùng duyệt rõ.
- Giới hạn host allowlist, page/action count, thời gian chạy và tốc độ điều hướng; có Stop/Pause và log.
- Không commit cookie, token, browser profile, local/session storage, authenticated response, tài liệu người dùng hoặc capture ZIP lên repository Public.
- Kiểm tra archive trước khi chia sẻ. Redaction mặc định không bảo đảm loại bỏ mọi dữ liệu riêng tư.
- Ưu tiên xem Snapshot; chỉ chạy Live Replay từ archive tin cậy và trên localhost.

## 5. Đề xuất cho AI Software Factory

**Đề xuất trạng thái: Candidate cho PoC; chưa chọn làm dependency/runtime chính thức.**

- Dùng Ui.Vision như công cụ automation độc lập do người dùng điều khiển; đánh giá MCP bridge riêng nếu có nhu cầu điều phối qua AI.
- Dùng PrprprWarp như công cụ capture độc lập để tạo evidence frontend.
- Không fork/nhúng Ui.Vision vào MultiAiChat trước khi có quyết định license.
- Chưa cần viết browser automation engine riêng cho Factory trong giai đoạn đầu; trước hết benchmark workflow thủ công có kiểm soát và chất lượng capture trên synthetic/public pages.
- Nếu sau PoC cần tích hợp, phải có capability contract, permission scopes, user approval, audit, pause/stop/revoke, data redaction và Gateway/security review theo AI_CONTEXT/MEM-007.

### Tiêu chí PoC

| Tiêu chí | Cách xác minh |
|---|---|
| Route coverage | So sánh route được dự kiến, route thực tế đã ghi và route bỏ sót |
| UI state coverage | Đối chiếu menu/tab/dialog/filter trước-sau |
| Capture fidelity | So sánh screenshot gốc với Snapshot/Live Replay |
| DOM/assets completeness | Kiểm tra inventory, CSS, fonts, images và network resources |
| Stability | Lặp lại cùng kịch bản và ghi lỗi/timeouts |
| Privacy | Kiểm tra ZIP không chứa cookie/token/profile hoặc nội dung ngoài phạm vi |
| Safety | Xác minh action allowlist/denylist, Stop/Pause và không có side effect |
| Cost/terms | Ghi rõ AI provider, quota, billing và data processing nếu dùng AI |

## 6. Nguồn chính

- [Ui.Vision RPA source](https://github.com/A9T9/RPA)
- [Ui.Vision license terms](https://github.com/A9T9/RPA/blob/master/LICENSE.txt)
- [Ui.Vision MCP bridge](https://github.com/A9T9/RPA/tree/master/mcp)
- [PrprprWarp source and README](https://github.com/StarsailsClover/PrprprWarp)
- [PrprprWarp MIT license](https://github.com/StarsailsClover/PrprprWarp/blob/main/LICENSE)
- [PrprprWarp archive format](https://github.com/StarsailsClover/PrprprWarp/blob/main/docs/capture-format.md)
- [PrprprWarp security and privacy](https://github.com/StarsailsClover/PrprprWarp/blob/main/docs/security-and-privacy.md)
