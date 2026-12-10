# Claude Certified Developer – Professional review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Scaffolded on 2026-11-18 via `scripts/scaffold-cert.mjs` from the Claude
Certified Developer – Professional Exam Guide v1.0 (Effective November 2026,
Exam code: CCDV-P).

## Bank status: `stable`

`manifest.status` is `stable`. Promoted on 2026-12-01 after coverage audit and
explicit human confirmation. The bank holds 140 questions (all 140 `reviewed`),
matching 2× the 70-question exam baseline across all eight domains
with zero delta (24 / 28 / 17 / 14 / 17 / 11 / 15 / 14). All 140 items passed
adversarial cold evaluation and difficulty calibration, and all bias guards pass
cleanly. Coverage status `stable` is not a measured claim of live-exam
difficulty equivalence; known thin spots remain recorded below.

## Recon verdict: `GO-WITH-CONSTRAINTS`

Approved 2026-11-18: the guide is public without login, domain weights are exact
integers summing to 100, and citable vendor docs cover all eight domains.

**Named constraints:**

1. **No skill weights**: The guide names 2–4 skills per domain without weights;
   `manifest.json` omits `skills`, and authors balance named skills manually.
2. **Partial sample coverage**: Official samples cover only D2, D5, and D7. D1,
   D3, D4, D6, and D8 anchor on the Candidate Profile (§ 3) and sample style.
3. **Assessment-only calibration set**: Purcell's free CCDV-P set was read only
   after authoring (never while drafting); parameters appear under Calibration.
4. **Generic-ops gravity (with Anchor 2 ceiling)**: D3, D4, and D8 must key on
   Anthropic-documented facts rather than generic vendor-neutral SRE trivia,
   but **must discriminate conceptually** (`ADDING-A-CERT.md` Anchor 2)—never
   by testing recall of CLI flags, OTel env vars, or JSON config key names.
5. **External frameworks**: D7 names OWASP LLM Top 10 and NIST AI RMF (with
   GenAI Profile); `genai.owasp.org`, `nist.gov`, and `nvlpubs.nist.gov` are
   citable for framework claims only.
6. **Guide host**: Published on `cc.sj-cdn.net` under Anthropic's instructor
   path (v1.0, Initial publication, November 2026).

## Blueprint and weights

Guide: `Version 1.0 · Effective November 2026 · Exam code: CCDV-P`. Exam specs:
70 items (60 scored, 10 unscored), 120 minutes (third-party 135-min preview
claims are incorrect), scaled pass 720 on 100–1,000, $175; single-select and
multi-select; CCDV-F scope assumed.

|   # | Domain                                                       | Slug                                                         |   Weight | 1× (70) | 2× (140) | Named skills (unweighted)                                                                                                                                                                 |
| --: | ------------------------------------------------------------ | ------------------------------------------------------------ | -------: | ------: | -------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   1 | Advanced Agent Architecture and Orchestration                | `advanced-agent-architecture-and-orchestration`              |      17% |      12 |       24 | Multi-Agent Orchestration; Durable Execution and State Management; Architecture Selection at Scale; Context and Memory Architecture                                                       |
|   2 | Production Integration, Reliability, and Knowledge Grounding | `production-integration-reliability-and-knowledge-grounding` |      20% |      14 |       28 | Reliability Engineering for Claude Services; Scale and Throughput Management; Production MCP and Change Management; Retrieval and Knowledge Grounding at Scale                            |
|   3 | Observability and Production Monitoring                      | `observability-and-production-monitoring`                    |      12% |       8 |       17 | Telemetry and Instrumentation; Production Monitoring and Alerting; Trace Analysis at Scale                                                                                                |
|   4 | Advanced Debugging and Incident Response                     | `advanced-debugging-and-incident-response`                   |      10% |       7 |       14 | Complex Failure Diagnosis; Incident Response and Learning Loops                                                                                                                           |
|   5 | Evaluation Engineering and Quality Assurance                 | `evaluation-engineering-and-quality-assurance`               |      12% |       8 |       17 | Evaluation System Design; LLM-as-Judge Engineering; Online Quality Measurement                                                                                                            |
|   6 | Cost and Latency Optimization at Scale                       | `cost-and-latency-optimization-at-scale`                     |       8% |       6 |       11 | Cost Architecture at Scale; Latency Engineering                                                                                                                                           |
|   7 | Runtime Guardrails and Production Security                   | `runtime-guardrails-and-production-security`                 |      11% |       8 |       15 | Runtime Guardrail Systems; Threat Defense and Adversarial Testing for Agentic Systems; Identity, Secrets, and Audit at Scale                                                              |
|   8 | Agent Fleet Operations for Software Delivery                 | `agent-fleet-operations-for-software-delivery`               |      10% |       7 |       14 | Parallel Agent Orchestration for Engineering Work; Verification and AI Code Review Operations; Unattended and Event-Driven Agent Operations; Organization-Wide Coding Agent Configuration |
|     | **Total**                                                    |                                                              | **100%** |  **70** |  **140** |                                                                                                                                                                                           |

