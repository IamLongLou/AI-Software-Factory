# Trạng thái AI Software Factory

**Cập nhật:** 2026-11-30  
**Phạm vi:** Toàn Factory  
**Repository:** `IamLongLou/AI-Software-Factory` — Public  
**Nguồn chuẩn:** tài liệu đã merge vào `main`; branch/PR chưa merge là đề xuất hoặc thay đổi đang chờ hợp nhất.

## 1. Factory là gì?

AI Software Factory là workbench phát triển phần mềm do Product Owner chỉ huy, kết hợp AI Web, AI Advisory, Builder, local coding agents và định hướng Orchestrated Product Factory. Learning Output là ưu tiên tối thượng, đồng thời hướng tới Product Output hữu ích.

## 2. Mô hình năm tầng đã được làm rõ

| Tầng | Chức năng | Công cụ / vai trò | Trạng thái |
|---|---|---|---|
| **Tầng 1** | Khởi tạo ý tưởng và nghiên cứu SRC | ChatGPT Web → đề xuất nguồn SRC → người dùng tải/chọn → NotebookLM nghiên cứu | Quy trình vận hành được Product Owner mô tả; mức tự động hóa không giả định |
| **Tầng 2** | Ban tham mưu AI | AI Conversation với ChatGPT, Gemini, DeepSeek và AI Web khác; Product Owner chủ trì và duyệt | AI Conversation đã được chọn; không giả định extension/provider connector đã hoạt động ổn định |
| **Tầng 3** | Builder | Google AI Studio Build tạo scaffold/prototype/initial source khi cần | Công cụ được chọn; sử dụng tùy dự án, đầu ra phải review |
| **Tầng 4** | Local AI Engineering | IntelliJ IDEA ưu tiên; Cline + Roo Code; Gemini Free ưu tiên; GitHub Copilot dự phòng; VS Code có thể dùng | Baseline định hướng/PoC; cài đặt, entitlement, quota, Gateway và quyền thực thi phải xác minh |
| **Tầng 5** | Orchestrated Product Factory | Orchestrator + Functional Departments + Project Squads; tiếp nhận handover từ Tầng 4 | Kiến trúc mục tiêu đang thiết kế; chưa triển khai |

### Thứ tự vận hành thực tế

1. Bắt đầu với ChatGPT Web để nêu ý tưởng và xin gợi ý nguồn SRC.
2. Người dùng tải/chọn nguồn SRC và đưa lên NotebookLM để nghiên cứu.
3. Đưa ý tưởng + bối cảnh nghiên cứu sang Ban tham mưu AI ở Tầng 2.
4. Người dùng duyệt kết luận; NotebookLM đối chiếu với nguồn. Nếu chưa ổn, quay lại Ban tham mưu.
5. Khi ổn, ChatGPT hỗ trợ đưa approved brief/decision lên GitHub.
6. Tầng 3 dùng Google AI Studio Build tạo nền móng khi cần và đẩy code đã review lên GitHub.
7. Tầng 4 dùng coding agents trên máy để setup môi trường, build/test, sửa lỗi và phát triển code dưới sự giám sát/cấp quyền của Product Owner.
8. Tầng 4 chuẩn bị Product Handover Package cho Tầng 5.
9. Tầng 5 sẽ tiếp nhận và điều phối hoàn thiện sản phẩm sau khi kiến trúc/PoC được phê duyệt.

## 3. NotebookLM và GitHub không phải tầng

- **NotebookLM:** Knowledge & Memory Service hỗ trợ nghiên cứu SRC từ Tầng 1, đối chiếu kết luận Tầng 2 và tra cứu tri thức ở các tầng sau. Không có quyền phê duyệt và không phải source of truth.
- **GitHub:** System of Record cho brief/decision đã duyệt, source code, branch, commit, PR, Issues, Projects, Actions và evidence. Repository này Public; chỉ commit nội dung được phép công khai.
- **Execution Security:** lớp policy xuyên suốt, không phải tầng; MEM-007 gồm Workspace Isolation, Gateway-only Execution và Restricted GUI. Gateway chưa triển khai.

