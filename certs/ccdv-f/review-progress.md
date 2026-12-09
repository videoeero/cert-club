# CCDV-F review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

The bank was originally built against the Claude Certified Developer –
Foundations Exam Guide v1.0 (July 2026, Exam code: CCDV-F). On 2026-12-09, the
manifest was updated to **Exam Guide v1.1 (Effective December 7, 2026)**.

## Bank status: `draft`

`manifest.status` was demoted from `stable` to `draft` on 2026-12-09 following
the v1.1 blueprint revision. All 106 existing questions remain `reviewed` (0
`draft`, 0 retirements), but v1.1 expanded the exam from 53 to 70 items (2×
target = 140) and sharply increased weights on `eval-testing-and-debugging`
(`2.6% → 10%`, currently 3/14) and `claude-code` (`3.1% → 8%`, currently 3/11),
leaving both domains below 1× coverage. The bank returns to `stable` once
expansion closes the 42-question shortfall across the six under-target domains.

## Blueprint and weights

The v1.1 guide (Effective Dec 7, 2026) publishes integer domain weights in
Section 5 and removes the v1.0 decimal sub-skill weights (manifest `skills`
arrays removed accordingly; existing `subdomain` tags remain valid free-form
labels):

| Domain                           | Slug                               |   Weight | Target (2× of 70) | Bank Questions | Delta |
| -------------------------------- | ---------------------------------- | -------: | ----------------: | -------------: | ----: |
| Applications and Integration     | `applications-and-integration`     |      20% |                28 |             28 |     0 |
| Model Selection and Optimization | `model-selection-and-optimization` |      12% |                17 |             20 |    +3 |
| Agents and Workflows             | `agents-and-workflows`             |      17% |                24 |             24 |     0 |
| Prompt and Context Engineering   | `prompt-and-context-engineering`   |      15% |                21 |             21 |     0 |
| Tools and MCP                    | `tools-and-mcps`                   |      10% |                14 |             14 |     0 |
| Security and Safety              | `security-and-safety`              |       8% |                11 |             12 |    +1 |
| Claude Code                      | `claude-code`                      |       8% |                11 |             11 |     0 |
| Eval, Testing, and Debugging     | `eval-testing-and-debugging`       |      10% |                14 |             14 |     0 |
| **Total**                        |                                    | **100%** |           **140** |        **144** |  **+4** |

Exam specs from v1.1 blueprint:

- Total items: 70 questions (60 scored, 10 unscored)
- Duration: 120 minutes
- Passing standard: 720 scaled score (scale 100–1,000)
- Format: Scenario-based multiple-choice (single-select and multi-select)

## Composition and coverage audit

Audited against the 106-question bank:

- **Distribution**: Proportional across all 8 domains and 25 declared skills with zero surplus.
- **Item formats**: 67 single-select, 39 multi-select (24 select-TWO, 15 select-THREE).
- **Difficulty breakdown**: 17 easy (single), 37 medium (single), 23 medium (multi), 13 hard (single), 16 hard (multi).
- **Sourcing**: 44 distinct authoritative documentation pages across `platform.claude.com`, `code.claude.com`, `anthropic.com/engineering`, and `modelcontextprotocol.io`.
- **Single-select position distribution**: 11 A / 24 B / 18 C / 14 D across `a`–`d` (max 35.8%, well within 50% ceiling).
- **No multi-select key is a leading run of options**.
- **Distractor notes and subdomains**: 100% complete across all 106 questions.
- **Bias guards**: All pass cleanly (`positionBias`, `lengthBiasMeanDelta`, `longestOptionIsKey`).

### Evolution and pruning history

- **Pruning to 106 questions (September 2026)**: Bank was pruned from 149 to 106 questions (2× baseline), retiring 43 questions across all eight domains to eliminate concept overlaps, retire low-value trivia, and align domain sizes with blueprint weights while keeping declared skill floors at ≥ 2.
- **Removal of legacy "deep" category**: The bank originally held 177 questions, including 28 tagged `"deep"` for items exceeding blueprint cognitive level or testing narrow mechanics. The two-tier hierarchy was retired to focus the entire bank directly on the exam blueprint at the proper cognitive level.

## Official sample question inventory

Guide v1.1 (Effective Dec 7, 2026) Section 8 carries **three official 4-option
single-select sample items** (parameters only, per the calibration firewall):

- **v1.1 sample parameters**: mean stem length **66 words** (range 61–76), mean
  option length **24.5 words** (up from v1.0's 34-word stems and 14-word
  options).