## Composition and coverage audit

Measured after the 2026-12-10 style-alignment pass (140 questions):

- **Distribution**: 24 / 28 / 17 / 14 / 17 / 11 / 15 / 14 (0 delta vs 2× target).
- **Formats & difficulty**: 111 single-select, 29 select-TWO (20.7% multi-response,
  no leading runs; `D7 004` converted to select-TWO during rebalance). 140/140
  `reviewed` (`D5 010` replaced with a `develop-tests`-sourced item and
  cold-confirmed on 2026-12-10).
- **Sourcing**: 68 distinct pages (`platform.claude.com`, `code.claude.com`,
  `www.anthropic.com`, `modelcontextprotocol.io`, OWASP, NIST; untouched `D1`
  `building-effective-agents` items keep their existing `/engineering/` path per
  `CONTRIBUTING.md` redirect policy). Explicit API/CLI/OTel symbol-item share
  reduced from 48/140 (34%) to 9/140 (6%).
- **Bias guards (all PASS)**: Positions 26 A / 30 B / 29 C / 26 D (max 27.0%);
  length delta mean -1.78 chars (median -2.00); longest-is-key 16/111 (14.4%,
  "always longest" 15.3%); "eliminate absolutes" 25.6% expected with 0/111
  uniquely solved; 100% distractor notes.

### Known coverage limits and deliberate boundaries

- **D1**: Workflows vs agents, harness selection (`agent-sdk/overview`),
  subagent isolation, externalized session state, file checkpointing, durable
  HITL deferral/resume, context-editing hysteresis, cache-safe mid-conversation
  updates, tool search, persistent memory, Managed Agents approval boundaries.
  Excludes third-party multi-agent frameworks.
- **D2**: Error/retry semantics, OTPM/ITPM bottleneck diagnosis, workspace
  isolation, resilient JSONL batch pipelines, MCP transports, OAuth gateway
  routing, protocol version negotiation, Bedrock parity gaps, model-ID pinning +
  rollback, agentic search vs RAG, hybrid/contextual retrieval, stage-by-stage
  RAG failure diagnosis, citations, uncertainty. **Thin**: MCP tool/schema
  versioning migrations.
- **D3**: Trace context boundaries, managed telemetry precedence, SDK stdout IPC
  isolation, HIPAA/ZDR capture constraints, compaction token accounting,
  refusal/quality SLIs, Analytics API billing vs OTel lag, high-cardinality
  containment, adoption dashboards, grounding traceability, Managed Agents
  trace correlation, tail vs head sampling, failure-cohort analysis, ZDR cache
  diagnostics, pinned-model drift.
- **D4**: `stop_reason` refusal isolation, RAG omission vs hallucination, raw
  transcript tool-interface debugging, rainbow deployments, mid-stream recovery,
  multi-plane AWS/Anthropic triage & request-ID escalation, compaction thrashing,
  spend-cap vs transient throttling, thundering herd, preserved-thinking
  append-only history, handoff loss, post-incident regression loops. **Thin**:
  external user-facing incident communications.
- **D5**: Code vs model grading, synthetic blind spots, `pass@k`, contamination,
  judge biases, volume-vs-quality automated evals & multidimensional criteria,
  reasoning-before-verdict, shadow eval, judge re-calibration, suite saturation.
  **Thin**: retrieval metrics, A/B design. Excludes third-party eval libraries.
- **D6**: Cache stampede priming, batch vs real-time economics, task-level cost
  forecasting & compaction iteration billing, tiered model routing, TTFT vs
  total latency, concise output budgets, multi-tenant workspace spend limits,
  cache prefix ordering, effort-level tuning, parallel tool execution,
  per-conversation routing for cache locality.
