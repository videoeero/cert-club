# Cert Club

> The first rule of Cert Club is you talk about Cert Club, because you're
> stressed about the exam.

Open, non-paywalled practice exams for vendor certifications whose study
material is already public.

> **Live at [videoeero.github.io/cert-club](https://videoeero.github.io/cert-club/).**
> No sign-up, nothing to install. Still early — the quiz flow is complete, but
> bank coverage varies by certification.
> [`AGENTS.md`](./AGENTS.md) covers the architecture and the source boundary,
> [`CONTRIBUTING.md`](./CONTRIBUTING.md) the question rules, and
> [`certs/ADDING-A-CERT.md`](./certs/ADDING-A-CERT.md) the step-by-step for a
> new bank.

Each cert's `manifest.json` declares a bank `status`: `stable` means the bank
covers its blueprint proportionally, `draft` means coverage is still partial —
published to exercise the schema rather than to rehearse that exam. The app
badges the draft ones. See [Certifications](#certifications) for what ships
today.

## Why this exists

Vendors document their certification material publicly — but the _practice
question_ experience is mostly locked behind paid bootcamps and subscription
question banks that largely repackage those same public docs. That holds right
up the certification ladder, not just at entry level.

The docs are free. The questions shouldn't cost $300.

## What this is not

**This project does not reproduce real exam questions or paywalled course
content.** That is not a soft preference; it is the constraint the whole
design serves.

Every question here is original, written against public documentation,
and carries a citation back to the specific doc section it tests. This is
the same model the commercial prep vendors already operate legally.
Copying an actual exam bank is a different thing, and we don't do it.

If you are looking for exam dumps, this is the wrong repository.

### The source boundary

Two rules, applied identically to every cert in the repository:

1. **Questions are verified against public sources only.** A question cites
   the official documentation that establishes its fact — a page anyone can
   open without an account, published by the party that owns the fact. The
   citation requirement (`sourceUrl` on every question) is what makes that
   auditable rather than merely claimed.
2. **Example questions calibrate, never contribute.** A practice set — a
   third-party bank or the vendor's own official practice questions — may be
   read to calibrate depth, difficulty and scenario shape, and for nothing
   else. It informs how deep and how scenario-shaped a question should be,
   never what a question says: no question, option, rationale, or a tested
   fact at a specific angle derives from it, however thoroughly reworded.
   What crosses out of the reading is parameters — stem length, option
   count, distractor style, difficulty — never text. Set text never lands in
   this repository, and a calibrated bank's review record states the set and
   its parameters, not its items. Practice sets skew easy, so treat one as a
   difficulty floor, not an anchor. Sets behind a paywall are excluded
   outright — this project claims no need of that licence.

| Source                                              | Usable **as a source**?      |
| --------------------------------------------------- | ---------------------------- |
| Official vendor documentation                       | ✅ Primary source            |
| Official exam guide / blueprint (domains, weights)  | ✅ Drives question weighting |
| Practice question sets — official or third-party    | ⚠️ Calibration only          |
| Public course landing pages (syllabus, objectives)  | ⚠️ Coverage cross-check only |
| Documentation or courses behind a registration wall | ❌ Never                     |
| Anything behind a paywall                           | ❌ Never                     |
| Real exam items                                     | ❌ Never                     |

Questions are written **only** from the primary sources and the exam guide.

The boundary is drawn at the **gate — not the vendor, and not the price.** A
course that costs nothing but asks you to register still sits behind a wall, so
it is excluded on the same footing as a paid one. A course's public landing page
is not behind that wall and may be read — but only to ask "is this skill
covered?", never as a citation, and never to calibrate how deep a question
should go. Courses teach you to build; these exams test what to choose.

Real exam items are excluded **including remembered or reworded** —
certification item banks are protected as trade secrets, and that protection
attaches to the information, not the wording. Aggregate experiential signals
(a passing score, "the options sit closer together than the samples") are
legitimate calibration inputs; soliciting item recollection from exam passers
is not.

## Certifications

| Certification                                                        | Slug          | Bank status | How this bank was built                                 |
| -------------------------------------------------------------------- | ------------- | ----------- | ------------------------------------------------------- |
| Claude Certified Developer – Foundations                             | `ccdv-f`      | stable      | [review record](./certs/ccdv-f/review-progress.md)      |
| Claude Certified Developer – Professional                            | `ccdv-p`      | stable      | [review record](./certs/ccdv-p/review-progress.md)      |
| Claude Certified Architect – Foundations                             | `ccar-f`      | stable      | [review record](./certs/ccar-f/review-progress.md)      |
| Claude Certified Architect – Professional                            | `ccar-p`      | stable      | [review record](./certs/ccar-p/review-progress.md)      |
| Claude Certified Associate – Foundations                             | `ccao-f`      | draft       | [review record](./certs/ccao-f/review-progress.md)      |
| Microsoft Certified: Azure Fundamentals                              | `az-900`      | draft       | [review record](./certs/az-900/review-progress.md)      |
| Microsoft Certified: Security, Compliance, and Identity Fundamentals | `sc-900`      | draft       | [review record](./certs/sc-900/review-progress.md)      |
| Microsoft Certified: Azure AI Apps and Agents Developer Associate    | `ai-103`      | draft       | [review record](./certs/ai-103/review-progress.md)      |
| AWS Certified Cloud Practitioner                                     | `aws-clf-c02` | stable      | [review record](./certs/aws-clf-c02/review-progress.md) |
| AWS Certified AI Practitioner                                        | `aws-aif-c01` | stable      | [review record](./certs/aws-aif-c01/review-progress.md) |
| AWS Certified Developer – Associate                                  | `aws-dva-c02` | draft       | [review record](./certs/aws-dva-c02/review-progress.md) |
| AWS Certified Developer – Associate (DVA-C03)                        | `aws-dva-c03` | draft       | [review record](./certs/aws-dva-c03/review-progress.md) |
| IAAP Web Accessibility Specialist                                    | `iaap-was`    | draft       | [review record](./certs/iaap-was/review-progress.md)    |

Each cert's `manifest.json` holds the authoritative metadata — official exam
guide URL, question count, duration, and blueprint domain weights — and the app
renders those directly, so they are not restated here. Each
`review-progress.md` records where the questions came from, how the blueprint
was translated into a question distribution, and the judgement calls a future
author should not have to rediscover.

## Design principles

- **No backend.** Static site plus JSON question banks. Progress and
  bookmarks live in your browser's `localStorage`.
- **No accounts, no analytics, no telemetry.** Nothing about your study
  session leaves your machine unless you send it yourself: the optional
  "Explain with Claude" link on a missed question opens claude.ai with that
  question and your answer in the link, and only when you click it.
- **Every question cites its source.** Non-negotiable.

## Running locally

Requires Node.js 24 or newer:

```sh
npm ci
npm run dev
```

Vite serves the app at the local URL it prints. The question banks stay as
static JSON files and are loaded at runtime from `certs/<cert-slug>/`.

To produce and preview a production build:

```sh
npm run build
npm run preview
```

## Contributing a new cert bank

See [`certs/ADDING-A-CERT.md`](./certs/ADDING-A-CERT.md) for the step-by-step
guide covering file layout, manifest format, question schema, bias-guard rules,
and the mandatory validation step.

If you work with an AI coding agent, [`skills/`](./skills/) holds the recurring
content procedures — assessing a proposed cert, authoring a batch, evaluating
question correctness, hardening domain difficulty, auditing coverage and
citations — in the portable [Agent Skills](https://agentskills.io/) format. Read them directly, or run `npx skills@1.5.25 add .` to install them for
whichever agents you use; the install targets are gitignored. They are optional
and carry no rules of their own — the guide above stays authoritative. See
[`skills/README.md`](./skills/README.md).

## Licensing

Two licenses, because code and question content are different assets:

- **Question content** — the files under `certs/*/questions/`:
  [CC BY-SA 4.0](./LICENSE-CONTENT). Share or adapt it with attribution, and
  license the adaptation alike.
- **Everything else** — app source, content schemas, validation scripts, cert
  manifests, and documentation: [MIT](./LICENSE).

The boundary sits at the question files themselves. Cert manifests stay under
MIT because their substance is public blueprint data — the domain names and
exam weights published by the certification vendor — which this project
reports rather than authors.

Contributions must meet the provenance requirements in
[`CONTRIBUTING.md`](./CONTRIBUTING.md).

## Disclaimer

Independent and unofficial. Not affiliated with, endorsed by, or sponsored by
Anthropic, Microsoft, Amazon Web Services, or any certification body.
"Claude", "Anthropic", "AWS", "Amazon Web Services", and all certification
names are the marks of their respective owners.
