# Hướng dẫn sử dụng luồng nghiên cứu: ChatGPT Web → NotebookLM → AI Conversation

**Ngôn ngữ:** Tiếng Việt  
**Đối tượng:** Product Owner thao tác giữa ChatGPT Web, NotebookLM và AI Conversation.  
**Cách vận hành:** Manual-first; chưa giả định có tích hợp tự động.

Đặc tả nằm tại [tier-1-2-research-council-workflow.md](../../architecture/tiers/tier-1-2-research-council-workflow.md). Runbook chi tiết nằm tại [QUY_TRINH_BAN_THAM_MUU.md](QUY_TRINH_BAN_THAM_MUU.md).

## 1. Luồng thao tác

**Câu hỏi ban đầu → ChatGPT Web tạo SRC Discovery & Research Prompt + Council Prompt → tìm/chọn/thêm SRC → NotebookLM nghiên cứu grounded → ghép Council Handoff → AI Conversation tranh biện → ChatGPT phân tích sâu → DeepSeek tổng hợp → PO phê duyệt.**

Product Owner chọn số lượng và danh sách AI participant cho mỗi phiên. ChatGPT được giao phân tích sâu hơn; DeepSeek là người tổng hợp Summary cuối.

## 2. Bước 1 — Đưa yêu cầu lên ChatGPT Web

Cung cấp câu hỏi, mục tiêu, bối cảnh, phạm vi, mốc thời gian và ràng buộc. Yêu cầu ChatGPT tạo hai đầu ra: NotebookLM SRC Discovery & Research Prompt (xử lý cả Notebook trống) và AI Advisory Council Prompt:

~~~text
Tôi cần nghiên cứu vấn đề sau:

[CÂU HỎI / Ý TƯỞNG BAN ĐẦU]

Bối cảnh và mục tiêu:
[BỐI CẢNH, MỤC TIÊU, RÀNG BUỘC]

Hãy tạo bốn khối riêng biệt, hoàn chỉnh và có thể copy/paste:

A. NOTEBOOKLM RESEARCH PROMPT
- Giữ nguyên cấu trúc 5 mục theo mẫu của tôi: (1) Bối cảnh hiện tại; (2) Vấn đề cần nghiên cứu; (3) Yêu cầu nghiên cứu; (4) Tiêu chí lựa chọn; (5) Kết quả cần trả về.
- Mở đầu bằng yêu cầu tìm SRC đáng tin cậy, ưu tiên nguồn chính thức, documentation, kiến trúc mã nguồn mở và nghiên cứu kỹ thuật.
- Giữ đầy đủ các deliverables PO yêu cầu, không tự ý rút gọn.

B. SRC DISCOVERY COMMAND
- Yêu cầu NotebookLM chủ động tìm 8–12 nguồn ứng viên qua Discover sources/Web research nếu có.
- Nếu không có tính năng tìm nguồn, tạo Search Brief gồm truy vấn cụ thể, domain/tổ chức ưu tiên để PO tự tìm.
- Với mỗi nguồn: tên tài liệu, tổ chức/tác giả, ngày, URL trực tiếp, loại nguồn và lý do liên quan.
- Chỉ đề xuất ứng viên; PO sẽ kiểm tra và tự thêm nguồn vào NotebookLM.

C. RESEARCH COMMAND
- Chỉ chạy sau khi PO đã thêm SRC.
- Yêu cầu NotebookLM trả lời theo đúng 5 mục của prompt gốc và hoàn thành toàn bộ kết quả trong mục 5.
- Trích dẫn nguồn, phân biệt dữ kiện/suy luận/giả định, nêu mâu thuẫn và khoảng trống.
- Đặt COUNCIL HANDOFF 120–200 từ ở đầu câu trả lời.

D. AI ADVISORY COUNCIL PROMPT
- Chuẩn bị cho phiên AI Conversation sau khi NotebookLM trả lời.
- Có placeholder để chèn Council Handoff.
- Membership do PO quyết định theo từng phiên.
- Participant phản biện độc lập và đọc/phản biện lẫn nhau.
- ChatGPT là Lead Deep Analyst; DeepSeek là Lead Synthesizer nhưng vẫn tham gia tranh biện.
- Không dùng đa số phiếu làm bằng chứng; PO giữ quyền quyết định cuối cùng.

