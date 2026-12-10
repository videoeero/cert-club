# Plan: Claude Bank Style Alignment & Authoring-Defect Prevention

Status: PENDING (2026-12-10). `ccdv-f` completed in commit `62ab86c`. Phase 0
tunes the rule documents and skills so these defects stop being introduced;
Phases 1–4 cover `ccar-p`, `ccar-f`, `ccdv-p`, and `ccao-f`; Phase 5 tightens
the longest-option guard once `ccar-f` no longer needs the loose one.

Implement with `implement-phase` conventions. Complete phases in order, and mark
a phase `COMPLETE` only once its acceptance criteria pass. Run
`npm run sync-dates && npm run check` before marking any phase complete. Every
phase must respect `AGENTS.md` (including the calibration firewall),
`CONTRIBUTING.md`, and the per-bank nuances recorded below.

---

## Background & Audit Baseline (2026-12-10)

All five Claude certification manifests already point to the latest official
exam guide PDFs in force (the Dec 7, 2026 v1.1 revision applied only to
`ccdv-f`, `ccar-p`, and `ccao-f`; `ccar-f` v1.1 Nov 2026 and `ccdv-p` v1.0 Nov
2026 were not revised). Section 4–5 blueprint alignment (item counts, 120-minute
duration, domain names, domain weights) is **100% exact** across all four
remaining banks.

However, each exam's official sample items carry distinct stylistic nuances, and
each bank diverges from its own guide in different ways:

Figures below come from `node scripts/bank-metrics.mjs <slug>` plus a raw count
of option `text` matching `/\b(since|because|so that)\b/i` (and `/,\s+as\b/i`
in `ccdv-p`). The raw count is a triage list, not a drive-to-zero defect count
(see Guardrail 5). Stem word counts describe the current state only; they are
**not** targets (see Guardrail 3).

| Cert         | Status   | Official Samples (Parameters Only)                                                                                        | Bank Baseline (2026-12-10)                                                                                                                        | Primary Gaps vs. Own Guide                                                                                                                                                                    |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`ccar-p`** | `stable` | v1.1 Dec 7, Sec. 7: 3 items, scenario stems, 4 imperative action/trade-off options                                        | 140 qs, `-3.15` chars delta / `15.3%` longest-is-key / absolutes `25.3%`, 0 unique                                                                | 9 `since`/`because` option matches (4 qs); `review-progress.md` cites `Section 8` (lines 35, 125) instead of `Section 7` and states word-count targets                                        |
| **`ccar-f`** | `stable` | v1.1 Nov 2026, Sec. 9: 12 items (4 scenarios × 3), scenario stems with observed data, imperative remediation options      | 120 qs, **`+3.55` chars delta / `37.3%` longest-is-key** / absolutes `25.5%`, 0 unique; 31 single-select stems under 35 words (triage for recall) | **Highest priority:** longest-option tell; recall-style stems; 14 `since`/`because` (11 qs) + 19 `so that` (14 qs) triage matches (23 unique qs); 2 sample-analogue items (`tool-002`/`-012`) |
| **`ccdv-p`** | `stable` | v1.0 Nov 2026, Sec. 7: 3 items, production-scenario stems with concrete evidence, 4 imperative engineering-action options | 140 qs, `-1.83` chars delta / `13.5%` longest-is-key / absolutes `25.8%`, 0 unique                                                                | Some recall-style stems below the samples' scenario shape; 17 `since`/`because` + 1 `so that` + 1 `, as` option matches (10 unique qs); `review-progress.md` states word-count targets        |
| **`ccao-f`** | `draft`  | v1.1 Dec 7, Sec. 7: 3 items, workplace-scenario stems, 4 imperative practitioner-action options                           | 140 qs, `-1.38` chars delta / `15.7%` longest-is-key / absolutes `25.5%`, 0 unique                                                                | Many statement-style options where the samples use actions; 20 `since`/`because` (15 qs) + 7 `so that` (7 qs) triage matches (20 unique qs; at least one time-sense `"since Monday"`)         |

