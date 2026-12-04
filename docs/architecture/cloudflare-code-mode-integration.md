# Cloudflare Code Mode Integration Direction

**Product:** AI Software Factory / MultiAiChat@LongLou  
**Status:** Approved architectural direction; research and POC required; not implemented  
**Decision:** Option B — integrate the Code Mode SDK/runtime behind the existing workflow and tool-connector boundaries.  
**Initial executor candidate:** Cloudflare DynamicWorkerExecutor, replaceable through the executor interface.

## 1. Decision

Adopt Code Mode as an optional code-driven tool orchestration/execution capability. It is **not an MCP replacement** and must not become a separate Factory orchestrator.

The existing MultiAiChat application remains the product workspace and workflow owner. Its current WebViews, provider adapters, UI, session/persistence and workflow behavior are preserved. Code Mode is introduced behind the existing host/backend boundary, where an AI can compose several authorized tool operations in one generated program and receive a compact result.

Keep direct MCP tool invocation for small, focused operations, interactive tools and cases where direct tool semantics are clearer. Use Code Mode when a large tool catalog or multi-step data composition benefits from code execution.

## 2. Target architecture

```text
MultiAiChat UI + existing AI WebView/providers
                 |
        Existing Workflow Engine
                 |
       Agent / Tool Connector boundary
       | MCP | API | typed local-agent adapter |
                 |
        Code Mode SDK / Runtime (optional)
                 |
        Executor interface
          |                 |
 Cloudflare Dynamic      Future approved
 Worker Executor         alternative executor
          |
    injected typed connectors
                 |
       Execution Gateway
  authz / approval / audit / limits /
  pause / cancel / revoke / workspace scope
                 |
      approved remote tool services
```

This is a capability within the existing product architecture, not a new application, workflow engine, orchestration service or IDE.

## 3. Responsibilities and boundaries

- **MultiAiChat / Workflow Engine:** owns user intent, task/run identity, provider interaction, workflow state, user-visible progress and final synthesis.
- **Universal Tool Connector:** exposes narrow, typed capabilities for MCP servers, APIs and approved agent adapters. It normalizes schemas, errors, identity and provenance.
- **Code Mode Runtime:** runs model-generated JavaScript to discover and compose only the injected connector capabilities. It does not own product workflow policy or grant permissions.
- **Executor:** provides an isolated, resource-bounded execution environment. Cloudflare DynamicWorkerExecutor is the first POC candidate, not a permanent vendor dependency.
- **Execution Gateway:** authoritative enforcement point for identity, workspace scope, authorization, per-operation approval, audit, quotas, timeout, cancellation, pause and revocation.
- **Human / Product Owner:** retains final authority over consequential actions and repository acceptance.

Do not expose generic unrestricted `fetch`, shell, filesystem paths, executable names, browser cookies or arbitrary network access to generated code. Generated code receives only explicitly injected, typed functions.

## 4. MCP and connector strategy

MCP remains a supported connector protocol. Code Mode can sit above MCP-backed tools and other typed APIs:

- Retain direct MCP calls for narrow/small tool sets and operations that should remain explicit.
- Add Code Mode for composing multiple read operations, filtering/transforming results and reducing tool-schema/context overhead.
- Support MCP and API connectors through the same typed capability boundary where practical.
- Do not assume Cloudflare's hosted Cloudflare API MCP endpoint is a general-purpose GitHub, IDE or local-machine connector.
- Do not require every connector to be converted into Code Mode.

## 5. Cloud and local execution are separate

Cloudflare Dynamic Workers can execute code in a remote sandbox and call only the connectors explicitly made available to that runtime. This does **not** grant access to the user's Windows filesystem, IntelliJ process, terminal, local Git working tree or browser profile.

Local capabilities require a separately designed and trusted local Agent/Gateway with workspace isolation and explicit permissions. They must not be tunneled through arbitrary Worker network access.

**MEM-007 gate:** no local process execution, shell, filesystem mutation, IDE control or build/test execution until a Gateway implementation demonstrates workspace isolation, gateway-only execution, least privilege, approval, audit, pause/stop/revoke and recovery. No direct execution from React or an untrusted provider WebView.

## 6. Authorization, approval and execution safety

