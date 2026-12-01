# LEGACY — Đặc tả Prompt 2 Continuation (đã superseded)

**Trạng thái:** Chỉ giữ để truy vết thiết kế cũ. Không dùng để sinh prompt hiện hành. P2 hiện tại là **AI Council Debate & Evidence Review**, được định nghĩa tại [TWO_PROMPT_GENERATION_SPEC.md](TWO_PROMPT_GENERATION_SPEC.md).

## 1. Thời điểm và contract

- Tạo P2 cùng P1, trước SRC/phase 1; chỉ gửi sau khi phase 1 kết thúc.
- Dùng chung Research ID, vấn đề, mục tiêu, context, scope và constraints với P1.
- Chỉ dùng context PO đã cung cấp/cho phép; không đoán SRC, luận điểm, dissent hoặc kết luận tương lai.

## 2. Nội dung cốt lõi — theo Tinh-gọn-mạnh

P2 phải truyền đạt đủ:
1. **Contract:** vấn đề, mục tiêu, scope/ràng buộc và quyết định cần hỗ trợ.
2. **Continue, no reset:** đọc history thật; lập Continuity Map ngắn gồm SRC, claims, evidence, phản biện, consensus/dissent và open issues.
3. **Deep review:** xử lý gap, claim yếu/mâu thuẫn, assumption, phản biện chưa trả lời và option chưa so sánh; không lặp phần đã xong.
4. **Roles:** ChatGPT phân tích sâu; Gemini độc lập/challenger; DeepSeek debate và tổng hợp cuối; AI khác theo PO.
5. **Evidence:** kiểm nguồn/URL/ngày/phiên bản; phân loại FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED, RECOMMENDATION; giữ dissent, không dùng đa số phiếu thay evidence.
6. **Output:** kết luận/confidence, evidence, phương án/trade-off, consensus/dissent, risk/open issues và quyết định cần PO.

Gộp yêu cầu liên quan thành câu lệnh ngắn; không biến danh mục này thành checklist dài nếu có cách diễn đạt ngắn hơn mà vẫn đủ.

## 3. Thiếu history/context

Nếu history đầy đủ, tiếp tục trực tiếp. Nếu thiếu, nêu chính xác phần thiếu và yêu cầu Continuation Packet gồm Research Contract, SRC Discovery Results, transcript đầy đủ + Summary phase 1. Không giả vờ đã đọc; không dùng Summary thay transcript khi cần truy vết bất đồng.

## 4. Không được có trong P2

- SRC/URL/kết quả/kết luận chưa tồn tại lúc tạo.
- Lệnh chờ SRC hoặc câu chừa chỗ để PO dán SRC sau P2.
- Yêu cầu nghiên cứu lại từ đầu, tự giới thiệu lại hoặc lặp phần đã hoàn tất.
- Prompt 3, Research Command, Council Handoff hoặc output phụ.

## 5. Tiêu chí đạt

P2 tự chứa context đã biết; chung contract với P1; được tạo trước phase 1 nhưng chỉ gửi sau phase 1; đọc history thật, tiếp tục phần mở, giữ evidence/dissent và giao DeepSeek tổng hợp cuối.