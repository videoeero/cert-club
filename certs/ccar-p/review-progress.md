# Claude Certified Architect – Professional review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Scaffolded on 2026-09-12 from the Claude Certified Architect – Professional
Exam Guide v1.0 (Effective July 2026, Exam code: CCAR-P). Blueprint updated on
2026-12-09 to Exam Guide v1.1 (Effective December 7, 2026).

## Bank status: `draft`

`manifest.status` was demoted from `stable` to `draft` on 2026-12-09 during
the v1.1 blueprint transition (see `plans/claude-guides-v1.1-update.md`, D3).
Holds 126 `reviewed` questions (0 `draft`). Under the v1.1 blueprint (70 items:
60 scored, 10 unscored; 2× target = 140), the bank requires re-homing,
rewrites, and new-objective coverage across all 7 domains before returning to
`stable` via `audit-coverage`. Coverage status `stable` is not a measured claim
of live-exam difficulty equivalence.

## Recon verdict: `GO-WITH-CONSTRAINTS`

Approved: public guide without login, exact integer weights summing to 100,
citable vendor docs across all domains, standard single/multi-select formats.

**Named constraints:**

1. **Thin official samples**: Section 8 provides only 3 samples; depth also
   calibrates against third-party material under the calibration firewall.
2. **Domain 6 anchoring**: Must cite Anthropic architectural/enterprise guidance
   ("Building effective agents", deployment patterns, Enterprise/ZDR), never
   unanchored generic consulting trivia.

## Blueprint and weights

Guide v1.1 (Effective Dec 7, 2026) Section 5 weights; exam specs: 70 items (60
scored, 10 unscored), 120 minutes, scaled pass 720 on 100–1,000, scenario
single-select and multi-select.

| Domain                                             | Slug                                                 |   Weight | 2× (140) | Bank | Delta |
| -------------------------------------------------- | ---------------------------------------------------- | -------: | -------: | ---: | ----: |
| Solution Design and Architecture                   | `solution-design-and-architecture`                   |      18% |       25 |   25 |     0 |
| Claude Models, Prompting, and Context Engineering  | `claude-models-prompting-and-context-engineering`    |      13% |       18 |   23 |    +5 |
| Integration                                        | `integration`                                        |      21% |       29 |   29 |     0 |
| Evaluation, Testing, and Optimization              | `evaluation-testing-and-optimization`                |      17% |       24 |   26 |    +2 |
| Governance, Safety, and Risk Management            | `governance-safety-and-risk-management`              |      16% |       23 |   23 |     0 |
| Stakeholder Communication and Lifecycle Management | `stakeholder-communication-and-lifecycle-management` |       7% |       10 |   10 |     0 |
| Developer Productivity and Operational Enablement  | `developer-productivity-and-operational-enablement`  |       8% |       11 |   11 |     0 |
| **Total**                                          |                                                      | **100%** |  **140** | **147** |  **+7** |

## Composition and coverage audit

Measured after the 2026-11-30 readability pass (126 questions):

- **Distribution**: 21 / 16 / 24 / 20 / 18 / 18 / 9 (0 delta vs 2× target).
- **Formats & difficulty**: 110 single-select (55 medium, 55 hard), 16
  select-TWO (4 medium, 12 hard). 126/126 `reviewed`.
- **Sourcing**: 59 distinct pages across 5 hosts (`platform.claude.com`,
  `code.claude.com`, `anthropic.com/research`, `modelcontextprotocol.io`, S3 CDN
  blueprint).
- **Bias guards (all PASS)**: Positions 30 A / 30 B / 26 C / 24 D (max 27.3%);
  length delta mean -1.50 chars (median -2.33); longest-is-key 26/110 (23.6%);
  "always longest" 25.0%, "eliminate absolutes" 25.6% (uniquely solves 0/110);
  100% distractor notes.

### Known coverage limits and deliberate boundaries

- **Deprecated MCP surface**: Revision `2026-07-28` (SEP-2577) deprecated
  Roots, Sampling, Logging, and DCR; HTTP+SSE was deprecated in `2025-03-26`.
  Bank tests stdio, Streamable HTTP, and active primitives; `integration-011`
  (Roots) and `-023` (Sampling) remain valid until 2027-07-28 and explicitly note
  deprecation and migration paths.
