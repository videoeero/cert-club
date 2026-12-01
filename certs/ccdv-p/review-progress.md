# Claude Certified Developer – Professional review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Scaffolded on 2026-11-18 via `scripts/scaffold-cert.mjs` from the Claude
Certified Developer – Professional Exam Guide v1.0 (Effective November 2026,
Exam code: CCDV-P).

## Bank status: `stable`

`manifest.status` is `stable`. Promoted on 2026-12-01 after coverage audit and
explicit human confirmation. The bank holds 140 questions (140 `reviewed`, 0
`draft`), matching 2× the 70-question exam baseline across all eight domains
with zero delta (24 / 28 / 17 / 14 / 17 / 11 / 15 / 14). All items passed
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
4. **Generic-ops gravity**: D3, D4, and D8 must key strictly on Anthropic-documented
   facts rather than generic vendor-neutral SRE trivia.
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

Measured after the 2026-11-30 readability pass (140 questions):

- **Distribution**: 24 / 28 / 17 / 14 / 17 / 11 / 15 / 14 (0 delta vs 2× target).
- **Formats & difficulty**: 112 single-select (57 medium, 55 hard), 28 select-TWO
  (4 medium, 24 hard; 20.0% multi-response, no leading runs). 140/140 `reviewed`.
- **Sourcing**: 64 distinct pages (`platform.claude.com`, `code.claude.com`,
  `anthropic.com`, `modelcontextprotocol.io`, OWASP, NIST). Concentration:
  `code.claude.com/docs/en/monitoring-usage` backs 7 items (6 in D3).
- **Bias guards (all PASS)**: Positions 26 A / 31 B / 30 C / 25 D (max 27.7%);
  length delta mean -1.39 chars (median -1.92); longest-is-key 26/112 (23.2%);
  0/112 uniquely solved by eliminating absolutes; 100% distractor notes.

### Known coverage limits and deliberate boundaries

- **D1**: Workflows, subagent isolation, `SessionStore`, `rewindFiles()`,
  memory tool, Managed Agents `always_ask` vs `auto`, context editing, tool
  search. **Thin**: architecture selection leans on `building-effective-agents`;
  cache-safe mid-turn instruction edits tested indirectly. Excludes third-party
  multi-agent frameworks.
- **D2**: Error/retry semantics, throughput, workspace isolation, batches, MCP
  transports/tool search, Bedrock parity gaps, model-ID pinning + rollback,
  agentic search vs RAG, hybrid/contextual retrieval, citations, uncertainty.
  **Thin**: production remote MCP auth, gateways, stage-by-stage RAG diagnosis.
- **D3**: OTel (Claude Code & API), SDK stdout IPC, token dedup, cardinality,
  trace propagation, refusal/`max_tokens` SLIs, pinned-model drift, sampled
  cohort analysis, ZDR cache diagnostics. **Thin**: sampling strategy selection,
  dashboard layout.
- **D4**: `stop_reason` diagnostics, empty `end_turn`, tool timeout vs 504,
  transient vs spend-cap 429, thundering herd, handoff loss, post-incident
  regression loops. **Thin**: incident comms; `-012` and `-016` intentionally
  cover failure-to-test loops from distinct angles (monitoring vs blind spots).
- **D5**: Code vs model grading, synthetic blind spots, `pass@k`, contamination,
  judge biases, imbalanced kappa, reasoning-before-verdict, shadow eval, judge
  re-calibration, suite saturation. **Thin**: retrieval metrics, A/B design.
  Excludes third-party eval libraries.
- **D6**: Prefix hierarchy, batch+cache stacking, streaming TTFT, lookback
  window, tier routing, parallel tools, per-conversation routing to avoid
  `model_changed` cache misses. **Thin**: per-tenant budgets, forecasting.
- **D7**: Hook precedence/`updatedInput`, sandboxing, indirect injection, OWASP
  LLM06, env scrubbing, NIST AI RMF, workload identity federation migration,
  memory poisoning (`read_only`, rollback), MCP scope audits. **Thin**: PII
  redaction, guardrail tuning curves.
- **D8**: `.worktreeinclude`, worktree isolation, Code Review CI gating after
  comment-only calibration, headless flags, `--max-budget-usd`, Channels,
  `allowManagedMcpServersOnly`, managed locks, scheduled alerts. **Thin**:
  parallel merge conflicts, fleet telemetry triage, shared Skills governance.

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

Guide § 7 provides three samples serving as the cognitive-depth anchor:

| Sample | Domain                    | Tested Mechanism & Cognitive Shape                                                   | Key |
| ------ | ------------------------- | ------------------------------------------------------------------------------------ | --- |
| 1      | D2 Production Integration | Trace evidence of mixed failure classes in one retry path; pick reliability fix.     | B   |
| 2      | D5 Evaluation Engineering | Judge metrics show bias and low human agreement; pick first action.                  | C   |
| 3      | D7 Runtime Guardrails     | Red-team exploit through tool chain; pick control that closes the path.              | A   |

**Anchor parameters**: 4–5 options, ~60–90 word stems with production
constraints and evidence, balanced action options, conceptual discrimination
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
  § Difficulty calibration, aligned with `ccar-p`): keep stems around 40–50 words
  and options around 12–18 words without trailing "since/so that" padding,
  preserve tested facts/closeness, hold each option length rank at ~25% of
  single-select items, and run readability passes with no calibration set in
  context.
- **Deliberate headroom**: Scenarios specify authentic failure states, concrete
  metrics, and constraints; distractors are real engineering anti-patterns or
  adjacent mechanisms sitting at or above sample depth.

## Architectural and sourcing adjudications

- **D1 API/SDK grounding**: `008` custom MCP tool error via `isError: true`
  (`agent-sdk/custom-tools`); `009` durable persistence via `SessionStore`
  `append`/`load` (`agent-sdk/session-storage`); `010` rollback via
  `rewindFiles()` (`agent-sdk/file-checkpointing`); `011` HITL approvals via
  `PreToolUse` `defer` (`hooks`); `003` & `012` strictly follow
  `building-effective-agents` definitions.
- **D2 contextual retrieval (`027`)**: Cited to Anthropic's engineering post
  (`anthropic.com/engineering/contextual-retrieval`).
- **D4 continuation (`006`)**: Tests Messages API `pause_turn` resumption
  (`handling-stop-reasons`), replacing an ungrounded `troubleshooting` claim.
- **Model stability claims**: `model-ids-and-versions` is the sole authority.
  Keep exactly one item keyed on pinned-model drift (`D3 019`); `D2 030` uses the
  "evergreen pointer" myth only as a distractor. Version-specific facts live in
  explanations/notes, not stems.
- **Near-duplicate resolutions**: Hook exit code 1 non-blocking stays in `D7 004`
  (retired `D4 008`); managed OTel header stripping stays in `D3 002` (retired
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