- **Shape**: concrete artifact (event handling, cache layout, tool schema) plus
  observed evidence; asks "which change most directly fixes"; every distractor
  is a plausible partial fix.
- **Format**: all 3 v1.1 samples are 4-option single-select; the format line
  still allows multiple-response items, so the bank keeps its multi-select
  share.
- **Firewall rework queued**: three carried-over v1.0 items
  (`applications-and-integration-008`, `security-and-safety-003`/`-004`,
  `tools-and-mcps-012`) were recorded as v1.0 sample analogues and are queued
  for rework away from the sample angle in Phase 3 of
  `plans/claude-guides-v1.1-update.md`.

## Calibration principles and deliberate headroom

About a quarter of the bank sits **above** the samples along four deliberate axes:

1. **Distractor subtlety**: Questions turn on recalling specific documented rules rather than transparent elimination:
   - `claude-code-003`: deny rules bind in `bypassPermissions`, allow rules do not.
   - `security-and-safety-005`: deny → ask → allow precedence; first match wins regardless of specificity.
   - `model-selection-and-optimization-013`: input over window returns 400; input + `max_tokens` over window may be accepted and stopped mid-generation.
   - `model-selection-and-optimization-015`: thinking tokens count against `max_tokens`, window, and rate limits.
   - `applications-and-integration-002`: adjacent same-role messages are combined rather than rejected.
   - `agents-and-workflows-001`: hinges on there being no default turn ceiling.
   - `tools-and-mcps-008`: 1:1 client-to-server connection architecture, plus transport mapping.
   - `eval-testing-and-debugging-006`: telemetry is opt-in and requires your own collector.
2. **Multi-select share**: 39 of 106 (36.8%), including 15 select-THREE (5 of which are `hard`). All-or-nothing scoring requires 3 independent facts to land.
3. **Compound stems**: Questions asking two things simultaneously (`applications-...-001`, `-003`, `-047`, `security-...-005`, `agents-...-003`), driving mean option length to 20.3 words vs samples' ~15.
4. **Self-reported difficulty**: 29 `hard` items (27.4%) provide intentional headroom above the easy-to-medium samples.

### This headroom is deliberate — do not "fix" it

Practising above the bar is the goal. A learner who scores well here should find the real exam more comfortable. These axes are recorded so a future author recognizes them as intent rather than flattening the bank toward the samples.

**Boundaries on headroom:**

- "Above the samples" is not "above the exam": vendors tend to publish easy samples; real forms contain harder items.
- Overshoot must be avoided: questions turning on narrow documentation mechanics without exam analogues should be removed or rewritten.
- Headroom is cheap: scaled score (720 / 1000) with no per-domain minimums means a hard item carries no structural penalty.

## Bias guards and pattern tells

### Answer-length bias

An audit found correct options originally ran longer than distractors (+24.4 character mean delta; longest option was key in 61% of single-select items).

- **Distractor padding**: Distractors were padded with qualifying clauses leaving their documented reason-for-wrongness intact. Keys were trimmed only where accuracy was unaffected (never trim a key into inaccuracy).
- **Current state**: Mean delta is +1.5 characters (median +1.5 chars); longest option is key in 16.2% (17/105) of single-select items. Locked in `schemas/question-bank.mjs` via `LENGTH_BIAS_MAX_MEAN_DELTA = 10` and `LENGTH_BIAS_MAX_LONGEST_SHARE = 0.45`.

### Distractor quality and temperature elimination

- 14 items originally offered irrelevant "raise/lower temperature" distractors. The 10 costliest were rewritten into authentic near-misses (e.g. `agents-and-workflows-017` deny rule vs hook; `eval-testing-and-debugging-007` throughput vs spend-cap 429).
- Five six-option multi-select items retain a temperature distractor where it costs proportionally less; non-urgent.

### Absolute qualifiers

- Absolutes (`always`, `never`, `only`, `must`, `every`, `cannot`, `all`, `any`, `no`) appear in 48% of distractors vs 29% of keys.
- **Distribution deliberately left alone**: Eliminating absolutes scores 26.6% (random baseline 25%) and uniquely solves 0 of 105 single-select items. Flattening it would require hedged falsehoods or stripping accurate qualifiers from keys.
- **Decisive items fixed**: 7 items where the key was the sole option lacking an absolute were rewritten on 2026-09-12 and are now enforced by `questionSchema`.

## Architectural and sourcing adjudications

