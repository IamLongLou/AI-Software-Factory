# Monorepo Migration Map

**Branch:** refactor/factory-monorepo-layout  
**Purpose:** document the documentation and project-boundary consolidation. This map is retained so users and Agents can find moved files and review the migration.

## Root-level factory files

| Previous path | New path | Action |
|---|---|---|
| README.md | README.md | Rewritten as Factory overview and navigation |
| AI_CONTEXT.md | AI_CONTEXT.md | Rewritten as global Factory rules |
| — | PROJECTS.md | New project registry |
| — | FACTORY_STATE.md | New Factory-level status |
| — | projects/README.md | New rules for project folders |

## Telegram project

| Previous path | New path |
|---|---|
| AI_CONTEXT.md | projects/telegram-auto-backup/AI_CONTEXT.md |
| PROJECT_OVERVIEW.md | projects/telegram-auto-backup/README.md |
| CURRENT_STATUS.md + NEXT_TASK.md | projects/telegram-auto-backup/PROJECT_STATE.md |
| ARCHITECTURE.md | projects/telegram-auto-backup/ARCHITECTURE.md |
| ROADMAP.md | projects/telegram-auto-backup/docs/development/ROADMAP.md |
| TECHNICAL_DECISIONS.md | projects/telegram-auto-backup/docs/decisions/README.md |
| QA_CORRECTIONS.md | projects/telegram-auto-backup/docs/reports/QA_CORRECTIONS.md |
| TEST_REPORT.md | projects/telegram-auto-backup/docs/reports/TEST_REPORT.md |
| ai-coordination/TASK_BOARD.md | projects/telegram-auto-backup/ai-coordination/TASK_BOARD.md |
| ai-coordination/HANDOFF.md | projects/telegram-auto-backup/docs/reports/archive/INITIAL_HANDOFF_2026-11-29.md |
| apps/, backend/, docs/, scripts/, tests/ | projects/telegram-auto-backup/<same path> |
| src/, package.json, vite.config.ts, index.html, metadata.json, tsconfig.json, .env.example | projects/telegram-auto-backup/<same path> |

Project-specific files are intentionally grouped under one folder. The Google AI Studio scaffold is retained with Telegram, not treated as a Factory-level runtime.

## Shared Factory resources retained at root

- ai-coordination/AI_WORKFLOW.md and ai-coordination/README.md
- ai-coordination/handoff/ and its templates
- ai-coordination/memory/ including approved decisions and bridge records
- ai-coordination/CHANGELOG.md
- ai-coordination/reports/AGENT_REVIEW_TEMPLATE.md (consolidates the empty provider-specific report templates)

## Safety and compatibility notes

- The project source, dependency manifests, Maven configuration, architecture documents, ADRs, diagrams, database design and test documentation are relocated without changing their technical contents, except where path references must be updated.
- The previous initial handoff report is preserved as historical material; its stale PR/status statements are not current instructions.
- Google AI Studio Build is not assumed to support writing directly into a nested monorepo project directory. Use an isolated intake destination and have Orchestrator import the validated handoff into projects/<project-id>/ on a dedicated branch/PR.
- Root package/build files are not retained as an independent application. Telegram's AI Studio scaffold and package manifest are moved with that project.
- This branch is a review candidate. main remains unchanged until the Product Owner reviews and merges a PR.