- **D7**: Org-wide deny-first precedence, rewritten-input policy verification,
  sandbox sentinel masking & TLS proxy secret protection, shadow-mode guardrail
  tuning & fail-closed policies, sandboxing boundaries, indirect injection,
  OWASP LLM06, prompt-leak defense, WebFetch/network isolation, HIPAA/PHI schema
  boundaries, NIST AI RMF, OIDC workload identity federation cutover, memory
  poisoning isolation & rollback, MCP step-up scopes.
- **D8**: Parallel worktree/agent selection, worktree base/write boundaries,
  silent fleet stall telemetry, workflow fan-out & prefix staggering, PR review
  calibration from protected branches, non-blocking verified code review,
  observe-mode Approvals rollout & two-human `.claude/` gates, goal-driven auto
  loops, Channels event responders, cloud routines egress/payload/alerting,
  gateway credential gaps, managed policy precedence, shared Skills/plugin
  governance, URL/command MCP allowlisting.

## Source classification

| Candidate source                                                                  | Gate | Authority | Disposition                         | Notes                                                                    |
| --------------------------------------------------------------------------------- | ---- | --------- | ----------------------------------- | ------------------------------------------------------------------------ |
| Exam guide PDF (`cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/...`)         | Pass | Pass      | **Citable** (`examUrl`)             | Anthropic instructor path on CDN; opens without login.                   |
| Claude Platform docs (`platform.claude.com/docs/en/*`)                            | Pass | Pass      | **Citable**                         | API, rate limits, caching, context editing, stop reasons, evals (`.md`). |
| Claude Code docs (`code.claude.com/docs/en/*`)                                    | Pass | Pass      | **Citable**                         | Hooks, monitoring/OTel, worktrees, settings, sandboxing, code review.    |
| Anthropic engineering/research posts (`www.anthropic.com/engineering/*`)          | Pass | Pass      | **Citable**                         | Multi-agent, contextual retrieval, evals posts.                          |
| MCP docs & specs (`modelcontextprotocol.io/*`)                                    | Pass | Pass      | **Citable**                         | Specifications and transports (stdio, Streamable HTTP).                  |
| OWASP GenAI (`genai.owasp.org/llm-top-10/`)                                       | Pass | Pass      | **Citable** (framework claims only) | Named by D7; owner of OWASP LLM Top 10.                                  |
| NIST AI RMF (`www.nist.gov/itl/ai-risk-management-framework`, `nvlpubs.nist.gov`) | Pass | Pass      | **Citable** (framework claims only) | Named by D7; owner of AI RMF 1.0 and GenAI Profile.                      |
| Anthropic Partner Academy (`anthropic-partners.skilljar.com`)                     | Fail | Pass      | **Excluded**                        | Registration-gated (test is registration, not price).                    |
| Course landing pages / `preporato.com` blog posts                                 | Pass | Fail      | **Readable only**                   | Curriculum check only; never cite (preporato's 135-min claim is wrong).  |
| Legacy documentation (`docs.anthropic.com`)                                       | Pass | Fail      | **Excluded**                        | Legacy redirects per `certs/VENDORS.md`.                                 |
| Third-party guide mirrors and question dumps                                      | Pass | Fail      | **Excluded**                        | Fails authority; real-exam items off-limits.                             |

## Official sample question inventory

Guide § 7 provides three samples serving as the cognitive-depth anchor
(domain mapping and shape parameters only, per `AGENTS.md` § The calibration
firewall):

| Sample | Domain                    | Shape Parameters                                                                                 |
| ------ | ------------------------- | ------------------------------------------------------------------------------------------------ |
| 1      | D2 Production Integration | Production scenario stem with concrete operational evidence; 4 imperative engineering options.   |
| 2      | D5 Evaluation Engineering | Production scenario stem with concrete quality metrics; 4 imperative engineering options.        |
| 3      | D7 Runtime Guardrails     | Production scenario stem with observed adversarial behavior; 4 imperative control options.       |

**Anchor parameters**: 4–5 options, production-scenario stems carrying concrete
constraints and evidence (~60–90 words observed in samples — descriptive only,
never a target), balanced imperative action options, conceptual discrimination
without syntax/parameter trivia.

## Calibration

- **Cognitive anchor & firewall**: Anchored to the 3 official samples and § 3
  Candidate Profile. No third-party banks or exam recollections were used while
  authoring; stems and distractors were written cold from public docs.
- **Assessment-only calibration set (2026-11-30)**: Matthew Purcell, "CCDV-P Full
  Practice Exam Question Set" (free to read, CC BY-NC 4.0, uncited, so never
  citable). Parameters only: 70 items in 10 scenario blocks (~100-word preambles,
  5–9 items/block); ~91% 4-option single-select, rest choose-two-of-five; 60–110
  word stems; 10–25 word single-action options with no trailing justification;
  mostly generic anti-pattern distractors solvable by elimination. Treated as a
  knowledge-depth floor below this bank.
