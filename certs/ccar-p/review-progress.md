# Claude Certified Architect – Professional review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Scaffolded on 2026-09-12 from the Claude Certified Architect – Professional
Exam Guide v1.0 (Effective July 2026, Exam code: CCAR-P). Blueprint updated on
2026-12-09 to Exam Guide v1.1 (Effective December 7, 2026).

## Bank status: `stable`

Restored to `stable` on 2026-12-09 after completing the v1.1 blueprint
migration (`plans/claude-guides-v1.1-update.md` Phases 1–6) and passing
`audit-coverage`:

- **Blueprint alignment**: 140 questions matching the 2× target of the 70-item
  v1.1 exam with **0 delta** across all 7 domains (`25 / 18 / 29 / 24 / 23 / 10
  / 11`) and every one of the 39 v1.1 skills at **≥ 2 items**.
- **Review & source integrity**: 140/140 `reviewed` via independent fresh cold
  evaluation against live vendor documentation (62 distinct URLs, 0 dead links).
- **Calibration & guards**: Hardened against the v1.1 sample floor (0 `easy`
  items); all three bias guards PASS.

Coverage status `stable` is not a measured claim of live-exam difficulty
equivalence.

## Recon verdict: `GO-WITH-CONSTRAINTS`

Approved: public guide without login, exact integer weights summing to 100,
citable vendor docs across all domains, standard single/multi-select formats.

**Named constraints:**

1. **Thin official samples**: Section 7 provides only 3 samples; depth also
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
| Claude Models, Prompting, and Context Engineering  | `claude-models-prompting-and-context-engineering`    |      13% |       18 |   18 |     0 |
| Integration                                        | `integration`                                        |      21% |       29 |   29 |     0 |
| Evaluation, Testing, and Optimization              | `evaluation-testing-and-optimization`                |      17% |       24 |   24 |     0 |
| Governance, Safety, and Risk Management            | `governance-safety-and-risk-management`              |      16% |       23 |   23 |     0 |
| Stakeholder Communication and Lifecycle Management | `stakeholder-communication-and-lifecycle-management` |       7% |       10 |   10 |     0 |
| Developer Productivity and Operational Enablement  | `developer-productivity-and-operational-enablement`  |       8% |       11 |   11 |     0 |
| **Total**                                          |                                                      | **100%** |  **140** | **140** | **0** |

## Composition and coverage audit

Measured after the 2026-12-10 style-alignment cleanup (140 questions):

- **Distribution**: Exact 0 delta across all 7 domains (`25 / 18 / 29 / 24 / 23
  / 10 / 11`); all 39 v1.1 skills at ≥ 2 items.
- **Formats & difficulty**: 124 single-select (56 `medium`, 68 `hard`), 16
  select-TWO (2 `medium`, 14 `hard`), 0 `easy`. 140/140 `reviewed`.
- **Sourcing**: 62 distinct authoritative pages across `platform.claude.com`,
  `code.claude.com`, `anthropic.com/research`, and `modelcontextprotocol.io`
  (all HTTP 200; `manifest.examUrl` points to the canonical `cc.sj-cdn.net`
  v1.1 Dec 7 PDF).
- **Bias guards (all PASS)**:
  - Single-select positions: 33 A / 33 B / 32 C / 26 D (n=124, max 26.6%).
  - Option length delta: mean -3.10 chars, median -3.17 chars (n=140).
  - Longest option is key: 18/124 (14.5%); "always longest" 15.7%.
  - "Eliminate absolutes then guess": 25.3% expected, uniquely solves 0/124.
  - `distractorNotes` and `subdomain` coverage: 100% (140/140).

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

Guide v1.1 (Effective Dec 7, 2026) Section 7 provides 3 illustrative 4-option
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
  "Harder must not mean wordier"): write plain English with short sentences,
  single-claim options without trailing justification padding, and only the
  scenario detail the key or a distractor turns on (recorded sample word counts
  are descriptive only, never a floor or target); keep tested facts, keys, and
  option closeness intact; hold each option length rank near chance across
  single-select items (do not push keys away from longest); run readability
  passes with no calibration set in context.
