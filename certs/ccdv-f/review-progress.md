# CCDV-F review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Originally built against the Claude Certified Developer – Foundations Exam
Guide v1.0 (July 2026, Exam code: CCDV-F), and migrated on 2026-12-09 to
**Exam Guide v1.1 (Effective December 7, 2026)**.

## Bank status: `stable`

Restored to `stable` on 2026-12-09 after completing the v1.1 blueprint
migration (`plans/claude-guides-v1.1-update.md` Phases 1–6) and passing
`audit-coverage`:

- **Blueprint alignment**: 140 questions matching the 2× target of the 70-item
  v1.1 exam with **0 delta** across all 8 domains (`28 / 17 / 24 / 21 / 14 / 11
  / 11 / 14`) and every one of the 24 v1.1 skills at **≥ 3 items**.
- **Review & source integrity**: 140/140 `reviewed` via independent fresh cold
  evaluation against live vendor documentation (61 distinct URLs, 0 dead links).
- **Calibration & guards**: Hardened against the v1.1 sample floor (0 `easy`
  items remaining); all three bias guards PASS.

Coverage status `stable` is not a measured claim of live-exam difficulty
equivalence.

## Blueprint and weights

Guide v1.1 (Effective Dec 7, 2026) Section 5 publishes integer domain weights
and removes v1.0 decimal sub-skill weights (`skills` arrays removed from
`manifest.json` per D2a; `subdomain` holds the v1.1 skill slug). Exam specs:
70 items (60 scored, 10 unscored), 120 minutes, scaled pass 720 on 100–1,000,
scenario single-select and multi-select.

| Domain                           | Slug                               |   Weight | 2× (140) | Bank | Delta |
| -------------------------------- | ---------------------------------- | -------: | -------: | ---: | ----: |
| Applications and Integration     | `applications-and-integration`     |      20% |       28 |   28 |     0 |
| Model Selection and Optimization | `model-selection-and-optimization` |      12% |       17 |   17 |     0 |
| Agents and Workflows             | `agents-and-workflows`             |      17% |       24 |   24 |     0 |
| Prompt and Context Engineering   | `prompt-and-context-engineering`   |      15% |       21 |   21 |     0 |
| Tools and MCP                    | `tools-and-mcps`                   |      10% |       14 |   14 |     0 |
| Security and Safety              | `security-and-safety`              |       8% |       11 |   11 |     0 |
| Claude Code                      | `claude-code`                      |       8% |       11 |   11 |     0 |
| Eval, Testing, and Debugging     | `eval-testing-and-debugging`       |      10% |       14 |   14 |     0 |
| **Total**                        |                                    | **100%** |  **140** | **140** | **0** |

## Composition and coverage audit

Measured after the 2026-12-10 option-closeness audit and selective artifact
enrichment (140 questions):

- **Distribution**: Exact 0 delta across all 8 domains; all 24 v1.1 skills at
  ≥ 3 items.
- **Item formats**: 103 single-select, 37 multi-select (27 select-TWO, 10
  select-THREE). No multi-select key is a leading run of options. 25 of 140
  items (17.9%) include compact fenced code/JSON/trace artifacts replacing prose.
- **Difficulty breakdown**: 0 `easy`, 98 `medium` (80 single / 18 multi), 42
  `hard` (23 single / 19 multi). 140/140 `reviewed`.
- **Sourcing**: 63 distinct authoritative pages across `platform.claude.com`,
  `code.claude.com`, `anthropic.com/research`, and `modelcontextprotocol.io`
  (all HTTP 200; `manifest.examUrl` points to the canonical `cc.sj-cdn.net`
  v1.1 Dec 7 PDF).
- **Bias guards (all PASS)**:
  - Single-select positions: 24 A / 28 B / 27 C / 24 D (n=103, max 27.2%).
  - Option length delta: mean -3.12 chars, median -1.50 chars (n=140).
  - Longest option is key: 9/103 (8.7%); "always longest" 9.7%.
  - "Eliminate absolutes then guess": 22.7% expected (below 25% random
    baseline), uniquely solves 0/103.
  - `distractorNotes` and `subdomain` coverage: 100% (140/140).

### Known coverage limits and deliberate non-defects

- **Domain slug retention**: `tools-and-mcps` keeps its v1.0 slug while the
  manifest display name tracks v1.1's *Tools and MCP*.
