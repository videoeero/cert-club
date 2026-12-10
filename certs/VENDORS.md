# Vendor sourcing profiles

Where each certification vendor publishes its exam guides, which of its
documentation hosts may be cited, and — the part that cannot be worked out from
the banks themselves — which of its properties must **not** be cited.

The positive lists here are largely derivable: every bank's `manifest.examUrl`
and its questions' `sourceUrl` hosts are in the repository already. The
negative lists are not. Nothing in `certs/` records that a host is a legacy
redirect, that a vendor keeps superseded guide revisions live, or that an
official-looking property is gated — absence of a citation is not evidence of
anything. Those are learned by hitting them, and this file is where that gets
written down instead of being rediscovered.

**This file rots.** Every entry is what was true on the date it records, and a
stale profile is worse than none, because it reads as authoritative and nothing
cross-checks it. `audit-sources` owns keeping it current: it fetches every
cited host on a schedule, so it is the only workflow positioned to notice that
a vendor has moved. Re-date an entry when you have re-confirmed it, not when
you have merely read it here.

Add a vendor when its first bank lands, from what that work established. Do not
write a profile for a vendor with no bank — a guessed profile is the same
fabrication problem in a new place.

## Anthropic

_Checked 2026-12-09 · banks: `ccdv-f`, `ccdv-p`, `ccar-f`, `ccar-p`, `ccao-f`_

- **Exam guides** are PDFs on Anthropic's Skilljar CDN (`cc.sj-cdn.net`), all under one
  instructor path (`instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/<id>/<Guide_Name>.pdf`):
  `https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/<id>/<Guide_Name>.pdf`
  The Partner Academy certification page (`https://anthropic-partners.skilljar.com/page/partner-certifications`)
  links all five current guides directly.
- **Current guides carry a version block** on page 1:
  `Version 1.1 · Effective December 7, 2026 · Exam code: CCDV-F`. Read both the
  version **and** the effective date: for `ccdv-f` and `ccar-p`, Anthropic
  published *two* different guides both labelled `Version 1.1` — a November 2026
  copy (registration/support updates only, same objectives as v1.0) and a
  December 7, 2026 `_Updated_Dec_7` copy (revised objectives, 70 items, new
  weights, adding Claude Managed Agents and Microsoft Foundry to platform scope).
  Never rely on the version number alone.
- **Superseded revisions stay live indefinitely, on both `everpath-course-content.s3-accelerate.amazonaws.com` and older instructor paths.**
  All five current guides (as of 2026-12-09) live on `cc.sj-cdn.net`; the
  earlier `everpath-course-content.s3-accelerate.amazonaws.com` URLs continue to
  return HTTP 200 with superseded v1.0 PDFs (July 2026), and an older
  `Version 0.1 · Last Updated: Feb 10 2025` copy of the CCAR-F guide still
  returns 200. They pass every gate and authority test and are the wrong
  documents. Always verify the live link from the Partner Academy certification
  page and prefer the higher version on `cc.sj-cdn.net`.
