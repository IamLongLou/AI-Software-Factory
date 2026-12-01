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

Hãy tạo hai prompt riêng biệt, hoàn chỉnh và có thể copy/paste:

A. NOTEBOOKLM SRC DISCOVERY & RESEARCH PROMPT
- Trước tiên kiểm tra Notebook đã có SRC chưa.
- Nếu chưa có: không viết báo cáo grounded. Hãy tạo yêu cầu tìm SRC qua Discover sources/Web research nếu tính năng có sẵn; nếu không, tạo Search Brief gồm truy vấn, domain/tổ chức ưu tiên và tiêu chí chọn nguồn để PO tìm thủ công.
- Đề xuất nguồn ứng viên với tiêu đề, tổ chức/tác giả, ngày, URL, loại nguồn và lý do liên quan. Không coi ứng viên là SRC đã được thêm.
- PO tự kiểm tra và thêm nguồn. Sau đó dùng Research Command ngắn để phân tích các SRC đã thêm, trích dẫn, phân biệt dữ kiện/suy luận và nêu khoảng trống.
- Chỉ tạo COUNCIL HANDOFF sau khi có nghiên cứu grounded; mục tiêu 120–200 từ.

B. AI ADVISORY COUNCIL PROMPT
- Chuẩn bị cho phiên AI Conversation sau khi NotebookLM đã trả lời.
- Có placeholder để chèn câu trả lời/COUNCIL HANDOFF từ NotebookLM.
- Không cố định số lượng hoặc danh sách AI participant; Product Owner quyết định theo từng phiên.
- Yêu cầu mọi participant suy nghĩ độc lập, đọc lập luận của nhau và phản biện qua lại.
- Giao ChatGPT vai trò Lead Deep Analyst: phân tích sâu hơn, kiểm tra giả định, logic, phản ví dụ, trường hợp biên, trade-off và rủi ro.
- Giao DeepSeek vai trò Lead Synthesizer: vẫn tham gia tranh biện, sau đó tổng hợp toàn bộ phiên và viết Summary cuối.
- Không dùng đa số phiếu làm bằng chứng đúng; giữ lại các bất đồng có căn cứ.
- Product Owner giữ quyền quyết định cuối cùng.

Trình bày hai prompt tách biệt. Council Prompt chỉ chuẩn bị trước, không tự tạo kết luận Hội đồng khi chưa có câu trả lời NotebookLM.
Không giả vờ đã đọc SRC hoặc xác minh dữ kiện chưa được cung cấp.
~~~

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

## 11. Lưu ý

- ChatGPT Web ở bước đầu không tự động trở thành participant Hội đồng.
- Số lượng participant do PO chọn theo từng phiên.
- ChatGPT phân tích sâu hơn; DeepSeek tổng hợp cuối.
- Các AI phải đọc và phản biện lẫn nhau, không chỉ nộp ba báo cáo riêng.
- Không dùng đồng thuận đa số làm bằng chứng.
- Không chia sẻ transcript riêng tư, secret, password, cookie, session token hoặc dữ liệu cá nhân.
- Không giả định NotebookLM và AI Conversation đã được tích hợp tự động.