- **Aggregate experiential signal & standing readability rule (2026-11-30)**:
  Learners and the maintainer reported excessive reading load (not excess
  difficulty) before the readability pass. Standing rule (per `CONTRIBUTING.md`
  § Difficulty calibration, aligned with `ccar-p`): write plain English with
  concise stems and single-claim options without trailing `"since"`/`"so that"`
  padding (recorded sample word counts are descriptive only, never a floor or
  target), preserve tested facts and option closeness, hold each option length
  rank near chance across single-select items (do not push keys away from
  longest), and run readability passes with no calibration set in context.
- **Aggregate experiential signal (2026-12-07)**: An engineer who passed the live
  CCDV-P exam reported that the prior practice bank had too many questions on
  Claude-specific CLI/API/OTel trivia, whereas the real exam tested higher-level,
  architect-adjacent engineering decisions. Used purely as an aggregate
  calibration input (zero item recollection) under `AGENTS.md` § The calibration
  firewall to drive the 2026-12-07 conceptual rebalance.
- **Deliberate headroom**: Scenarios specify authentic failure states, concrete
  metrics, and constraints; distractors are real engineering anti-patterns or
  adjacent mechanisms sitting at or above sample depth.

## Architectural and sourcing adjudications

- **D1 API/SDK grounding**: `008` elevated to harness selection
  (`agent-sdk/overview`, replacing `isError: true` which overlaps with `D2 017`);
  `009` externalized session persistence (`agent-sdk/session-storage`); `010`
  file checkpointing (`agent-sdk/file-checkpointing`); `011` durable async HITL
  deferral/resume (`hooks`); `003` & `012` strictly follow
  `building-effective-agents` definitions.
- **D2 contextual retrieval (`020`, `027`)**: Both now cite the canonical
  `anthropic.com/research/contextual-retrieval` post.
- **D4 multi-plane triage (`006`)**: Reassigned during the 2026-12-07 rebalance
  from `pause_turn` resumption to Claude Platform on AWS 401/500 triage and
  dual request-ID escalation (`api/errors`).
- **Model stability claims**: `model-ids-and-versions` is the sole authority.
  Keep exactly one item keyed on pinned-model drift (`D3 019`); `D2 030` uses the
  "evergreen pointer" myth only as a distractor. Version-specific facts live in
  explanations/notes, not stems.
- **Near-duplicate resolutions**: `D7 004` was reassigned during the 2026-12-07
  rebalance to Inference hooks shadow-mode tuning and fail-closed error handling
  (`inference-hooks-configuration`; retired `D4 008` and prior hook exit-code
  trivia); `D3 002` covers managed telemetry endpoint precedence (retired
  `D7 015`).

## Maintenance audits

- **2026-11-18 — Initial 140-item build, cold evaluation, and hardening**:
  Authored 140 items (2× baseline). Cold evaluation against live docs confirmed
  139/140 intact and rewrote 1 unsourced claim (`D4 006`); all 140 promoted to
  `reviewed`. Difficulty hardening confirmed 129 intact and hardened 11 across
  D1 (3), D2 (5), D4 (1), D6 (1), D8 (1).
- **2026-11-19 — Review grounding & vendor profile fixes**: Re-sourced `D1 008`–
  `011` and aligned `003`/`012`; updated `certs/VENDORS.md` for `cc.sj-cdn.net`
  and `nvlpubs.nist.gov`.
- **2026-11-23 — Skill-level gap-fill batch**: Net-zero replacement of 23
  duplicate/trivia/definitional items with 23 items covering unweighted named
  skills (Managed Agents, Workload Identity Federation, Cache Diagnostics, model
  IDs, OTel spans, MCP security). Hardening confirmed 15 intact and tightened 8;
  cold evaluation confirmed 23/23 (0 miskeys). Bank remains 140/140 `reviewed`.
