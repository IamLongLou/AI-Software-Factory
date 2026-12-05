# DevForge — Ecosystem Direction

**Status:** Future direction / proposal  
**Updated:** 2026-12-05

## Vision

DevForge is an open ecosystem for turning knowledge into practical outcomes. It brings together independent but interoperable workspaces for software creation and scientific research.

**Guiding principle:** Knowledge is a shared asset of humanity.

The ecosystem grows as connected product lines, not as one oversized application. Each subsystem owns its domain, workflow, data model and user experience while sharing carefully defined platform capabilities.

## Product lines

### 1. Software Factory

Purpose: help people investigate, understand, reproduce, build and improve software.

Initial product:
- **MultiAiChat@LongLou** — the existing multi-provider AI workspace and workflow application. It belongs to Software Factory; it is not the whole Factory.
- Website/UI reverse-engineering and cloning workflow: inspect permitted pages and user journeys, document frontend behavior and accessible interfaces, then reproduce and validate the product.
- Future software workflows: requirements, architecture, implementation handoff, testing, comparison and iterative improvement.

The current MultiAIChat source remains in its existing project directory during this documentation-first restructuring. A physical move or consolidation must preserve source, license, notices, build configuration, tests and Git history, and must first identify the canonical copy.

### 2. Open Science

Purpose: make scientific knowledge easier to discover, access, read, organize, cite and reuse.

Planned capabilities, in order:
1. Open-source discovery and source registry.
2. Metadata harvesting and deduplication.
3. Open-access full-text discovery and lawful retrieval.
4. Searchable research library and document reader.
5. Citation and reference management.
6. Research collections, notes and evidence comparison.
7. Optional AI-assisted research, only after the data and evidence foundation is reliable.

Open Science prioritizes sources that are free to access and have clear reuse rights. Free-to-read does not automatically mean permission to redistribute or republish a full text. Every stored item must retain provenance, source URL and applicable license/access status.

## Shared ecosystem capabilities

Subsystems may progressively use shared services where the boundary is justified:

- Identity and user preferences.
- Search and discovery interfaces.
- Document and artifact handling.
- Provenance, citations and evidence references.
- Knowledge indexing and retrieval.
- Workflow/run tracking and notifications.
- Connector framework for APIs, MCP and external repositories.
- Permissions, audit, privacy and data governance.

Shared services are architectural targets, not claims that these capabilities already exist. Avoid premature centralization: each subsystem must remain useful independently.

## Interoperability model

Think of the relationship as independent applications in a productivity ecosystem: a spreadsheet and a document editor have distinct purposes and data models, yet can reference, embed, export and hand off work to each other.

For DevForge:
- Open Science can provide papers, methods, datasets and cited evidence to Software Factory.
- Software Factory can produce code, tools, experiments and reproducible artifacts that link back to research sources.
- Both can reference shared identities, projects, documents, citations and workflow records through stable IDs and explicit contracts.
- Users control sharing, import/export and cross-subsystem actions.
- Do not force both subsystems into one UI, database schema or release cycle.

Example: a researcher discovers a paper in Open Science, saves its DOI and evidence excerpts to a research collection, then creates a Software Factory task linked to that collection. The resulting implementation, tests and findings can be attached back to the research record.

## Evolution timeline

| Phase | Software Factory | Open Science | Ecosystem integration |
|---|---|---|---|
| 0 — Organize | Identify canonical MultiAiChat source and place it under this subsystem without losing history | Define scope, source policy and data model | Establish subsystem map and naming |
| 1 — Foundation | Stabilize existing AI workspace and document software workflows | Register sources; harvest metadata; deduplicate | Stable IDs, provenance and export formats |
| 2 — Useful standalone products | Build and validate software investigation/build workflows | Search, read, download eligible open texts and cite | Link projects, documents and references |
| 3 — Connected workflows | Consume research evidence in software tasks | Receive implementation artifacts and reproducibility reports | Cross-subsystem links and user-approved handoff |
| 4 — Shared intelligence | Optional AI-assisted software analysis | Optional evidence-grounded AI research | Shared retrieval, workflow and governance services |

Phases are a roadmap, not delivery commitments or current implementation status.

## Architecture and governance rules

- Keep each subsystem independently understandable and operable.
- Reuse existing code before introducing new platform services.
- Separate implemented, tested, proposed and unverified capabilities.
- Preserve source provenance, license terms and attribution.
- Do not crawl around authentication, paywalls, rate limits or access controls.
- Do not redistribute content unless its license or permission allows it.
- Keep credentials, cookies, private conversations and user data out of the public repository.
- Use branches and pull requests. The Product Owner alone approves and merges.
- Cross-subsystem integrations require explicit contracts, permissions and failure handling.

## Non-goals

- Do not turn Open Science into a paid-paper bypass service.
- Do not make an LLM a prerequisite for reading or searching the library.
- Do not merge all product lines into one monolithic application.
- Do not claim that a planned subsystem or shared service is implemented.

## Current repository mapping

- Repository-level direction and ecosystem documentation: `docs/`.
- Software Factory's current MultiAIChat source: `projects/software-factory/multi-ai-chat-desktop-v2/` (current maintained candidate; verify before any source migration).
- Earlier imported copy: `projects/Du-an-mau/` (contains differences, including project-specific theme assets; do not delete or overwrite until reconciled).
- Open Science: roadmap and source policy are documented here; implementation has not started.
- Telegram Auto Backup is also placed under `projects/software-factory/telegram-auto-backup/`. The older duplicate MultiAiChat import at `projects/Du-an-mau/` remains pending reconciliation; it is not a separate product.
