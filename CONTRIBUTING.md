# Contributing

Thanks for helping improve Cert Club. Contributions to the app and its
question banks are welcome, provided they follow the source boundary in the
README.

## Question content requirements

- Questions must be original. Do not submit exam dumps, reconstructed exam
  items, or text copied from a paid or gated course.
- Every question must cite a public source that anyone can access without an
  account or paid subscription.
- A valid citation identifies the official documentation or exam
  guide/blueprint URL, the relevant section or topic, and the date it was
  checked. A bare home-page link or an uncited claim is not sufficient.
- The source must be published by whoever owns the fact. Open is not enough:
  a vendor's exam guide re-hosted in someone's public repository is a copy,
  and a copy can be stale or edited. Cite the vendor's own page.
- **Check the vendor's profile in [`certs/VENDORS.md`](certs/VENDORS.md)
  before citing a host for the first time.** It records which of each vendor's
  hosts are citable and, more importantly, which must *not* be — legacy
  redirects, and properties that keep superseded guide revisions live. Those
  pass every rule in this list and are still wrong, and nothing under `certs/`
  would reveal it.
- **Cite the URL that serves the page, not one that redirects to it.** Vendor
  docs get reorganised, and a legacy URL degrades quietly: at the time of
  writing `docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview`
  still answers, but lands on `code.claude.com/docs` — a section root, which
  no longer establishes the specific claim. Follow the redirect while you are
  reading the page and record where you actually landed. (This applies to new
  citations. Existing ones that have since started redirecting are a
  pin-versus-float judgement for a source audit, not a bulk rewrite.)
- **Explanations and free-text fields must be sourced, not just the answer
  key.** Explanations should show why the correct answer is correct and, when
  useful, why the distractors are wrong. Any claim in `explanation`,
  `distractorNotes` or `sourceNote` presented as documented must be supported by
  the cited page, and so must the text and any `hintText` of options named in
  `correct` — a distractor may assert a falsehood by design, a keyed option may
  not.
  *Supported* includes a direct arithmetical identity of a documented mechanism
  (`0.1x the base input price` restated as `10% of the base input price`); it
  does not extend to inverting, rounding or re-scoping that mechanism —
  except in option text, where *Derived figures* below permits the inversion.
- **Text in quotation marks must be verbatim on the cited page.** Do not put
  quotes around a paraphrase or a summary.