Cả bốn khối phải dùng chung câu hỏi, bối cảnh, phạm vi và tiêu chí. Nếu tôi cung cấp prompt mẫu, phải giữ nguyên cấu trúc và nội dung cốt lõi. Không giả vờ đã tìm web, đọc nguồn hoặc xác minh thông tin khi chưa thực hiện.
~~~

### Chỉ dẫn định dạng dùng chung — gửi được cho ChatGPT, Gemini, DeepSeek hoặc AI khác

Dán đoạn này vào AI bạn đang dùng cùng với câu hỏi nghiên cứu. Nó buộc các provider tạo NotebookLM Prompt theo cùng một mẫu.

~~~text
Khi chuẩn bị nghiên cứu cho NotebookLM, hãy bám sát cấu trúc prompt mẫu của tôi. Tạo NotebookLM Research Prompt với đúng 5 mục, không đổi tên hoặc bỏ mục:
1. Bối cảnh hiện tại.
2. Vấn đề cần nghiên cứu.
3. Yêu cầu nghiên cứu.
4. Tiêu chí lựa chọn.
5. Kết quả cần trả về.

Mở đầu bằng yêu cầu nghiên cứu SRC đáng tin cậy, ưu tiên tài liệu chính thức, documentation, kiến trúc mã nguồn mở và nghiên cứu kỹ thuật.

Thiết kế luồng hai chặng:
- SRC Discovery trước: yêu cầu NotebookLM chủ động tìm 8–12 nguồn ứng viên qua Discover sources/Web research nếu có. Nếu tính năng không có, đưa Search Brief gồm truy vấn và domain để tôi tự tìm. Với mỗi ứng viên, cần tiêu đề, tổ chức/tác giả, ngày, URL trực tiếp, loại nguồn và lý do liên quan. Không bịa nguồn.
- Tôi sẽ kiểm tra và tự thêm các nguồn được chọn vào NotebookLM.
- Research sau: chỉ sau khi tôi thêm nguồn, yêu cầu NotebookLM phân tích dựa trên các SRC thực sự có trong Notebook, trả lời theo đúng 5 mục và hoàn thành tất cả đầu ra trong mục 5.

Hãy xuất 4 khối riêng:
A. NotebookLM Research Prompt hoàn chỉnh theo đúng mẫu 5 mục.
B. SRC Discovery Command ngắn để chạy trước.
C. Research Command ngắn để chạy sau khi tôi thêm SRC.
D. AI Advisory Council Prompt có placeholder Council Handoff.

Cả bốn khối phải dùng chung câu hỏi, bối cảnh, phạm vi và tiêu chí. Giữ đủ nội dung trong yêu cầu của tôi, không tự ý rút gọn. Không giả vờ đã tìm web, đọc nguồn hoặc xác minh thông tin khi chưa thực hiện.
~~~

**Quy tắc:** Đoạn hướng dẫn này là hợp đồng cấu trúc dùng chung, không phải prompt nghiên cứu thay thế brief của PO. Nếu PO đưa ví dụ prompt, AI phải giữ bố cục và các deliverables trong ví dụ đó.

### Quy tắc độ dài — không dán nguyên khối A vào NotebookLM

Khối A là **đặc tả nghiên cứu đầy đủ để tham chiếu**, không phải nội dung cần dán nguyên văn vào ô chat NotebookLM. Chỉ dán khối B (Discovery) hoặc C (Research) tại đúng giai đoạn; khối D gửi cho AI Advisory Council.

PO đã thử nghiệm một đoạn văn bản dài khoảng 3.919 ký tự và NotebookLM chấp nhận. Vì vậy, áp dụng giới hạn nội bộ **tối đa 3.200 ký tự cho mỗi nội dung thực sự gửi vào ô chat NotebookLM**, tính cả dấu cách, dấu câu, tab, ký tự đặc biệt và xuống dòng. Ngưỡng này thấp hơn mẫu thử khoảng 18,35%, tạo khoảng an toàn 15–20%; đây là mức vận hành dựa trên thử nghiệm của PO, không phải giới hạn chính thức do Google công bố.

