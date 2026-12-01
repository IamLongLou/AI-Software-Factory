# Hướng dẫn sử dụng luồng nghiên cứu: NotebookLM trước, AI Advisory Council sau

**Ngôn ngữ:** Tiếng Việt  
**Đối tượng:** Product Owner trực tiếp thao tác giữa NotebookLM, ChatGPT, Gemini và DeepSeek.  
**Cách vận hành:** Thủ công bằng sao chép/dán; chưa có tích hợp tự động.

Đặc tả quy trình nằm tại [tier-1-2-research-council-workflow.md](../../architecture/tiers/tier-1-2-research-council-workflow.md). Quy trình vận hành chi tiết của ba AI nằm tại [QUY_TRINH_BAN_THAM_MUU.md](QUY_TRINH_BAN_THAM_MUU.md).

## 1. Thứ tự sử dụng

**Câu hỏi của anh → NotebookLM trả lời dựa trên SRC → sao chép Council Handoff → ghép Council Brief → ChatGPT/Gemini/DeepSeek phản biện song song → ChatGPT kết luận và summary → anh phê duyệt.**

Không khởi động ba AI trước khi có câu trả lời và Council Handoff từ NotebookLM, trừ khi Product Owner chủ động yêu cầu một phiên không cần SRC.

## 2. Chuẩn bị và gửi câu hỏi cho NotebookLM

Đưa câu hỏi ban đầu và bộ SRC phù hợp vào NotebookLM. Có thể dùng prompt sau:

~~~text
Tôi cần nghiên cứu và trả lời câu hỏi sau:

[CÂU HỎI BAN ĐẦU CỦA TÔI]

Hãy sử dụng các SRC đang có trong Notebook này để:
1. Trả lời trực tiếp câu hỏi.
2. Trích dẫn nguồn hỗ trợ các nhận định quan trọng.
3. Phân biệt dữ kiện, suy luận, giả định và đề xuất.
4. Chỉ ra nguồn mâu thuẫn, lỗi thời, khác phạm vi hoặc chưa đủ căn cứ.
5. Nêu các điểm chưa chắc chắn và thông tin còn thiếu.
6. Đề xuất những câu hỏi mà AI Advisory Council cần phản biện hoặc làm rõ.

QUAN TRỌNG VỀ ĐẦU RA:
Đặt phần "COUNCIL HANDOFF — COPY THIS SECTION FIRST" ở ngay đầu câu trả lời, trước phần phân tích dài.

Council Handoff cần ngắn, tự đủ ngữ cảnh, bao gồm:
- Câu hỏi nghiên cứu.
- Câu trả lời/kết luận sơ bộ của NotebookLM.
- Các phát hiện quan trọng kèm tên nguồn/trích dẫn ngắn.
- Điểm chưa chắc chắn, mâu thuẫn hoặc thiếu bằng chứng.
- Các câu hỏi NotebookLM đề xuất Council phản biện.
- Những giới hạn không được suy diễn vượt quá SRC.

Mục tiêu khoảng 400–700 từ nếu phù hợp; chủ đề đơn giản thì ngắn hơn. Sau phần handoff, mới trình bày phân tích và bằng chứng chi tiết.

Không bịa nguồn hoặc khẳng định điều SRC không hỗ trợ. Nếu bộ SRC thiếu, hãy nói rõ.
~~~

## 3. Sao chép NotebookLM trước

Khi NotebookLM trả lời:

1. Tìm phần **COUNCIL HANDOFF — COPY THIS SECTION FIRST** ở đầu câu trả lời.
2. Sao chép phần này trước để tránh phải tìm lại trong nội dung dài.
3. Giữ lại câu trả lời sơ bộ, các nguồn/trích dẫn quan trọng, điểm chưa chắc chắn và câu hỏi NotebookLM đề xuất.
4. Không cần sao chép toàn bộ phần phân tích dài nếu Council Handoff đã đủ dùng.

Nếu NotebookLM không đặt handoff ở đầu hoặc viết quá dài, yêu cầu nó rút gọn riêng phần handoff; không cần yêu cầu viết lại toàn bộ nghiên cứu.

## 4. Ghép Council Brief

Tạo một brief duy nhất bằng cách kết hợp:

- Câu hỏi và mục tiêu ban đầu của anh.
- Council Handoff vừa sao chép từ NotebookLM.
- Các câu hỏi NotebookLM đề xuất.
- Bối cảnh hoặc ràng buộc bổ sung cần thiết.

Có thể dùng mẫu sau:

~~~text
# AI ADVISORY COUNCIL BRIEF

## 1. Câu hỏi và mục tiêu của Product Owner
[DÁN CÂU HỎI BAN ĐẦU VÀ MỤC TIÊU]

## 2. Kết quả nghiên cứu sơ bộ từ NotebookLM
[DÁN COUNCIL HANDOFF TỪ NOTEBOOKLM]

## 3. Các câu hỏi NotebookLM đề xuất
[DÁN/NÊU CÁC CÂU HỎI CẦN COUNCIL LÀM RÕ]

