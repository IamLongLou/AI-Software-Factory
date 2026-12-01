# Tầng 3 — Cloud AI Product Builder: kết quả nghiên cứu và PoC

**Research ID:** ASF-T3-CLOUD-BUILDER-20261201  
**Ngày:** 2026-12-01  
**Trạng thái:** KẾT QUẢ HỘI ĐỒNG — PROPOSED; chưa phải quyết định kiến trúc hoặc lựa chọn sản phẩm được PO phê duyệt.  
**Phạm vi:** Builder cloud/browser-based, tạo initial product từ Product Brief và bàn giao source qua GitHub cho Tầng 5.

## 1. Baseline và ràng buộc PO

- Tầng 2 nghiên cứu/phản biện và tạo Product Brief/decision; PO duyệt trước khi triển khai.
- Tầng 3 là AI Product Builder tùy chọn: tạo initial product có source code và khả năng chạy thực tế, gồm UI, core flows, backend/API, database/auth và tích hợp ban đầu trong phạm vi công cụ hỗ trợ.
- Tầng 4 chỉ chuẩn bị môi trường/công cụ/security; không phát triển sản phẩm.
- Tầng 5 sở hữu production SDLC: hardening, production auth/database, security, test suite, CI/CD, release và maintenance. Tầng 5 có quyền sửa/thay thế Builder Artifact; Product Intake có thể đi thẳng từ Tầng 2 sang Tầng 5 nếu Builder không thêm giá trị.
- Chỉ dùng dịch vụ cloud/browser; không local model, Ollama, LM Studio, self-host hoặc AI-heavy workload trên máy cá nhân.
- Free-first; không tạo API key, bật billing, nhập payment method hoặc dùng trial trả phí. Tôn trọng quota/terms; hết quota/paywall thì dừng, không tìm cách né giới hạn.
- Windows + browser; source bàn giao qua GitHub. Không ép stack chung cho các Builder.

## 2. Kết quả hội đồng

### 2.1. Shortlist đề xuất

| Vai trò | Candidate | Trạng thái |
|---|---|---|
| Main candidate | Google AI Studio Build | Giữ làm baseline PoC vì PO đã từng tạo web project nhỏ bằng công cụ này mà chưa gặp quota block. Điều này không chứng minh quota rộng hoặc ưu thế chất lượng. |
| Conditional backup | Bolt.new | Đối chiếu trên cùng Product Brief; chỉ tiếp tục nếu free account đáp ứng yêu cầu mà không cần payment/trial trả phí. |
| Ngoài shortlist chính hiện tại | Replit Agent, Base44, Lovable, v0 | Hội đồng đề xuất không đưa vào vòng PoC chính; không phải kết luận các công cụ này kém hoặc bị loại vĩnh viễn. Có thể mở lại nếu điều kiện free/export thay đổi hoặc PoC cho thấy cần thiết. |

**Kết luận:** Google AI Studio Build là candidate chính; Bolt.new là candidate đối chiếu có điều kiện. Chưa có benchmark thực nghiệm đủ để tuyên bố AI Studio tốt hơn Bolt hoặc xác nhận công cụ nào thắng.

### 2.2. Hội tụ về vai trò Tầng 3

Tầng 3 tối đa hóa giá trị initial product để giảm lượng công việc Tầng 5 phải làm lại. Builder không sở hữu production SDLC, không thay thế Tầng 5 và không tạo orchestrator cạnh tranh với Paperclip + LangGraph. Artifact là đầu vào tùy chọn, không phải bắt buộc.

### 2.3. Handoff tối thiểu

Builder cần bàn giao:
- Source đầy đủ, cấu trúc project và dependency manifest/lockfile.
- Framework, runtime, version, lệnh install/run/build/test và kết quả thực thi thực tế.
- Kiến trúc ngắn, luồng chính, schema/API/mock, cấu hình môi trường dạng placeholder.
- Giới hạn, giả định, phần chưa làm, lỗi đã biết và rủi ro.
- `HANDOVER.md` giải thích cách chạy, file/feature chính, dependency, giới hạn và việc Tầng 5 cần tiếp tục.
- GitHub repository/branch hoặc export archive có thể kiểm tra độc lập; không chứa secret/credential.

## 3. PoC so sánh

### 3.1. Nguyên tắc công bằng