- **Scenario shape & headroom**: Stems set a goal and explicit constraints ("X
  while maintaining Y"); distractors are authentic approaches violating a
  constraint. 82 hard items (58.6%) give headroom without unsourced trivia.

## Architectural and sourcing adjudications

- **Deadlines vs guarantees**: `sda-008` picks capacity-tested standard path for
  an 8h deadline (Batch API gives no 8h SLA). `sda-020` and `stake-004`
  separate TTFT from full completion; `stake-010` separates 24h batch
  expiration from result commitments. Batch limit: 100,000 requests or 256 MB.
- **Completion vs quality**: `eval-001` separates answer quality from missing
  completion evidence; `sda-013` retains minority vulnerability candidates while
  corroborating blockers.
- **Caching & context**: `integration-024` puts static breakpoint after system
  policy (tools precede system, so tool marker skips system). `integration-021`
  checks cache readiness before sibling reuse; `-022` grounds full-context vs
  RAG in scenario metrics; `models-011` tests cache TTL selection (`eval-019`
  trimmed as duplicate in Phase 6).
- **Structured outputs & thinking**: `models-008` pairs thinking with schema
  enforcement (thinking alone does not guarantee schema); `models-010` and
  `models-018` (moved from `eval-011`) treat token counts as estimates with
  headroom; `models-016` pairs on-demand Skills with ambient `CLAUDE.md`;
  enum/const capitalization exceptions apply to `models-007` and `-008`
  (`models-013` trimmed in Phase 6).
- **Tool & execution boundaries**: `integration-015` client tools do not run
  inside remote containers; Messages `is_error` and MCP `isError` are distinct;
  `integration-002` tests SDK tool removal.
- **Governance & compliance**: `gov-001` separates ZDR from broader compliance
  readiness; `-003` is Enterprise inline hooks (not Platform API); `-005`
  requires operator callback under trusted ask rules; `-007` CMEK is
  prospective; `-010` telemetry vs content export; `integration-028` (moved
  from `gov-018`) separates directory/audit from content scopes.
- **Spend & rate limits**: `integration-031` (moved from `stake-012`) separates
  spend-cap 429 (no `retry-after`) from transient 429; `integration-032` (moved
  from `stake-017`) separates monthly vs throughput limits under org ceiling.
- **Developer tooling**: `developer-001` dynamic approval check; `-002` bare
  mode; `-003` managed settings precedence; `-004`/`-006` conversation context
  vs filesystem isolation.
- **MCP wire methods**: stdio + Streamable HTTP (`integration-010`), origin /
  DNS-rebinding (`-004`), advisory Roots (`-011`).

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
- **2026-12-09 — v1.1 Dec 7 migration (Phases 1–6)**:
  - *Phase 1*: Updated manifest to canonical `cc.sj-cdn.net` v1.1 Dec 7 PDF,
    70-item exam, revised weights (`18 / 13 / 21 / 17 / 16 / 7 / 8`), domain
    names (`&` → `and`), and temporarily demoted to `draft`.
  - *Phase 2*: Retired 7 dropped-topic items (`developer-007/-009`,
    `gov-013/-017`, `integration-006/-012/-016`), moved and renamed 31 items
    per D4a (full old→new ID map in git commit `9ab9914`), tagged all 119
    remaining items with v1.1 `subdomain`s.
  - *Phase 4*: 8 rewrites + HIPAA-framing update (`gov-001`) + 28 new items →
    147 items; fresh independent cold eval confirmed 30, refined 7, 0 miskeys.
  - *Phase 5*: Hardened 28 carried-over items across all 7 domains (119
    `calibrated — no change`); fresh cold eval confirmed 24, tightened 4, 0
    miskeys. Calibration parameters (before → after): `medium` 59 (49.0w /
    16.4w) → 60 (53.2w / 16.6w); `hard` 88 (54.2w / 16.8w) → 87 (55.8w /
    16.9w); **Total** 52.1w / 16.6w → **54.7w / 16.8w**.
  - *Phase 6*: Trimmed 7 surplus/duplicate items (`models-002/-009/-013/-020/-022`,
    `eval-019/-022`) → **140 exact** (all 39 v1.1 skills ≥ 2); verified all 62
    live URLs (`check-sources`), passed `audit-coverage`, restored
    `status: "stable"`.
- **2026-12-10 — Style-alignment cleanup (`plans/claude-style-alignment-and-prevention.md` Phase 1)**:
  Triaged all 9 `since`/`because` option matches across 4 items: kept all 4
  options of `governance-safety-and-risk-management-025` as claim-clauses
  (stem asks "and why"); rewrote `governance-safety-and-risk-management-026`
  (`a`/`b`/`c`), `integration-026` (`d`), and `solution-design-and-architecture-024`
  (key `b`) to remove trailing justification tails. Fresh independent cold
  `evaluate-questions` confirmed `governance-026` and `solution-design-024`,
  and fixed-and-reconfirmed `integration-026` (`b`/`c`/`d` distractor logic
  repaired against live `user-management.md`, key `a` unchanged; 0 miskeys).
  Fixed both stale `Section 8` references above to `Section 7` (confirmed
  against live v1.1 Dec 7 PDF).
- **2026-12-10 — Conditional artifact review (`plans/artifact-scenarios-and-code-blocks.md` Phase 5)**:
  **Disposition: NO-GO (no change).** Audited the official CCAR-P Exam Guide v1.1
  (Dec 7, 2026) item-format specification (`"Scenario-based multiple-choice
  items"`) and Section 7 sample parameters (`0` JSON/code blocks across sample
  pages; stems describe multi-constraint architectures and operational metrics in
  plain prose). Left all 140 questions untouched with zero fenced code/JSON
  blocks.

