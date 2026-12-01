# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình manual-first được đề xuất để Product Owner xem xét qua Pull Request; không xác nhận tích hợp tự động.  
**Phạm vi:** Từ yêu cầu nghiên cứu Tầng 1 đến kết quả Ban tham mưu Tầng 2.

## 1. Luồng chuẩn

1. Product Owner đưa câu hỏi ban đầu lên ChatGPT Web.
2. ChatGPT Web tạo hai prompt: NotebookLM Research Prompt và AI Advisory Council Prompt.
3. Product Owner đưa Research Prompt cùng SRC vào NotebookLM.
4. NotebookLM trả lời trước dựa trên SRC, nêu bằng chứng, giới hạn và câu hỏi cần Hội đồng phản biện; Council Handoff ngắn được đặt ở đầu câu trả lời.
5. Product Owner ghép Council Handoff với AI Advisory Council Prompt đã chuẩn bị.
6. Product Owner đưa nội dung ghép vào AI Conversation và chọn số lượng/danh sách participant theo phiên.
7. Các AI participant cùng suy nghĩ, đọc lập luận của nhau và phản biện qua các vòng có giới hạn.
8. ChatGPT được giao một lượt phân tích chuyên sâu hơn; DeepSeek đảm nhiệm tổng hợp và viết Summary cuối.
9. Product Owner xem xét, yêu cầu bổ sung nếu cần và phê duyệt kết quả.

## 2. Vai trò

- **ChatGPT Web — Preparation:** tạo hai prompt ban đầu; không tự động trở thành participant của Hội đồng.
- **NotebookLM:** nghiên cứu SRC và cung cấp câu trả lời/handoff làm đầu vào.
- **AI Conversation:** không gian thảo luận; membership do Product Owner lựa chọn theo từng phiên.
- **ChatGPT — Lead Deep Analyst:** tham gia phản biện độc lập, được yêu cầu phân tích sâu hơn và xem xét thêm phản ví dụ, trường hợp biên, trade-off, rủi ro và phản biện.
- **DeepSeek — Lead Synthesizer:** cũng tham gia phản biện; sau cùng tổng hợp toàn bộ quan điểm/tranh luận và viết Summary cuối.
- **Product Owner:** chủ trì và quyết định cuối cùng.

Nếu ChatGPT hết phiên hoặc không khả dụng, Hội đồng không mặc định phải dừng; DeepSeek có thể tổng hợp những gì đã có và phải ghi rõ thiếu phần phân tích sâu của ChatGPT. Nếu DeepSeek không khả dụng ở bước tổng hợp, Product Owner chọn người thay thế.

## 3. Hai prompt do ChatGPT Web chuẩn bị

### 3.1. NotebookLM Research Prompt

Hướng dẫn NotebookLM trả lời câu hỏi dựa trên SRC, trích dẫn nguồn, phân biệt dữ kiện/suy luận/giả định, chỉ ra mâu thuẫn/thiếu bằng chứng và đề xuất câu hỏi cho Hội đồng.

### 3.2. AI Advisory Council Prompt

Prompt chuẩn bị cho AI Conversation, bao gồm:
- Câu hỏi và bối cảnh.
- Placeholder để chèn câu trả lời/Council Handoff NotebookLM.
- Membership do Product Owner lựa chọn, không cố định số lượng.
- Cách tranh biện độc lập và qua lại.
- Yêu cầu ChatGPT phân tích sâu hơn các participant khác.
- Yêu cầu DeepSeek tổng hợp và viết Summary cuối.
- Hợp đồng đầu ra, bằng chứng, giới hạn và quyền phê duyệt.

Council Prompt chỉ hoàn chỉnh khi Product Owner chèn kết quả NotebookLM.

## 4. NotebookLM Council Handoff

Đặt ở đầu câu trả lời NotebookLM để dễ sao chép, gồm câu hỏi nghiên cứu, câu trả lời sơ bộ, phát hiện quan trọng và SRC, điểm chưa chắc chắn/mâu thuẫn, câu hỏi đề xuất cho Hội đồng và giới hạn không được suy diễn. Mục tiêu khoảng 250–400 từ nếu phù hợp.

## 5. Các vòng tranh biện

1. **Independent First Position:** các participant đưa quan điểm đầu tiên trước khi xem phản hồi của nhau.
2. **Cross-Review / Challenge:** tất cả participant đọc và phản biện lập luận của nhau.
3. **Rebuttal / Revision:** các participant trả lời phản biện và sửa/rút kết luận nếu cần.
4. **ChatGPT Deep Analysis:** ChatGPT thực hiện lượt xem xét chuyên sâu về logic, giả định, phản ví dụ, trường hợp biên, hệ quả bậc hai và rủi ro.
5. **DeepSeek Synthesis:** DeepSeek đối chiếu toàn bộ kết quả và viết Summary cuối.

Các lượt được giới hạn; vòng bổ sung chỉ mở khi Product Owner thấy cần. Không dùng đa số phiếu thay cho bằng chứng.

## 6. Membership linh hoạt

Product Owner quyết định số lượng và danh sách participant cho từng phiên. Không hard-code ba thành viên. ChatGPT đảm nhiệm Lead Deep Analyst khi được chọn/bind; DeepSeek là Lead Synthesizer mặc định. Participant khác được lựa chọn theo chủ đề, góc nhìn cần thiết, thời gian và quota.

Nếu AI Conversation chưa có broadcast/parallel orchestration được xác minh, Product Owner gửi cùng nội dung cho từng tab thủ công. Không tuyên bố automation đã tồn tại.

## 7. Tài liệu liên quan

- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