- **Figures — percentages, durations, prices, limits — are the highest-risk
  class**, because vendors delete them. The page's own mechanism wording (cache
  reads billed at a tenth of the base input price) survives a rewrite that strips
  the marketing number ("90% discount"); prefer it everywhere, and note that a
  multiplier stated as an equivalent fraction of the same base quantity is the
  same figure, while its inverse is a different one.
  - *Derived figures:* In option text, derived arithmetic — inverting `0.1x` into
    a "90% discount" — is permitted, because making the candidate compute the
    consequence is the point of the item. In `explanation` and `distractorNotes`
    it is not: ground the claim in the documented mechanism rather than asserting
    derived shorthand as vendor fact.
  - *Do not fuse a mechanism with a benchmark:* a fixed pricing rule and an
    empirical range measured in a write-up are different claims. Do not combine
    them (`0.1x` pricing plus a 79–90% measured cache share becoming "up to a 90%
    read discount"), and do not restate an empirical ceiling ("costs by up to
    90%") as an unconditional property of the feature.
  - *Scenario parameters:* numbers the stem introduces to define the problem
    instance — request volumes, traffic shares, latency SLAs — may be echoed in
    the explanation to trace the scenario's arithmetic, and need no citation,
    provided they are not dressed up as vendor guidance or as benchmarks.
- **Cross-page facts belong to distractors, not to the citation.** A distractor
  or a `distractorNotes` entry may use a genuine fact from another official
  vendor page to explain why an alternative fails — the Batch API's 50% discount
  and 24-hour turnaround, say, in an interactive-latency scenario. It must be
  accurate where it is documented, and the note must not attribute it to the
  question's own `sourceUrl`.

Pull requests containing confidential exam material, paywalled or gated
course content, missing provenance, or copied questions will be closed without
review.

## Writing good questions

A question is only useful if it can be answered *by knowing the material* and
not by anything else. The rules below are what stops a bank from being
solvable on pattern alone; the ones marked *Enforced* are checked by
`npm run check`, so breaking them fails CI rather than review.

- **Distractors must be wrong for an interesting reason.** A plausible wrong
  answer states something a competent reader might actually believe — usually
  a real mechanism applied to the wrong situation, or an intuition the docs
  explicitly overturn. Record that reason in `distractorNotes`.
- **Aim for one clearly wrong option, one confidently wrong, and two that
  are genuinely hard to separate.** An item where three options are throwaways
  tests nothing but reading speed.
- **No facepalm options.** "Clearly wrong" means a claim a real practitioner
  could hold and the docs overturn — not an option no one would ever pick
  ("merge the AI-generated PR without reviewing or testing it"). Real exams do
  ship options like that; they are free eliminations and add nothing here but
  reading load. Every option should cost the candidate a decision.
- **Bare option text and optional `hintText`.** Option `text` should be the bare
  service or tool name matching the live exam format (parenthetical acronym
  expansion allowed, e.g. "AWS Database Migration Service (AWS DMS)").
  Explanatory glosses ("..., which is a managed ETL service") belong in the
  optional `hintText` field, revealed by a candidate toggle during practice.
  Glosses in `hintText` are option claims — they follow the same sourcing rule
  as `text` (see *Explanations and free-text fields* above: a keyed option's
  hint must be supported by the question's own cited page; a distractor's may
  draw on another official page per *Cross-page facts*). `check-claims` reads
  them, but only on the `.md`-serving hosts it fetches — elsewhere it reports
  inconclusive, so a quiet run is not verification. Statement-style options
  whose text IS the answer content ("Security groups are stateful firewalls,
  so…") stay intact in `text` with no `hintText`. Three rules keep a hint from
  answering the item:
  - *All options or none.* Within one item, gloss every option or none of them;
    a partial set telegraphs which options the author thought needed defending.
  - *Define, don't adjudicate.* A gloss says what the mechanism does, never
    whether it fits the stem's scenario.
  - *Don't move the tells into the hint.* The bias guards below read option
    `text` only, never `hintText`. A gloss set where only the key's hint lacks
    an absolute qualifier, or where the key's hint is conspicuously the longest,
    reintroduces the pattern the guards exist to remove.
- **Keep each option to one claim.** A trailing `"since…"`, `"because…"`, or
  `"so that…"` justification tail belongs in `distractorNotes` for distractors
  and in `explanation` for keyed options, not in option `text` — reserve
  `hintText` strictly for bare-name items carrying an all-options gloss set.
  The exception is a clause that _is_ the claim: a distractor whose wrong
  reason is what makes it wrong (`"…because a refusal signals harmless
  content"`), or a `"so that…"` purpose clause integral to an action rather
  than a mechanism gloss that telegraphs the key.
- **Do not let the correct answer be the longest option.** Keys tend to grow
  because they carry the source doc's full hedged claim while distractors get
  written as crisp wrong assertions. Fix this by padding distractors with a
  substantive wrong detail (never extra wording) or by trimming bloat from a
  key provided it stays faithful to the cited doc — never by trimming a key
  into inaccuracy; fidelity to the cited doc outranks cosmetic balance.
  *Enforced bank-wide: mean key length may not exceed mean distractor length by
  more than 10 characters in either direction, and the key may be the single
  longest option in at most 33% of single-select items (at the 20-item guard
  floor, a small unbiased bank can hit 33% by chance, so check balance early
  when expanding a new bank).*
- **Do not let the key be the only option without an absolute qualifier**
  (`always`, `never`, `only`, `must`, `every`, `cannot`, `all`, `any`, `no`).
  Distractors carry these far more often than keys do, for a good reason — a
  docs page hedges where it is accurate, and a distractor is frequently wrong
  precisely because it over-claims — so the general skew is left alone. But
  when the key is the *sole* survivor of crossing out the absolutes, the item
  answers itself with no knowledge of the subject. Fix it by softening one
  distractor so it is wrong on substance rather than on style, or by adding a
  qualifier to another option where it is true; never by hedging the key into
  a weaker claim than its source supports. *Enforced per question,
  single-select only.*
- **Vary the answer position.** No single position may hold more than 50% of
  single-select answers. *Enforced.*
- **Do not make a multi-select key the leading run of options** (`a`+`b`, or
  `a`+`b`+`c`), which is guessable from position alone. *Enforced.*
- **Write the stem as a situation, not a definition prompt.** "A team observes
  X and wants Y — what explains it?" discriminates better than "What is X?"
- **Structured artifacts in stems.** Stems support fenced blocks (such as
  `` ```json ``, `` ```python ``, `` ```typescript ``, `` ```bash ``,
  `` ```text `` — any language tag is accepted and shown as a label only; place
  opening and closing fences unindented, on their own lines, as indented,
  unclosed, or inline fences render as plain text) and inline `` `code` `` spans. Four rules keep them
  useful:
  - *Only where reading the artifact is the decision.* Include a code, JSON,
    config, or output snippet only when inspecting it is genuinely part of the
    practitioner's judgement — never to hit a quota.
  - *Replace prose, do not stack on top of it.* Keep artifacts compact
    (~4–14 lines) with a brief context lead and direct closing question so the
    snippet carries the evidence instead of duplicating a long prose stem, and
    do not narrate the defect away in the lead sentence.
  - *Keep discrimination conceptual* ([`certs/ADDING-A-CERT.md`](certs/ADDING-A-CERT.md)
    § How deep should a question go?, Anchor 2). Turn on the behavioral,
    architectural, or security consequence visible in the artifact — never
    syntax or typo recall.
  - *Verify every field against the live `sourceUrl`.* `check-claims` skips
    `stem` (and only fetches `.md`-serving hosts at all), so every documented
    field name, enum value, config key, and behavior in an artifact must be
    verified directly against the cited page during authoring and confirmed in
    an independent cold `evaluate-questions` pass.
- **Do not reference option letters or positions in explanations.**
  Explanations and distractor notes must explain the concepts and facts
  directly without referencing "Option A", "Choice B", "(c)", or ordinals
  like "the second option", because the app randomizes selectable option
  order at runtime. Letter references are enforced by the validator;
  positional phrasing is caught in review.
- Both bias guards only engage above a 20-question sample, so they will not
  fire on a small new cert bank. They are a bank-level regression check, not a
  per-question rule.

### Difficulty calibration

**Target at least the real exam's difficulty, and prefer somewhat above it.**
A learner who scores well on a bank should find the live exam more
comfortable — that is the useful direction for the error to run.

Concretely, the real exams these banks target tend to be easier than the bank:
most items can be reduced to a single surviving option by elimination alone,
and the survivor is usually the one a competent practitioner would have picked
on instinct. Bank questions may legitimately be harder than that. It is fine
for an item to have no single stand-out option and to turn on separating two
defensible answers, as long as the key is genuinely correct against its cited
source and the reasoning is recoverable from the material.

Three limits on that licence:

- Harder must not mean *ambiguous*. If two options are both defensible against
  the cited doc, the item is broken, not hard.
- Harder must not mean *deeper*. Depth beyond the blueprint's cognitive level
  must be avoided — see the depth anchors in
  [`certs/ADDING-A-CERT.md`](certs/ADDING-A-CERT.md).
- Harder must not mean *wordier*. Difficulty comes from how close the options
  sit, never from reading load. Many candidates sit these exams in a second
  language, and learners report bank items as more tedious to read than the
  live exam. Write plain English: short sentences, common words, no stacked
  modifiers ("mission-critical global payment processing workflow"), and only
  the scenario detail the key or a distractor actually turns on. Recorded stem
  and option lengths in a bank's review file describe the samples and are never
  a floor or target; this limit wins. Apply the single-claim, key-length, and
  structured-artifact rules in § Writing good questions above so neither
  justification tails, wording padding, nor prose-duplicating snippets inflate
  reading load.

**Calibration inputs**, in priority order — all subject to the three limits
above and to the firewall in [`AGENTS.md`](./AGENTS.md) § The calibration firewall:

1. The guide's own sample questions (primary anchor).
2. Recorded parameters of a calibration set — a third-party bank or the
   vendor's official practice questions — as a difficulty _floor_; the
   bank's review file records the parameters, never item text.
3. Aggregate experiential signals from exam passers (a passing score, "the
   options sit closer together than the samples") — aggregate only; item
   recollection is excluded no matter how reworded.

**Formats the live exam does not use are still allowed if they are harder.**
Multi-select is the standing example: a bank may carry multi-select items even
for an exam that ships single-select only. All-or-nothing scoring over two or
three independent facts is strictly more demanding than picking one, so it
trains the material rather than the format. Record the divergence in the
cert's review file so a future author reads it as intent, not as a defect.

### Answer shapes

That licence covers the two answer shapes the schema supports, and only those:

> Non-MCQ question types — labs, drag-and-drop, free text — are out of scope.
> Single-select **and multiple-response** MCQ are both in scope.

Multiple-response was in scope from the first version of the schema, which is
why `correct` is an array and `type` is a discriminator rather than a
`correctIndex`: a single-select-only schema needs a content migration the
moment the first realistic "Select TWO" question is written.

An answer shape beyond those two is a schema, app and storage change rather
than an authoring decision, and it is almost always avoidable — all-or-nothing
multi-select over several independent facts usually expresses the same thing.
Read [`certs/ADDING-A-QUESTION-TYPE.md`](certs/ADDING-A-QUESTION-TYPE.md)
before starting, and treat overriding the exclusion above as a
`schemaVersion` conversation.

Reviewing your own answer key against its cited source is not sufficient to
catch these — a key can be perfectly faithful to the doc and still be
guessable. See `certs/ccdv-f/review-progress.md` for a worked example of a
bank that passed source review and was still 61% solvable by picking the
longest option.

## Validate content changes

Use Node.js 24 or newer, then run:

```sh
npm ci
npm run check
```

The check validates every cert manifest and question bank, then runs the schema
tests, including the deliberately invalid fixture that must be rejected.

Four further tasks help with content work but are deliberately *not* part of
the gate:

```sh
npm run scaffold        # generate a new bank's file set, and the weight arithmetic
npm run metrics         # composition and bias figures for one or more banks
npm run check-sources   # citation staleness, and liveness of every cited URL
npm run check-claims    # advisory: quotes, identifiers and figures vs the cited page
```

`check-sources` and `check-claims` fetch source pages, and `npm run check` has
to stay offline and deterministic so it runs the same on a plane as it does in
CI. `scaffold` and `metrics` sit outside it for the same reason they aren't
validators: they generate and report, they don't gate.

**`check-claims` is advisory, and its output is mostly noise by design — about
one finding in ten is real.** It cannot tell a quotation of the cited page from
a quoted prompt fragment, config value or invented scenario name, and no regex
can. Read every finding against the page before acting on one; never treat a
clean run as evidence that a claim is sourced. It earns its place anyway: it
found four genuine drift defects that four passes of directed human review had
walked past.

It also only reads hosts that serve a `.md` variant of each page, which today
means Anthropic's platform and Claude Code docs and the MCP specification.
Citations anywhere else — AWS, Microsoft Learn, `www.anthropic.com` — come
back as `inconclusive: out-of-scope host`, which is **not** a clean result:
roughly two in five of the corpus's citations cannot be checked by this tool
at all. A bank whose sources sit mostly off those hosts gets no signal from it,
so never read a quiet run there as evidence that its claims are sourced. See `certs/ccar-p/review-progress.md` § Workstream 5 Stage B for
the measurement. Run them while you
work; run `npm run check` before you commit. See
[`certs/ADDING-A-CERT.md`](certs/ADDING-A-CERT.md) § Supporting npm tasks for
the flags.

## Pull requests

Keep changes focused and explain the source or rationale for question and
content changes. Before opening a pull request, confirm that it does not
include secrets, generated build output, or unrelated formatting changes.

By submitting a contribution, you agree that code is licensed under the MIT
License and original question content is licensed under CC BY-SA 4.0.