**Chỉ NotebookLM chịu giới hạn này.** Không áp dụng cho prompt do ChatGPT, Gemini, DeepSeek hoặc AI khác tạo/nhận; không áp dụng cho master research brief khối A hoặc Council Prompt. Các AI khác vẫn phải giữ đầy đủ cấu trúc và deliverables.

Nếu nội dung gửi NotebookLM vượt 3.200 ký tự, chia thành nhiều lượt nối tiếp và giữ đủ yêu cầu bằng checklist. Không xóa tiêu chí hoặc đầu ra nghiên cứu để ép vừa một lượt. Nếu NotebookLM vẫn từ chối một lượt ngắn hơn giới hạn, tiếp tục chia nhỏ theo phản hồi thực tế.

## 3. Bước 2 — Tìm SRC khi NotebookLM chưa có nguồn

Nếu NotebookLM báo sổ tay chưa có SRC, đừng yêu cầu nó tiếp tục viết báo cáo grounded. Dùng phần SRC Discovery trong prompt:

1. Nếu có **Discover sources/Web research**, dán yêu cầu: “Hãy tìm 8–12 SRC cho [RESEARCH QUESTION], ưu tiên nguồn chính thức/sơ cấp, documentation/specification, tiêu chuẩn và nghiên cứu gốc. Với mỗi nguồn ghi tiêu đề, tổ chức/tác giả, ngày, URL, loại nguồn và lý do liên quan. Đánh dấu nguồn sơ cấp/thứ cấp; chỉ đề xuất ứng viên, không khẳng định đã thêm vào Notebook.”
2. Nếu không có, dùng Search Brief và các truy vấn tìm kiếm mà prompt yêu cầu NotebookLM tạo ra để PO tự tìm nguồn.
3. Xem danh sách ứng viên, kiểm tra tổ chức/tác giả, ngày, URL, tính sơ cấp, độ liên quan và khả năng truy cập.
4. PO chọn nguồn và tự thêm chúng vào NotebookLM. Không cần thêm tất cả kết quả.

## 4. Bước 3 — Nghiên cứu sau khi đã thêm SRC

Sau khi NotebookLM hiển thị các nguồn đã được thêm, chạy Research Command ngắn trong prompt. Chỉ lúc này mới yêu cầu NotebookLM tổng hợp grounded, trích dẫn SRC, phân biệt dữ kiện/suy luận, nêu mâu thuẫn và câu hỏi cần Hội đồng làm rõ.

## 5. Bước 4 — Sao chép Council Handoff từ NotebookLM trước

Yêu cầu NotebookLM đặt phần **COUNCIL HANDOFF — COPY THIS SECTION** ở đầu câu trả lời. Nội dung nên ngắn, gồm:

- Câu hỏi nghiên cứu.
- Câu trả lời sơ bộ.
- Phát hiện quan trọng kèm nguồn.
- Điểm chưa chắc chắn/mâu thuẫn/thiếu bằng chứng.
- Câu hỏi NotebookLM đề xuất Hội đồng phản biện.
- Giới hạn không được suy diễn.

Mục tiêu khoảng **120–200 từ** (tối đa 250 từ nếu thực sự cần). Chỉ sao chép sau khi NotebookLM đã nghiên cứu trên SRC được PO thêm; không dùng handoff giả định khi Notebook còn trống.

## 6. Bước 5 — Ghép Council Prompt

Lấy AI Advisory Council Prompt ChatGPT đã tạo ở Bước 1, chèn Council Handoff NotebookLM vào placeholder. Kết quả là một Council Brief duy nhất. Có thể bổ sung câu hỏi riêng của anh nhưng cần phân biệt rõ câu hỏi của PO với kết quả nghiên cứu NotebookLM.

## 7. Bước 6 — Chọn thành viên và đưa vào AI Conversation

Product Owner quyết định số lượng và danh sách AI participant cho phiên. Không cố định ba thành viên. Cấu hình hiện tại mong muốn:

- ChatGPT: Lead Deep Analyst, cần được chọn/bind làm participant nếu muốn nó tham gia tranh biện.
- DeepSeek: Lead Synthesizer, cũng tham gia tranh biện.
- Gemini và AI khác: participant độc lập theo quyết định của PO.