---

## Standing Guardrails (Apply to Every Phase)

1. **Calibration firewall (`AGENTS.md`):** Use only the structural parameters
   recorded above (stem shape, evidence type, option form). Never copy official
   sample text into the repo or working tree, never record or mirror what a
   sample tests, and never steer edits toward a sample's topic or angle.
2. **Preserve tested facts & keys:** Do not change `correct`, `subdomain`,
   `sourceUrl`, or the underlying technical fact being tested unless a genuine
   correctness error or calibration-firewall violation is discovered (in which
   case re-verify against live vendor docs).
3. **Scenario shape, not word count (`CONTRIBUTING.md` § Difficulty
   calibration):** Lift recall-style stems to scenario shape only where a
   concrete situation is what the key or a distractor turns on. Never add
   filler or stacked modifiers to reach a length. No stem-length floor or mean
   is an acceptance criterion; a cold read for plain English is.
4. **No stem telegraphing:** When adding concrete context to a stem, never
   enumerate symptoms or clues that directly give away the correct option or
   contradict a distractor's premise.
5. **Justification tails (`CONTRIBUTING.md` § Writing good questions):** Triage
   every `since`/`because`/`so that`/`, as` option match as a sorting list, not
   a drive-to-zero count. Move an extraneous distractor tail into
   `distractorNotes` (or drop it if already covered there), and move a keyed
   option's rationale into `explanation` — never into `hintText` on
   statement/action-style items or partial sets (per `CONTRIBUTING.md` § Bare
   option text and optional `hintText`, `hintText` is all-options-or-none on
   bare-name items only). Do not replace a removed tail with another causal
   tail (`", as ..."`, `"so that ..."`). Keep a clause that _is_ the claim (a
   distractor whose wrong reason is what makes it wrong, or a `"so that"`
   purpose clause integral to the action — while still trimming `"so that"`
   mechanism glosses that telegraph the key). Ignore time-sense `"since"`
   (`"since Monday"`).
6. **Length & qualifier discipline:**
   - Fix length bias by padding distractors with a substantive wrong detail or
     by trimming a bloated key, whichever reads better. Never pad with extra
     wording. Do not over-correct into a shortest-key tell; aim near chance
     (~25%) rather than pushing keys away from longest.
   - Avoid introducing absolute qualifiers (`always`, `never`, `only`, `must`,
     `every`, `cannot`, `all`, `any`, `no` — `ABSOLUTE_QUALIFIER_WORDS` in
     `schemas/question-bank.mjs`) into distractors. The `eliminate absolutes`
     baseline must not rise above the bank's 2026-12-10 baseline, with `0`
     unique solves.
7. **Independent re-review of edited items:** Any item whose stem or options
   are rewritten — **including any tail removal on a keyed option** — gets a
   cold `evaluate-questions` pass in a **fresh session or subagent** (without
   the rewrite rationale in context) in the same phase. If an item does not
   survive, set its `status` back to `draft`.
8. **Formatting & record parity:**
   - Keep inline code backticks consistent across stem and all options of any
     edited item.
   - After editing a bank, run `node scripts/bank-metrics.mjs <slug>` and update
     the bank's `review-progress.md` metrics snapshot (heading date, option
     length delta, longest-option-is-key, `"always longest"`, absolutes) plus a
     dated maintenance entry. `test/bank-metrics.test.mjs` pins no metric
     values for these four banks.
9. **Verification gate:** Every phase must end with
   `npm run sync-dates && npm run check` passing cleanly and a cold-read review
   of all modified stems and options.

---

## Phase 0: Prevention — Tune Rule Documents & Skills

Status: COMPLETE (2026-12-10)

**Goal:** Close the gaps in `CONTRIBUTING.md`, `AGENTS.md` and the skills that
let these defects in: the length tell, justification tails, the `hintText`
rule contradiction, recall-style stems, sample-angle leakage into review files,
and word counts read as targets. Runs first so Phases 1–4 apply the corrected
rules.

