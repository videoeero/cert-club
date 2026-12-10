# Plan: Exam-Realism Calibration — Artifacts, Stamina Controls & Option Closeness

Status: PENDING (2026-12-10). Follow-up to
`plans/claude-style-alignment-and-prevention.md`. Phase 1 adds accessible
fenced code block and inline code rendering to the quiz app (`src/`) with zero
new dependencies and no schema changes; Phase 2 adds a tighter pacing timer
mode and full-mock stamina guidance (`src/`); Phase 3 documents artifact
authoring rules; Phase 4 audits `ccdv-f` option closeness and adds selective
artifacts where reading one is part of the decision; Phase 5 conditionally
reviews `ccdv-p`, `ccar-f`, and `ccar-p` gated strictly on each bank's own
official exam guide.

Implement with `implement-phase` conventions. Complete phases in order, and mark
a phase `COMPLETE` only once its acceptance criteria pass. Phases touching
`src/` must pass `npm run check && npm run build` plus a visual smoke check;
content phases must pass `npm run sync-dates && npm run check`. Every phase must
respect `AGENTS.md` (including the calibration firewall), `CONTRIBUTING.md`, and
`certs/ADDING-A-CERT.md` Anchor 2.

---

## Background & Calibration Signal (2026-12-10)

Aggregate experiential feedback from colleagues and public exam-taker reports
after the Dec 7, 2026 v1.1 `ccdv-f` update (70 questions, 120 minutes, ~103
seconds/item) surfaced three distinct gaps relative to typical practice banks:

1. **Pacing & reading endurance:** Multiple candidates reported mental fatigue
   after ~25 questions and finishing with only ~4 minutes left under the
   120-minute clock; two senior engineers who scored 95–100% on shorter/older
   mocks failed the live exam.
2. **Code and JSON parsing under time pressure:** One colleague noted that some
   questions included code snippets, and a public passer report noted JSON
   blocks that slow parsing under the ~1.7-minute budget alongside all-or-
   nothing multi-select items. (Other artifact classes — config files, traces,
   eval outputs — are governed strictly by each exam's own official public
   guide, not by candidate reports.)
3. **Current bank & app state (measured 2026-12-10):**
   - `ccdv-f` already matches the v1.1 blueprint (140 items, 0 delta across all
     8 domains), is 100% scenario-based (~55w mean stem, ~140w mean item), has
     26.4% multi-select (including 10 select-THREE), and has no longest-option
     tell (`13.6%`).
   - **UI & artifact gaps:** **0 of 140** `ccdv-f` items contain a multi-line
     code or JSON block, and `src/components/QuizQuestion.tsx` (line 145) /
     `src/pages/ResultsPage.tsx` (line 56) render `question.stem` as plain text
     inside `<legend>` / `<h3>` (collapsing newlines and rendering existing
     backticks literally across 19 domain files / 110 questions).
   - **Stamina gap:** `TimeLimitMode` (`src/types.ts:89`) only supports
     `"default"` or `"none"`, offering no tighter-pace drill mode to train
     against exam-day reading fatigue.

**Firewall disposition:** One public Dec 7 passer comment also advertised a
competing mock bank (`aimockcerts.com`) and listed specific exam topics. Per
`AGENTS.md` § The calibration firewall, item/topic recollection from exam
passers is off-limits regardless of rewording; that topic list was
**deliberately excluded** from this plan and must not be used to select or
shape any question. Every artifact and edit in Phases 4–5 must derive strictly
from the official exam guide and the item's cited public vendor documentation.

**Design intent:** Keep prose in plain English (`CONTRIBUTING.md`: harder must
not mean convoluted or wordier) while training the real exam's **pacing
stamina**, **close-option discrimination**, and **fast visual parsing of
authentic code/JSON/structured artifacts** without turning items into syntax
trivia (`ADDING-A-CERT.md` Anchor 2).

---

## Standing Guardrails (Apply to Every Phase)

1. **Zero new runtime dependencies & no `dangerouslySetInnerHTML`:** Parse
   fenced code blocks and inline code spans in a small pure TypeScript module
   and render native React elements (`<p>`, `<pre><code>`, `<code>`).
2. **No schema change:** `stem`, `options[*].text`, `options[*].hintText`, and
   `explanation` remain plain strings (`schemas/question-bank.mjs` unchanged).
   Fenced blocks (` ```lang\n...\n``` `) in `stem` stay backwards-compatible
   with every existing bank and render natively inside `src/lib/claude.ts`
   markdown exports.
