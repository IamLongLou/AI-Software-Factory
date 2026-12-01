# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình manual-first được đề xuất để Product Owner xem xét qua Pull Request; không phải xác nhận tích hợp tự động.  
**Phạm vi:** Từ yêu cầu nghiên cứu ở Tầng 1 đến kết quả Ban tham mưu tại Tầng 2.

## 1. Luồng chuẩn

Luồng vận hành được tổ chức theo thứ tự:

1. Product Owner đưa câu hỏi ban đầu lên ChatGPT Web.
2. ChatGPT Web phân tích yêu cầu và tạo hai prompt: NotebookLM Research Prompt và AI Advisory Council Prompt.
3. Product Owner đưa Research Prompt cùng các SRC đã chọn vào NotebookLM.
4. NotebookLM trả lời trước dựa trên SRC, nêu bằng chứng, điểm chưa chắc chắn và câu hỏi cần Hội đồng phản biện. Phần Council Handoff ngắn phải nằm ở đầu câu trả lời.
5. Product Owner lấy Council Handoff từ NotebookLM, ghép với Council Prompt do ChatGPT chuẩn bị.
6. Product Owner đưa nội dung ghép vào AI Conversation và chọn số lượng/danh sách AI participant cho phiên.
7. Các AI participant phản biện độc lập, song song. ChatGPT phải có quan điểm độc lập trước khi xem phản hồi của participant khác.
8. ChatGPT đối chiếu tất cả ý kiến, đưa ra kết luận và summary cuối.
9. Product Owner xem xét, yêu cầu bổ sung nếu cần và phê duyệt kết quả.

NotebookLM cung cấp nền tảng nghiên cứu dựa trên SRC. Hội đồng thẩm định và phản biện. ChatGPT tổng hợp. Product Owner quyết định cuối cùng.

## 2. Hai khu vực làm việc chính

### Khu vực 1 — ChatGPT Web và NotebookLM

**ChatGPT Web — Preparation**
- Nhận yêu cầu nghiên cứu ban đầu.
- Tạo NotebookLM Research Prompt.
- Tạo AI Advisory Council Prompt, có vị trí chèn kết quả NotebookLM sau này.
- Không giả vờ đã truy cập hoặc xác minh SRC khi chưa có dữ liệu.

**NotebookLM — SRC Research**
- Nhận Research Prompt và bộ SRC do Product Owner chọn/thêm.
- Trả lời câu hỏi dựa trên nguồn.
- Phân biệt dữ kiện, suy luận, giả định và đề xuất.
- Nêu mâu thuẫn/thiếu bằng chứng và câu hỏi cần Council phản biện.
- Đặt Council Handoff ngắn ở đầu câu trả lời để Product Owner ưu tiên sao chép.

### Khu vực 2 — AI Conversation / AI Advisory Council

- Product Owner đưa Council Prompt đã ghép với Council Handoff từ NotebookLM vào AI Conversation.
- Product Owner chọn số lượng và danh sách AI participant theo từng phiên; không giới hạn cứng là ba.
- Các participant nhận cùng nội dung cốt lõi và phản biện độc lập, song song.
- ChatGPT đảm nhận tổng hợp/kết luận cuối. Nếu ChatGPT tham gia vòng đầu, phải hoàn tất đánh giá độc lập trước khi xem các phản hồi khác.
- Product Owner chủ trì và phê duyệt.

## 3. Các đầu ra bắt buộc

### 3.1. NotebookLM Research Prompt từ ChatGPT Web

Bao gồm câu hỏi, mục tiêu, phạm vi, mốc thời gian, nhóm bằng chứng cần nghiên cứu, tiêu chí nguồn, yêu cầu trích dẫn và các điểm cần làm rõ. ChatGPT Web chỉ soạn prompt, không được tuyên bố đã xác minh nguồn khi chưa có bằng chứng.

### 3.2. AI Advisory Council Prompt từ ChatGPT Web

Bao gồm:
- Câu hỏi và mục tiêu.
- Bối cảnh, phạm vi và các ràng buộc.
- Hướng dẫn phản biện độc lập.
- Yêu cầu đánh giá câu trả lời NotebookLM và chất lượng SRC.
- Hợp đồng đầu ra thống nhất cho participant.
- Yêu cầu ChatGPT tổng hợp, xử lý bất đồng và viết summary.
- Vị trí rõ ràng để Product Owner chèn câu trả lời/Council Handoff NotebookLM sau khi có kết quả.

Prompt này được chuẩn bị ở giai đoạn đầu nhưng chỉ trở thành Council Brief hoàn chỉnh khi đã ghép câu trả lời NotebookLM.

### 3.3. NotebookLM Council Handoff

Đặt ở đầu câu trả lời NotebookLM, ngắn và dễ sao chép, gồm:
- Câu hỏi nghiên cứu.
- Câu trả lời sơ bộ.
- Phát hiện quan trọng và SRC tương ứng.
- Điểm thiếu chắc chắn/mâu thuẫn/thiếu bằng chứng.
- Câu hỏi đề xuất cho Council.
- Giới hạn không được suy diễn.

Mục tiêu khoảng 250–400 từ khi phù hợp; không bắt buộc độ dài cứng.

### 3.4. Council Brief