- **Near-duplicate adjudications**:
  - `applications-and-integration-017` / `eval-testing-and-debugging-001` (develop-tests): Resolved; `-001` retired with deep items, leaving `-017` as the SMART criteria question.
  - `applications-and-integration-007` / `prompt-and-context-engineering-005` (context-windows): Resolved; `-007` cut during 106-pruning, subsumed by `-005`.
  - `security-and-safety-005` / `claude-code-003` (permissions / permission-modes): Both kept; `-005` tests deny-first precedence, `-003` tests the `bypassPermissions` carve-out. Complementary.
- **Reading documentation**: Client-rendered pages on `platform.claude.com` and `code.claude.com` are fetched reliably by appending `.md` to the URL.
- **Sourcing boundaries**: Partner cloud documentation (AWS Bedrock, Vertex AI) and gated Partner Academy courses remain strictly outside citable sourcing.

## Maintenance audits

### Figure-bearing claims baseline (2026-09-13)

Evaluated 5 figure-bearing questions on `platform.claude.com` against re-read documentation:

- All 5 confirmed intact as Class 1 verbatim vendor facts: `model-...-005` and `-008` (5-minute cache TTL), `model-...-010` (50% discount, 24 hours), `model-...-012` (24 hours), `prompt-...-001` (up to 30 percent).
- **True defect rate**: 0 / 5 = **0.0%**.

### Recurring source drift audit (2026-09-17)

Comprehensive drift audit across all 106 questions and 44 base URLs:

- **Blueprint drift**: 0% drift. Exam guide v1.0 (July 2026, CCDV-F) re-verified on CDN. All 8 domain names, weights (33.1/16.8/14.7/11.0/10.6/8.1/3.1/2.6), 53 items, 120 minutes match `manifest.json` exactly.
- **Source liveness**: All 44 base URLs return HTTP 200.
- **Re-citations (2 items)**: `tools-and-mcps-008` and `-011` re-cited to pinned `2026-07-28` MCP specification paths per `certs/VENDORS.md`.
- **Claim adjudications**:
  - `claude-code-005`: Advisory quote mismatch "headless" confirmed intact; page retitled "Run Claude Code programmatically" while slug `/headless` and CLI flags `-p`/`--output-format json` remain documented.
  - `applications-and-integration-017`: "90 percent" confirmed as a Class 2 scenario parameter illustrating SMART properties.
  - `model-...-007`, `-008`, `-012`: Confirmed verbatim vendor facts (1-hr TTL, 5-min TTL / 2,048 tokens comma formatting, 24-hr batch).
  - Engineering blog posts (12 items citing `building-effective-agents` and `effective-context-engineering`): Confirmed intact via manual HTML review.
- **Dispositions**: 104 bump, 2 re-cite, 0 rewrite, 0 retire. True defect rate: 0 / 106 = **0.0%**. All `sourceCheckedAt` dates updated to `2026-09-17`.

### Canonical URL update for Anthropic research posts (2026-11-21)

Periodic source maintenance pass across all 106 questions:

- **Blueprint drift**: 0% drift. Exam guide v1.0 (July 2026, CCDV-F) re-verified on Everpath CDN. All 8 domains and weights match `manifest.json` exactly.
- **Canonical re-cites (12 items)**: Updated all 12 questions citing `building-effective-agents` and `effective-context-engineering-for-ai-agents` from `/engineering/*` to canonical `https://www.anthropic.com/research/*` following Anthropic's 308 redirect.
- **Dispositions**: 12 re-cite, 94 bump. 0 retire, 0 rewrite. All URLs verified live (HTTP 200).

### Blueprint revision v1.1 (Dec 7 2026)

Phase 1 of `plans/claude-guides-v1.1-update.md` (2026-12-09):

- **Blueprint drift: Major (v1.0 → v1.1, Effective December 7, 2026)**. Updated `manifest.json` to the canonical `cc.sj-cdn.net` v1.1 PDF, `examQuestionCount: 70` (60 scored, 10 unscored), integer domain weights (`20 / 12 / 17 / 15 / 10 / 8 / 8 / 10`), and renamed *Tools and MCPs* → *Tools and MCP* (preserving slug `tools-and-mcps`). Removed `skills` arrays from `manifest.json` because v1.1 publishes no sub-skill weights (D2a); `subdomain` stays as a free-form label holding the v1.1 skill slug.
- **Bank status**: Demoted `manifest.status` from `stable` to `draft` (and updated root `README.md`) during the transition (D3). Re-homing, retirements, rewrites, expansion, and hardening follow in Phases 2–6.

#### Phase 2: Re-home, retag, retire (2026-12-09)