3. **Accessible HTML & token discipline:**
   - Never nest `<pre>` or `<p>` inside `<legend>` or `<h3>`.
   - On multi-block stems, label the option `<fieldset>` from the **closing
     question paragraph** (so screen-reader users hear the actual question when
     entering the options) and associate the preceding context + artifact block
     plus the selection instruction via `aria-describedby`.
   - Use existing semantic tokens from `src/styles/tokens.css`
     (`--surface-sunken`, `--border-default`, `--text-strong`, `--radius-md`)
     plus a new `--font-mono` typography token. Zero colour literals outside
     `src/styles/themes.css` (`test/tokens.test.mjs`).
4. **Anchor 2 conceptual discrimination (`certs/ADDING-A-CERT.md`):** Artifacts
   raise analytical and visual-parsing difficulty, never syntax or typo trivia.
   Every artifact-backed item must turn on a conceptual architectural, runtime,
   security, or behavioral decision visible in the artifact — never "spot the
   missing comma" or "recall an exact flag string."
5. **Artifacts replace prose, not stack on top of it:** When converting an item
   to include a fenced block, trim the surrounding prose to a brief context
   lead and direct closing question so the artifact carries the evidence
   instead of duplicating it. Do not narrate the artifact's defect in prose
   above the block, and do not bolt 4–14 lines of code onto an already
   55-word prose stem.
6. **Calibration firewall (`AGENTS.md`):** Use only aggregate experiential
   signals (pacing, fatigue, option closeness, presence of code/JSON blocks).
   Do not use the excluded Reddit topic list, third-party mocks, or official
   sample angles. Select candidate items and artifact types strictly from each
   domain's official blueprint and existing cited public vendor documentation
   (`sourceUrl`).
7. **Factual provenance & independent cold evaluation:** Because
   `scripts/check-claims.mjs` excludes `stem`, every API field, config key,
   enum value, and behavior in an added artifact must be verified against the
   live `sourceUrl` while authoring, and every modified item must pass a cold
   `evaluate-questions` review in a **fresh session or subagent** (without the
   authoring rationale in context).
8. **Bias & record parity:** Preserve `correct`, `domain`, `subdomain`, and
   `sourceUrl` unless a genuine factual error surfaces. Maintain all bias
   guards, `eliminate absolutes` baselines (`0` unique solves), and
   `review-progress.md` metrics parity. Note that `test/bank-metrics.test.mjs`
   (lines 643–654) pins exact `ccdv-f` option-length metrics — update those
   pinned assertions only if `ccdv-f` option text changes, and verify they
   match `review-progress.md`.

---

## Phase 1: UI — Fenced Code Blocks & Inline Code Rendering

Status: COMPLETE (2026-12-10)

**Goal:** Enable clean, accessible, theme-aware rendering of multi-paragraph
stems, fenced code/JSON/structured blocks, and inline `` `code` `` spans in
both active quiz sessions and results review, without breaking existing
single-paragraph questions, existing backtick-bearing items, or focus
management.

### Tasks

1. **Add pure parser (`src/lib/rich-text.ts`):**
   - `parseInlineRuns(text: string)` → array of
     `{ type: "text"; value: string } | { type: "code"; value: string }`
     splitting single-backtick `` `...` `` spans while leaving unmatched
     backticks as plain text.
   - `parseRichBlocks(text: string)` → array of
     `{ type: "paragraph"; runs: InlineRun[] } | { type: "code"; language: string | null; content: string }`
     normalizing `\r\n` to `\n`, splitting paragraphs on blank lines (`\n\n`),
     and extracting fenced blocks (` ```[lang]\n...\n``` `). Inside fenced
     blocks, content stays literal (no inline backtick parsing). Unclosed
     fences fall back safely to plain paragraph text.
   - Keep the module free of React/DOM imports so `node --test` can import it
     directly (matching `src/lib/quiz.ts` and `src/lib/claude.ts`).