**Constraints (`test/skill-docs.test.mjs`):** every `skills/*/SKILL.md` is
capped at 110 lines, and `author-questions`, `evaluate-questions` and
`harden-domain-questions` already sit at the cap — every added line needs a
line removed or merged. Skills must not contain bare percentages or character
counts; thresholds live only in `CONTRIBUTING.md`. Skills stay procedural
wrappers and point at the document that owns each rule rather than restating
it (`AGENTS.md` § Agent workflows).

### Tasks

1. **Reconcile the trimming and padding rules.**
   - `CONTRIBUTING.md` § Writing good questions (key-length bullet): replace
     "padding distractors with equivalent qualifying clauses" with padding
     distractors with a substantive wrong detail, and allow trimming bloat
     from a key provided it stays faithful to the cited doc. Keep "never by
     trimming a key into inaccuracy".
   - `skills/author-questions/SKILL.md` § Stop and ask, the "Trimming a key"
     bullet, and its § Done when paragraph ("pad a distractor, don't touch a
     key"); `skills/evaluate-questions/SKILL.md` stage 6;
     `skills/harden-domain-questions/SKILL.md` stage 6; and
     `skills/add-option-hints/SKILL.md` stage 6: align all to the CONTRIBUTING
     wording — trim bloat, never into inaccuracy; pad with substantive wrong
     detail, never with extra wording.
2. **Make single-claim options a first-class rule and fix the `hintText`
   contradiction.**
   - `CONTRIBUTING.md` § Writing good questions (placed _above_ the enforced
     bias-guard bullets): add an owning bullet stating each option is one
     claim, covering trailing `"since…"`, `"because…"` and `"so that…"`
     justifications and the claim-clause exception. Fix the contradiction in
     § Difficulty calibration (lines 180–181, which currently says tails belong
     in `distractorNotes` or `hintText`, conflicting with lines 106–111's
     statement-style and all-options-or-none hint rules): route distractor
     tails to `distractorNotes` and key rationale to `explanation`, reserving
     `hintText` strictly for bare-name items carrying an all-options gloss set.
     Cross-reference from § Difficulty calibration (one owner, no duplicated
     wording).
   - `skills/evaluate-questions/SKILL.md` stage 4: add justification tails to
     what the distractor-quality judgement checks, pointing at that bullet.
   - `skills/author-questions/SKILL.md` stage 2 (where the bare-option-text
     rule already sits): name the single-claim rule alongside it.
3. **Add a stem-shape check to authoring.** `skills/author-questions/SKILL.md`
   stage 3: alongside the depth anchors, check that the stem is a situation the
   key or a distractor turns on, not a definition prompt, pointing at
   `CONTRIBUTING.md` ("Write the stem as a situation…") and
   `certs/ADDING-A-CERT.md` § Step 3.
4. **Specify the sample-inventory format.**
   - `AGENTS.md` § The calibration firewall: state that the guide's own sample
     questions are covered by the firewall and the extraction rule, and that a
     review file's sample inventory records per sample only its domain and
     shape parameters (stem form, evidence type, option form, how options
     are separated) — never the tested mechanism, scenario topic, or key.
   - `skills/extract-blueprint/SKILL.md` stage 3: point at that format.
   - `skills/condense-review-progress/SKILL.md` (invariant 5, line 34–35):
     replace `"mechanisms tested"` so "preserve the sample inventory" cannot be
     read as preserving mechanism/topic/key columns.
5. **Stop recorded lengths turning into targets.**
   - `AGENTS.md` § The calibration firewall (extraction rule) and
     `CONTRIBUTING.md` § Difficulty calibration: one sentence each that
     recorded stem/option lengths describe the samples and are never a floor or
     target; the "wordier" limit wins.
   - Reconcile the "Standing readability rule" in
     `certs/ccar-p/review-progress.md` (lines 147–151) and
     `certs/ccdv-p/review-progress.md` (lines 173–178) so they express plain
     English without prescribing `40–50` word stem / `12–18` word option
     targets, while keeping the `"do not push keys away from longest"`
     principle.
6. **Scrub existing sample inventories and outside-section sample leaks.**
   In the six banks whose `review-progress.md` records sample mechanisms,
   topics, or keys (`aws-clf-c02`, `ccao-f`, `ccar-f`, `ccdv-f` line 91,
   `ccdv-p`, `iaap-was`), reduce the sample inventory to domain mapping and
   shape parameters only. Do not re-open the samples to do this; reduce what
   is already recorded. Also remove outside-inventory leaks:
   - Delete `certs/ccao-f/review-progress.md` lines 75–77 (_"leaving one future
     slot for a two-layer-symptom item matching Sample 2"_).
   - Remove `certs/ccar-f/review-progress.md` line 104 (`_Originality note_`
     mapping `tool-...-002` and `tool-...-012` to Q2/Q9); Phase 2 reworks the
     items themselves.
   - Check `certs/aws-aif-c01/review-progress.md` line 58 so its calibration-set
     note does not record a specific item angle.
     (`ai-103`, `aws-dva-c03`, `az-900`, `ccar-p`, `sc-900` already have zero
     samples or parameters-only records.)
7. **Verify.** Run `npm run sync-dates && npm run check` (note: editing
   `review-progress.md` under `certs/` updates `manifest.updatedAt` on each
   touched bank, including non-Claude banks; `npm test` runs
   `test/skill-docs.test.mjs`, enforcing the 110-line cap and threshold scan).

### Acceptance Criteria

- `CONTRIBUTING.md`, `author-questions`, `evaluate-questions`,
  `harden-domain-questions`, and `add-option-hints` agree on trimming (bloat
  yes, inaccuracy no) and padding (substantive wrong detail, no extra wording);
  no remaining "equivalent qualifying clauses" wording.
- The single-claim rule has one owning bullet in `CONTRIBUTING.md` § Writing
  good questions, is referenced from `author-questions` and
  `evaluate-questions`, and no longer contradicts the `hintText` rules.
- `author-questions` checks stem shape; `extract-blueprint`,
  `condense-review-progress`, and `AGENTS.md` specify the parameter-only
  inventory format.
- `ccar-p` and `ccdv-p` `review-progress.md` no longer prescribe stem/option
  word-count targets.
- No `review-progress.md` sample inventory or coverage note names a sample's
  tested mechanism, scenario topic, key, or sample-matching slot.
- All skills within 110 lines with no bare percentages;
  `npm run sync-dates && npm run check` passes.

---

## Phase 1: `ccar-p` — Quick Cleanup & Record Parity

Status: COMPLETE (2026-12-10)

**Goal:** Close the minor residual gaps in the cleanest v1.1 bank (`ccar-p`)
while preserving its constraint/trade-off and governance framing. This phase is
small enough to edit directly; no `harden-domain-questions` pass.

### Tasks

1. Triage the 9 `since`/`because` option matches across 4 items in
   `certs/ccar-p/questions/*.json` per Guardrail 5. Rewrite extraneous tails as
   single-claim options; keep any clause that is the claim.
2. Run an independent cold `evaluate-questions` pass (fresh session/subagent)
   on any item where a keyed option or non-tail wording changed (e.g.,
   `solution-design-and-architecture-024`, where `because` sits only on the
   key) per Guardrail 7.
3. Fix both stale `Section 8` references (lines 35 and 125) in
   `certs/ccar-p/review-progress.md` to `Section 7`, confirmed against the live
   v1.1 guide PDF.
4. Run `node scripts/bank-metrics.mjs ccar-p`, update the metrics snapshot and
   maintenance log in `certs/ccar-p/review-progress.md`, and run
   `npm run sync-dates && npm run check`.

### Acceptance Criteria

- Every `since`/`because` option match in `ccar-p` is either rewritten or
  listed in the maintenance entry as a kept claim-clause; no `", as ..."` or
  `"so that ..."` justification substitutes introduced.
- Every item with a keyed-option edit or non-tail rewrite survived an
  independent `evaluate-questions` pass or is back at `draft`.
- `certs/ccar-p/review-progress.md` references `Section 7` only and matches
  live `bank-metrics.mjs` output.
- All 3 bias guards PASS; absolutes baseline ≤ `25.3%` with `0` unique solves.
- `npm run check` passes.

---

## Phase 2: `ccar-f` — Length-Bias Remediation, Firewall Rework, Recall Lift & Tail Triage

Status: COMPLETE (2026-12-10)

**Goal:** Eliminate the `37.3%` longest-option tell, rework the two
sample-analogue items (`tool-...-002`, `tool-...-012`) away from the sample
angles, triage the 14 `since`/`because` and 19 `so that` matches, and lift the
weakest recall-style stems to the scenario shape of `ccar-f`'s Section 9
samples.

**Parameters to match:** scenario stems that state observed data, followed by
four imperative remediation options of similar length. Plain English per
Guardrail 3.

**Vehicle:** Run tail triage, calibration-firewall rework, and length-bias
rebalancing directly across all five domains (do **not** gate these behind
`harden-domain-questions` Stage 0, since `ccar-f/review-progress.md` line 113
records the bank as already calibrated above the samples). Use
`harden-domain-questions` per domain (Stage 0 default: no change) strictly for
lifting genuine recall-style stems where an item is soft. Finish with an
**independent** cold `evaluate-questions` pass (fresh session/subagent) over
every rewritten item and every keyed-option edit.

### Tasks

1. **Tail triage:** Apply Guardrail 5 to the 14 `since`/`because` matches (11
   items) and 19 `so that` matches (14 items) across 23 unique items in
   `certs/ccar-f/questions/*.json`. Keep genuine purpose/claim clauses; strip
   extraneous justifications and mechanism glosses that telegraph the key
   (e.g., `agentic-architecture-and-orchestration-030`).
2. **Calibration-firewall rework:** Rework or replace
   `ccar-f-tool-design-and-mcp-integration-002` and
   `ccar-f-tool-design-and-mcp-integration-012` away from the sample angles,
   authoring from the blueprint task statements and public vendor docs without
   re-opening the samples. Audit the remaining items in the bank for any
   unrecorded sample-angle analogues and rework any found.
3. **Length-bias remediation:** Work through single-select items where the key
   is the longest option (41/110). Pad distractors with substantive wrong
   detail or trim bloated keys (Guardrail 6) until `longestOptionIsKey` is
   ≤ `25%` (at least 14 items fixed — near chance, avoiding a shortest-key tell)
   and `lengthBias.meanDelta` is ≤ `+0.5` chars.
4. **Recall-to-scenario lift:** Triage the 31 single-select stems under 35
   words (plus any other short/definitional stems) and convert only genuine
   recall checks to scenarios where a concrete situation is what the key or a
   distractor turns on (Guardrails 3–4).
5. **Independent re-review:** Run a cold `evaluate-questions` pass in a fresh
   session/subagent over every rewritten item and every keyed-option edit
   (Guardrail 7).
6. **Metrics & record sync:** Run `node scripts/bank-metrics.mjs ccar-f`,
   update `certs/ccar-f/review-progress.md` with fresh metrics (fixing the
   stale `+3.36` mean delta) and a dated maintenance note, and run
   `npm run sync-dates && npm run check`.

### Acceptance Criteria

- Every `since`/`because`/`so that` option match is rewritten or recorded in
  the maintenance note as a kept claim/purpose clause.
- `tool-...-002`, `tool-...-012`, and any other discovered sample-angle
  analogues are reworked away from the sample angles and verified against live
  docs.
- `longestOptionIsKey` ≤ `25%` and `lengthBias.meanDelta` ≤ `+0.5` chars.
- Absolutes baseline ≤ `25.5%` with `0` unique solves; all bias guards PASS.
- Every rewritten item and keyed-option edit survived an independent
  `evaluate-questions` pass or is back at `draft`.
- Cold read of modified items finds no filler, stacked modifiers, or
  telegraphing.
- `certs/ccar-f/review-progress.md` matches live `bank-metrics.mjs` output;
  `npm run check` passes.

---

## Phase 3: `ccdv-p` — Recall-to-Scenario Lift & Tail Triage

Status: COMPLETE (2026-12-10)

**Goal:** Bring `ccdv-p`'s remaining recall-style items closer to the shape of
its Professional-level Section 7 samples, and triage the residual
`since`/`because`/`so that`/`, as` matches.

**Parameters to match:** production-scenario stems carrying concrete
operational evidence (a trace, metric, eval result, or incident observation),
followed by four imperative engineering-action options. Plain English per
Guardrail 3.

**Vehicle:** Run tail triage directly across all domains (not gated by
`harden-domain-questions` Stage 0, since `ccdv-p` already sits at or above
sample depth). Use `harden-domain-questions` per domain (Stage 0 default: no
change) strictly for lifting genuine recall-style stems/options where an item
is soft. Finish with an **independent** cold `evaluate-questions` pass (fresh
session/subagent) over every rewritten item and every keyed-option edit.

### Tasks

1. **Tail triage:** Apply Guardrail 5 to the 17 `since`/`because` matches, 1
   `so that` match, and 1 `, as` match across 10 unique items in
   `certs/ccdv-p/questions/*.json`.
2. **Recall-to-scenario lift:** Within each domain's pass, convert
   recall-style stems and statement-style options to scenario stems with
   imperative action options only where the tested fact naturally sits in an
   operational decision (Guardrails 3–4).
3. **Independent re-review:** Run a cold `evaluate-questions` pass in a fresh
   session/subagent over every rewritten item and every keyed-option edit
   (Guardrail 7).
4. **Record sync:** Confirm `certs/ccdv-p/review-progress.md` cites `Section 7`
   (v1.0 Nov 2026), update metrics from `node scripts/bank-metrics.mjs ccdv-p`
   with a dated maintenance note, and run `npm run sync-dates && npm run check`.

### Acceptance Criteria

- Every `since`/`because`/`so that`/`, as` option match is rewritten or
  recorded as a kept claim/purpose clause.
- Bias guards PASS with `longestOptionIsKey` ≤ `25%` (no regression, without
  pushing keys away from longest); absolutes baseline ≤ `25.8%` with `0` unique
  solves.
- Every rewritten item and keyed-option edit survived an independent
  `evaluate-questions` pass or is back at `draft`.
- Cold read of modified items finds no filler, stacked modifiers, or
  telegraphing.
- `certs/ccdv-p/review-progress.md` matches live `bank-metrics.mjs` output;
  `npm run check` passes.

---

## Phase 4: `ccao-f` — Workplace-Action Alignment (Pre-`stable` Polish)

Status: COMPLETE (2026-12-10)

**Goal:** Align `ccao-f` (`draft` bank) with its non-developer `claude.ai`
practitioner sample shape — triage the 20 `since`/`because` and 7 `so that`
matches and shift statement-style options toward practitioner actions.

**Parameters to match:** workplace-scenario stems for a non-developer role,
followed by four imperative practitioner-action options. Keep language
accessible to non-developers; do **not** introduce Messages API / SDK /
developer jargon. Choose items to convert by option form (statement-style
where an action fits), not by topic.

**Vehicle:** Run tail triage and statement-to-action conversion directly across
all six domains (do **not** gate behind `harden-domain-questions` Stage 0,
since `ccao-f/review-progress.md` line 123 records D2 and D6 as deliberately
above the sample anchor). Use `harden-domain-questions` Stage 0 only where a
domain has genuinely soft stems. Finish with an **independent** cold
`evaluate-questions` pass (fresh session/subagent) over every rewritten item
and every keyed-option edit. This phase polishes style only; promotion to
`stable` remains a separate `audit-coverage` decision, and `manifest.status`
stays `"draft"`.

### Tasks

1. **Tail triage:** Apply Guardrail 5 to the 20 `since`/`because` matches (15
   items; at least one is time-sense `"since Monday"`) and 7 `so that` matches
   (7 items) across 20 unique items in `certs/ccao-f/questions/*.json`.
2. **Workplace-action conversion:** Across all six domains, convert
   statement-style options to practitioner actions where the tested fact
   naturally sits in a workplace decision (Guardrails 3–4).
3. **Independent re-review:** Run a cold `evaluate-questions` pass in a fresh
   session/subagent over every rewritten item and every keyed-option edit
   (Guardrail 7).
4. **Record sync:** Update `certs/ccao-f/review-progress.md` with fresh
   `node scripts/bank-metrics.mjs ccao-f` figures and a dated maintenance note
   listing the converted items, then run `npm run sync-dates && npm run check`.

### Acceptance Criteria

- Every `since`/`because`/`so that` option match is rewritten, recorded as a
  kept claim/purpose clause, or is time-sense.
- Every converted item is listed in the maintenance note; zero developer/API
  jargon introduced.
- Bias guards PASS with `longestOptionIsKey` ≤ `25%` (no regression, without
  pushing keys away from longest); absolutes baseline ≤ `25.5%` with `0` unique
  solves.
- Every rewritten item and keyed-option edit survived an independent
  `evaluate-questions` pass or is back at `draft`.
- `certs/ccao-f/review-progress.md` matches live `bank-metrics.mjs` output;
  `npm run check` passes.

---

## Phase 5: Tighten the Longest-Option Guard

Status: PENDING — depends on Phase 2 (`ccar-f` at ≤ `25%`).

**Goal:** Make the bank-level guard catch a length tell like `ccar-f`'s
without introducing high false-positive churn on unbiased banks. With four
options, chance puts the key as longest in about 25% of items; the current 45%
ceiling let `ccar-f` ship at 37.3%. At `0.33`, a 100-item unbiased bank has a
2.8% chance of tripping by random variance (vs. 10.4% at `0.30`; at `n=20` both
sit at 21.4%), `ccar-f`'s 37.3% tell is cleanly rejected, and `ai-103` keeps
4 questions of headroom. Baseline on 2026-12-10: every bank at or above the
20-item guard floor sits at or below 29% (`ai-103` 29%, `iaap-was` 27.7%), and
`az-900` is 33.3% (`4/12`, `advisory` below the 20-item minimum), so `0.33`
fails nothing once Phase 2 lands.

### Tasks

1. Change `LENGTH_BIAS_MAX_LONGEST_SHARE` in `schemas/question-bank.mjs` from
   `0.45` to `0.33`.
2. Update every place that states the limit: `CONTRIBUTING.md` (key-length
   bullet, "at most 45% of"), `certs/ADDING-A-CERT.md` (bias-guard list),
   `scripts/bank-metrics.mjs` if it echoes the figure, and the comments in
   `test/skill-docs.test.mjs` (line 48) and `test/bank-metrics.test.mjs` (line
   266). Adjust any test fixture whose expectation depends on the old ceiling.
3. Leave historical `review-progress.md` entries that quote 45% as-is — they
   record the rule in force at the time.
4. Run `node scripts/bank-metrics.mjs` across all banks and `npm run check`;
   run `npm run build` if anything under `src/` imports the constant.

### Acceptance Criteria

- The guard ceiling is 33% in the schema and in every current rule document.
- Every bank passes `guard longestOptionIsKey`; `npm run check` passes.