- **Option hints deferred**: `hintText` is out of scope for this migration
  (`plans/hint-text-feature.md`).
- **Sourcing boundaries**: Partner cloud docs (Bedrock/Vertex IAM specifics),
  gated Partner Academy courses, legacy `docs.anthropic.com`, and superseded
  `everpath-course-content` v1.0 PDFs remain excluded (see `certs/VENDORS.md`).
- **Deliberate difficulty headroom**: ~30% `hard` items and 26.4% multi-select
  (including 10 select-THREE) sit intentionally above the v1.1 sample floor;
  do not flatten toward the samples.

## Official sample question inventory

Guide v1.1 (Effective Dec 7, 2026) Section 7 carries **three official 4-option
single-select sample items** (parameters only, per the calibration firewall):

- **v1.1 sample parameters**: mean stem length **66 words** (range 61–76), mean
  option length **24.5 words** (up from v1.0's 34-word stems and 14-word
  options).
- **Shape**: concrete technical artifact plus observed evidence; asks which
  change most directly fixes the issue; every distractor is a plausible partial
  fix.
- **Firewall compliance**: All four v1.0-sample analogues
  (`applications-and-integration-008`, `security-and-safety-003`/`-004`,
  `tools-and-mcps-012`) were reworked away from the sample angle in Phase 3;
  no v1.1 sample angles are mirrored.

## Calibration

- **Aggregate experiential signal (2026-12-10)**: Aggregate candidate feedback
  following the Dec 7, 2026 v1.1 update (70 items, 120 minutes, ~103 s/item)
  reported tighter pacing and reading fatigue past ~Q25, code/JSON snippets
  that slow visual parsing under time pressure alongside all-or-nothing
  multi-select items, and senior engineers who passed shorter/easier practice
  mocks still failing the live exam. Used strictly as an aggregate calibration
  signal under `AGENTS.md` § The calibration firewall; a promotional Reddit
  commenter's specific exam topic list (`aimockcerts.com`) was deliberately
  excluded and never consulted for item selection or authoring.
- **Deliberate headroom axes**:
  1. *Distractor subtlety*: e.g. `claude-code-003` (`bypassPermissions` deny
     binding), `security-and-safety-005` (deny → ask → allow first-match
     precedence), `model-selection-and-optimization-013` (input vs
     input+`max_tokens` window handling) and `-015` (thinking token billing),
     `applications-and-integration-002` (adjacent same-role merging),
     `agents-and-workflows-001` (`maxTurns` counting the final text-only turn), `tools-and-mcps-008`
     (1:1 MCP client-server architecture).
  2. *Multi-select all-or-nothing scoring*: 37/140 (26.4%), including 10
     select-THREE.
  3. *Harder must not mean ambiguous, deeper, or wordier*: plain English,
     single-claim options without `"since..."` justification tails.
- **Phase 5 hardening (before → after, 2026-12-09)**:
  - `easy`: 11 (39.3w stem / 20.9w opt) → 0 (10 lifted to `medium`, 1 trimmed
    in Phase 6).
  - `medium`: 91 (48.1w / 20.5w) → 101 (54.7w / 20.5w; 98 after Phase 6 trims).
  - `hard`: 42 (48.7w / 19.5w) → 42 (53.5w / 19.4w).
  - **Total**: 47.6w / 20.2w → **54.2w / 20.3w** (55 items hardened across all
    8 domains, 89 `calibrated — no change`; all 55 cold-re-evaluated, 0 miskeys).

## Architectural and sourcing adjudications

- **Near-duplicate resolutions**:
  - `security-and-safety-005` / `claude-code-003`: complementary (`deny`-first
    precedence vs `bypassPermissions` carve-out); both kept.
  - `model-selection-and-optimization-007` / `-030` vs `-008`: `-007` and `-030`
    rewritten to usage-data diagnosis; redundant `-008` trimmed in Phase 6.
  - `security-and-safety-006` trimmed in Phase 6 to eliminate the 4th duplicate
    of "CLAUDE.md guides, hooks enforce" (kept in `agents-and-workflows-017`,
    `claude-code-006`/`-009`).
- **Reading documentation**: Append `.md` to `platform.claude.com/docs/en/...`
  and `code.claude.com/docs/en/...` URLs for deterministic markdown fetching.

