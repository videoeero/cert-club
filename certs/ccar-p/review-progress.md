# Claude Certified Architect – Professional review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Scaffolded on 2026-09-12 from the Claude Certified Architect – Professional
Exam Guide v1.0 (Effective July 2026, Exam code: CCAR-P).

## Bank status: `stable`

`manifest.status` is `stable`. Promoted on 2026-09-13 after coverage audit and
human confirmation. Holds 126 `reviewed` questions (0 `draft`), matching 2×
the 63-question exam baseline across all seven domains with zero delta
(21 / 16 / 24 / 20 / 18 / 18 / 9). Coverage status `stable` is not a measured
claim of live-exam difficulty equivalence.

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

Guide Section 6 weights; exam specs: 63 items, 120 minutes, scaled pass 720 on
100–1,000, scenario single-select and select-TWO.

| Domain                                           | Slug                                                 |   Weight | 1× (63) | 2× (126) |
| ------------------------------------------------ | ---------------------------------------------------- | -------: | ------: | -------: |
| Solution Design & Architecture                   | `solution-design-and-architecture`                   |      17% |      11 |       21 |
| Claude Models, Prompting & Context Engineering   | `claude-models-prompting-and-context-engineering`    |      13% |       8 |       16 |
| Integration                                      | `integration`                                        |      19% |      12 |       24 |
| Evaluation, Testing & Optimization               | `evaluation-testing-and-optimization`                |      16% |      10 |       20 |
| Governance, Safety & Risk Management             | `governance-safety-and-risk-management`              |      14% |       9 |       18 |
| Stakeholder Communication & Lifecycle Management | `stakeholder-communication-and-lifecycle-management` |      14% |       9 |       18 |
| Developer Productivity & Operational Enablement  | `developer-productivity-and-operational-enablement`  |       7% |       4 |        9 |
| **Total**                                        |                                                      | **100%** |  **63** |  **126** |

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
| Official Exam Guide PDF (`everpath-course-content.s3-accelerate.amazonaws.com`) | Pass | Pass      | **Citable**       | Canonical blueprint on Anthropic's Everpath S3 CDN path.                                                 |
| Claude Platform docs (`platform.claude.com/docs/en/...`)                        | Pass | Pass      | **Citable**       | Messages API, tool use, caching, batches, retention (`.md`).                                             |
| Claude Code docs (`code.claude.com/docs/en/...`)                                | Pass | Pass      | **Citable**       | CLI, memory hierarchy, hooks, subagents, tools (`.md`).                                                  |
| Anthropic Research & Posts (`anthropic.com/research/...`)                       | Pass | Pass      | **Citable**       | Authoritative engineering publications on agents and architecture.                                       |
| Model Context Protocol Specification (`modelcontextprotocol.io`)                | Pass | Pass      | **Citable**       | Official MCP specification.                                                                              |
| Anthropic Partner Academy courses (`anthropic-partners.skilljar.com`)           | Fail | Pass      | **Excluded**      | Gated behind login (test is registration, not price).                                                    |
| Course landing pages / marketing syllabi                                        | Pass | Pass      | **Readable only** | Curriculum scope only; never cite for technical facts.                                                   |
| Legacy documentation (`docs.anthropic.com`)                                     | Pass | Fail      | **Excluded**      | Legacy redirects no longer establishing specific claims.                                                 |
| Third-party dumps, GitHub mirrors, unofficial guides                            | Pass | Fail      | **Excluded**      | Unofficial copies fail authority test.                                                                   |

## Official sample question inventory

Guide Section 8 provides 3 illustrative samples:

1. **Sample 1 · D3 (Integration)**: Support agent has excessive tools (refund,
   delete account); least-privilege fix removes them from config. Key: B.
2. **Sample 2 · D2 (Models & Context)**: Static 8,000-token system prompt +
   policy sent every request; place static before dynamic and cache. Key: C.
3. **Sample 3 · D4 (Eval & Optimization)**: RAG returns confident wrong answers
   after refresh; retrieval/indexing returns irrelevant/stale chunks. Key: B.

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
