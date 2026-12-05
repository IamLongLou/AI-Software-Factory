# Bức tranh công cụ — Software Factory

**Cập nhật:** 2026-12-05  
**Nền tảng:** MultiAiChat@LongLou là workbench hiện có; danh mục dưới đây ghi nhận công cụ và hướng nghiên cứu.

## 1. Nền tảng

| Thành phần | Vai trò | Trạng thái |
|---|---|---|
| MultiAiChat@LongLou | Desktop workbench, AI Web workflow, UI và session | Sản phẩm hiện có |
| GitHub | Repository, branch, commit, PR và issues | Đang sử dụng |
| NotebookLM | Nghiên cứu nguồn và tri thức | Manual-first |
| Project Viewer | Source tree, preview, diff/history | Đề xuất nghiên cứu |
| GitHub Connector | Tương tác repository qua connector | Cần thử nghiệm |
| IDE/Agent Connector | Kết nối IDE và coding agent | Cần thử nghiệm |

## 2. MultiAiChat

Nền tảng tham chiếu sử dụng Tauri 2, React/TypeScript, WebView/provider adapters và workflow hub. Các module có thể được đánh giá để tái sử dụng gồm workflow engine, host/bridge, provider adapters, persistence, snapshot/replay và UI.

Host API là interface nội bộ của source/control pane, không mặc định là public SDK. Provider lineup và khả năng của từng adapter cần được đối chiếu với phiên bản source đang sử dụng.

## 3. Connector và agent

| Nhóm | Công cụ/công nghệ | Nội dung nghiên cứu |
|---|---|---|
| IDE | IntelliJ IDEA, VS Code | Plugin, API và tích hợp workspace |
| Coding Agent | Junie CLI/ACP, Gemini CLI, OpenHands, Cline/Roo Code | Khả năng giao việc và nhận kết quả |
| Agent protocol | ACP | Giao tiếp editor và coding agent |
| Tool protocol | MCP | Kết nối tools, resources và prompts |
| Workflow | Built-in workflow, LangGraph | Điều phối tác vụ và trạng thái |
| Organization | Paperclip | Quản lý agent và phân công |
| API routing | LiteLLM/OpenRouter | Định tuyến model API |

LangGraph và Paperclip là các lựa chọn từng được nghiên cứu; mức độ phù hợp cần được đánh giá theo nhu cầu thực tế.

## 4. Browser automation và web capture

| Công cụ | Vai trò | License | Trạng thái |
|---|---|---|---|
| [Ui.Vision RPA](https://github.com/A9T9/RPA) | Browser macro, OCR/image recognition và MCP bridge | AGPLv3 / commercial | Candidate thử nghiệm |
| [PrprprWarp](https://github.com/StarsailsClover/PrprprWarp) | Capture DOM, response assets, route graph và offline mirror | MIT | Candidate thử nghiệm |

Ui.Vision điều khiển luồng browser; PrprprWarp thu thập trạng thái và tài nguyên của trang được truy cập. Chưa có benchmark trên SciSpace và chưa được chọn làm dependency của MultiAiChat.

## 5. Cách đánh giá công cụ

Các công cụ được xem xét theo khả năng thực tế, mức độ phù hợp với workflow hiện có, trải nghiệm sử dụng, chi phí, giấy phép, khả năng tích hợp và công sức duy trì.

## 6. Lộ trình nghiên cứu

1. Đối chiếu source MultiAiChat và các module hiện có.
2. Thử nghiệm GitHub read-only và Project Viewer.
3. Thử nghiệm một IDE Agent connector.
4. Chuẩn hóa dữ liệu task, context, artifact và evidence.
5. Đánh giá workflow, QA và khả năng tiếp tục công việc.
6. So sánh các framework orchestration khi có nhu cầu.
7. Thử nghiệm browser automation/web capture trên website phù hợp.

**Tài liệu liên quan:** [Factory State](../operations/factory-state.md) · [Workbench](../architecture/multi-ai-chat-workbench.md) · [Universal Connector Research](ai-coordination/tier-2-universal-ai-connectors.md).
