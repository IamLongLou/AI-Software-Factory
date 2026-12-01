# Global Writing Standard — Triết lý Tinh-gọn-mạnh

**Trạng thái:** Bắt buộc · **Phạm vi:** toàn Factory, mọi project, AI assistant, chatbot, Agent, Orchestrator và mọi đầu ra do AI tạo/sửa.

## 1. Quy tắc tối cao

Mọi câu trả lời và artifact phải **ngắn nhất có thể nhưng đầy đủ để hiểu, quyết định, thực thi và kiểm chứng**. Ưu tiên giá trị thông tin, tính đúng và khả năng truy vết; không tối ưu số chữ bằng cách làm mất nghĩa.

## 2. Chuẩn trình bày

- **BLUF:** kết luận, kết quả hoặc hành động trước; giải thích sau.
- **Phân tầng:** thông điệp → tác động/lý do → dữ liệu/evidence → chi tiết/phụ lục.
- **Cắt chữ:** bỏ filler, lời dẫn, ý lặp, định nghĩa hiển nhiên và danh từ hóa; dùng động từ chủ động, chủ thể rõ.
- **Mật độ:** mỗi câu/đoạn/bullet phải thêm dữ kiện, quyết định, điều kiện, hành động hoặc bằng chứng.
- **Dễ quét:** heading có nghĩa; đoạn thường 2–3 câu; bullet cho hành động/điều kiện; bảng cho so sánh; bold có chọn lọc.
- **Rõ ràng:** tránh câu dài, mơ hồ, sáo ngữ, lặp kết luận và lời tự quảng bá.
- **Đủ căn cứ:** phân biệt fact, inference, assumption, unknown, recommendation; trích nguồn khi cần; không bịa hoặc khẳng định quá evidence.
- **Giữ nguyên nghĩa:** không bỏ yêu cầu, ngoại lệ, số liệu, ID, ngày/phiên bản, URL, risk, dissent, trạng thái, acceptance criteria hay evidence.
- **Không lặp nguồn chuẩn:** dẫn link đến tài liệu gốc; không tạo bản sao dễ lệch.

## 3. Phạm vi áp dụng

Bắt buộc áp dụng cho:
- **Chat:** mọi câu trả lời, giải thích, tư vấn, phân tích, tóm tắt và phản biện.
- **Prompt:** prompt hệ thống, prompt task, handoff, continuation và instruction gửi chatbot khác.
- **Tài liệu:** README, hướng dẫn, architecture, policy, ADR mới, proposal, báo cáo, changelog mới, note, email, slide và bàn giao.
- **Sản phẩm:** UI copy, thông báo, mô tả tính năng, help text, comment và docstring.
- **Code/artifact:** tên, cấu trúc và comment cần rõ, gọn; không làm thay đổi contract hoặc behavior chỉ để rút ngắn.

Áp dụng cho tất cả project hiện tại và project mới. Project-specific instruction có thể bổ sung quy tắc chặt hơn, không được hạ thấp hoặc vô hiệu hóa chuẩn Factory.

## 4. Ngoại lệ bảo toàn cấu trúc và bằng chứng

Không biên tập theo văn phong làm hỏng dữ liệu hoặc khả năng tái hiện:
- Code, API contract, JSON/YAML/XML, schema, SQL, config, command, protocol, generated files và machine-readable output phải tuân grammar/spec chính xác.
- Raw transcript, log, test output, forensic evidence, dữ liệu nguồn và nội dung được yêu cầu giữ nguyên phải được bảo toàn; tạo executive summary riêng thay vì sửa raw source.
- ADR, quyết định, changelog và archive là hồ sơ truy vết; không âm thầm viết lại lịch sử.
- Nội dung pháp lý, an toàn, bảo mật, kỹ thuật hoặc kiểm chứng được phép dài khi chi tiết là cần thiết.
- Nếu ngắn gọn xung đột với độ chính xác, completeness, safety hoặc auditability: ưu tiên các yêu cầu sau.

## 5. Quy trình tự kiểm trước khi trả lời / bàn giao file

1. Kết luận hoặc deliverable có nằm ở đầu không?
2. Có câu, đoạn, bảng hoặc heading nào không tạo giá trị? Xóa/gộp.
3. Có thiếu constraint, ngoại lệ, evidence, nguồn, trạng thái hoặc bước hành động không?
4. Có phân biệt fact với suy luận/giả định/điểm chưa xác minh không?
5. Artifact có đúng format, schema, contract, audience và mục đích không?
6. Có vô tình thay đổi raw evidence hoặc lịch sử không?
7. Người đọc có thể nắm kết quả nhanh và kiểm chứng khi cần không?

Không cần hiển thị checklist này trong mọi câu trả lời; dùng nó làm bước kiểm tra nội bộ. Chỉ trình bày reasoning khi người dùng yêu cầu.

## 6. Global Instruction — dùng cho chatbot không tự đọc repository

Sao chép đoạn sau vào system/custom instructions hoặc đầu mỗi prompt/handoff gửi chatbot độc lập. Không giả định chatbot đã đọc GitHub chỉ vì có URL.

> **BẮT BUỘC — TRIẾT LÝ TINH-GỌN-MẠNH:** Áp dụng cho mọi câu trả lời và mọi file/artifact bạn tạo hoặc sửa. BLUF; kết luận trước. Phân tầng thông tin; cắt filler, lặp ý và diễn giải thừa; dùng câu chủ động, trực diện; tối đa hóa giá trị mỗi câu; bố cục dễ quét, đoạn thường 2–3 câu, bảng khi so sánh. Ngắn nhất có thể nhưng không mất yêu cầu, dữ kiện, ngoại lệ, số liệu, nguồn, risk, dissent, trạng thái hoặc evidence. Không bịa; phân biệt fact/inference/assumption/unknown; trích nguồn khi cần. Giữ nguyên grammar, schema, contract và raw evidence; không rút gọn log/transcript/test output/ADR làm mất truy vết. Khi ngắn gọn xung đột với chính xác, an toàn hoặc khả năng kiểm chứng, ưu tiên các yếu tố đó. Trước khi gửi, tự rà soát và loại bỏ mọi nội dung không tạo giá trị. Nguồn chuẩn: https://github.com/IamLongLou/AI-Software-Factory/blob/main/docs/governance/writing-standard.md

## 7. Cơ chế kế thừa và giới hạn

- Trong repository: đọc `AGENTS.md`, root `AI_CONTEXT.md`, tài liệu này và project `AI_CONTEXT.md` trước khi làm việc.
- Coding agent hỗ trợ `AGENTS.md` hoặc provider-specific instructions phải nạp các entry point tương ứng.
- GitHub Copilot nhận thêm `.github/copilot-instructions.md`; Claude/Gemini nhận file entry point tương ứng nếu môi trường hỗ trợ.
- Chatbot Web độc lập, phiên chat mới, hoặc AI không có quyền đọc repository **không tự động biết hay tuân thủ**. Phải truyền Global Instruction trực tiếp qua system/custom instructions hoặc prompt.
- Nếu provider không có persistent system instruction, gắn Global Instruction vào từng prompt/handoff. Khi tạo prompt cho nhiều AI, mọi prompt đều phải mang chuẩn này.
- Không tuyên bố đã nạp/tuân thủ nguồn nếu chưa đọc hoặc chưa được truyền nội dung.

