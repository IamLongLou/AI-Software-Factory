# Orchestrator Intake Receipt

## Metadata

- Handoff ID: `<handoff-id>`
- Product ID: `<product-id>`
- Intake time: `<ISO-8601>`
- Canonical repository: `<owner/repo>`
- Intake repository: `<owner/repo>`
- Source branch: `<branch>`
- Observed source commit SHA: `<full-sha>`
- Canonical base commit SHA: `<full-sha>`
- Intake status: `READY_FOR_ORCHESTRATION | BLOCKED | NEEDS_OWNER_REVIEW`

## 1. Package validation

| Check | Result | Evidence |
|---|---|---|
| Product Brief exists and approved | PASS / FAIL | ... |
| AI Studio report exists | PASS / FAIL | ... |
| Manifest valid | PASS / FAIL | ... |
| Source repository/branch/SHA resolved | PASS / FAIL | ... |
| Architecture deviations reviewed | PASS / FAIL | ... |
| Secret scan | PASS / FAIL / UNVERIFIED | ... |
| File changes and collisions reviewed | PASS / FAIL | ... |
| Test claims backed by evidence | PASS / FAIL | ... |

## 2. Import decision

- Import required: `YES | NO`
- Import branch: `<branch>`
- Worktree: `<path>`
- Files accepted:
  - ...
- Files excluded:
  - ...
- Overwrite/conflict list:
  - ...
- Pull Request: `<url or pending>`

Never auto-overwrite a conflicting canonical file. Stop and request a Product Owner decision when an overwrite is ambiguous.

## 3. AI Planner result

Record the next objective provided by the Product Owner, task breakdown, selected provider/model, reason for selection, and fallback options.

| Task ID | Task | Assigned provider/model | Worktree/branch | Status |
|---|---|---|---|---|
| ... | ... | ... | ... | READY / IN_PROGRESS / BLOCKED |

## 4. Resource and cost controls

- Local model inference used: `NO` by default.
- Concurrent coding agents: `1` by default.
- Provider/model calls: ...
- Token/cost metadata: ...
- Quota or cost limit reached: ...
- Fallback used: ...

## 5. Blockers and Product Owner decisions

List only decisions that truly require the Product Owner. Do not ask for approval for routine, reversible, low-risk planning steps.

## 6. Next checkpoint

State the next verifiable deliverable and the evidence expected before review.
