# Projects Registry

All products, prototypes and project-specific experiments in AI Software Factory live under projects/. This is the index; each project owns its own source, requirements, architecture, status, tests and reports.

## Project registry

| Project ID | Display name | Path | Role | Current status |
|---|---|---|---|---|
| telegram-auto-backup | Telegram Auto Backup – Desktop Edition | projects/telegram-auto-backup/ | Initial pilot / case study | Technical Spike plan prepared; waiting for Product Owner approval |

## Project folder contract

Every project should contain, as applicable:

- README.md — project purpose, scope and technology summary.
- AI_CONTEXT.md — project-specific constraints and mandatory instructions.
- PROJECT_STATE.md — authoritative current status, blockers, next task and approval gate.
- ai-coordination/ — project task board and project-specific coordination artifacts.
- docs/ — requirements, architecture, database, ADRs, development plans and reports.
- Source code, tests, scripts and build configuration for that project.

Use a stable lowercase kebab-case project ID. Keep shared Factory workflows and templates in root ai-coordination/. Do not copy the entire Factory rulebook into every project; project context should reference global rules and contain only project-specific constraints.

## Adding a future project

1. Create projects/<project-id>/ on a dedicated branch.
2. Add README.md, AI_CONTEXT.md and PROJECT_STATE.md.
3. Create project-specific docs, source and test folders as needed.
4. Register it in this file.
5. Review path boundaries, build commands, secrets and handoff destination before accepting AI Studio or Orchestrator changes.