2. **Add monospace design token (`src/styles/tokens.css`):**
   - Define `--font-mono` (system monospace stack: `ui-monospace`,
     `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, monospace). Do not add
     colour literals outside `src/styles/themes.css`.
3. **Add shared renderer (`src/components/RichText.tsx` and
   `src/components/RichText.module.css`):**
   - `<InlineRichText text={...} />` rendering text and styled inline `<code>`
     spans (using `--font-mono`, `--surface-sunken`, `--border-subtle`).
   - `<RichStem text={...} headingAs="h2" | "h3" headingId={...} promptId={...} contextId={...} />`
     (or equivalent clean API):
     - **Single-paragraph stem:** renders one `<h2|h3 id={headingId}>` with
       `<InlineRichText />` — visually and semantically identical to today.
     - **Multi-block stem:** renders preceding context paragraph(s) and fenced
       code block(s) inside a container (`id={contextId}`), with fenced blocks
       as `<div className={styles.codeBlock}>` (optional subtle `aria-hidden`
       language badge + `<pre className={styles.codePre}><code>…</code></pre>`
       using `overflow-x: auto`, `max-width: 100%`, `--surface-sunken`,
       `--border-default`, `--font-mono`), and renders the **closing question
       paragraph** as the `<h2|h3 id={promptId}>` (or assigns `headingId` to
       the opening heading and `promptId` to the closing question so the
       `<fieldset>` labels from the actual question).
4. **Update `src/components/QuizQuestion.tsx` and
   `src/components/QuizQuestion.module.css`:**
   - Render the stem via `<RichStem headingAs="h2" ... />` **above**
     `<fieldset>` so `<pre>` and `<p>` are never nested inside `<legend>`.
   - On `<fieldset>`, set `aria-labelledby` to the closing question's ID
     (`promptId` for multi-block stems, `headingId` for single-paragraph stems)
     and `aria-describedby` to `${contextId} ${instructionId}` (when
     multi-block) or `${instructionId}` (when single-paragraph), with a
     visually-hidden `<legend>` fallback if needed. Preserve `fieldsetRef`
     focus-on-question-change behavior.
   - Render `option.text`, `option.hintText`, and `question.explanation` using
     `<InlineRichText />` (including inside `<s>` when an option is struck
     through).
5. **Update `src/pages/ResultsPage.tsx` and `src/pages/ResultsPage.module.css`:**
   - Replace `<h3>{question.stem}</h3>` with `<RichStem headingAs="h3" ... />`
     so multi-block stems and code blocks render cleanly on the results review
     screen without nesting `<pre>` inside `<h3>`.
   - Render `option.text`, `option.hintText`, and `question.explanation` with
     `<InlineRichText />`.
6. **Audit existing backtick-bearing items across the corpus:**
   - Across all 12 banks, 110 existing questions across 19 domain files already
     use backticks in rendered fields (`stem`, `options`, `hintText`,
     `explanation`; verified 0 unpaired backticks on 2026-12-10).
   - Add a test or verification script checking that `parseRichBlocks` /
     `parseInlineRuns` parses every shipped question across `certs/` with zero
     unclosed fences, zero unintended code spans, and clean round-trip text.
   - Spot-check representative existing backtick-heavy items (e.g. from
     `ccdv-f` and `iaap-was`) in `npm run dev` to confirm visual alignment,
     line wrapping, and strikethrough readability.
7. **Add unit tests (`test/rich-text.test.mjs`):**
   - Cover plain single-paragraph stems, multi-paragraph stems, fenced code
     blocks with and without language tags, JSON/code blocks containing
     backticks or blank lines inside fences, CRLF normalization, unclosed
     fences, inline `` `code` `` spans, unmatched backticks, and confirm
     `formatQuestionForClaude` preserves fenced code blocks intact.
8. **Verify:**
   - Run `npm run check && npm run build`.
   - Smoke-test in `npm run dev` across light theme, dark theme, desktop, and
     mobile (`<= 40rem`) to verify contrast, horizontal `<pre>` scrolling
     without card overflow, keyboard focus, screen-reader `aria-labelledby` /
     `aria-describedby` wiring, and results review rendering.

### Acceptance Criteria

- Zero new runtime dependencies and zero `dangerouslySetInnerHTML` calls.
- Multi-paragraph stems and fenced code blocks render cleanly in both
  `QuizQuestion` and `ResultsPage`, with no `<pre>` or `<p>` nested inside
  `<legend>` or `<h3>`.
- On multi-block stems, `<fieldset>`'s accessible name comes from the closing
  question (`aria-labelledby`), with the preceding context/artifact and
  selection instruction linked via `aria-describedby`.
- All 110 existing backtick-bearing questions across the corpus parse and
  render cleanly with no visual regressions (including struck-through options).
- Code blocks scroll horizontally on narrow viewports (`<= 40rem`) without
  overflowing the card, and look legible in both light and dark themes.
- `test/rich-text.test.mjs` and `test/tokens.test.mjs` pass;
  `npm run check && npm run build` passes cleanly.

---

## Phase 2: UI — Pacing & Stamina Controls

Status: COMPLETE (2026-12-10) — independent of Phase 1 (can run immediately after Phase 1).

**Goal:** Give learners concrete tools to train for exam-day pacing and
fatigue (directly addressing the 70q/120m endurance wall reported by
candidates): a tighter time-limit option and explicit guidance to rehearse with
full exam-length timed mocks.

### Tasks

1. **Extend `TimeLimitMode` (`src/types.ts` & `src/lib/storage.ts`):**
   - Extend `TimeLimitMode` from `"default" | "none"` to
     `"default" | "tight" | "none"`.
   - Accept `"tight"` in `src/lib/storage.ts` while staying 100%
     backwards-compatible with existing `"default"`, `"none"`, and `undefined`
     entries in `localStorage`.
2. **Add pure duration helper (`src/lib/time.ts`):**
   - Export `effectiveTimeLimitMinutes(examDurationMinutes: number | undefined, mode: TimeLimitMode | undefined): number | undefined`:
     - `"none"` or missing `examDurationMinutes` → `undefined`
     - `"tight"` → `Math.max(1, Math.round(examDurationMinutes * 0.8))` (20%
       less time — e.g., 120 min → 96 min, ~82 seconds/item on a 70-item mock)
     - `"default"` or `undefined` → `examDurationMinutes`
3. **Wire `"tight"` mode and stamina guidance through the UI:**
   - `src/components/QuizSetupForm.tsx`:
     - Add a `"Tight (${tightMinutes} min — 80%)"` radio option under the
       **Time limit** fieldset (_"20% less time than the official exam to build
       pacing stamina."_).
     - In `sessionInstructions`, when `manifest.examQuestionCount` and
       `manifest.examDurationMinutes` are present, add a concise bullet
       recommending full exam-length (`examQuestionCount` questions) timed
       sessions with **At the end** reveal mode to rehearse exam-day endurance.
   - `src/pages/QuizSessionPage.tsx` and `src/pages/ResultsPage.tsx`:
     - Use `effectiveTimeLimitMinutes(...)` everywhere the countdown timer,
       `QuizProgress`, and results time-limit summary compute the session limit
       (labeling `"tight"` clearly on `ResultsPage`, e.g.
       `of 96 min tight limit`).
4. **Add unit tests (`test/time.test.mjs` & `test/storage.test.mjs`):**
   - Test `effectiveTimeLimitMinutes` for `"default"`, `"tight"`, `"none"`,
     `undefined`, and rounding edge cases.
   - Test saving and reloading attempts and paused sessions with
     `timeLimitMode: "tight"`.
5. **Verify:**
   - Run `npm run check && npm run build`.
   - Smoke-test `"default"`, `"tight"`, and `"none"` modes in `npm run dev`
     (setup form → active timer → pause/resume → results summary).

### Acceptance Criteria

- `"tight"` time limit mode works end-to-end (setup, countdown timer,
  pause/resume, results display, `localStorage` persistence) with zero
  breaking changes to stored sessions.
- `QuizSetupForm` recommends full exam-length timed runs (`revealMode: "end"`)
  for stamina whenever `examQuestionCount` and `examDurationMinutes` exist.
- Unit tests in `test/time.test.mjs` and `test/storage.test.mjs` pass;
  `npm run check && npm run build` passes cleanly.

---

## Phase 3: Document Artifact Authoring Rules

Status: COMPLETE (2026-12-10) — depends on Phase 1.

**Goal:** Record clear, durable rules for code/JSON/structured artifacts in the
authoritative repo docs so future authors and skills produce compact,
conceptual, source-verified artifacts that replace prose rather than inflating
reading load.

### Tasks

1. **Update `CONTRIBUTING.md` (§ Writing good questions & § Difficulty
   calibration):**
   - Add concise guidance on embedding structured artifacts (` ```json`,
     ` ```python`, ` ```typescript`, ` ```bash`, ` ```text`) in `stem`:
     - Add an artifact **only** where reading it is genuinely part of the
       practitioner's decision (no arbitrary quotas).
     - Keep artifacts compact (~4–14 lines) and let the artifact **replace**
       prose rather than stacking on top of a long prose stem; do not summarize
       the artifact's defect away in the lead sentence.
     - Keep discrimination conceptual (`ADDING-A-CERT.md` Anchor 2): diagnose
       the behavioral, architectural, or security consequence — never syntax or
       typo recall.
     - Verify every documented field name, enum, and structure against the
       cited `sourceUrl` (noting `check-claims` skips `stem`, so cold
       `evaluate-questions` against the live page is mandatory).
