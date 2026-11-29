# Three-stage product handoff

**Version:** 1.0  
**Purpose:** Let the Product Owner work through only three visible actions: define the product with ChatGPT, bootstrap it with Google AI Studio, then continue development through the local Orchestrator.

This protocol supplements `AI_WORKFLOW.md`. Existing QA, Git, security, and review rules remain in force.

## 1. The three actions

### Action 1 — Define the product with ChatGPT Web

The Product Owner discusses the product, requirements, user experience, constraints, and architecture with ChatGPT.

At the end of the design discussion, ChatGPT must produce one **ready-to-paste AI Studio Build Prompt**. That prompt contains the approved Product Brief and explicit instructions for the initial build.

ChatGPT must distinguish:
- **Approved decisions:** explicitly accepted by the Product Owner.
- **Proposals:** ideas that still need approval.
- **Open questions:** unknowns that must not be silently decided by the builder.

The Product Owner only marks a brief as approved when they have explicitly accepted the scope and key decisions.

### Action 2 — Bootstrap and hand off with Google AI Studio

The Product Owner opens Google AI Studio Build, pastes the ready-to-paste prompt, and lets AI Studio create the initial project foundation.

AI Studio must:
1. Read and follow the Product Brief.
2. Create the initial project structure and only the approved foundation.
3. Preserve the approved stack and existing architecture. Do not replace a Java/Electron desktop product with a web-only Node.js app merely because that is the default Build environment.
4. Create the AI Studio handoff report and machine-readable manifest using the templates in this folder.
5. Report only tests and previews that were actually run.
6. Sync/push the project and handoff package to the configured GitHub intake location.
7. Stop after handoff. Do not merge into the canonical `main` branch or deploy a production service.

The handoff package must be stored at:

```text
ai-coordination/handoffs/<HANDOFF_ID>/
  PRODUCT_BRIEF.md
  AI_STUDIO_HANDOFF.md
  manifest.json
```

### Action 3 — Continue through PowerShell Orchestrator

The Product Owner opens the Orchestrator and enters the next development objective.

The Orchestrator must then:
1. Fetch the latest handoff metadata from GitHub.
2. Locate the newest package whose status is `AI_STUDIO_READY`.
3. Record the exact source repository, branch, and commit SHA it inspected.
4. Validate the manifest, required files, architecture deviations, test evidence, and secret-safety checks.
5. Compare the AI Studio output with the canonical product repository.
6. Import accepted changes into an isolated worktree/branch; never overwrite `main` directly.
7. Use the Product Owner's new objective to ask the AI Planner to split work into tasks.
8. Route tasks to available models according to capability, quota, cost, and availability.
9. Record assignments, outputs, test evidence, and unresolved issues in GitHub.
10. Create a Pull Request for review. Do not merge without the Product Owner's approval.

If validation finds a secret, an unexpected architecture replacement, an ambiguous overwrite, missing handoff evidence, or a conflict that cannot be resolved safely, stop and explain the blocker. Do not silently guess.

## 2. Responsibility boundaries

| Participant | Owns | Does not own |
|---|---|---|
| Product Owner | Goals, scope approval, priorities, final merge/deploy decisions | Manual routing of every model |
| ChatGPT Web | Product discovery, architecture discussion, approved brief, AI Studio prompt | Direct access to browser tabs or automatic reading of other chats |
| Google AI Studio Build | Initial scaffold/prototype, implementation report, GitHub handoff | Changing approved architecture without approval; merging to canonical main |
| GitHub | Version history, handoff package, task records, reports, review trail | Automatically forwarding chat history between AI tools |
| PowerShell Orchestrator | Intake validation, task planning, model routing, worktree isolation, status and usage tracking | Product decisions, secret disclosure, unapproved production actions |
| Coding/review models | Bounded implementation, analysis, or review tasks | Changing project scope or merging their own work |

**Important:** ChatGPT Web and Google AI Studio Web are human-operated interfaces. The Orchestrator cannot read their private chat histories. It reads only artifacts committed or synced to GitHub. The API/CLI models connected to the Orchestrator are separate integrations.

## 3. GitHub intake and canonical repository safety

The canonical product repository and its `main` branch remain the source of truth.

Google AI Studio's GitHub sync behavior must be checked in the actual account before use. Do not assume that Build can target an arbitrary branch:
- If the current AI Studio UI allows selecting and confirming a dedicated handoff branch, use `handoff/aistudio/<HANDOFF_ID>`.
- If AI Studio writes only to the repository's default branch, connect it to a separate **private staging/intake repository**, not the canonical product repository's `main`.
- The Orchestrator must be configured with both `canonical_repo` and `ai_studio_intake_repo` when staging is used.