- **Dispositions (106 → 101)**: 5 retired, 26 moved (renamed per D4a), 75 kept in place (all 101 items tagged with v1.1 `subdomain` slugs; 18 queued for Phase 3 rewrite).
- **Retirements (5)**:
  - `ccdv-f-applications-and-integration-039`: large-scale refactoring; Software Engineering Foundations dropped.
  - `ccdv-f-applications-and-integration-042`: debugging own code with Claude; no v1.1 objective.
  - `ccdv-f-applications-and-integration-043`: Claude test-writing behaviour; Software Engineering Foundations dropped.
  - `ccdv-f-applications-and-integration-052`: functional vs non-functional requirements; Understanding Requirements dropped.
  - `ccdv-f-eval-testing-and-debugging-006`: Claude Code OpenTelemetry setup; no v1.1 objective.
- **Old → new ID map (26 moved items)**:

| Old ID | New ID | v1.1 `subdomain` |
| --- | --- | --- |
| `ccdv-f-agents-and-workflows-015` | `ccdv-f-security-and-safety-015` | `deterministic-guardrails-and-least-privilege` |
| `ccdv-f-applications-and-integration-009` | `ccdv-f-model-selection-and-optimization-030` | `cost-diagnosis-and-optimization` |
| `ccdv-f-applications-and-integration-010` | `ccdv-f-prompt-and-context-engineering-021` | `context-management-for-long-running-sessions` |
| `ccdv-f-applications-and-integration-015` | `ccdv-f-model-selection-and-optimization-031` | `model-tier-selection-and-release-planning` |
| `ccdv-f-applications-and-integration-016` | `ccdv-f-model-selection-and-optimization-032` | `model-tier-selection-and-release-planning` |
| `ccdv-f-applications-and-integration-017` | `ccdv-f-eval-testing-and-debugging-010` | `evaluation-design` |
| `ccdv-f-applications-and-integration-018` | `ccdv-f-eval-testing-and-debugging-011` | `evaluation-design` |
| `ccdv-f-applications-and-integration-022` | `ccdv-f-security-and-safety-016` | `api-key-and-credential-handling` |
| `ccdv-f-applications-and-integration-025` | `ccdv-f-agents-and-workflows-026` | `architecture-and-runtime-selection` |
| `ccdv-f-applications-and-integration-027` | `ccdv-f-model-selection-and-optimization-033` | `model-tier-selection-and-release-planning` |
| `ccdv-f-applications-and-integration-029` | `ccdv-f-agents-and-workflows-027` | `architecture-and-runtime-selection` |
| `ccdv-f-applications-and-integration-030` | `ccdv-f-eval-testing-and-debugging-012` | `evaluation-design` |
| `ccdv-f-applications-and-integration-031` | `ccdv-f-claude-code-006` | `claude-code-customization-and-extension` |
| `ccdv-f-applications-and-integration-032` | `ccdv-f-security-and-safety-017` | `prompt-injection-and-jailbreak-defense` |
| `ccdv-f-applications-and-integration-033` | `ccdv-f-tools-and-mcps-018` | `tool-design-and-response-shaping` |
| `ccdv-f-applications-and-integration-041` | `ccdv-f-claude-code-007` | `claude-code-operation` |
| `ccdv-f-applications-and-integration-045` | `ccdv-f-claude-code-008` | `claude-code-operation` |
| `ccdv-f-applications-and-integration-051` | `ccdv-f-claude-code-009` | `claude-code-customization-and-extension` |
| `ccdv-f-applications-and-integration-053` | `ccdv-f-model-selection-and-optimization-034` | `model-tier-selection-and-release-planning` |
| `ccdv-f-applications-and-integration-054` | `ccdv-f-model-selection-and-optimization-035` | `model-tier-selection-and-release-planning` |
| `ccdv-f-model-selection-and-optimization-020` | `ccdv-f-prompt-and-context-engineering-022` | `prompt-revision` |
| `ccdv-f-model-selection-and-optimization-024` | `ccdv-f-applications-and-integration-055` | `messages-api-mechanics` |
| `ccdv-f-model-selection-and-optimization-025` | `ccdv-f-applications-and-integration-056` | `messages-api-mechanics` |
| `ccdv-f-model-selection-and-optimization-026` | `ccdv-f-applications-and-integration-057` | `integration-resilience` |
| `ccdv-f-prompt-and-context-engineering-010` | `ccdv-f-agents-and-workflows-028` | `architecture-and-runtime-selection` |
| `ccdv-f-tools-and-mcps-013` | `ccdv-f-claude-code-010` | `claude-code-customization-and-extension` |

