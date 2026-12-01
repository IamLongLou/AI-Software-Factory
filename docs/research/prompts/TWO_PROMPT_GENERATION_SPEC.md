# Chuẩn sinh đúng hai prompt — NBLM + AI Conversation

**Nguồn chuẩn:** chatbot Tầng 1–2 · **Triết lý:** Tinh-gọn-mạnh theo [Global Writing Standard](../../governance/writing-standard.md).

## 0. Chuẩn toàn cục

Mọi prompt phải truyền đạt Global Writing Standard cho chatbot nhận prompt: áp dụng Tinh-gọn-mạnh cho mọi câu trả lời và file tạo ra; giữ đúng contract/format/evidence; không tự nhận đã đọc GitHub nếu chưa truy cập được nguồn. Dùng Global Instruction trong tài liệu chuẩn hoặc phiên bản gọn tương đương; không chỉ ghi tên triết lý.

## 1. Đầu ra bắt buộc

Mỗi vấn đề tạo **đúng hai prompt trong cùng một lần**:
1. **P1 — NBLM/Gemini Notebook:** SRC Discovery.
2. **P2 — AI Conversation:** Hội đồng phân tích, phản biện và tiếp tục sau Giai đoạn 1.

Chỉ xuất hai khối theo thứ tự P1 → P2. Không thêm Research Contract, SRC Discovery Command, Research Command, Council Handoff, P3, lời giới thiệu hoặc phần tổng kết. Contract là dữ liệu nền tích hợp gọn vào hai prompt.

## 2. Triết lý Tinh-gọn-mạnh

**Tối đa hóa giá trị thông tin trên từng câu; ngắn nhưng không mất nghĩa.**

- **BLUF:** kết luận/nhiệm vụ lên đầu; sau đó mới nêu lý do, ràng buộc, dữ liệu và đầu ra.
- **Phân tầng:** thông điệp cốt lõi → tác động/lý do → dữ liệu hỗ trợ → chi tiết cần thiết.
- **Cắt chữ:** bỏ lời dẫn, từ đệm, ý lặp, định nghĩa hiển nhiên và tính từ/trạng từ rỗng; dùng động từ chủ động thay danh từ hóa.
- **Mật độ:** mỗi câu mang dữ kiện, hành động, điều kiện, tiêu chí hoặc đầu ra; gộp ý liên quan nếu vẫn rõ.
- **Scannability:** câu trực tiếp, đoạn ngắn, nhãn có nghĩa; dùng bảng khi cần so sánh, không biến prompt thành checklist dài.
- **Giữ nghĩa:** không xóa scope, constraint, exception, evidence, dissent hoặc điều kiện nghiệm thu để đạt ít chữ.
- **Rà từng câu:** không thêm giá trị thì bỏ; trùng ý thì gộp; còn mơ hồ thì viết lại.

Chỉ giữ context ảnh hưởng đến câu hỏi, tiêu chí hoặc quyết định; không bê nguyên project context vào prompt.

## 3. P1 — NBLM: ngưỡng ký tự

- **Ngưỡng nội bộ:** 3.200 ký tự cho toàn bộ P1; đây là thử nghiệm của PO, không phải giới hạn chính thức của Google.
- **Mục tiêu:** 2.500–2.700 ký tự, chừa khoảng an toàn 15–20%; không viết sát trần.
- Chỉ gồm: vấn đề/context cốt yếu; mục tiêu/câu hỏi; scope; tiêu chí chọn nguồn; format đầu ra.
- Ưu tiên nguồn chính thức/sơ cấp; tìm cả bằng chứng ủng hộ/phản biện. Mỗi nguồn: tên, tổ chức/tác giả, ngày/phiên bản, URL, loại nguồn, giá trị và giới hạn.
- Không tìm được nguồn trực tiếp: trả Search Brief có query/domain; không bịa nguồn/URL.
- P1 chỉ làm SRC Discovery, không biến thành báo cáo nghiên cứu dài hoặc tách command.
- Khi vượt ngưỡng, cắt context phụ/câu hỏi trùng/diễn giải; giữ vấn đề, tiêu chí nguồn và metadata bắt buộc. Đếm ký tự trước khi xuất.

## 4. P2 — AI Conversation: ngắn nhưng đủ lực

Không có trần kỹ thuật; vẫn phải viết theo Tinh-gọn-mạnh. Tích hợp đủ các năng lực sau bằng câu lệnh ngắn, không cần giữ nguyên từng mục nếu có thể gộp:

- **Contract + timing:** cùng Research ID/scope với P1; tạo cùng lúc nhưng chỉ gửi sau Giai đoạn 1; không đoán SRC/transcript tương lai.
- **Continuation:** đọc history thật; lập Continuity Map ngắn về SRC, luận điểm, evidence, dissent và open issues; tiếp tục phần còn thiếu, không reset/lặp.
- **Roles:** ChatGPT phân tích sâu; Gemini độc lập phản biện; DeepSeek vừa debate vừa tổng hợp cuối; membership khác theo PO.
- **Deep review:** kiểm claim, nguồn/ngày/phiên bản, giả định, phản ví dụ, phương án, trade-off và risk; ưu tiên điểm tác động cao/bằng chứng yếu.
- **Evidence discipline:** tách FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED, RECOMMENDATION; giữ dissent, không dùng majority vote thay bằng chứng.
- **Output:** kết luận/khuyến nghị + confidence, evidence, options/trade-offs, consensus/dissent, risk/open issues và quyết định cần PO.
- **Missing context:** nêu chính xác phần thiếu, yêu cầu Continuation Packet; không giả vờ đã đọc.

P2 được dài hơn P1 chỉ khi nội dung chuyên biệt đòi hỏi. Không thêm checklist, diễn giải hoặc mục trang trí chỉ để tạo cảm giác đầy đủ.

## 5. Kiểm tra trước khi xuất

- Đúng 2 khối P1 → P2; không có đầu ra thứ ba.
- Cùng Research ID, vấn đề, mục tiêu và scope.
- P1 ≤ 3.200 ký tự; mục tiêu 2.500–2.700.
- P2 không dự đoán SRC/history; chỉ gửi sau Giai đoạn 1.
- P2 yêu cầu đọc history và continuation, không reset.
- Hai prompt không có câu lặp, lời dẫn hoặc nội dung không phục vụ quyết định.

**Format:** tiêu đề P1 + nội dung; tiêu đề P2 + nội dung. Không thêm phần giải thích.