- **2026-11-30 — Readability pass**: Rewrote 135/140 items with no calibration
  set in context (stem median 64→43 words, max 95→57; option median 20→15
  words, max 33→22) and rebalanced key-longest share to 23.2%. Keys, sources,
  difficulty, and `reviewed` status unchanged.
- **2026-12-07 — Conceptual & architectural rebalance (64 items)**: Elevated 64
  items across D1 (9), D2 (5), D3 (14), D4 (8), D6 (7), D7 (7), and D8 (14) to
  Anchor 2 conceptual/architectural discrimination aligned with the official guide
  and the 2026-12-07 aggregate exam-passer signal, leaving D5 (17) and 59
  already-conceptual items untouched (140 total preserved; `manifest.updatedAt`
  synced to `2026-12-07`). Independent fresh-context cold evaluation
  (`evaluate-questions`) against fetched live vendor docs confirmed/fixed-and-reconfirmed
  64/64 items back to `reviewed` (catching and fixing weak distractors,
  unsupported claims in `D3 004`/`007`/`009`/`010` and `D8 014`/`015`, and
  dated model strings in `D4 005`/`011` and `D6 006`). Explicit API/CLI/OTel
  symbol-item share dropped from 48/140 (34%) to 9/140 (6%).
- **2026-12-08 — Review validation fixes**: Updated `D8 004` `distractorNotes`
  (`b`, `d`) after live `code-review-customize` docs added root `REVIEW.md`
  support in local `/code-review` (v2.1.333+); aligned `Architectural and
  sourcing adjudications` (`D1 008`, `D4 006`, `D7 004`); appended
  `(Select TWO.)` to the 7 rewritten `multi` stems (`D3 004`/`010`/`020`,
  `D8 003`/`007`/`011`/`016`); unified `D2 027` onto canonical
  `anthropic.com/research/contextual-retrieval` (68 distinct pages); trimmed
  four 21-word options (`D3 014` `c`, `D7 016` `a`/`d`, `D7 017` `d`) to 17–19
  words; synced `manifest.updatedAt` to `2026-12-08`.
- **2026-12-10 — Style alignment & tail triage (`plans/claude-style-alignment-and-prevention.md` Phase 3)**:
  Audited all 8 domains (D1, D4, D6 unchanged — already production-scenario +
  action-shaped). Triaged all 10 `since`/`because`/`so that`/`, as` items:
  stripped extraneous distractor/key tails on `D3 004`/`007`, `D5 010`,
  `D7 009`, and `D8 001`/`008`/`014`/`017`, keeping `D5 006` (`c`, integral
  action purpose) and `D7 007` (`b`, canonical claim-clause exception). Lifted
  recall/statement items to operational scenarios with imperative options on
  `D2 015`/`021` and `D7 010`. Independent cold evaluation (`evaluate-questions`,
  all 11 modified items) confirmed `D3 004`, `D8 001`/`008`/`017`,
  fixed-and-reconfirmed `D2 015`/`021`, `D3 007`, `D7 009`/`010`, `D8 014`
  against live vendor docs, and demoted `D5 010` to `status: "draft"` as
  `unsourced-claim` (cited `develop-tests.md` does not cover Cohen's kappa or
  class imbalance; 0 miskeys; 139/140 `reviewed`). Confirmed `Section 7` (v1.0
  Nov 2026) reference above.
- **2026-12-10 — Deep-review remediation (`D5 010`, `D8 001`)**: Replaced
  demoted `D5 010` with a `develop-tests.md`-sourced item testing high-volume
  automated evals, edge cases, multidimensional success criteria, and held-out
  validation; rewrote `D8 001` distractors to eliminate shared single-checkout
  and stem-contradicting tells. Independent cold evaluation confirmed `D5 010`
  and reconfirmed `D8 001` against live docs (0 miskeys; 140/140 `reviewed`).
- **2026-12-10 — Conditional artifact review (`plans/artifact-scenarios-and-code-blocks.md` Phase 5)**:
  **Disposition: NO-GO (no change).** Audited the official CCDV-P Exam Guide v1.0
  (Nov 2026) item-format specification (`"Scenario-based multiple-choice and
  multiple-response items"`) and Section 7 sample parameters (`0` JSON/code
  blocks across sample pages; stems present operational metrics and trace
  observations in plain prose). Also consistent with the 2026-12-07 aggregate
  exam-passer signal and conceptual rebalance (moving away from low-level
  syntax/symbol trivia toward architect-adjacent engineering decisions). Left
  all 140 questions untouched with zero fenced code/JSON blocks.
