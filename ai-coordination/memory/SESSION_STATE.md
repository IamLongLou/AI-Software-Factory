# AI Team Memory — Current Session State

**Last checkpoint:** 2026-11-30  
**Workspace:** AI Team Memory  
**Product repository:** `IamLongLou/SaoLuuTelegram` (Private)  
**Product Owner:** User  
**Status:** Memory architecture approved; implementation of the PowerShell Orchestrator has not started.

## 1. Overall operating model

The Product Owner wants a three-stage workflow:

1. **ChatGPT Web:** primary advisor for product discovery, analysis, architecture, design, technical options, and decisions. At the end of the design phase, provide a complete Product Brief and a ready-to-paste Google AI Studio Build prompt.
2. **Google AI Studio Build:** independent research and critique where useful, then create the initial project foundation/prototype from the approved brief and hand off code + report + manifest through an isolated GitHub intake destination.
3. **PowerShell Orchestrator:** the user opens one local control surface and gives the next objective. Orchestrator validates the handoff, reads project context, plans tasks, routes models, manages coding agents, records results, runs/checks tests, and reports back through GitHub.

GitHub is the canonical shared workspace for the AI team. ChatGPT Web and Google AI Studio browser conversations are not automatically readable by Orchestrator; only artifacts deliberately saved to GitHub are shared.

## 2. Two separate memory systems — approved

### ChatGPT Web Memory
- Intended repository: `IamLongLou/ChatGPT-Web-Memory-SaoLuuTelegram`.
- Must be created as a separate **Private** repository.
- Stores long-form ChatGPT Web discussion continuity: topic summaries, ideas, reasoning summaries, alternatives, context, open questions, and session checkpoints.
- Accessible only to the user and ChatGPT Web integration.
- Not connected to Orchestrator, Google AI Studio, coding agents, or general team integrations.
- The repository has not yet been created because the available GitHub connector does not expose a repository-creation action. User must create it using the authenticated GitHub CLI on their Windows PC and then verify/integrate access.

### AI Team Memory
- Lives in this repository: `IamLongLou/SaoLuuTelegram` (Private).
- Stores only approved/sanitized product context, canonical decisions, code/commit references, task status, test evidence, AI handoffs, and operational logs.
- Orchestrator and assigned project agents may read the relevant files according to task permissions.
- This folder is the initial implementation of the team memory policy.

## 3. Approved architecture and operating decisions

- The user is the Product Owner and final decision-maker.
- ChatGPT Web is the primary human-facing advisor, not the automatic task executor.
- Google AI Studio Build creates the initial project foundation after approval; it must not silently replace the approved product architecture or write directly to canonical `main`.
- PowerShell Orchestrator is the central control plane.
- AI Planner proposes structured task breakdowns; Model Router selects provider/model based on capability, cost, quota, latency/availability, and policy.
- Coding agent performs scoped code changes; independent QA reviews the diff and test evidence.
- Codex usage should be conserved for difficult architecture, high-impact fixes, and independent review rather than routine coding.
- Remote inference is preferred. Do not run local model inference by default; protect the user's CPU, GPU, and RAM.
- Default to one active coding agent at a time.
- GitHub is the shared operational memory, but it does not synchronize private chat histories automatically.
- No direct writes to canonical `main`, no automatic merge/deploy, and no real Telegram operations without explicit authorization.
- Never store credentials, Telegram tokens/API hashes/sessions, real backup files, personal data, or secrets in GitHub.

## 4. Current GitHub state

- Canonical repository: `IamLongLou/SaoLuuTelegram`.
- Default branch: `main`.
- PR #2, "three-stage ChatGPT → AI Studio → Orchestrator handoff", was merged.
- Merge commit: `68a50e154b9d749a8043bdbcb70ad792cf717565`.
- The user ran `git pull origin main` successfully on the local machine.
- The user ran `git status --short --branch`; output was `## main...origin/main`, confirming a clean, synchronized local working tree at that point.
- The two-memory policy and initial AI Team Memory files are maintained under `ai-coordination/memory/`; their canonical status follows the merge state of the associated documentation PR.

## 5. Current Orchestrator machine setup

Known local root: `D:\AI-Orchestrator`.

