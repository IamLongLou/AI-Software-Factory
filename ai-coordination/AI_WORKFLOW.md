# AI Workflow — Quy trình phối hợp

## 1. Nguồn dữ liệu chuẩn
Repository `IamLongLou/SaoLuuTelegram` là nguồn dữ liệu chuẩn duy nhất. Hội thoại riêng của từng AI chỉ là nơi trao đổi; quyết định, nhiệm vụ và kết quả cần thiết phải được ghi lại trong repository.

Mỗi lần bàn giao phải nêu rõ:
- Repository và branch.
- Commit SHA làm cơ sở.
- Nhiệm vụ và phạm vi file.
- Kết quả mong đợi.
- Lệnh test đã chạy và output thực tế.
- Việc còn thiếu/rủi ro.

## 2. Vai trò và quyền mặc định

| Vai trò | Công cụ | Quyền mặc định | Trách nhiệm |
|---|---|---|---|
| Lead Developer | Google AI Studio Build | Ghi trên branch công việc được giao | Thiết kế, code, tích hợp, cập nhật tài liệu |
| Supporting Reviewer | Gemini Chat | Chỉ đọc/đề xuất | Nghiên cứu, phản biện, phương án thay thế |
| Independent QA | ChatGPT | Chỉ đọc/đề xuất; patch riêng khi được yêu cầu | Review diff, tìm lỗi, đề xuất bản sửa và test |
| Debug Consultant | DeepSeek | Chỉ đọc/đề xuất | Debug, phân tích lỗi khó, ý kiến thứ hai |
| Product Owner | Người dùng | Phê duyệt | Chọn phạm vi, duyệt quyết định và merge vào main |

Các quyền trên là quy ước làm việc, không phải quyền kỹ thuật tự động được GitHub áp đặt. Không cấp quyền ghi cho AI reviewer nếu chỉ cần review.

## 3. Vòng đời một nhiệm vụ

1. **Create:** ghi nhiệm vụ vào TASK_BOARD.md; đặt ID duy nhất, người phụ trách, branch, phạm vi và tiêu chí nghiệm thu.
2. **Assign:** giao nhiệm vụ cho đúng AI. Chỉ một AI được quyền ghi vào branch của nhiệm vụ tại một thời điểm.
3. **Implement:** AI đọc context, làm đúng phạm vi, cập nhật tài liệu liên quan và tạo commit.
4. **Report:** AI ghi commit SHA, file thay đổi, test command, kết quả thực tế và giới hạn chưa xác minh.
5. **Review:** ChatGPT review commit/diff cụ thể; Gemini/DeepSeek chỉ phản biện bổ sung khi cần.
6. **Fix:** Lead Developer xử lý các finding; nếu không sửa, phải ghi rõ lý do và được Product Owner chấp nhận.
7. **Verify:** chạy lại test liên quan và ghi bằng chứng.
8. **Approve & integrate:** Product Owner duyệt Pull Request/merge vào main.
9. **Handoff:** cập nhật CURRENT_STATUS.md, NEXT_TASK.md, HANDOFF.md và TASK_BOARD.md.

## 4. Quy tắc Git

- `main` là nhánh ổn định; không dùng để thử nghiệm trực tiếp.
- Đề xuất tên branch: `feat/<task-id>-<short-name>`, `fix/<task-id>-<short-name>`, `docs/<short-name>`, `review/<reviewer>-<task-id>`.
- Ưu tiên Pull Request để review trước khi merge.
- Không force-push, không reset lịch sử dùng chung, không xóa branch của người khác.
- Trước khi sửa phải fetch/pull và kiểm tra commit nền.
- Nếu Google AI Studio chỉ hỗ trợ đồng bộ trực tiếp với branch đã liên kết, phải đảm bảo chỉ một writer làm việc và tạo checkpoint trước/sau mỗi nhiệm vụ. Không để các AI khác sửa song song.
- Không merge khi còn finding mức Critical/High chưa được xử lý hoặc chấp nhận bằng văn bản.

## 5. Quy tắc review

Mỗi finding phải có:
- Mức độ: Critical / High / Medium / Low / Info.
- File và vị trí/đoạn liên quan.
- Điều kiện tái hiện hoặc lập luận.
- Hậu quả.
- Đề xuất sửa.
- Test xác nhận.

Phân biệt rõ:
- **Confirmed:** đã tái hiện hoặc có test/bằng chứng.
- **Likely:** có lập luận kỹ thuật mạnh nhưng chưa tái hiện.
- **Needs verification:** cần môi trường, tài khoản hoặc dữ liệu thử nghiệm.

Reviewer không được suy đoán từ tên file hoặc tài liệu mà chưa đọc code/diff.

## 6. Quy tắc kiểm thử

Mỗi báo cáo phải ghi:
- Commit SHA được kiểm thử.
- Hệ điều hành và phiên bản runtime/toolchain.
- Lệnh đã chạy.
- Pass/Fail/Not run.
- Output hoặc link log đã loại bỏ bí mật.

Không dùng các câu “đã chạy thành công”, “đã hoạt động” nếu chỉ mới đọc code hoặc xem preview.

## 7. Bảo mật

- Không commit token, API Hash, Telegram session, credential, private key, dữ liệu người dùng hoặc file DB thực.
- Dùng dữ liệu giả lập trong test.
- Kiểm tra `git status`, staged diff và secret scan trước push.
- Nếu phát hiện credential đã lộ, dừng push, thu hồi/rotate credential và làm sạch lịch sử theo kế hoạch được duyệt.
- Không tắt antivirus, không tạo exclusion để né bảo vệ hệ thống.
- Không thực hiện upload/download Telegram thật nếu chưa được Product Owner duyệt rõ.

## 8. Giới hạn tự động hóa

GitHub là nơi chia sẻ trạng thái, không tự động chuyển prompt qua lại giữa ChatGPT, Gemini và DeepSeek. Mọi bước chuyển AI hiện là thủ công: người dùng mở công cụ, cung cấp commit/diff/tài liệu đúng phiên bản và ghi kết quả vào repository.

Không được tuyên bố một chatbot đã gọi hoặc giao việc cho chatbot khác nếu chưa có integration thực tế.

## 9. Mẫu câu lệnh giao việc
“Đọc AI_CONTEXT.md, ai-coordination/AI_WORKFLOW.md, TASK_BOARD.md và NEXT_TASK.md. Làm TASK-XXX trên branch <branch>, dựa trên commit <sha>. Chỉ sửa các file trong phạm vi. Khi xong, cập nhật báo cáo, ghi test đã chạy và dừng chờ review; không tự merge vào main.”
