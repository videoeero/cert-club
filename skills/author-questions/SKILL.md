---
name: author-questions
description: Write or revise a batch of questions for one domain or skill of an existing cert bank — size the batch from the balance report, cite public sources, apply the depth anchors, and land the batch green. Use when asked to add, extend, rewrite or fix questions. Not for deciding whether a new cert is viable, not for the draft-to-stable promotion decision, and not for the recurring source-drift pass.
argument-hint: "<cert-slug> <domain-slug> [skill-slug]"
allowed-tools: Read, Write, Edit, Glob, Grep, WebSearch, WebFetch, AskUserQuestion, Bash
---

# Author a question batch

`certs/ADDING-A-CERT.md` § Step 3 owns the field rules and
`CONTRIBUTING.md` § Writing good questions owns the item-quality rules. Read
both; this skill is the order of operations, not a second copy.

## Stages

0. **One domain per invocation.** A request spanning several domains — a
   from-scratch scaffold, say — is several invocations of this skill, one per
   domain, never one pass drafting all of them. Holding an entire bank's
   worth of sources and depth judgements in one session's head is exactly how
   ccar-f shipped 15 questions where a padded distractor wore the `correct`
   key instead of the real answer — caught by `evaluate-questions`, not by
   this skill. Loop this skill per domain yourself, or fan the domains out
   through `orchestrate-bank`, which owns the rules for doing that in parallel.
1. **Orient.** Read the cert's `manifest.json`, the target `questions/*.json`,
   and `review-progress.md` — the review file records earlier judgement calls
   as intent, and re-deciding them silently is the main failure mode here.
   Then run `npm run balance -- --2x <slug>` (or `--target <n>`) and
   `npm run metrics -- <slug>`. The target bank baseline is 2x the live exam's
   question count.

   Read `certs/VENDORS.md` for the vendor before citing any host this bank
   has not cited yet. If the bank records a calibration set, its _parameters_
   are your depth input — never re-open the set while drafting (`AGENTS.md`
   § The calibration firewall).
   **Batch size is a balance output, not a user preference.** If the user asks
   for ten and the target skill or domain is four short, say so and reconcile
   before drafting — writing ten pushes the skill out the other side.

2. **Sources first, questions second.** Find the documentation that
   establishes the fact, fetch each page, and confirm two things: that it
   opens with no account, and that the vendor publishes it. A redirect to a
   login or a signup wall is a gated source; a copy of vendor material on
   someone else's site is unciteable however open it is. Record the URL you
   actually landed on, not the one you typed — a legacy URL that redirects
   today can degrade to a section root tomorrow, which no longer establishes
   the claim. `sourceCheckedAt` is the date you actually read the page.
   Apply `CONTRIBUTING.md` § Question content requirements for prevention: do
   not write a figure or API term into an option, explanation, or distractor
   note you cannot quote from the cited page, and prefer the vendor's
   mechanism phrasing over marketing numbers. Write option `text` bare with
   glosses in `hintText`, and keep each option to one claim (CONTRIBUTING's
   _Bare option text_ and _single-claim_ rules).
3. **Depth and stem-shape gate, per question.** Apply the three anchors in
   `ADDING-A-CERT.md` § How deep should a question go? (Anchor 2: named flags,
   parameters and constants may appear inside the key, but **discrimination
   must be conceptual**). Also check stem shape: write a situation the key or
   a distractor turns on, not a definition prompt (`CONTRIBUTING.md`,
   `ADDING-A-CERT.md` § Step 3).

4. **Draft the whole batch before polishing any item.** The bias guards are
   bank-level, and key rotation and distractor padding are batch operations —
   polishing item by item just relocates the skew.
5. **Self-check.** `npm run metrics -- <slug>` is the only way to see the bias
   figures on a bank still below the guards' sample minimum, where
   `npm run validate` reports nothing. Read them before you are green, not
   after.
6. **Iterate to green on `npm run check`.** That is the gate — not
   `scripts/test.sh`, which is strictly weaker.
7. **Append a dated batch note to `review-progress.md`** in the same change:
   what was added, which sources, which judgement calls, what is still thin.
   Under `orchestrate-bank`, return the note to the coordinator instead.

## Stop and ask

- **A question whose only viable source is gated.** Do not swap in a different
  URL and keep the question — that yields a citation which does not establish
  the claim. Drop the question or bring the problem back to the user.
- **Trimming a key into inaccuracy for length balance.** Forbidden:
  `CONTRIBUTING.md` allows trimming bloat from a key when it stays faithful to
  the cited doc, or padding distractors with a substantive wrong detail (never
  extra wording); if neither closes the gap, escalate rather than trimming a
  key into inaccuracy.
- **Questions that overshoot the blueprint cognitive level.** Depth problems
  are usually allocation problems — if a skill is over-provisioned, authoring
  runs out of blueprint-level facts and starts mining detail. Rewrite to
  conceptual discrimination or drop the question rather than accumulating trivia.

## Done when

- `npm run check` is green.
- Every new or rewritten question is `status: "draft"` — the pass that wrote
  it cannot review it.
- Every new question's `sourceCheckedAt` is the date its page was read.
- The target domain's delta in `npm run balance -- --2x <slug>` is closed, and
  on a bank declaring skills the skill is inside `--strict` tolerance.
- `review-progress.md` is updated in the same change.

When several domains were drafted as separate invocations, `npm run check`'s
position- and length-bias guards are still whole-bank, not per-domain — a
later domain's invocation can fail on skew a different domain's batch
introduced. Fix it per CONTRIBUTING (pad a distractor with substantive wrong
detail or trim bloat from a key without losing fidelity). Under
`orchestrate-bank`, report the failure to the coordinator instead of editing
another domain's file.

Green here means schema-valid, not correct — every key was written by the
same pass that will judge it correct. Run `evaluate-questions` next, ideally
in a session that didn't draft this batch, before treating it as reviewed.
Green also does not mean _calibrated_: whether the batch sits at the guide's
sample-question difficulty is `harden-domain-questions`, a separate pass.