#### Phase 3: Rewrites, expansion, and cold evaluation (2026-12-09)

- **Authoring (`orchestrate-bank` Stage A)**: Executed 17 planned rewrites (`model-...-008` left for Phase 6 trim) + 4 v1.0-sample analogue reworks (`applications-...-008`, `security-...-003`/`-004`, `tools-...-012`) + 43 new items across all 8 domains (`agents +7`, `applications +13`, `claude-code +3`, `eval +9`, `prompt +8`, `tools +3`), lifting the bank from 101 to **144 items** with every v1.1 skill at ≥ 2 items (24/24 skills).
- **Independent cold evaluation (`orchestrate-bank` Stage B)**: Fresh per-domain evaluators cold-solved all 64 `draft` items against live cited documentation (HTTP 200 across all URLs). Outcome: 56 confirmed as written, 8 refined against docs (`agents-035`, `applications-008/064/065/069`, `claude-code-007`, `eval-017/021`), 0 miskeys, 0 demotions. All **144/144 items are `reviewed`**.
- **Metrics after Phase 3**: 105 single-select (24 A / 29 B / 27 C / 25 D, max 27.6%), 39 multi-select; length delta mean +1.53 chars (median +1.50); longest-is-key 17/105 (16.2%); eliminate-absolutes 26.6% (uniquely solves 0/105); 61 distinct source pages; all three bias guards PASS. Four surplus trims (`model -3`, `security -1`) are deferred to Phase 6.

#### Phase 5: Difficulty calibration hardening and cold re-evaluation (2026-12-09)

- **Hardening (`harden-domain-questions`, all 8 domains)**: Calibrated carried-over items against the v1.1 sample floor (mean 66w stems, 24.5w plausible partial-fix options). **55 items hardened**, **89 items `calibrated — no change`**:
  - `agents-and-workflows`: 4 hardened (`-014`, `-017`, `-019` `easy→medium`, `-026`), 20 no change.
  - `applications-and-integration`: 11 hardened (`-001` `easy→medium`, `-002`, `-014`, `-026`, `-035` `easy→medium`, `-037`, `-047`, `-049`, `-055`, `-056`, `-057`), 17 no change.
  - `claude-code`: 6 hardened (`-001` `easy→medium`, `-005`, `-006`, `-008`, `-009`, `-010` `easy→medium`), 5 no change.
  - `eval-testing-and-debugging`: 4 hardened (`-009`, `-010`, `-011`, `-012`), 10 no change.
  - `model-selection-and-optimization`: 10 hardened (`-001`/`-021`/`-035` `easy→medium`, `-002`, `-006`, `-018`, `-029`, `-032`, `-033`, `-034`), 10 no change (`-008` deferred to Phase 6 trim).
  - `prompt-and-context-engineering`: 7 hardened (`-003` `easy→medium`, `-013`, `-014`, `-015`, `-017`, `-020`, `-022`), 14 no change.
  - `security-and-safety`: 6 hardened (`-001`, `-009`, `-014`, `-015`, `-016`, `-017`), 6 no change (`-006` `easy` deferred to Phase 6 trim).
  - `tools-and-mcps`: 7 hardened (`-002` `easy→medium`, `-004`, `-007`, `-014`, `-015`, `-017`, `-018`), 7 no change.
- **Cold re-evaluation (`evaluate-questions` on edited IDs)**: Fresh per-domain evaluators cold-solved all 55 hardened items against live docs — 49 confirmed as written, 6 refined (`applications-049/-057`, `eval-012`, `model-033`, `security-001`, `tools-004`), 0 miskeys; all **144/144 items are `reviewed`**.
- **Calibration parameters (before → after)**:
  - `easy`: 11 (39.3w stem / 20.9w opt) → 1 (34.0w / 29.5w — `security-and-safety-006`, Phase 6 trim candidate)
  - `medium`: 91 (48.1w / 20.5w) → 101 (54.7w / 20.5w)
  - `hard`: 42 (48.7w / 19.5w) → 42 (53.5w / 19.4w)
  - **Total**: 144 (47.6w / 20.2w) → 144 (54.2w / 20.3w)
- **Metrics after Phase 5**: 105 single-select (24 A / 29 B / 27 C / 25 D), 39 multi-select; length delta mean -3.16 chars (median -2.67); longest-is-key 11/105 (10.5%); eliminate-absolutes 24.6% (uniquely solves 0/105); all three bias guards PASS.