- **The model lineup turns over faster than anything else on these hosts, and
  retired models stay documented.** Confirmed 2026-09-13: the current lineup is
  Claude Fable 5.1, Claude Opus 5, Claude Sonnet 5 and Claude Haiku 4.5. Pages
  keep listing superseded models with a parenthetical
  `([retired, except on Bedrock and Google Cloud])`, and Claude 3.5 Sonnet has
  dropped off the pricing table entirely. A bank that names a model in a stem
  acquires an expiry date it does not advertise — grep for model names every
  pass and diff against `platform.claude.com/docs/en/models/overview`.
  Re-confirmed 2026-10-05: the lineup table now lists **Claude Opus 5.5 and
  Sonnet 5.5** (with Fable 5.1 and Haiku 4.5 carried over); Claude Opus 5 and
  Sonnet 5 have moved to the legacy list, and Claude Mythos 5.1 (an invite-only
  Fable 5.1 variant) appears only in a pricing footnote, not the table. The
  forced-tool-use and extended-thinking restrictions below now name these
  models. `ccar-f` names a model in exactly one stem (`tool-...-014`, "running
  on Claude Sonnet"), deliberately unversioned to avoid manufacturing a trap
  surface; the rest name none.
- **API surfaces are superseded in place, with the old shape left documented.**
  Confirmed 2026-09-13: manual extended thinking (`thinking.type: "enabled"`
  with `budget_tokens`) is deprecated on the Claude 4.6 models and returns a
  **400** on 4.7 and later; `tool_choice` values `any` and `tool` return a
  **400** on Claude Fable 5.1 and Mythos 5.1; and assistant-turn prefill 400s
  from Claude 4.6 onward. In each case the superseding feature is a different
  page (adaptive thinking, strict tool use, structured outputs), so the old
  page stays live, accurate for old models, and wrong for new ones. Read the
  deprecation banner at the top of a page before trusting a question keyed on
  its API shape.
  Re-confirmed 2026-10-05 on `define-tools.md`: forced tool use (`any` and
  `{"type": "tool", ...}`) now also fails on **Claude Opus 5.5 and Sonnet 5.5**
  and on any model with **manual extended thinking**, where the page recommends
  `auto` plus strict tool use. The exam guide still names `any` and forced
  selection as tested content, so `ccar-f` keeps those items keyed to the guide
  with the divergence stated in the item — but any question that keys on forced
  `tool_choice` without naming a model now has an unadvertised expiry.
- **The built-in tool set is not uniform across platforms.** Confirmed
  2026-10-05 on `tools-reference.md`: `Grep` and `Glob` are **absent from the
  default tool set on macOS, Linux and WSL** (Windows keeps Glob), and Claude
  searches with embedded `ugrep`/`bfs` through `Bash` instead. They come back
  when named in `--tools` or `--allowedTools`, or in a subagent's `tools` field.
  A question that keys on "Claude uses Grep" is correct on Windows and in the
  exam guide's own TS 2.5, but describes non-default behaviour on the other
  platforms; state the platform or cite the guide.
- **Tools are renamed between releases, with the old name aliased.** Confirmed
  2026-10-05 on `sub-agents.md`: Claude Code v2.1.63 renamed the **Task tool to
  Agent**; existing `Task(...)` references in settings and agent definitions
  still work as aliases. The exam guide still names the Task tool, so a bank can
  legitimately key on either name — but check which one the cited page uses
  before treating a name as wrong.
- **MCP tool search is on by default; the discovery cache is not.** Confirmed
  2026-10-05 on `mcp.md`: tool search defers MCP tool schemas until needed,
  loading only tool names and server instructions at session start (off only
  when `ANTHROPIC_BASE_URL` is a non-first-party host or
  `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS` is set). The separate discovery cache
  is **off by default** and governs connection timing, not schema deferral. Two
  different mechanisms with similar names, easy to conflate in a distractor.
- **Citable documentation:**
  - `https://platform.claude.com/docs/en/*` — platform and API
  - `https://code.claude.com/docs/en/*` — Claude Code
  - `https://support.claude.com/en/articles/*` — Claude Help Center
  - `https://academy.claude.com/tutorials/*` — Claude Academy tutorials
  - `https://www.anthropic.com/research/*` — research and engineering posts (`/engineering/*` paths 308-redirect here)
  - `https://www.anthropic.com/legal/*` — Usage Policy and legal terms
  - `https://modelcontextprotocol.io/docs/*` — MCP
- **These docs render client-side.** Append `.md` to a page URL to read it as
  text: `curl -sL https://code.claude.com/docs/en/mcp.md`. This works on
  `modelcontextprotocol.io` too, including its `/specification/` paths.
- **The `.md` trick does *not* work on `www.anthropic.com`** — the research and engineering
  posts return `404` for a `.md` suffix (re-confirmed 2026-09-17). That host is
  citable, so this is not a sourcing restriction; it is a verification one.
  `npm run check-claims` reads only hosts that serve `.md`, so every citation
  here comes back `inconclusive: out-of-scope host` and **a quiet run proves
  nothing about it**. These citations can only be confirmed by reading the page
  by hand, and there are enough of them to plan for: they are the single
  largest manual cost in a source audit of the Anthropic banks.
- **`anthropic.com/research` posts are revised in place, keeping their
  publication date.** `building-effective-agents` still reads "Published Dec 19,
  2024", but as of 2026-09-13 it carries an editorial note that "much of the
  tooling landscape described in this post has changed since December 2024",
  its framework list has been rewritten (LangGraph and Bedrock's agent
  framework replaced by the Claude Agent SDK and AWS's Strands), and its
  routing example's models refreshed from the 3.5 generation to Haiku 4.5 and
  Sonnet 4.5. There is no version block, no changelog and no revision-pinned
  URL — unlike the exam guides and `modelcontextprotocol.io`, an engineering
  post gives you **no way to tell from the URL or the date that it moved**.
  The only detection is re-reading the prose. Treat any post cited by many
  questions as requiring a full claim-by-claim read every pass, not a liveness
  check.
- **`modelcontextprotocol.io` is revision-scoped, and old revisions never
  die.** Live paths come in two shapes: unversioned (`/docs/learn/architecture`)
  and pinned (`/docs/2026-07-28/learn/architecture`). The unversioned form
  302s to the current revision, so it silently re-points as revisions land —
  fine for a claim that is revision-independent, wrong for anything a revision
  can change. Superseded revisions stay live and return 200 forever:
  `/specification/2024-11-05/server/resources` still documents
  `resources/subscribe`, a method the current revision no longer has. This is
  the same trap as the superseded exam guides above — 200 and authentically
  Anthropic-published is not the same as current. **Cite the pinned
  current-revision path**, and pin a superseded revision only when the stem
  names that revision.
- **The deprecation registry is the cheap way to check currency:**
  `/specification/<revision>/deprecated` tabulates every Deprecated feature
  with its SEP, migration path, and earliest-removal revision. Read it before
  trusting any MCP question. As of `2026-07-28`: Roots, Sampling, Logging and
  Dynamic Client Registration are Deprecated (earliest removal is the first
  revision released on or after 2027-07-28); HTTP+SSE has been Deprecated
  since `2025-03-26`. Nothing has been removed yet.
- **Do not cite:**
  - `everpath-course-content.s3-accelerate.amazonaws.com` — holds superseded v1.0
    (July 2026) exam guide PDFs that still return HTTP 200; cite the current
    `cc.sj-cdn.net` links from `anthropic-partners.skilljar.com/page/partner-certifications`.
  - `docs.anthropic.com` — legacy. It still answers, which is the trap:
    platform pages land on restructured `platform.claude.com` paths, and
    Claude Code pages land on `code.claude.com/docs`, a section root that no
    longer establishes any specific claim.
  - `anthropic-partners.skilljar.com` / Partner Academy course content —
    gated behind registration. The certification landing pages are readable
    as coverage evidence only.
  - Third-party repositories that re-host the guide PDFs. Open to read, so
    they pass the gate; not published by Anthropic, so they fail authority.
    The one you will find is recorded below.

### Prior art: `Amey-Thakur/CLAUDE-CERTIFICATIONS`

> **Calibration only — never a `sourceUrl` or `examUrl`.** It is open to read,
> so it passes the gate test, and it fails the authority test in `AGENTS.md`:
> the exam-guide PDFs it hosts are copies, and a copy can be stale, partial or
> edited with nothing here to reveal it. Cite Anthropic's own copy — the
> Partner Academy certification page links the guide on the Everpath CDN
> above. An agent has already been led from this record to the wrong
> `examUrl`, which is why the rule sits next to the record rather than only in
> a review file.

Recorded because it is the first thing a search for these exams turns up, and
because rediscovering it costs a day. It is real, MIT licensed, actively
maintained, and holds several hundred questions across the four Claude certs
plus flashcards, cheat sheets and the guide PDFs. What inspecting it
established:

- **It independently confirms the blueprint.** Identical domains and weights
  for `ccdv-f`, and the same exam facts. Two unrelated readings agree, which
  is worth more than either alone.
- **It arrived at keyed-object options independently** rather than positional
  indices — the same conclusion `schemas/question-bank.mjs` reaches.
- **All of its questions are single-answer.** Its schema structurally cannot
  express multiple-response, though the real exams include "Select TWO/THREE"
  items. Useful as a warning, not a model.
- **It carries no per-question citation of any kind.** No `sourceUrl`, no doc
  reference, no provenance. That gap maps exactly onto this repository's
  non-negotiable citation requirement — **provenance is the differentiator
  here, not question volume.**

**Usage rule:** cross-check and calibration only. Do not copy questions or
rationales, MIT licence notwithstanding. Importing someone else's uncited bank
would destroy the one property that makes this project worth building.

## Microsoft

_Checked 2026-12-10 · banks: `az-900`, `sc-900`_

- **Exam guides** are study guides on Microsoft Learn, keyed by exam code:
  `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<exam-code>`
- **Citable documentation:** `https://learn.microsoft.com/*`.
- **Documentation moves:** Legacy `/defender/threat-intelligence/what-is-microsoft-defender-threat-intelligence-defender-ti` redirects to `/defender-xdr/defender-threat-intelligence`; cite the canonical `/defender-xdr/` path.
- **Do not cite:** Microsoft Practice Assessments (`/practice/assessment`, `aka.ms/*-PA`) — gated behind sign-in. Microsoft Learn training paths (`/training/paths/*`) are curriculum outlines only; cite canonical product docs for factual claims.

## AWS

_Checked 2026-12-09 · banks: `aws-clf-c02`, `aws-dva-c03` (`aws-aif-c01` checked 2026-10-14)_

- **Exam guides** are HTML on the AWS docs site:
  `https://docs.aws.amazon.com/aws-certification/latest/<guide-slug>/<guide-slug>.html`
- **Citable documentation:** `https://docs.aws.amazon.com/*`,
  `https://kiro.dev/docs/*` (official AWS Kiro documentation, linked directly
  from `https://aws.amazon.com/documentation-overview/kiro/`, supports `.md`
  endpoints), and `https://aws.amazon.com/*` for product and compliance pages
  that state a verifiable fact.
- **`docs.aws.amazon.com` docs render client-side.** Replace `.html` with `.md`
  (e.g., `curl -sL https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.md`)
  to read them directly as clean markdown text. Appending `.md` to `.html` also
  301-redirects to the `.md` endpoint. This works across service user guides,
  whitepapers, and exam guide pages.
- **The `.md` trick does *not* work on `aws.amazon.com`** (product landing and
  pricing pages like `/free/` or `/ec2/pricing/on-demand/`). These pages return
  HTML and must be fetched and parsed as HTML.
- **Restructured guide URLs 302-redirect to directory roots.** When AWS
  reorganizes a documentation guide, legacy `.html` pages (such as
  `what-is-snowball.html` or `WhatIsStorageGateway.html`) may 302-redirect to the
  directory index or 404 on `.md`. Check `toc-contents.json` or inspect redirects
  with `curl -sIL` to find the canonical page (e.g., `whatisedge.html`).
- **Guide reorganizations and service splits:** AWS frequently breaks monolithic
  guides into dedicated sub-guides. Amazon EBS was split from EC2
  (`/AWSEC2/latest/UserGuide/`) into `/ebs/latest/userguide/`, and AWS Storage
  Gateway was separated into `/filegateway/latest/files3/` (S3 File Gateway),
  `/filegateway/latest/filefsxw/` (FSx File Gateway), `/storagegateway/latest/vgw/`
  (Volume Gateway), and `/storagegateway/latest/tgw/` (Tape Gateway). Legacy
  URLs redirect to directory roots that fail claim checks; cite the dedicated
  service guide.
- **Migration Hub availability change:** AWS Migration Hub stopped accepting new
  customers as of November 2025 (superseded by AWS Transform). Legacy sub-pages
  redirect to the guide root; for cloud economics and data center TCO modeling,
  cite AWS Prescriptive Guidance (`/prescriptive-guidance/latest/application-portfolio-assessment-guide/`).
- **Snowball Edge availability change:** As of November 7, 2025, Snowball Edge is
  no longer available to new AWS customers (AWS recommends AWS DataSync or AWS Data
  Transfer Terminal for data transfers, and AWS Outposts for edge compute).
  Hardware options have also consolidated: the legacy 80 TB HDD variant has been
  retired, leaving the 210 TB NVMe storage-optimized configuration.
- **Do not cite:**
  - `explore.skillbuilder.aws` / AWS Skill Builder — gated behind account
    registration, so it fails the gate for citation. Official practice
    question sets and exam prep materials may nevertheless be **read for
    calibration** under the firewall in [`AGENTS.md`](../AGENTS.md) § The
    calibration firewall: parameters in, items never. `aws-aif-c01` calibrated
    against the official 20-question AIF-C01 practice question set this way —
    record the set's parameters in the bank's `review-progress.md`, never its
    item text.

## IAAP (International Association of Accessibility Professionals)

_Checked 2026-11-21 · bank: `iaap-was`_

- **Exam guides and Bodies of Knowledge** are public PDFs hosted on IAAP's Salesforce Community CDN:
  - WAS Body of Knowledge: `https://www.accessibilityassociation.org/sfsites/c/resource/WASBoK_PDF`
  - Candidate and Certificant Handbook: `https://www.accessibilityassociation.org/sfsites/c/resource/CertHandbook2025`
  - Candidate Handbook and BoK carry formal version and date blocks (e.g., `Version 2.3 · October 2024`).
- **Sample exam questions:**
  - `https://www.accessibilityassociation.org/was-sample-exam-questions`
- **Citable standards and documentation:**
  - `https://www.w3.org/TR/*` — W3C Recommendations (WCAG 2.0 / 2.1 / 2.2, WAI-ARIA 1.2 / 1.3, ATAG 2.0, WCAG-EM 1.0)
  - `https://www.w3.org/WAI/*` — WAI Authoring Practices Guide, WAI Tutorials, Planning & Management
  - `https://act-rules.github.io/rules/` — W3C Accessibility Conformance Testing Rules
  - `https://www.etsi.org/deliver/etsi_en/301500_301599/301549/*` — European Accessibility Standard EN 301 549
  - `https://www.accessibilityassociation.org/sfsites/c/resource/*` — Official IAAP BoK and Handbook PDFs
  - `https://www.freedomscientific.com/training/jaws/*` and `https://support.freedomscientific.com/*` — Freedom Scientific JAWS keystroke references and training guides. Note: `freedomscientific.com` is protected by Cloudflare bot management (`cf-mitigated: challenge`), which returns HTTP 403 to automated checkers like `check-sources`; confirmed open and live in browser.
  - `https://www.nvaccess.org/files/nvda/documentation/*` — NV Access NVDA User Guide.
  - `https://support.apple.com/guide/voiceover/*` and `https://support.apple.com/guide/iphone/*` — Apple VoiceOver documentation.
  - `https://support.google.com/accessibility/android/*` — Google TalkBack Android accessibility documentation.
  - `https://www.section508.gov/sell/vpat/` and `https://www.itic.org/policy/accessibility/vpat` — ITIC VPAT repository and Section 508 procurement guidance.
- **W3C WAI documentation moves (adjudicated 2026-11-21):**
  - `https://www.w3.org/WAI/eval/selecting-tools/` moved to `https://www.w3.org/WAI/test-evaluate/tools/selecting/`.
  - `https://www.w3.org/WAI/planning/remediating/` was integrated into `https://www.w3.org/WAI/planning-and-managing/implement/`, while tactical interim repair items cite the standalone `https://www.w3.org/WAI/planning/interim-repairs/` page.
  - `https://www.w3.org/WAI/planning/procurement/` was integrated into `https://www.w3.org/WAI/planning-and-managing/plan/`.
- **Do not cite:**
  - `https://dequeuniversity.com/*` — course curriculum gated behind paid subscription / user login.
  - `https://stiftelsenfunka.org/*` and `https://www.funka.com/*` — certification training courses are gated paid content.
  - `https://makeitfable.com/*` — training content gated behind login.
  - `https://www.surveymonkey.com/r/*` — third-party survey forms (use official sample questions page instead).

## Google

No bank yet, so no profile. Write one from the first Google cert's recon.

## OWASP (Open Worldwide Application Security Project)

_Checked 2026-11-19 · bank: `ccdv-p`_

- **Citable documentation:** `https://genai.owasp.org/*` — OWASP Top 10 for LLM Applications and GenAI security project resources. Citable for framework claims only.
- **Do not cite:** Superseded 2023 / v1.1 OWASP LLM Top 10 documents or community fork mirrors. Always cite the current 2025 Top 10 on `genai.owasp.org`.

## NIST (National Institute of Standards and Technology)

_Checked 2026-11-19 · bank: `ccdv-p`_

- **Citable documentation:**
  - `https://www.nist.gov/*` — NIST AI Risk Management Framework (AI RMF 1.0)
  - `https://nvlpubs.nist.gov/*` — NIST Special Publications and AI 600-1 Generative AI Profile PDFs
- **Do not cite:** General cybersecurity SPs (e.g. SP 800-53) for GenAI claims unless explicitly cross-referenced by AI RMF.