Dùng cùng synthetic Product Brief, acceptance criteria, dữ liệu, prompt, browser/Windows và điều kiện free-account. Mỗi Builder được dùng stack mặc định/chính thức phù hợp nhất; không ép dùng cùng stack nếu điều đó làm giảm năng lực tự nhiên của công cụ. Bắt buộc công bố framework/version/dependencies/limitations. Có thể chạy same-stack benchmark bổ sung nếu mọi candidate hỗ trợ.

### 3.2. Workload đề xuất

Tạo một web application nhỏ nhưng đủ kiểm tra end-to-end:
- Authentication/session flow ở mức prototype, có thể mock nếu Builder không hỗ trợ backend/auth miễn phí.
- CRUD cho một entity có quan hệ; validation phía client/server, empty/loading/error states.
- Search/filter và ít nhất một business rule.
- Edge cases: dữ liệu thiếu/sai, duplicate, unauthorized state, lỗi request và refresh/session expiry.
- README + `HANDOVER.md`, source export/GitHub handoff.

Không đưa dữ liệu thật, secret hoặc yêu cầu tạo API key/billing vào PoC.

### 3.3. Chỉ số đánh giá

| Nhóm | Bằng chứng cần ghi |
|---|---|
| Functional quality | Acceptance criteria đạt/không đạt; luồng và edge case hoạt động |
| Source quality | Cấu trúc, readability, modularity, error handling, dependency health |
| Build/test | Build, lint và test độc lập sau export; ghi lệnh và log thật |
| Effort | Thời gian, số prompt/edit/repair, lỗi runtime và công sức khắc phục |
| Quota | Mức dùng hiển thị, reset/cap theo account và điều kiện; không suy diễn quota không được công bố |
| Handoff | GitHub/export, tính đầy đủ source, khả năng chạy độc lập, tài liệu |
| T5 residual effort | Việc cần sửa/thay thế để đạt production readiness |

### 3.4. Stop conditions

- Dừng khi quota hết, bị paywall, yêu cầu trial trả phí/payment/API key/billing hoặc yêu cầu quyền không được PO duyệt.
- Không xoay account, bypass quota/rate limit hoặc dùng credential ngoài phạm vi.
- Nếu export/GitHub sync không khả dụng trong free tier, ghi nhận là hạn chế; không nâng cấp để tiếp tục PoC.
- Không đánh dấu build/test PASS nếu chưa chạy độc lập trên source đã export.

## 4. Điểm chưa xác minh và rủi ro

- Chưa có kết quả PoC trên cùng workload; actual build/runtime error rate, số lần sửa và T5 residual effort đều UNKNOWN.
- Các claim về free tier, quota, export/GitHub sync và giới hạn account/region/version của AI Studio, Bolt, Replit, Base44, Lovable, v0 chưa được chứng minh trong hồ sơ này bằng URL/source/date cụ thể. Không ghi các con số quota hoặc điều kiện giá thành FACT cho đến khi xác minh nguồn chính thức hiện hành.
- User từng dùng AI Studio Build cho project nhỏ mà chưa gặp quota block là trải nghiệm cá nhân, không phải cam kết quota.
- Không có cơ sở kết luận AI Studio vượt Bolt trước khi benchmark.
- Council Final Summary của extension bị lệch chủ đề sang Tầng 5; không dùng nội dung đó làm kết quả của Research ID này. Kết quả Tầng 3 được tổng hợp từ phần thảo luận Tầng 3 mà PO cung cấp.

## 5. Trạng thái và bước tiếp theo

1. **PROPOSED:** AI Studio Build main candidate; Bolt.new conditional backup.
2. Thiết kế một synthetic Product Brief và acceptance suite cố định.
3. Xác minh điều kiện free account, quota, export/GitHub và terms bằng nguồn chính thức có ngày truy cập trước khi chạy.
4. Chạy PoC độc lập trên từng Builder; lưu prompt, source revision, log, thời gian, quota và findings.
5. So sánh kết quả; trình PO quyết định shortlist/Builder policy. Không sửa baseline kiến trúc hoặc `APPROVED_DECISIONS.md` trước phê duyệt.

**Ranh giới quyết định:** Đây là kết quả nghiên cứu đề xuất, không phải phê duyệt chọn công cụ, stack, billing, production architecture hay triển khai Tầng 3.
