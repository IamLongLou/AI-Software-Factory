# AI Team Memory

**Workspace:** AI Team Memory  
**Canonical repository:** `IamLongLou/SaoLuuTelegram` (Private)  
**Audience:** PowerShell Orchestrator and AI agents explicitly assigned to this product repository.

## Purpose

This folder is the operational memory for the AI team. It records approved project context, implementation state, tasks, agent handoffs, engineering decisions, and verifiable results.

It is intentionally separate from the private **ChatGPT Web Memory** repository, which is reserved for the user's long-form discussions with ChatGPT Web.

## Two independent memory spaces

| Memory space | Repository | Stores | Who should access |
|---|---|---|---|
| ChatGPT Web Memory | `IamLongLou/ChatGPT-Web-Memory-SaoLuuTelegram` (to be created as Private) | ChatGPT discussions, ideas, options, reasoning summaries, open questions, and continuity checkpoints | User and ChatGPT Web only |
| AI Team Memory | `IamLongLou/SaoLuuTelegram` (Private) | Approved requirements, canonical architecture, tasks, code/commit references, tests, agent reports, and handoffs | Orchestrator and assigned AI agents |

The ChatGPT Web Memory repository must not be connected to the Orchestrator, coding agents, AI Studio, or general team integrations. The team receives only the approved and sanitized information deliberately copied through the bridge contract.

## Files in this folder

- `SESSION_STATE.md`: current operational state of the AI team and Orchestrator setup.
- `APPROVED_DECISIONS.md`: decisions the Product Owner has explicitly approved for the team to follow.
- `BRIDGE_CONTRACT.md`: rules for transferring only approved decisions and requirements from ChatGPT discussions.
- `SESSION_LOG_TEMPLATE.md`: format for operational AI-team session logs.

Product source status remains in the root `CURRENT_STATUS.md`, `NEXT_TASK.md`, and other project documents. Task execution remains tracked in `../TASK_BOARD.md`.

## Checkpoint policy

1. Save a checkpoint after a meaningful implementation milestone, a verified test result, a change in project state, or an important approved decision.
2. Before ending a work session, write a session summary and update `SESSION_STATE.md`.
3. Record the exact date, task, repository, branch, commit SHA, files changed, commands actually run, actual results, unresolved issues, and next action.
4. Do not claim automatic end-of-chat or background synchronization. Web chat interfaces do not expose a reliable "about to close" event to this repository.
5. Never store raw chat transcripts by default. Save a concise, structured summary that preserves context without duplicating every message.
6. Do not write credentials, API keys, Telegram tokens, API hashes, user sessions, real backup data, private personal data, or secrets to GitHub.

## Recovery procedure for Orchestrator

At startup, the Orchestrator should load, in order:
1. `SESSION_STATE.md`
2. `APPROVED_DECISIONS.md`
3. Root `AI_CONTEXT.md`, `CURRENT_STATUS.md`, and `NEXT_TASK.md`
4. `../TASK_BOARD.md` and the latest relevant handoff/report
5. The exact source branch and commit SHA for the active task

The Orchestrator must treat approved decisions and the current product repository as authoritative. It must not read, clone, or request credentials for the ChatGPT Web Memory repository.

## Human control

The Product Owner remains the final authority. The Orchestrator may perform routine checkpointing and operational updates, but it may not silently change product scope, architecture decisions, production behavior, or merge code into `main`.
