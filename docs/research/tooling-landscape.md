# Tooling Landscape — AI Software Factory

**Cập nhật:** 2026-12-05 · **Vai trò:** danh mục công cụ, candidate và trạng thái xác minh.  
**Định hướng nền tảng:** Multi-AI Chat Desktop làm Workbench trung tâm; xem [Workbench Architecture](../architecture/multi-ai-chat-workbench.md).

## 1. Nền tảng chính

| Thành phần | Vai trò | Trạng thái |
|---|---|---|
| Multi-AI Chat Desktop | Desktop workbench, AI Web workflow, UI và session | Được PO chọn làm nền; audit fork/commit trước khi mở rộng |
| Google AI Studio Build | Builder Tầng 3 | Candidate ưu tiên PoC; benchmark/export/handoff cần xác minh |
| GitHub | Source of Record, branch/commit/PR/issues/evidence | Baseline hiện hành |
| NotebookLM | SRC discovery và knowledge/evidence | Manual-first |
| Project Viewer | Source tree, preview, diff/history | Cần xây/PoC |
| GitHub Connector | Repo/branch/PR read/write theo policy | Cần PoC |
| IDE/Agent Connector | Task/context handoff và execution status | Cần PoC |
| Execution Gateway | Workspace isolation và kiểm soát local action | MEM-007 bắt buộc; chưa xác minh triển khai |

## 2. Multi-AI Chat Desktop

Upstream dùng Tauri 2, React/TypeScript, WebView/provider adapters và workflow hub. README upstream mô tả các workflow cốt lõi feature-frozen; Factory cần audit đúng fork/commit, license/notices và module boundaries.

Reuse-first: workflow engine, host/bridge, provider adapters, persistence, snapshot/replay và UI nếu còn phù hợp. Không giả định Host API là public SDK; không giả định adapter upstream hỗ trợ toàn bộ Factory provider pool.

Provider lineup upstream và Factory council khác nhau. Cần PoC từng adapter: ChatGPT, DeepSeek, Grok, Qwen, Gemini Summarizer và các provider được PO chọn.

## 3. Connector và Agent candidates

| Lớp | Candidate | Điều cần xác minh |
|---|---|---|
| IDE | IntelliJ IDEA, VS Code | API/plugin/bridge chính thức, workspace và lifecycle |
| Coding Agent | Junie CLI/ACP, Gemini CLI, OpenHands, Cline/Roo Code | dispatch/accept/complete, filesystem scope, stop/recovery, quota |
| Agent protocol | ACP | Agent support, transport, capability và version |
| Tool protocol | MCP | Tools/resources/prompts; không phải chat protocol tổng quát |
| Workflow | Built-in workflow, LangGraph | SDLC state, dependency, checkpoint/resume, rework |
| Organization | Paperclip | Org/Agent profiles, assignment, budget, approval và audit |
| API routing | LiteLLM/OpenRouter hoặc tương đương | Chỉ khi API use case được duyệt; auth/billing/quota riêng |

LangGraph/Paperclip đã được chọn trong MEM-016/017; định hướng Workbench mới yêu cầu đánh giá lại mức cần thiết và phần trùng lặp. Không mặc định cài hoặc xây thêm framework.

## 3.1. Browser automation và web capture

| Candidate | Vai trò | License | Trạng thái |
|---|---|---|---|
| [Ui.Vision RPA](https://github.com/A9T9/RPA) | Browser macro, OCR/image recognition, AI-assisted authoring và MCP bridge | Dual license: AGPLv3 / commercial | Candidate cho PoC; không nhúng/fork trước khi rà soát license |
| [PrprprWarp](https://github.com/StarsailsClover/PrprprWarp) | Capture DOM, response assets, route graph, React hints và offline mirror | MIT | Candidate cho PoC; capture route đã truy cập, không tự crawl route chưa ghé |

Hai công cụ bổ trợ nhau: Ui.Vision điều khiển luồng browser; PrprprWarp thu thập trạng thái và tài nguyên của các trang được truy cập. Chưa có benchmark trên SciSpace, chưa được chọn làm dependency của MultiAiChat. Xem [Browser Automation & Web Capture Research](browser-automation-and-web-capture.md) để biết capability, giới hạn, bảo mật, license và tiêu chí PoC.

## 4. Tầng 4–5: readiness và security

Tầng 4 kiểm kê OS/IDE/SDK/Git/build tools; chuẩn bị Project Viewer, connectors, workspace, runtime, logging và Gateway. Tầng 5 sở hữu SDLC và product execution.

Mọi local action tuân MEM-007: workspace isolation, Gateway-only execution, Restricted GUI, least privilege, allowlist, approval, audit, pause/stop/revoke. Git worktree không phải OS sandbox. Không mở local execution trước khi Gateway/sandbox được kiểm chứng.

## 5. Quy tắc chọn công cụ

**Adopt → Adapt → Build → Own.** Đánh giá theo:
- Capability gap so với Workbench hiện tại.
- Security, permission, workspace isolation và audit.
- Task continuity, cancellation, checkpoint/recovery.
- Windows fit, dependency, setup/maintenance và resource use.
- Provider/model, auth, quota, terms, privacy và cost.
- Evidence, benchmark, lock-in và lifecycle cost.

## 6. Lộ trình PoC

1. Audit fork, license/notices, workflow engine, adapters và branch/commit.
2. GitHub read-only + Project Viewer.
3. Một IDE Agent connector trên synthetic workspace.
4. Task/Context/Artifact/Evidence contracts.
5. SDLC workflow, QA/rework, recovery và approval.
6. Paperclip/LangGraph capability gap analysis.
7. Gateway/security tests và PO-approved pilot.
8. Browser automation/web capture PoC trên website public hoặc tài khoản test, có action allowlist và privacy review.

Không tạo API key, bật billing, cài tool, cấp quyền hoặc chạy production chỉ bởi tài liệu này.

**Nguồn chuẩn:** [Factory State](../operations/factory-state.md) · [Workbench](../architecture/multi-ai-chat-workbench.md) · [Universal Connector Research](ai-coordination/tier-2-universal-ai-connectors.md) · [Tier 3 Builder Research](ai-product-builder/tier-3-cloud-builder-research.md).