## Maintenance audits

- **2026-09-13 — Figure-bearing baseline**: 5/5 Class 1 items confirmed intact
  (0.0% defect rate).
- **2026-09-17 — Source drift audit (v1.0)**: 0% blueprint drift; 44/44 live
  URLs; 2 MCP re-cites (`tools-and-mcps-008`, `-011`), 104 bumps, 0 defects.
- **2026-11-21 — Canonical URL update**: Re-cited 12 `/engineering/*` items to
  canonical `https://www.anthropic.com/research/*`; 94 bumps, 100% HTTP 200.
- **2026-12-09 — v1.1 Dec 7 migration (Phases 1–6)**:
  - *Phase 1*: Updated manifest to v1.1 Dec 7 PDF (`cc.sj-cdn.net`), 70-item
    exam, integer weights, removed `skills` arrays, temporarily demoted to `draft`.
  - *Phase 2*: Retired 5 dropped-topic items (`applications-039/-042/-043/-052`,
    `eval-006`), moved and renamed 26 items per D4a (full old→new ID map in git
    commit `9ab9914`), tagged all 101 remaining items with v1.1 `subdomain`s.
  - *Phase 3*: 17 rewrites + 4 sample-analogue reworks + 43 new items → 144
    items; fresh independent cold eval confirmed 56, refined 8, 0 miskeys.
  - *Phase 5*: Hardened 55 carried-over items across all 8 domains; fresh cold
    eval confirmed 49, refined 6, 0 miskeys.
  - *Phase 6*: Trimmed 4 surplus/duplicate items (`model-008/-034/-035`,
    `security-006`) → **140 exact**; verified all 61 live URLs (`check-sources`),
    passed `audit-coverage`, restored `status: "stable"`.
- **2026-12-10 — Sample-style alignment polish**: Removed all 54 residual
  `"since"`/`"because"` justification tails across 33 items, upgraded short/
  declarative items (`agents-028`, `applications-035`/`-047`, `claude-code-003`,
  `model-012`/`-015`, `prompt-005`/`-019`/`-021`, `security-005`/`-007`) to
  evidence-driven/action-oriented stems and options without changing tested
  facts or keys, and fixed the Section 7 reference above.
- **2026-12-10 — Option-closeness audit & selective artifact enrichment (`plans/artifact-scenarios-and-code-blocks.md` Phase 4)**:
  Audited all 8 domains one domain at a time (76 items modified total, 0 miskeys):
  - *Selective fenced artifacts (25/140 = 17.9%, under 20% soft ceiling)*:
    `agents-001/-009/-030/-034`, `applications-002/-005/-008/-059/-065`,
    `claude-code-003/-013`, `eval-003/-018`, `model-007/-014/-030`,
    `prompt-027/-028/-029/-030`, `security-003/-005`, `tools-002/-007/-020`.
    All 25 replace prose with compact 4–14 line blocks verified field-by-field
    against live vendor `.md` docs under Anchor 2 conceptual discrimination.
  - *Option-closeness & tail hardening (additional prose items)*:
    `agents-003/-004/-020/-022/-032`,
    `applications-003/-014/-047/-060/-062/-063/-064/-066/-067/-068/-070`,
    `claude-code-005/-007/-008/-009/-010/-012`,
    `eval-009/-010/-012/-014/-015/-016/-017/-019/-020`,
    `model-012/-016/-018`, `prompt-016/-020/-026`,
    `security-002/-009/-014/-017`,
    `tools-004/-006/-008/-011/-012/-014/-015/-017/-018/-019`.
  - *Independent cold evaluation (`evaluate-questions`, 76 items)*: Fresh
    per-domain subagents verified all 76 modified items against live docs (0
    miskeys): 59 `confirmed`, 15 `fixed-and-reconfirmed` (including re-citing
    `model-018` onto `thinking-steering-and-cost`), and 2 provenance findings
    (`tools-014`, `tools-015`) whose prior sources did not support their original
    tested claims—both items' tested facts were re-authored onto
    `features-overview` and `how-tool-use-works` and cold-confirmed back to
    `reviewed` (140/140 `reviewed`). Advisory `npm run check-claims -- ccdv-f`
    adjudicated clean (all 22 identifier notes are scenario names or cross-page
    distractor refs).