- **Domain perimeters and deliberate exclusions**:
  - _D1 (Solution Design)_: Anthropic canonical workflows, coordinator/subagent
    isolation, ACI tool consolidation. Excludes third-party frameworks
    (LangGraph/AutoGen/CrewAI), WebRTC voice, OS coordinate GUI loops.
  - _D2 (Models & Context)_: Prompt caching prefix/breakpoints, extended thinking
    budgets, XML framing, structured tool outputs, long-context ordering.
    Excludes vision tile formulas, custom distillation, self-service fine-tuning.
  - _D3 (Integration)_: MCP primitives/transports, Messages API tool execution,
    Contextual Retrieval, context editing, programmatic tool calling. Excludes
    WebSocket MCP and cloud IAM wrapper policies (Bedrock/Vertex IAM).
  - _D4 (Eval & Optimization)_: Multi-grader suites, `pass^k` gates, CI
    regression vs capability suites, transcript vs outcome grading, staged evals,
    isolated judges. Excludes power formulas, third-party eval frameworks
    (Ragas/TruLens/DeepEval), DSPy search.
  - _D5 (Governance & Safety)_: ZDR, indirect injection defense, Enterprise
    Inference Hooks, Agent SDK permissions/callbacks, `inference_geo`, CMEK
    revocation (1-hr cache TTL), Compliance API scopes, GDPR Art. 17, SCIM
    immutability. Excludes HIPAA BAA text, FedRAMP High packages, Splunk SPL.
  - _D6 (Stakeholder & Lifecycle)_: Simplicity in discovery, TTFT SLAs,
    cost-per-task, HTTP 429 vs 529 + jittered backoff, `CLAUDE.md` onboarding,
    Workspaces, feedback eval flywheels. Excludes NPV/IRR, ADKAR/Kotter.
  - _D7 (Developer Productivity)_: `CLAUDE.md`, `.claude/{rules,skills,agents}/`,
    `PreToolUse` hooks, MDM managed settings, worktrees, `/compact` recovery,
    stdio JSON-RPC framing. Excludes IDE shortcuts and CI/CD YAML syntax.

## Source classification

| Candidate Source                                                                | Gate | Authority | Disposition       | Notes                                                                                                    |
| ------------------------------------------------------------------------------- | ---- | --------- | ----------------- | -------------------------------------------------------------------------------------------------------- |
| Official Exam Guide PDF (`cc.sj-cdn.net`)                                       | Pass | Pass      | **Citable**       | Canonical v1.1 Dec 7 blueprint on Anthropic's Skilljar CDN (`everpath` v1.0 copy is superseded).         |
| Claude Platform docs (`platform.claude.com/docs/en/...`)                        | Pass | Pass      | **Citable**       | Messages API, tool use, caching, batches, retention (`.md`).                                             |
| Claude Code docs (`code.claude.com/docs/en/...`)                                | Pass | Pass      | **Citable**       | CLI, memory hierarchy, hooks, subagents, tools (`.md`).                                                  |
| Anthropic Research & Posts (`anthropic.com/research/...`)                       | Pass | Pass      | **Citable**       | Authoritative engineering publications on agents and architecture.                                       |
| Model Context Protocol Specification (`modelcontextprotocol.io`)                | Pass | Pass      | **Citable**       | Official MCP specification.                                                                              |
| Anthropic Partner Academy courses (`anthropic-partners.skilljar.com`)           | Fail | Pass      | **Excluded**      | Gated behind login (test is registration, not price).                                                    |
| Course landing pages / marketing syllabi                                        | Pass | Pass      | **Readable only** | Curriculum scope only; never cite for technical facts.                                                   |
| Legacy documentation (`docs.anthropic.com`)                                     | Pass | Fail      | **Excluded**      | Legacy redirects no longer establishing specific claims.                                                 |
| Third-party dumps, GitHub mirrors, unofficial guides                            | Pass | Fail      | **Excluded**      | Unofficial copies fail authority test.                                                                   |

## Official sample question inventory

Guide v1.1 (Effective Dec 7, 2026) Section 8 provides 3 illustrative 4-option
single-select samples (parameters only, per the calibration firewall):