1. Bind every execution to a user, project/workspace, task, run ID, connector identity and policy version.
2. Authorize every connector operation server-side, not only when code is submitted.
3. Classify operations as read-only, reversible write or consequential/destructive write.
4. Read-only operations may run only within the granted scope and resource limits.
5. Writes require an explicit approval decision from the authorized user/PO, bound to the exact operation plan, arguments, target and execution identity. Any material change invalidates approval.
6. Use idempotency keys and replay protection for side effects. Never interpret a retry or resumed execution as fresh approval.
7. Record an auditable event trail with redacted arguments/results; never log secrets, cookies or private transcripts.
8. Enforce allowlists, network egress restrictions, timeouts, CPU/memory/operation budgets, output limits and concurrency limits.
9. Support pause, cancel, revoke and safe cleanup. A cancelled/expired execution must not continue side effects.
10. Keep credentials outside generated code and model context; inject short-lived scoped credentials at the trusted connector boundary.

Cloudflare Code Mode's own approval/execution facilities do not replace the Factory's authorization policy. Gateway enforcement remains authoritative.

## 7. GitHub and PO workflow

Initial POC is **read-only GitHub**: list accessible repositories/branches/PRs, inspect selected files and diffs, and produce a sourced summary.

A later controlled-write phase may create a proposal branch or draft PR only after explicit approval and only through a narrow GitHub connector. Do not automatically commit to protected branches, push to an arbitrary remote, approve or merge a PR, release or deploy. The PO alone reviews and approves/merges.

All operations must preserve repository/branch identity and provide a preview of files and side effects before approval.

## 8. POC plan

### P0 — compatibility and threat-model check
- Verify current Cloudflare Code Mode SDK, executor interfaces, supported connector adapters, approval semantics, runtime limits, experimental status, account requirements and pricing.
- Build a threat model for generated code, connector abuse, SSRF, secret exposure, replay and resource exhaustion.
- Do not assume a free tier covers Dynamic Workers or production usage.

### P1 — isolated read-only GitHub proof
- Use synthetic/public-safe data and a narrowly scoped GitHub read-only connector.
- Demonstrate tool discovery, multi-call composition, filtering, bounded output and provenance.
- Test malformed code, infinite loops/timeouts, connector errors, retries, cancellation, output limits and denied operations.
- Compare with direct MCP for correctness, latency, token/context use and operating cost.

### P2 — approval-bound writes in a sandbox branch
- Add one narrow, reversible write capability, initially limited to creating/updating files on a designated sandbox branch or creating a draft PR.
- Require Gateway approval bound to the exact plan and target.
- Verify idempotency, audit, revocation, no protected-branch writes and PO-only merge.

### P3 — local Agent/Gateway research
- Separately design local runtime integration for Windows, IntelliJ and CLI.
- Do not enable until MEM-007 acceptance criteria are independently met.

## 9. Acceptance criteria

- Code Mode is optional and can be disabled; direct MCP remains functional.
- No change to existing provider WebView permissions or provider login/session storage.
- Generated code can call only injected typed connectors; arbitrary outbound network and local process/filesystem access are unavailable.
- Gateway enforces authorization on every operation and approval for side effects.
- Execution is bound to user/workspace/task/run and has bounded time, resources and output.
- Pause/cancel/revoke, audit, redaction, idempotency and recovery tests pass.
- GitHub POC is read-only before any write path is enabled.
- PO-only review/approval/merge remains intact.
- Cost, plan limits, experimental API risks and fallback behavior are documented.
- All claims of implementation or test success are backed by actual runs; this document alone is not implementation evidence.

## 10. Risks and fallback

- **Experimental API / breaking changes:** pin versions, isolate Cloudflare-specific code behind the executor interface and maintain a direct-MCP fallback.
- **Cost uncertainty:** measure actual execution, request, CPU and storage usage; do not promise zero cost.
- **Over-privileged connectors:** expose narrow capabilities and enforce per-operation authorization in the Gateway.
- **Cloud/local confusion:** explicitly label execution location and never imply a cloud Worker can access local Windows resources.
- **False confidence in sandboxing:** independently test isolation and connector boundaries; sandboxing does not replace application authorization.

## 11. References

- [Cloudflare Code Mode documentation](https://developers.cloudflare.com/agents/guides/codemode/)
- [Build a Code Mode MCP server](https://developers.cloudflare.com/agents/guides/codemode/mcp-server/)
- [Cloudflare Agents SDK](https://github.com/cloudflare/agents)
- [Code Mode SDK](https://github.com/cloudflare/codemode)

References are starting points for implementation research. Re-check current API maturity, pricing, limits and security guidance during P0.