Đưa Council Brief vào AI Conversation. Tất cả participant cần nhận cùng nội dung cốt lõi. Nếu chưa có broadcast/parallel orchestration đã được xác minh, anh gửi cùng nội dung tới từng tab thủ công.

## 8. Bước 7 — Tranh biện qua lại

Quy trình khuyến nghị:

1. **Independent First Position:** tất cả AI đưa quan điểm đầu tiên độc lập.
2. **Cross-Review:** mỗi AI đọc và phản biện lập luận của các AI khác.
3. **Rebuttal / Revision:** mỗi AI trả lời phản biện và điều chỉnh kết luận nếu cần.
4. **ChatGPT Deep Analysis:** ChatGPT phân tích sâu hơn về giả định, logic, phản ví dụ, trường hợp biên, trade-off, hệ quả bậc hai và rủi ro.
5. **DeepSeek Synthesis:** DeepSeek tổng hợp toàn bộ nội dung và viết Summary cuối.

Không để tranh luận vô hạn. Mặc định một vòng độc lập, một vòng phản biện, một vòng trả lời phản biện và một lượt phân tích sâu của ChatGPT. PO có thể mở thêm vòng nếu có finding cụ thể.

## 9. Bước 8 — DeepSeek viết Summary cuối

DeepSeek phải đọc toàn bộ Council Brief và lịch sử tranh luận, rồi tổng hợp:

- Executive Summary.
- Kết quả nghiên cứu và bằng chứng NotebookLM.
- Quan điểm của từng participant.
- Điểm đồng thuận và bất đồng.
- Các phản biện và điều chỉnh kết luận.
- Đánh giá bằng chứng, rủi ro và trade-off.
- Khuyến nghị tổng hợp và điều kiện áp dụng.
- Mức độ chắc chắn và câu hỏi chưa giải quyết.
- Các điểm cần Product Owner phê duyệt.

DeepSeek không được ưu tiên kết luận của chính mình hoặc dùng đa số phiếu. Nếu ChatGPT không khả dụng, Summary phải nêu rõ phần phân tích sâu của ChatGPT bị thiếu; anh quyết định có cần mở phiên khác để bổ sung hay không.

## 10. Bước 9 — Kiểm tra bổ sung và phê duyệt

Nếu còn claim cần SRC xác minh, chỉ đưa claim đó trở lại NotebookLM, không cần chuyển toàn bộ transcript. DeepSeek cập nhật Summary nếu kết quả kiểm tra làm thay đổi kết luận.

Summary của DeepSeek là **PROPOSED**, chưa phải quyết định chính thức. Product Owner quyết định APPROVED, REJECTED hoặc DEFERRED.

## 11. Ghi chú thảo luận riêng của phiên

Dùng file Markdown riêng có tên **Note-thao-luan.md** bên ngoài repository Public để lưu nguyên văn toàn bộ: yêu cầu PO, kết quả SRC Discovery, danh sách nguồn đã chọn, câu trả lời đầy đủ của NotebookLM, Council Brief, từng lượt trả lời/phản biện của AI participant, ChatGPT Deep Analysis và DeepSeek Summary. Nếu câu trả lời quá dài, chia thành nhiều phần nhưng giữ nguyên thứ tự; không thay bằng bản tóm tắt.

File này là working note riêng, không commit transcript thô hoặc nội dung chưa được duyệt vào repository Public. Chỉ chuyển phần kết luận/decision đã được PO rà soát, làm sạch và phê duyệt vào tài liệu chính thức.

## 12. Lưu ý

- ChatGPT Web ở bước đầu không tự động trở thành participant Hội đồng.
- Số lượng participant do PO chọn theo từng phiên.
- ChatGPT phân tích sâu hơn; DeepSeek tổng hợp cuối.
- Các AI phải đọc và phản biện lẫn nhau, không chỉ nộp ba báo cáo riêng.
- Không dùng đồng thuận đa số làm bằng chứng.
- Không chia sẻ transcript riêng tư, secret, password, cookie, session token hoặc dữ liệu cá nhân.
- Không giả định NotebookLM và AI Conversation đã được tích hợp tự động.