- **v1.1 sample parameters**: mean stem length **84 words**, mean option length
  **24 words** (up from v1.0's 33-word stems and 10-word options).
- **Shape**: multi-constraint scenario with steps or traces given; options name
  the binding constraint and the trade-off accepted.
- **Format**: all 3 v1.1 samples are 4-option single-select; the format line
  still allows multiple-response items, so the bank retains its multi-select
  share.

## Calibration

- **Anchor 2 depth & firewall**: Discriminates on failure modes, orchestration
  boundaries, hooks, persistence, and tradeoffs. Matthew Purcell's 63-question
  CCAR-P v2 practice exam (free to read, CC BY-NC 4.0, uncited, never citable)
  was read solely under the calibration firewall for depth/shape/readability
  comparison; no content or distractors derive from it.
- **Purcell v2 parameters (assessment only)**: ~30 4-option single-select, 13
  choose-two-of-five, ~20 matching (unsupported by our schema). On single/multi
  items: stem median ~37 words (max ~78), option median ~13 words, total ~100
  words, ~1% options >25 words.
- **Standing readability rule**: Aligned with `ccdv-p` (`CONTRIBUTING.md`,
  "Harder must not mean wordier"): target 40–50 word stems and 12–18 word
  options while keeping tested facts, keys, and option closeness unchanged; hold
  each length rank at roughly 25% of single-select items (do not push keys away
  from longest); run readability passes with no calibration set in context.
- **Scenario shape & headroom**: Stems set a goal and explicit constraints ("X
  while maintaining Y"); distractors are authentic approaches violating a
  constraint. 67 hard items (53.2%) give headroom without unsourced trivia.

## Architectural and sourcing adjudications

- **Deadlines vs guarantees**: `sda-008` picks capacity-tested standard path for
  an 8h deadline (Batch API gives no 8h SLA). `sda-019`/`-020` and `stake-004`
  separate TTFT from full completion; `stake-010` separates 24h batch
  expiration from result commitments. Batch limit: 100,000 requests or 256 MB.
- **Completion vs quality**: `eval-001` separates answer quality from missing
  completion evidence; `sda-013` retains minority vulnerability candidates while
  corroborating blockers.
- **Caching & context**: `integration-024` puts static breakpoint after system
  policy (tools precede system, so tool marker skips system). `integration-021`
  checks cache readiness before sibling reuse; `-022` grounds full-context vs
  RAG in scenario metrics; `eval-019` tests TTL selection, not universal read
  ratios.
- **Structured outputs & thinking**: `prompting-008` pairs thinking with schema
  enforcement (thinking alone does not guarantee schema); `prompting-010` and
  `eval-011` treat token counts as estimates with headroom; `prompting-015`
  tests native source pointers (not crypto integrity); `-016` pairs on-demand
  Skills with ambient `CLAUDE.md`; enum/const capitalization exceptions apply to
  `prompting-007`, `-008`, `-013`.
- **Tool & execution boundaries**: `integration-006` controls concurrency, not
  ordering; `-015` client tools do not run inside remote containers; Messages
  `is_error` and MCP `isError` are distinct; `-002` tests SDK tool removal.
- **Governance & compliance**: `gov-001` separates ZDR from HIPAA readiness;
  `-003` is Enterprise inline hooks (not Platform API); `-005` requires operator
  callback under trusted ask rules; `-007` CMEK is prospective with 1h revocation
  cache TTL; `-010` telemetry vs content export; `-011` detach chats before
  retiring projects; `-018` directory/audit vs content scopes.
- **Spend & rate limits**: `gov-013` Enterprise member vs Platform workspace
  caps; `stake-012` spend-cap 429 (no `retry-after`) vs transient 429;
  `stake-017` monthly vs throughput limits under org ceiling.
- **Developer tooling**: `developer-001` dynamic approval check; `-002` bare
  mode; `-003` managed settings precedence; `-004`/`-006` conversation context vs
  filesystem isolation; `-007` reversible safe mode; `-009` stdout JSON-RPC
  framing corruption.
- **MCP wire methods**: stdio + Streamable HTTP (`integration-010`), origin /
  DNS-rebinding (`-004`), `subscriptions/listen` +
  `notifications.resourceSubscriptions` (`-019`), advisory Roots (`-011`).

## Maintenance audits

- **2026-09-13 — Figure-bearing baseline**: Audited 29 items; 24 intact, 5
  defects rewritten (`eval-019`, `stake-003`, `integration-021`, `-022`,
  `stake-011`; 17.2% defect rate); defined numeric Classes 1–4.
- **2026-09-25 — Renovation & cold evaluation**: Renovated bank for trade-off
  depth (102 rewrites, 13 repairs, 3 replaces, 8 keeps; `architecture-008` key
  `d`→`a`). Independent cold eval of all 126 items confirmed 113 intact + 13
  fixed-and-confirmed (0 miskeys); all 126 `reviewed`. (Supersedes the
  `2026-09-17` 0%-drift / 0%-defect bump pass across 60 live URLs.)
- **2026-11-21 — Canonical URL drift audit**: 0% blueprint drift (guide v1.0
  verified); re-cited 38 `/engineering/*` items to canonical
  `https://www.anthropic.com/research/*` after 308 redirects; 88 bumps, 0
  rewrites/retires, 100% HTTP 200.
- **2026-11-30 — Readability pass**: Rewrote 124/126 items with no calibration
  set in context (stem median 58→46 words, max 88→55; option median 22→16, max
  30→22) and rebalanced key-longest share to 23.6%. Ids, keys, sources,
  difficulty, and `reviewed` status unchanged.
- **2026-12-09 — Blueprint revision v1.1 (Dec 7 2026)**: Phase 1 of
  `plans/claude-guides-v1.1-update.md`. Updated `manifest.json` to canonical
  `cc.sj-cdn.net` v1.1 Dec 7 PDF, `examQuestionCount: 70` (60 scored, 10
  unscored), domain names (`&` → `and`), and revised weights
  (`18 / 13 / 21 / 17 / 16 / 7 / 8`). Demoted `manifest.status` and `README.md`
  to `draft` during the transition (D3). Individual question doc pages were not
  re-read in Phase 1; re-homing, rewrites, expansion, and hardening follow in
  Phases 2–6.
- **2026-12-09 — Phase 2 re-home, retag, retire**: Re-read all 126 items
  against `plans/claude-guides-v1.1-update/ccar-p-mapping.csv`. Dispositions:
  7 retired (dropped topics: `developer-...-007` startup debugging,
  `developer-...-009` MCP stdio debugging, `gov-...-013` billing override,
  `gov-...-017` SCIM admin, `integration-006` parallel-tool-use flag,
  `integration-012` message assembly, `integration-016` eager input streaming),
  31 moved across domains (renamed per D4a), 88 kept in place; all 119
  remaining items tagged with v1.1 `subdomain` slugs (8 queued for Phase 4
  rewrite).

| Old ID | New ID | v1.1 `subdomain` |
| --- | --- | --- |
| `ccar-p-developer-productivity-and-operational-enablement-005` | `ccar-p-claude-models-prompting-and-context-engineering-017` | `reasoning-effort-and-context-lifecycle` |
| `ccar-p-evaluation-testing-and-optimization-009` | `ccar-p-integration-025` | `instrumentation-and-monitoring-gaps` |
| `ccar-p-evaluation-testing-and-optimization-011` | `ccar-p-claude-models-prompting-and-context-engineering-018` | `context-composition-and-token-economics` |
| `ccar-p-evaluation-testing-and-optimization-012` | `ccar-p-governance-safety-and-risk-management-019` | `prompt-injection-surface-and-controls` |
| `ccar-p-governance-safety-and-risk-management-004` | `ccar-p-claude-models-prompting-and-context-engineering-019` | `prompting-technique-selection` |
| `ccar-p-governance-safety-and-risk-management-012` | `ccar-p-integration-026` | `authentication-and-authorization-posture` |
| `ccar-p-governance-safety-and-risk-management-014` | `ccar-p-developer-productivity-and-operational-enablement-010` | `agent-sdk-and-claude-code-configuration` |
| `ccar-p-governance-safety-and-risk-management-015` | `ccar-p-integration-027` | `instrumentation-and-monitoring-gaps` |
| `ccar-p-governance-safety-and-risk-management-018` | `ccar-p-integration-028` | `authentication-and-authorization-posture` |
| `ccar-p-integration-005` | `ccar-p-claude-models-prompting-and-context-engineering-020` | `prompting-technique-selection` |
| `ccar-p-integration-014` | `ccar-p-claude-models-prompting-and-context-engineering-021` | `reasoning-effort-and-context-lifecycle` |
| `ccar-p-integration-017` | `ccar-p-solution-design-and-architecture-022` | `deployment-surface-and-agent-runtime` |
| `ccar-p-solution-design-and-architecture-010` | `ccar-p-evaluation-testing-and-optimization-021` | `root-cause-isolation` |
| `ccar-p-solution-design-and-architecture-011` | `ccar-p-governance-safety-and-risk-management-020` | `human-in-the-loop-checkpoints` |
| `ccar-p-solution-design-and-architecture-018` | `ccar-p-integration-029` | `relieving-binding-performance-constraint` |
| `ccar-p-solution-design-and-architecture-019` | `ccar-p-evaluation-testing-and-optimization-022` | `cost-and-latency-optimization` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-001` | `ccar-p-solution-design-and-architecture-023` | `pattern-selection` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-002` | `ccar-p-evaluation-testing-and-optimization-023` | `deriving-evaluations-from-business-processes` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-003` | `ccar-p-solution-design-and-architecture-024` | `value-based-architectural-decisions` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-005` | `ccar-p-solution-design-and-architecture-025` | `orchestrator-subagent-decomposition` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-007` | `ccar-p-governance-safety-and-risk-management-021` | `architectural-controls-for-compliance` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-008` | `ccar-p-developer-productivity-and-operational-enablement-011` | `agent-sdk-and-claude-code-configuration` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-009` | `ccar-p-integration-030` | `authentication-and-authorization-posture` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-011` | `ccar-p-claude-models-prompting-and-context-engineering-022` | `reasoning-effort-and-context-lifecycle` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-012` | `ccar-p-integration-031` | `production-reliability-controls` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-013` | `ccar-p-solution-design-and-architecture-026` | `pattern-selection` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-014` | `ccar-p-evaluation-testing-and-optimization-024` | `deriving-evaluations-from-business-processes` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-015` | `ccar-p-solution-design-and-architecture-027` | `pattern-selection` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-016` | `ccar-p-evaluation-testing-and-optimization-025` | `deriving-evaluations-from-business-processes` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-017` | `ccar-p-integration-032` | `production-reliability-controls` |
| `ccar-p-stakeholder-communication-and-lifecycle-management-018` | `ccar-p-evaluation-testing-and-optimization-026` | `deriving-evaluations-from-business-processes` |

- **2026-12-09 — Phase 4 rewrites, expansion, and cold evaluation**: Executed
  all 8 planned rewrites + HIPAA-framing update (`gov-001`) + 28 new items
  across all 7 domains (`sda +2`, `models +1`, `integration +3`, `eval +3`,
  `gov +9`, `stakeholder +7`, `devprod +3`), lifting the bank from 119 to
  **147 items** with all 39 v1.1 skills at ≥ 2 items. Independent fresh
  per-domain evaluators cold-solved all 37 `draft` items against live cited
  docs (HTTP 200 across all URLs): 30 confirmed as written, 7 distractor/stem
  refinements (`sda-028/-029`, `models-023`, `gov-011`, `stake-006`,
  `devprod-012/-014`), 0 miskeys, 0 demotions. All **147/147 items are
  `reviewed`**. Metrics: 131 single-select (35 A / 34 B / 32 C / 30 D, max
  26.7%), 16 select-TWO; length delta mean -1.55 chars (median -2.33);
  longest-is-key 24/131 (18.3%); eliminate-absolutes 25.5% (uniquely solves
  0/131); 64 distinct source pages; all three bias guards PASS. Seven surplus
  trims (`models -5`, `eval -2`) are deferred to Phase 6.
- **2026-12-09 — Phase 5 difficulty calibration hardening and cold
  re-evaluation**: Ran `harden-domain-questions` across all 7 domains against
  the v1.1 sample floor (84w multi-constraint stems, 24w trade-off options).
  **28 items hardened**, **119 items `calibrated — no change`**:
  - `solution-design-and-architecture`: 5 hardened (`-001`, `-016`, `-017`,
    `-024`, `-027`), 20 no change.
  - `claude-models-prompting-and-context-engineering`: 4 hardened (`-004`,
    `-005`, `-006`, `-011`), 19 no change (`-018` deferred to Phase 6 trim).
  - `integration`: 6 hardened (`-004`, `-010`, `-018`, `-022`, `-025`, `-027`),
    23 no change.
  - `evaluation-testing-and-optimization`: 4 hardened (`-002`, `-016`, `-024`
    `hard→medium`, `-025`), 22 no change.
  - `governance-safety-and-risk-management`: 4 hardened (`-003`, `-007`,
    `-016`, `-019`), 19 no change.
  - `stakeholder-communication-and-lifecycle-management`: 2 hardened (`-004`,
    `-010`), 8 no change.
  - `developer-productivity-and-operational-enablement`: 3 hardened (`-004`,
    `-006`, `-011`), 8 no change.
  Fresh independent evaluators cold-solved all 28 hardened items against live
  docs: 24 confirmed as written, 4 tightened (`sda-017`, `models-006`,
  `integration-025`, `gov-007`), 0 miskeys; all **147/147 items are
  `reviewed`**. Calibration parameters (before → after): `medium` 59
  (49.0w / 16.4w) → 60 (53.2w / 16.6w); `hard` 88 (54.2w / 16.8w) → 87
  (55.8w / 16.9w); **Total** 147 (52.1w / 16.6w) → 147 (54.7w / 16.8w).
  Metrics: length delta mean -3.09 chars (median -3.00); longest-is-key
  20/131 (15.3%); eliminate-absolutes 25.3% (uniquely solves 0/131); all three
  bias guards PASS.

