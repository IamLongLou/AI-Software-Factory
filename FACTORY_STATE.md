# Factory State

**Last updated:** 2026-11-30  
**Scope:** AI Software Factory as a whole. Project details belong in each project's PROJECT_STATE.md.

## Overall status

- Factory identity and learning-first mission established.
- Free-first, quota-resilient, token-efficient and cloud-first principles established.
- Separate ChatGPT Web Memory and AI Team Memory established.
- Three-stage ChatGPT Web → Google AI Studio Build → Orchestrator handoff documented.
- AI Provider Pool / AI Employee Registry / Factory Operations conceptual split agreed.
- Hybrid organization and specialist workforce remain under design.
- PowerShell Orchestrator is not yet implemented.
- Execution Gateway is under design; no Windows enforcement or computer-control implementation is active.

## Approved Execution Gateway boundaries

The user confirmed:
1. Workspace isolation.
2. Gateway-only execution.
3. Restricted GUI.

These are architecture boundaries, not evidence that the Gateway has been implemented. Detailed Windows ACL, restricted-token, process-supervision and UI-automation mechanisms remain open.

## Repository organization

- The Factory monorepo migration is proposed on [Draft PR #4](https://github.com/IamLongLou/AI-Software-Factory/pull/4), branch refactor/factory-monorepo-layout.
- The migration is not merged. main remains unchanged until the Product Owner reviews and merges it.

## Projects

- Telegram Auto Backup – Desktop Edition: initial pilot project, located at projects/telegram-auto-backup/. See its PROJECT_STATE.md.
- Future products and experiments must be created under projects/ and registered in PROJECTS.md.

## Shared AI resources

- Codex CLI profiles 01, 02 and 08 were previously authenticated; profile 08 is Free. Profile 03 authentication failed and should not be retried without explicit request.
- Gehihi 01 direct Gemini API integration was previously tested successfully through the existing local Invoke-Gemini.ps1 module.
- Gemini CLI had repeated fetch failures; do not resume troubleshooting unless requested.
- DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter and Ollama Cloud are research candidates, not all configured integrations.
- Preserve paid Codex quota for difficult/high-impact work. Avoid local LLM inference by default.

## Next Factory design work

1. Continue detailed Windows Workspace enforcement design for Execution Gateway.
2. Define company structure, AI Employee Registry and SDLC/quality process.
3. Design provider routing, quota controls and Orchestrator architecture.
4. Implement only after the user explicitly authorizes the relevant scope.