2. **Update `certs/ADDING-A-CERT.md` (§ Step 3):**
   - Note in the `stem` field guidance that multi-paragraph stems (`\n\n`),
     fenced code blocks (` ```lang `), and inline `` `code` `` spans are
     supported by the app renderer.
3. **Verify:** Run `npm run check`.

### Acceptance Criteria

- `CONTRIBUTING.md` and `certs/ADDING-A-CERT.md` document fenced artifact
  format, prose-replacement discipline, Anchor 2 boundaries, and live source
  verification.
- `npm run check` passes.

---

## Phase 4: `ccdv-f` — Option-Closeness Audit & Selective Artifact Enrichment

Status: COMPLETE (2026-12-10) — depends on Phases 1 and 3 (and recommended after Phase 0 of
`plans/claude-style-alignment-and-prevention.md`).

**Goal:** Bring `ccdv-f` closer to the live Dec 7 exam's real difficulty on
both axes surfaced by candidates: (1) ensuring distractors sit close enough
together that items cannot be solved on quick elimination alone, and (2)
replacing prose descriptions with compact, authentic code/JSON/structured
artifacts **only where inspecting an artifact is genuinely part of the
decision** (soft ceiling: at most ~20% of the 140-item bank; default outcome
for any item: keep prose).

### Tasks

1. **Log the Dec 7 aggregate signal (`certs/ccdv-f/review-progress.md`):**
   - Under `## Calibration`, add a concise **Aggregate experiential signal
     (2026-12-10)** bullet recording only the aggregate Dec 7 candidate signals
     (tighter 70q/120m pacing, reading fatigue past Q25, code/JSON snippets
     under time pressure, and candidates passing easier mocks still failing
     live) under `AGENTS.md` § The calibration firewall. Explicitly note that
     a promotional Reddit commenter's topic list was excluded per the firewall.
2. **Domain-by-domain closeness audit & selective artifact pass (one domain per
   invocation):**
   - Work through the eight `certs/ccdv-f/questions/*.json` files one domain at
     a time (never whole-bank in one session).
   - **Step A — Option-closeness check:** Inspect every item in the domain for
     soft distractors that eliminate on instinct rather than forcing separation
     between at least two defensible answers (`CONTRIBUTING.md` § Writing good
     questions & § Difficulty calibration). Tighten soft distractors into real
     near-misses grounded in vendor docs without adding convoluted prose or
     wordiness.
   - **Step B — Selective artifact conversion (soft ceiling ≤ 20% bank-wide):**
     For items whose existing blueprint objective and cited `sourceUrl`
     naturally involve reading an API payload, schema, config, code snippet, or
     structured output (chosen strictly from the official Dec 7 exam guide and
     each item's own `sourceUrl` — never from outside topic lists):
     1. Fetch the item's cited `sourceUrl` (using `.md` on
        `platform.claude.com` / `code.claude.com`) and verify exact field names
        and documented behavior.
     2. Replace the descriptive prose in `stem` with a crisp 1–2 sentence
        context lead + compact 4–14 line fenced block + direct closing question
        (Guardrail 5: artifact replaces prose rather than stacking onto a
        55-word stem, and does not telegraph the defect in prose).
     3. Verify Anchor 2: discrimination remains strictly conceptual, never
        syntax or typo recall.
     4. Keep `correct`, `domain`, `subdomain`, and `sourceUrl` intact unless a
        genuine factual error surfaces.
3. **Independent cold evaluation (`evaluate-questions`):**
   - In a **fresh session or subagent** (without the rewriting context), cold-
     evaluate every modified item against its live `sourceUrl`, explicitly
     auditing every field name, JSON structure, config key, and code behavior
     inside any fenced artifact, plus any tightened distractors. Fix or demote
     to `draft` any item that fails.
4. **Advisory claim check, metrics sync & pinned test update:**
   - Run `npm run check-claims -- ccdv-f` and adjudicate any findings.
   - Run `node scripts/bank-metrics.mjs ccdv-f`, update
     `certs/ccdv-f/review-progress.md` (metrics snapshot + dated maintenance
     entry listing every hardened and artifact-enriched item ID), and update
     `test/bank-metrics.test.mjs` (lines 643–654) only if option edits shifted
     `ccdv-f`'s pinned metrics.
   - Run `npm run sync-dates && npm run check`.
   - Smoke-check several artifact items live in `npm run dev` (light + dark +
     mobile).

### Acceptance Criteria

- Every `ccdv-f` domain underwent an option-closeness audit; items solvable by
  quick elimination had weak distractors tightened into documented near-misses
  without adding convoluted wording.
- Artifact conversions stay within the soft ceiling (≤ 20% of the bank, i.e.,
  ≤ 28 items), only appear where reading an artifact is genuinely part of the
  decision, replace prose rather than stacking onto long prose stems, and
  derive strictly from `ccdv-f`'s official guide and cited docs (zero use of
  the excluded Reddit topic list).