Product Owner ghép Council Prompt và NotebookLM Council Handoff thành một nội dung duy nhất để đưa vào AI Conversation. Có thể bổ sung câu hỏi hoặc bối cảnh riêng, nhưng phải giữ rõ đâu là câu hỏi của Product Owner và đâu là kết quả nghiên cứu của NotebookLM.

### 3.5. Reports và Final Summary

Mỗi AI participant trả lời độc lập theo cùng hợp đồng. ChatGPT đối chiếu các báo cáo, tổng hợp đồng thuận/bất đồng, kiểm tra bằng chứng và đưa ra kết luận/summary. Product Owner quyết định cuối cùng.

## 4. Quy trình thao tác

### Bước 1 — ChatGPT Web tạo hai prompt

Product Owner mô tả câu hỏi một lần. ChatGPT Web tạo:
- Phần A — NotebookLM Research Prompt.
- Phần B — AI Advisory Council Prompt (có placeholder để chèn câu trả lời NotebookLM).

Hai phần phải cùng mục tiêu và phạm vi nhưng phục vụ hai công cụ khác nhau.

### Bước 2 — NotebookLM trả lời trước

Product Owner đưa phần A vào NotebookLM, bổ sung SRC phù hợp và yêu cầu trả lời. NotebookLM phải dẫn nguồn, nêu giới hạn và đề xuất câu hỏi Council. Product Owner sao chép Council Handoff ở đầu câu trả lời trước phần phân tích dài.

### Bước 3 — Ghép Council Brief

Product Owner chèn Council Handoff vào đúng vị trí trong phần B. Kết quả là Council Brief duy nhất, gồm câu hỏi gốc, câu trả lời NotebookLM, căn cứ/giới hạn và các câu hỏi cần phản biện.

### Bước 4 — Chọn participant và gửi AI Conversation

Product Owner chọn số lượng và danh sách AI participant cho phiên, rồi đưa Council Brief vào AI Conversation. Không hard-code số lượng. Nếu chưa có broadcast/parallel orchestration đã xác minh, Product Owner gửi cùng brief đến từng participant bằng thao tác thủ công; không tuyên bố đã tự động hóa.

### Bước 5 — Phản biện độc lập song song

Mọi participant nhận cùng brief. Không chuyển câu trả lời của một AI cho AI khác trước khi hoàn tất lượt đánh giá độc lập. ChatGPT cũng phải hoàn tất ý kiến vòng đầu trước khi tổng hợp.

### Bước 6 — ChatGPT tổng hợp và kết luận

Sau khi nhận đủ phản hồi, ChatGPT đối chiếu các quan điểm, chỉ ra đồng thuận/bất đồng, đánh giá bằng chứng, nêu rủi ro/phương án và viết kết luận cùng summary cuối.

### Bước 7 — Làm rõ/kiểm chứng bổ sung (tùy chọn)

Nếu còn bất đồng hoặc claim cần xác minh, Product Owner có thể:
- Gửi finding cụ thể tới participant liên quan hoặc tất cả participant song song.
- Đưa riêng claim cần kiểm chứng trở lại NotebookLM để đối chiếu SRC.
- Chuyển kết quả xác minh về ChatGPT để cập nhật summary.

Không gửi lại toàn bộ transcript nếu chỉ có một số điểm cần xử lý.

### Bước 8 — Product Owner phê duyệt

Chỉ nội dung được Product Owner chấp thuận mới là quyết định chính thức. Khuyến nghị của ChatGPT và trạng thái SRC_CHECKED không tự trở thành APPROVED.

## 5. Quy tắc bằng chứng

| Trạng thái | Ý nghĩa |
|---|---|
| Được SRC hỗ trợ | Có nguồn phù hợp trực tiếp hỗ trợ nhận định. |
| Được hỗ trợ một phần | Nguồn chỉ hỗ trợ một phần hoặc có điều kiện. |
| Mâu thuẫn với SRC | Có nguồn đáng tin cậy đưa ra thông tin trái ngược/làm suy yếu nhận định. |
| Chưa tìm thấy bằng chứng | Bộ SRC chưa đủ căn cứ; không đồng nghĩa nhận định chắc chắn sai. |
| Suy luận/quan điểm | Phân tích, dự báo hoặc khuyến nghị; không phải dữ kiện được nguồn xác nhận. |

Không coi nhiều AI cùng đồng ý là bằng chứng. Khi nguồn mâu thuẫn, giữ lại sự khác biệt, tên nguồn và thời điểm công bố.

## 6. Ranh giới và an toàn

- NotebookLM và AI Conversation không tự chia sẻ context theo mặc định.
- Product Owner là người chuyển prompt/kết quả giữa ChatGPT Web, NotebookLM và AI Conversation.
- Số lượng participant do Product Owner quyết định theo phiên.
- Không ép đồng thuận; không dùng đa số phiếu thay cho bằng chứng.
- Không gửi transcript riêng tư, secret, dữ liệu cá nhân hoặc source code private tới provider chưa được phép.
- Chỉ đưa brief/decision đã được Product Owner duyệt và làm sạch lên GitHub Public.
- Không tạo API key, bật billing, cài extension hoặc cấp quyền browser chỉ bởi đặc tả này.

## 7. Tài liệu liên quan

- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
- [Kiến trúc tổng thể năm tầng](../factory-architecture.md).