Known folders:
- `D:\AI-Orchestrator\SaoLuuTelegram`
- `D:\AI-Orchestrator\Orchestrator`
- `D:\AI-Orchestrator\Worktrees`
- `D:\AI-Orchestrator\Logs`
- `D:\AI-Orchestrator\Runs`
- `D:\AI-Orchestrator\Secrets`

Known file:
- `D:\AI-Orchestrator\Orchestrator\Invoke-Gemini.ps1` exists and was successfully dot-sourced and tested.

The user checked `D:\AI-Orchestrator\Orchestrator`; at that moment it contained only `Invoke-Gemini.ps1`.

The proposed `profiles.psd1` was not created. A PowerShell command to create it was suggested but the user stopped implementation to continue architecture discussion. Do not assume that file exists.

## 6. AI accounts and integrations currently configured

- Codex profile 01: `C:\Users\Lenovo\CodexProfiles\ChatGPT-01`; logged in.
- Codex profile 02: `C:\Users\Lenovo\CodexProfiles\ChatGPT-02`; logged in.
- Codex profile 08: `C:\Users\Lenovo\CodexProfiles\ChatGPT-08`; logged in, Free plan; do not describe it as Edu.
- Codex profile 03 authentication failed; leave it unused and do not keep retrying.
- Gemini API profile "Gehihi 01": API call through `Invoke-Gemini` succeeded with model response `gemini-3.6-flash`, returning `OK`.
- Gemini API key is stored locally in DPAPI-protected file `D:\AI-Orchestrator\Secrets\gemini-api-key.dpapi`. Never request or expose its contents.
- Gemini CLI had persistent fetch errors; direct Gemini API works. Prefer the existing direct API module and do not spend further time debugging Gemini CLI unless the user explicitly asks.
- Z.ai, Alibaba Qwen, Groq, Cerebras, Mistral, OpenRouter, Cloudflare Workers AI, Cohere, and Ollama Cloud are candidates for later integration, not yet configured/activated.
- LM Studio and local Ollama inference are not priorities because the user wants to avoid local CPU/GPU/RAM load.

## 7. Work completed for the memory architecture

The separate-memory design has been approved by the Product Owner:
- ChatGPT Web Memory and AI Team Memory must be separate repositories/workspaces.
- ChatGPT Web Memory stores discussion continuity and reasoning context for ChatGPT Web only.
- AI Team Memory stores sanitized, approved operational context for the entire AI team.
- Only approved decisions and implementation-ready requirements cross from ChatGPT Web Memory into AI Team Memory.
- Use milestone-based checkpoints rather than raw full chat transcripts by default.
- Save at meaningful milestones and before ending a session when the user explicitly asks; automatic background/end-tab detection is not available.

Files being added to this repository:
- `ai-coordination/memory/README.md`
- `ai-coordination/memory/SESSION_STATE.md`
- `ai-coordination/memory/APPROVED_DECISIONS.md`
- `ai-coordination/memory/BRIDGE_CONTRACT.md`
- `ai-coordination/memory/SESSION_LOG_TEMPLATE.md`

## 8. Not yet implemented

- Create the separate Private repository `ChatGPT-Web-Memory-SaoLuuTelegram`.
- Confirm ChatGPT GitHub integration access to that new private repository; grant only the required repository-specific access if needed.
- Implement ChatGPT memory templates and checkpoint workflow in that repository.
- Build the PowerShell Orchestrator launcher and menu.
- Implement provider/profile configuration.
- Implement intake validation for Google AI Studio handoff package.
- Implement AI Planner, Model Router, Agent Manager, Context Manager, Quality Control, and Usage Manager.
- Integrate OpenCode and selected remote coding providers.
- Implement automatic operational checkpointing from local Orchestrator events.

## 9. Next actions

1. Create the private ChatGPT Web Memory repository using authenticated GitHub CLI on the user's Windows PC.
2. Verify whether the ChatGPT GitHub connector can access that new private repo; if not, the user must grant the app access to only that repository.
3. Create the ChatGPT memory structure and initial checkpoint.
4. Review and merge the AI Team Memory documentation branch.
5. Continue design discussion before writing Orchestrator scripts; the user explicitly asked to agree on architecture before implementation.