- Zero syntax/typo-trivia items (Anchor 2) and zero prose telegraphing.
- Every modified item survived an independent fresh-session
  `evaluate-questions` pass (140/140 `reviewed`, 0 miskeys).
- All 3 bias guards PASS; `longestOptionIsKey` ≤ `25%`; absolutes baseline
  ≤ `25.0%` with `0` unique solves.
- `certs/ccdv-f/review-progress.md` records the aggregate Dec 7 signal, lists
  all modified IDs, and matches live `bank-metrics.mjs` output (and
  `test/bank-metrics.test.mjs`).
- `npm run sync-dates && npm run check` passes.

---

## Phase 5: Conditional Artifact Review for `ccdv-p`, `ccar-f`, and `ccar-p`

Status: PENDING — depends on Phase 4 and on completing Phases 1–3 of
`plans/claude-style-alignment-and-prevention.md` (so style and artifact edits
do not collide).

**Goal:** Evaluate whether `ccdv-p`, `ccar-f`, or `ccar-p` warrant selective
fenced artifacts, **gated strictly on each bank's own official exam guide**
(stated item format and sample parameters). Default outcome for any bank whose
guide does not call for structured code/artifact blocks is **no change**.
Explicitly excludes `ccao-f` (non-developer `claude.ai` practitioner exam).

