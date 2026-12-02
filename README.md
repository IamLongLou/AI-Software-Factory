# AI Software Factory

**Desktop workbench phát triển phần mềm do PO điều hành.** Nền tảng chính: [Multi-AI Chat Desktop](https://github.com/TED-H-com/multi-ai-chat-desktop), mở rộng để điều phối nghiên cứu, Builder, GitHub, IDE Agents và SDLC.

## Định hướng

- Một workbench xuyên suốt **5 tầng**; không tạo năm ứng dụng rời.
- Tái sử dụng Multi-AI Chat Desktop; chỉ xây module/connector còn thiếu.
- AI Web tư vấn và phản biện; Builder tạo prototype; IDE Agents thực thi code.
- GitHub lưu source, decision đã duyệt, task và evidence chuẩn.
- PO kiểm soát scope, dữ liệu, quyền, chi phí, acceptance, merge và release.
- Mọi AI tuân [AI Rulebook](docs/governance/AI_RULEBOOK.md) và [Writing Standard](docs/governance/writing-standard.md).

## Năm tầng

1. **Idea & SRC:** intake, research, NotebookLM và evidence.
2. **AI Advisory Council:** nhiều AI Web phân tích, debate và tổng hợp.
3. **Builder:** Google AI Studio Build hoặc công cụ phù hợp.
4. **Platform Enablement:** Project Viewer, GitHub/IDE connectors, workspace và security.
5. **AI Organization & SDLC:** Agent Workforce, coding, QA, rework và delivery.

[Kiến trúc Workbench](docs/architecture/multi-ai-chat-workbench.md) · [Factory Architecture](docs/architecture/factory-architecture.md) · [Factory State](docs/operations/factory-state.md).

## Repository

| Đường dẫn | Vai trò |
|---|---|
| `docs/governance/` | Rulebook, charter và writing standard |
| `docs/architecture/` | Kiến trúc 5 tầng và Workbench |
| `docs/operations/` | Workflow, state, handoff và memory |
| `docs/research/` | Nghiên cứu/candidate chưa mặc nhiên được duyệt |
| `projects/<id>/` | Source, docs, test và state riêng từng project |

Bắt đầu: [Documentation Index](docs/README.md) → [AI Context](AI_CONTEXT.md) → [Factory State](docs/operations/factory-state.md).

## Git và phê duyệt

Mọi thay đổi vào `main` qua branch/PR và PO approval. Không commit secret, private transcript hoặc dữ liệu người dùng thật. Không auto-merge, release hay deploy.

**Repository:** `IamLongLou/AI-Software-Factory` · **Visibility:** Public.