## 4. Quyết định và nguyên tắc nền tảng

- Product Owner giữ quyền cuối cùng về mục tiêu, scope, rủi ro, chi phí, quyền thực thi, merge/release/deploy.
- Free-first trong terms/fair-use; không coi quota miễn phí là vô hạn và không né quota.
- Cloud-first inference, local-light; không mặc định chạy model local.
- Adopt → Adapt → Build → Own; reuse-first.
- Task Continuity và controlled parallelism; mỗi workspace/branch chỉ có một writer.
- Không auto-merge, auto-release hoặc auto-deploy.
- Local agents không được tự ý xóa/sửa file ngoài workspace, nâng quyền, chạy lệnh phá hủy hoặc vô hiệu hóa antivirus/Defender/Firewall.
- Mọi thao tác L1–L3 cần đường thực thi tuân thủ Gateway hoặc sandbox được kiểm chứng; Git worktree không phải OS sandbox.

## 5. Tầng 5 — lộ trình Orchestrator

Orchestrator là bộ điều phối của riêng Tầng 5, không điều khiển Tầng 1–4. Chỉ tiếp nhận sau Product Handover Package từ Tầng 4 đạt DoR.

1. Level 0 — Manual orchestration trên GitHub.
2. Level 1 — Configuration-first: Issue templates, labels, Project fields, AGENTS.md, Actions quality gates.
3. Level 2 — Thin automation khi bottleneck lặp lại, đo được.
4. Level 3 — Framework/workflow engine sau Discover/Evaluate/PoC.

Chưa triển khai Orchestrator, agent registry, phòng ban, Project Squad hoặc workflow tự động.

## 6. Task Continuity và kiểm chứng

Task state phải có task ID, mục tiêu, acceptance criteria, dependency, repo/branch/worktree, base commit, diff, trạng thái, test evidence, attempt, lỗi, side effect và handoff. PoC phải kiểm tra worker crash, mất mạng, quota/rate limit, retry, takeover, single-writer và recovery.

## 7. Bảo mật và công bố

- MEM-007: Workspace Isolation, Gateway-only Execution, Restricted GUI.
- Gateway chưa triển khai; không cho agent bypass bằng shell, filesystem, Git, package manager hoặc GUI riêng.
- Không tắt Defender/Firewall/antivirus, tự nâng quyền, truy cập/xóa dữ liệu ngoài workspace hoặc gửi secret/private data ra ngoài.
- Không ghi credentials vào repo, prompt hoặc log.
- Mọi thay đổi vào main qua PR; Product Owner quyết định merge.
- Đánh giá bằng diff, commit, test, log đã lọc secret và artifact thực tế.

## 8. Project hiện tại

**Telegram Auto Backup – Desktop Edition** tại `projects/telegram-auto-backup/` là project đầu tiên/case study. Technical Spike vẫn chờ phê duyệt riêng.

## 9. Việc tiếp theo

1. Chuẩn hóa template brief/decision và quy trình nghiên cứu SRC ở Tầng 1–2.
2. Chuẩn hóa cách lưu approved brief/decision lên GitHub và cập nhật Knowledge Pack cho NotebookLM.
3. Kiểm chứng workflow Google AI Studio Build ở Tầng 3.
4. Kiểm kê Windows/IntelliJ và xác minh provenance, compatibility, quota, terms của Cline/Roo Code/Gemini/Copilot ở Tầng 4.
5. Thiết kế và kiểm chứng Execution Gateway/sandbox trước khi mở quyền local execution.
6. Chạy PoC Tầng 4 trên synthetic project với scope nhỏ, approval và evidence.
7. Chuẩn hóa Product Handover Package.
8. Tiếp tục thiết kế Tầng 5 sau khi luồng bàn giao ổn định.

**Không có công cụ, credential, workflow, Gateway, Orchestrator/phòng ban agent hoặc thay đổi Windows nào được triển khai chỉ bởi việc cập nhật tài liệu này.**
