# AI Team Memory — Factory Session State

**Last checkpoint:** 2026-11-30  
**Canonical repository:** IamLongLou/AI-Software-Factory (Private)  
**Repository model:** Factory monorepo  
**Product Owner:** User  
**Implementation status:** PowerShell Orchestrator and Execution Gateway are not implemented.

## 1. Factory model

The Factory exists to learn through research, exploration and experimentation, with prototypes/products created when useful and feasible. Telegram Auto Backup is the first pilot, not the whole Factory.

- User: Commander / Founder / Product Owner and final decision-maker.
- ChatGPT Web: primary advisor and design partner.
- Google AI Studio Build: initial scaffold/prototype builder after approval.
- PowerShell Orchestrator: planned Factory control plane.
- AI Agents: specialized workers subject to scope and permission policies.

## 2. Monorepo layout

- Shared Factory rules and index: root README.md, AI_CONTEXT.md, PROJECTS.md and FACTORY_STATE.md.
- Shared coordination, handoff templates and team memory: ai-coordination/.
- All product/experiment source, status and technical artifacts: projects/<project-id>/.
- First pilot: projects/telegram-auto-backup/.
- ChatGPT Web Memory remains a separate Private repository and is not accessible to Orchestrator/Agents.

The documentation migration is under review in Pull Request #4: https://github.com/IamLongLou/AI-Software-Factory/pull/4 (branch refactor/factory-monorepo-layout). It is not merged into main. Do not treat the new layout as canonical until the Product Owner approves and merges the PR.

## 3. Approved governance

- User is final decision-maker.
- No direct writes to main, automatic merge/deploy or unapproved real Telegram operations.
- Prefer remote inference; do not run local models by default.
- Preserve scarce Codex quota for important work; default to one active coding agent at a time.
- Free-first does not mean unlimited; follow provider limits and terms.
- Separate ChatGPT Web Memory from AI Team Memory; bridge only approved and sanitized content.
- MEM-007: Execution Gateway boundaries selected by user — Workspace isolation, Gateway-only execution and Restricted GUI. Detailed Windows mechanisms remain open; no Gateway is deployed.
- The Factory monorepo project layout is being introduced on the migration branch and is not canonical until merged.

## 4. Existing local tools (last known state; verify before use)

- Windows, PowerShell, Node.js, npm.cmd, Git, Git Bash, GitHub CLI, Codex CLI, Gemini API module, JDK 21 and Maven were previously available.
- Local root recorded previously: D:\AI-Orchestrator.
- Existing Gemini module: D:\AI-Orchestrator\Orchestrator\Invoke-Gemini.ps1.
- Gemini API key is stored locally using DPAPI; never request or expose it.
- Codex profiles 01, 02 and 08 were authenticated; profile 08 is Free. Profile 03 failed authentication; do not retry without explicit request.
- Gehihi 01 direct Gemini API was previously tested. Gemini CLI had recurring fetch failures; do not restart debugging without request.
- Verify machine state rather than assuming these details are still current.

## 5. Provider candidates

DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter and Ollama Cloud are candidates for evaluation, not all active integrations. Verify current API availability, pricing, quota, model capability and terms before activation.

## 6. Current projects

- Telegram Auto Backup – Desktop Edition: see projects/telegram-auto-backup/PROJECT_STATE.md. The Technical Spike plan is prepared but waiting for explicit Product Owner approval; no Windows x64 runtime verification is recorded.
- Future projects must be registered in PROJECTS.md and isolated under projects/<project-id>/.

## 7. Not implemented

- PowerShell Orchestrator.
- AI Provider Pool connection/registry and routing automation.
- AI Employee Registry and workforce operations.
- Execution Gateway, Windows Workspace enforcement, restricted process tokens, process supervisor and restricted GUI adapter.
- Automated synchronization between private ChatGPT Web discussions and this team memory.

## 8. Next steps

1. Review and merge the monorepo layout PR only after checking the complete tree, path mappings and project build instructions.
2. Continue Windows Workspace enforcement design for Execution Gateway.
3. Continue Company Structure, AI Employee Registry and SDLC design.
4. Do not start project Technical Spike or system implementation without explicit approval.