### Tasks

1. **Per-bank guide gate (before any edits):**
   - For each of `ccdv-p`, `ccar-f`, and `ccar-p`, check its official exam
     guide's item-format description and recorded sample parameters in
     `review-progress.md`.
   - Record a clear go/no-go disposition per bank. If a bank's guide does not
     use code/JSON/structured artifact blocks, leave it untouched and record
     why.
2. **Selective domain-by-domain conversion (only for banks that pass the
   gate):**
   - Apply the same rules as Phase 4: no arbitrary quota, soft ceiling ≤ 20%,
     add an artifact only where reading one is genuinely part of the decision,
     replace prose rather than stacking onto long stems, and verify every
     artifact field against the item's live `sourceUrl` (Anchor 2 conceptual
     discrimination only).
3. **Independent cold evaluation & record sync (for any modified bank):**
   - Run an independent fresh-session `evaluate-questions` pass over every
     modified item (`--diff`), run `npm run check-claims -- <slug>`, update
     `review-progress.md` with fresh `bank-metrics.mjs` output and modified
     IDs, and run `npm run sync-dates && npm run check`.

### Acceptance Criteria

- Every decision to modify or skip `ccdv-p`, `ccar-f`, and `ccar-p` is
  grounded in that bank's own official exam guide and recorded in its
  `review-progress.md`; `ccao-f` remains untouched with zero code/JSON blocks.
- Any modified bank satisfies the prose-replacement rule, soft ceiling (≤ 20%),
  Anchor 2 conceptual discrimination, independent fresh-session
  `evaluate-questions` pass, all bias guards (including the tightened `0.33`
  longest-option ceiling once Phase 5 of
  `plans/claude-style-alignment-and-prevention.md` lands), and
  `npm run sync-dates && npm run check`.