The staging repository is a landing zone, not the canonical source of truth. The Orchestrator imports reviewed changes into a new branch of the canonical repository and opens a PR.

Before any AI Studio sync, verify the destination repository and branch shown in the UI. Never rely on an assumed target.

## 4. Handoff state machine

```text
DRAFT
  -> APPROVED_FOR_BUILD
  -> AI_STUDIO_BUILDING
  -> AI_STUDIO_READY
  -> ORCHESTRATOR_VALIDATING
  -> READY_FOR_ORCHESTRATION
  -> IN_PROGRESS
  -> REVIEW
  -> WAITING_FOR_PRODUCT_OWNER
  -> ACCEPTED
```

Any stage may move to `BLOCKED` when a required decision, dependency, validation, or permission is missing.

Only the Product Owner may approve the Product Brief, scope changes, production deployment, and merge to the canonical `main`. The Orchestrator may update operational states after it has gathered evidence.

## 5. Standard handoff contract

Every handoff uses one immutable ID, for example `SLA-20261129-001`.

Required artifacts:

| File | Producer | Purpose |
|---|---|---|
| `PRODUCT_BRIEF.md` | ChatGPT, approved by Product Owner | Product scope and architecture contract |
| `AI_STUDIO_HANDOFF.md` | Google AI Studio | Human-readable build and verification report |
| `manifest.json` | Google AI Studio, verified by Orchestrator | Machine-readable routing and intake metadata |
| `ORCHESTRATOR_INTAKE.md` | Orchestrator | Intake decision, source SHA, validation, conflicts, and next tasks |

The first three files are created before Orchestrator intake. The fourth is created by the Orchestrator after it has fetched and validated the exact source commit.

Do not edit a completed handoff package in place to rewrite history. For a material change, create a new handoff ID and link it to the previous one.

## 6. AI Studio limitations and verification

Google AI Studio Build is useful for scaffolding and prototyping, but its default web-app environment uses React and a Node.js runtime. If the approved product is Electron + React + Java 21, AI Studio must not replace the Java backend or claim that Java/Maven/Electron were tested unless it actually ran those tools in a suitable environment.

Use these labels:
- `PASS`: command was run and succeeded; include the command and relevant result.
- `FAIL`: command was run and failed; include the error.
- `NOT_RUN`: not executed.
- `PREVIEW_ONLY`: visual preview checked, not a production/runtime test.
- `UNVERIFIED`: no reliable evidence.

## 7. Security and resource rules

- Never commit API keys, `.env` values, Telegram Bot Tokens, API Hashes, user sessions, real backup files, or private user data.
- Use synthetic test data only.
- Do not run real Telegram uploads/downloads unless separately approved by the Product Owner.
- Do not push directly to canonical `main`, force-push, or auto-merge.
- Keep model inference remote by default; do not download or run local models unless the Product Owner explicitly changes this policy.
- Default to one coding agent at a time to reduce local CPU/RAM usage. Parallelize only independent tasks and only when explicitly enabled.
- Record provider/model, task, approximate token/cost usage when available, and fallback reason. Never log API keys.

## 8. What "three actions" means

The Product Owner should not need to manually copy task lists between multiple AI agents, select a model for each coding task, or maintain separate AI memory notes.

The only recurring human workflow is:
1. Discuss and approve the product with ChatGPT.
2. Build the starting foundation in Google AI Studio and sync the handoff.
3. Open the Orchestrator and state the next objective.

The Orchestrator performs the intermediate intake, routing, task tracking, and reporting. It stops for human approval only at the defined safety and product-decision gates.


## 9. Monorepo destination contract

This repository is a Factory monorepo. Every handoff must identify an explicit Project ID.

- AI Studio intake/staging is not the canonical project folder.
- The Orchestrator must validate the source repository, branch, commit SHA, manifest, secrets, architecture and file conflicts before import.
- Accepted product files must be imported under projects/<project-id>/; never place a project's package.json, src/, backend/, apps/, docs/ or other product files at Factory root.
- Shared Factory policy, AI coordination rules and templates stay at root / ai-coordination/.
- If AI Studio cannot target a nested folder safely, use a dedicated private intake repository or isolated branch and let the Orchestrator perform the controlled path mapping.
- The Product Owner reviews the resulting PR. Do not write directly to canonical main.