## 4. Yêu cầu phản biện
Hãy đánh giá độc lập:
- Câu trả lời sơ bộ của NotebookLM có hợp lý và được SRC hỗ trợ không?
- Có giả định, thiên lệch, điểm mù hoặc rủi ro nào chưa được nhận diện?
- Có phương án thay thế tốt hơn không?
- Những điểm nào cần kiểm chứng thêm?
- Khuyến nghị của bạn là gì và dựa trên căn cứ nào?

Phân biệt dữ kiện, suy luận, giả định và đề xuất.
Không mặc định NotebookLM đúng; cũng không mặc định NotebookLM sai.
Không ép đồng thuận với các AI khác.
~~~

Kiểm tra brief không chứa thông tin nhạy cảm trước khi gửi cho các provider.

## 5. Gửi ba AI phản biện song song

Gửi cùng một Council Brief tới ba tab:

- ChatGPT
- Gemini
- DeepSeek

Cả ba phải phản biện độc lập. Không gửi câu trả lời của Gemini/DeepSeek cho ChatGPT trước khi ChatGPT hoàn tất đánh giá độc lập ban đầu. Không yêu cầu các AI đọc báo cáo của nhau ở vòng đầu.

Mỗi AI cần trả lời ngắn gọn theo các mục:
1. Nhận định độc lập.
2. Đánh giá câu trả lời và bằng chứng NotebookLM.
3. Trả lời các câu hỏi Council.
4. Điểm đồng ý và phản đối.
5. Góc nhìn/phương án NotebookLM bỏ sót.
6. Nguồn, giả định, rủi ro và trade-off.
7. Khuyến nghị và mức độ chắc chắn.
8. Điều chưa biết/cần xác minh.

Nếu một AI không trả lời hoặc bị giới hạn, ghi nhận participant đó chưa hoàn tất. Không dùng cách xoay tài khoản hoặc gửi lặp để né quota.

## 6. Đưa hai báo cáo về ChatGPT để tổng hợp

Sau khi ChatGPT đã có báo cáo độc lập và đã nhận được báo cáo của Gemini và DeepSeek, gửi yêu cầu:

~~~text
Bạn đã hoàn thành đánh giá độc lập ban đầu. Dưới đây là hai báo cáo độc lập còn lại:

## Báo cáo Gemini
[DÁN BÁO CÁO GEMINI]

## Báo cáo DeepSeek
[DÁN BÁO CÁO DEEPSEEK]

Hãy tổng hợp cả ba quan điểm dựa trên Council Brief và kết quả nghiên cứu NotebookLM đã có trong cuộc hội thoại.

Yêu cầu:
1. Đối chiếu theo từng câu hỏi, không chỉ tóm tắt lần lượt.
2. Nêu điểm đồng thuận và lý do.
3. Nêu từng điểm bất đồng, quan điểm của mỗi AI và nguyên nhân.
4. Kiểm tra việc diễn giải SRC và phân biệt dữ kiện với suy luận.
5. So sánh phương án, trade-off, rủi ro và chi phí.
6. Chỉ ra điểm mù hoặc vấn đề cả ba AI có thể bỏ sót.
7. Đưa ra khuyến nghị cuối cùng của ChatGPT, mức độ chắc chắn và điều kiện áp dụng.
8. Nêu rõ những nội dung Product Owner cần quyết định.

Không dùng đa số phiếu để xác định đúng/sai. Không mặc định ý kiến ChatGPT thắng. Không xóa bất đồng có căn cứ.

Kết thúc bằng một Executive Summary đủ ngắn để Product Owner nắm nhanh kết quả.
~~~

## 7. Khi nào quay lại NotebookLM?

Chỉ quay lại NotebookLM nếu Council đưa ra claim mới, có tranh chấp về nguồn hoặc cần xác minh một dữ kiện quan trọng. Chỉ đưa claim cần kiểm tra và yêu cầu đối chiếu với SRC; không cần sao chép toàn bộ transcript ba AI.

Sau khi có kết quả kiểm chứng, chuyển finding đó cho ChatGPT để cập nhật summary nếu cần.

## 8. Phê duyệt và lưu kết quả

ChatGPT đưa ra kết luận/khuyến nghị, nhưng Product Owner là người quyết định cuối cùng.

Phân biệt rõ:
- **PROPOSED:** ChatGPT đã khuyến nghị, chưa được phê duyệt.
- **SRC_CHECKED:** claim được chỉ định đã đối chiếu SRC; chưa đồng nghĩa đã được phê duyệt.
- **APPROVED:** Product Owner đã chấp thuận rõ ràng.
- **REJECTED / DEFERRED:** không chấp thuận hoặc hoãn quyết định.

Chỉ brief/decision đã được Product Owner phê duyệt, làm sạch và cho phép công bố mới được đưa lên GitHub Public.

## 9. Lưu ý

- Đây là quy trình thủ công; Product Owner tự chuyển nội dung giữa các công cụ.
- Ưu tiên sao chép Council Handoff ngắn từ NotebookLM trước phần phân tích dài.
- Không coi việc nhiều AI đồng ý là bằng chứng.
- Không chia sẻ toàn bộ transcript riêng tư mặc định.
- Không gửi secrets, password, cookie, session token, dữ liệu cá nhân hoặc dữ liệu người dùng thật.
- Không giả định NotebookLM và AI Conversation đã được tích hợp.
