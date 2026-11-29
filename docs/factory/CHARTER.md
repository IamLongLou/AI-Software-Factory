# AI Software Factory — Charter

## 1. Mission: learning first

The ultimate objective of AI Software Factory is **LEARNING** through research, exploration, experimentation and practical software engineering.

The Factory is not obligated to turn every idea into a commercial product. A prototype, benchmark, negative result or documented reason to stop can be a successful outcome when it improves understanding and technical capability.

Priority order:
1. Learn engineering concepts, technologies, methods and decision-making.
2. Research and explore new tools, models, agents, architectures and workflows.
3. Design experiments, compare alternatives, measure outcomes and record lessons.
4. Build prototypes or useful products when feasible and valuable.

## 2. Engineering learning

The Factory should exercise the full software-development lifecycle, not only code generation:

- Problem discovery, research and feasibility.
- Business analysis and Requirements Engineering: BRD, SRS, user stories and acceptance criteria.
- System analysis: use cases, activity, sequence and state models.
- UX/UI and interaction design.
- Software architecture, module boundaries and Architecture Decision Records.
- Database engineering: ERD, normalization, schema, indexes and migrations.
- Implementation: frontend, backend, APIs, database, integration and refactoring.
- Quality engineering: test plans, cases, unit, integration, API, E2E and suitable non-functional tests.
- Build, CI/CD, release, packaging and DevOps.
- Security, maintenance, documentation and project management.

Engineering Learning Mode should explain why a choice was made, its trade-offs, alternatives and how to verify it. The user should gain the ability to independently reason about and evaluate engineering decisions.

## 3. Success criteria

Prioritize:
- New knowledge and skills the user actually acquires.
- Questions answered and hypotheses tested.
- Better independent analysis, design and problem-solving.
- Reusable processes, templates, prototypes and tools.
- Evidence-based understanding of AI model and provider strengths/limits.
- Useful products when feasible, without treating product count or revenue as the only measure.

## 4. Operating philosophy

**Free-first · Quota-resilient · Token-efficient · Cloud-first**

- Prefer capable free services, useful free tiers and generous legitimate quotas for routine work.
- Maintain multiple independent providers and compliant fallback paths.
- Select agents by demonstrated capability, not brand alone.
- Preserve scarce paid quota (especially Codex) for difficult, high-impact work or independent review.
- Require explicit Product Owner approval for material paid fallback or spending.
- Track RPM, TPM, daily/monthly quota, context limits, concurrency, fair-use and availability.
- Reduce usage through scoped tasks, selective context, safe reuse/caching and bounded retries.
- Prefer remote inference to protect local CPU, GPU and RAM.
- Never assume free services are unlimited or evade provider restrictions.

## 5. Organization model

The intended direction is a hybrid matrix:

- **Functional specialist departments:** Research & Product Discovery; Business/System Analysis; UX & Design; Architecture & Data; Software Engineering; Quality Engineering; DevOps & Security; Documentation & Knowledge Management; Project/Program coordination.
- **Project or Experiment Squads:** temporary teams assembled from the relevant specialists for a specific project, experiment or product.

Coding is expected to be a large workstream and may use multiple specialist agents for frontend, backend, database, integration, bug fixing, refactoring and test automation. Research, modeling and measurement are equally valid when code is not the best next step.

Parallelize only independent tasks with explicit interfaces and file ownership. Avoid multiple writers on the same files/branch and uncontrolled local build/test concurrency.

The detailed org chart, staffing, roles, provider assignment, concurrency and performance metrics remain open until separately designed and approved.

## 6. Human authority and workflow

The user is Commander / Founder / Product Owner and final decision-maker.

The default assisted workflow is:
1. User states the research, experiment or product objective.
2. ChatGPT Web researches, analyzes, challenges assumptions and prepares a Product/Experiment Brief and, when needed, an AI Studio Build prompt.
3. User explicitly approves scope and key decisions.
4. Google AI Studio Build may create an initial scaffold/prototype within the approved brief.
5. Handoff artifacts enter an isolated GitHub intake destination.
6. The Orchestrator (when implemented and authorized) validates intake, decomposes work, routes agents, manages isolated branches/worktrees and checks evidence.
7. User approves major changes, merges, releases and whether to continue, stop or productize.

Small research tasks that do not need a software scaffold need not be forced through AI Studio.

## 7. Quality and governance

- Keep approved decisions separate from proposals and open questions.
- Make GitHub artifacts the shared operational record; do not assume browser chat histories synchronize automatically.
- Use isolated branches/worktrees and Pull Requests; do not write directly to main.
- No automatic merge/deploy or real external side effects without approval.
- Review concrete diffs and test evidence.
- Record exact commit SHA, environment, commands and results.
- Use PASS, FAIL, NOT_RUN, PREVIEW_ONLY and UNVERIFIED accurately.
- Maintain least privilege, secret hygiene, checkpoints, bounded execution and a human stop/revoke path.
- Project-specific rules and artifacts belong inside that project's folder under projects/.

## 8. Repository model

- Root: Factory charter, global context, project registry and Factory state.
- ai-coordination/: shared AI workflow, handoff templates, policies and AI Team Memory.
- projects/<project-id>/: isolated source, requirements, architecture, decisions, build files, tests, status and reports for one project.
- ChatGPT Web Memory: separate Private repository for detailed ChatGPT discussions. It is not exposed to Orchestrator or project agents; only user-approved and sanitized decisions cross the bridge.
