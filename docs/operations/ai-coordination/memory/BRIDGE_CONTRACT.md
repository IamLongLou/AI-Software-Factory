# Bridge Contract — Technical Knowledge Retention và công bố

**Mục tiêu:** giữ tri thức kỹ thuật xuyên phiên, đồng thời chỉ đưa nội dung an toàn lên Factory. PO đã cấp standing approval cho branch/commit/push/PR đối với hồ sơ kỹ thuật đã làm sạch; PO vẫn giữ quyền review và merge.

## Phạm vi và nguồn

- Factory-wide: `docs/research/technical-knowledge/`.
- Project-specific: `projects/<project-id>/docs/research/`.
- ADR, issue, test report, project state và approved decisions vẫn là nguồn chuẩn theo trách nhiệm; research record liên kết, không sao chép hoặc thay thế.
- Private transcript/context không tự động được truy cập hoặc sao chép. Chỉ dùng dữ liệu PO cung cấp/cấp quyền rõ ràng.

## Khi nào phải ghi

Mỗi phiên rà soát vấn đề kỹ thuật mới/tồn đọng, finding, giả thuyết, lựa chọn/trade-off, thử nghiệm, kết quả đã xác minh và bài học có khả năng tái sử dụng. Ghi cả việc chưa giải quyết và đã giải quyết; không cần ghi trao đổi vụn vặt.

Trước khi tạo record, tìm hồ sơ hiện có, Issues, PR và tài liệu chuẩn để cập nhật đúng nơi, tránh trùng lặp.

## Record tối thiểu

ID/slug · ngày · Project ID · tiêu đề · status · problem/context · finding/giả thuyết · nguồn/evidence và độ tin cậy · quyết định/approval (nếu có) · unresolved questions · next action · liên kết Issue/PR/commit · redaction status.

Status: `OPEN`, `INVESTIGATING`, `BLOCKED`, `RESOLVED`, `VERIFIED`, `SUPERSEDED`. `RESOLVED` nghĩa là có giải pháp; `VERIFIED` chỉ dùng khi có evidence xác nhận. Tách rõ PROPOSED, APPROVED và VERIFIED_RESULT.

## Redaction và quyền công bố

**Được push theo standing approval:** hồ sơ kỹ thuật/research đã làm sạch, kể cả đề xuất và vấn đề OPEN, nếu gắn nhãn trạng thái đúng và không tiết lộ nội dung bị cấm.

**Cấm push:** credential/secret/token/API hash/session/cookie/private key; dữ liệu cá nhân hoặc khách hàng; backup thật; transcript/private prompt; thông tin nhận diện không cần thiết; nội dung riêng tư hoặc ngoài phạm vi kỹ thuật được phép.

Nếu có nghi ngờ, dừng và hỏi PO. Kiểm tra visibility trước khi push; dù repo Private, vẫn phải redacted theo chuẩn công bố an toàn.

## Git workflow và approval

1. Nhận diện record cần lưu; kiểm tra nguồn hiện có và trạng thái Git.
2. Tạo/cập nhật record tại đúng phạm vi Factory/project; chỉ đính kèm evidence đã được phép công bố.
3. Kiểm tra secret/PII/private content và rà soát diff.
4. Tạo branch riêng → commit → push → mở PR vào `main`; ghi base SHA và liên kết record.
5. PO review, yêu cầu sửa hoặc approve/merge. AI không tự approve, merge, auto-merge, release hoặc deploy.
6. Sau merge, cập nhật liên kết commit và trạng thái chuẩn; PR/branch chưa merge không phải baseline.

Chỉ dùng GitHub connector/Bridge được cấp quyền hẹp. AI Web participant không có quyền GitHub write trực tiếp mặc định. Nếu thiếu quyền/công cụ, tạo handoff chưa đồng bộ và báo chính xác; không giả vờ đã lưu.

## Xung đột và định tuyến

Ưu tiên approval rõ ràng của PO → approved decision/ADR chuẩn → trạng thái Git hiện tại. Nếu chưa rõ, giữ trạng thái PROPOSED/OPEN và hỏi PO; không tự suy ra quyết định từ ý kiến AI hoặc ngày sửa.

Mỗi update project phải nêu Project ID và lưu dưới `projects/<project-id>/`; policy Factory ở `docs/operations/ai-coordination/`.
