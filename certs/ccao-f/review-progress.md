# Claude Certified Associate – Foundations review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Scaffolded on 2026-11-21 from the Claude Certified Associate – Foundations Exam
Guide v1.1 (Effective December 7, 2026, Exam code: CCAO-F).

## Bank status: `draft`

`manifest.status` is `draft`. All 140 questions are `reviewed` and each domain
meets its 2× allocation (21 / 28 / 21 / 25 / 21 / 24). Promotion to `stable` is
human-gated and judged per domain against manifest weights, not total count.

## Recon verdict: `GO-WITH-CONSTRAINTS`

Approved: public guide on Anthropic's Skilljar instructor CDN without login,
exact integer weights summing to 100, citable vendor docs across all 6 domains,
standard multiple-choice format.

**Constraints:**

- **Low sample count**: Only 3 official samples (vs 12 in `ccar-f`); depth
  anchors on Section 5 task statements and the AI Fluency Framework.
- **Strict calibration firewall**: No third-party question sets were supplied;
  items derive strictly from public technical documentation.

## Blueprint and weights

Guide Section 5 weights (exact integers); exam specs: 70 items (60 scored, 10
unscored), 120 minutes, scaled pass 720 on 100–1,000, single/multi-select.

| Domain                                         | Slug                                             |   Weight | 2× (140) | Bank |
| ---------------------------------------------- | ------------------------------------------------ | -------: | -------: | ---: |
| Task Definition and Prompting                  | `task-definition-and-prompting`                  |      15% |       21 |   21 |
| Output Evaluation and Quality Control          | `output-evaluation-and-quality-control`          |      20% |       28 |   28 |
| Capability, Model, and Context Selection       | `capability-model-and-context-selection`         |      15% |       21 |   21 |
| Workflow Design and Integration                | `workflow-design-and-integration`                |      18% |       25 |   25 |
| Configuration and Knowledge Management         | `configuration-and-knowledge-management`         |      15% |       21 |   21 |
| Responsible Use, Data Protection, & Governance | `responsible-use-data-protection-and-governance` |      17% |       24 |   24 |
| **Total**                                      |                                                  | **100%** |  **140** | **140** |

### Skill breakdown

Section 5 defines 21 unweighted skill areas across the 6 domains, so
`manifest.json` omits `skills` (matching `ccar-f`, `az-900`, `aws-clf-c02`):

- D1: Prompt Construction; Task Decomposition and Sequencing; Prompt Diagnosis and Iteration
- D2: Output Evaluation and Fitness for Purpose; Hallucination Detection and Verification; Review Depth and Escalation; Output Adaptation and Format Selection
- D3: Capability Selection; Model and Effort Selection; Context and Memory Management
- D4: End-to-End Deliverable Workflows; Delegation and Workflow Redesign; Repeatable Workflow Design; Capability Communication
- D5: Project Configuration; Connector and Knowledge Management; Persistent-Instruction Design; Configuration Lifecycle and Degradation
- D6: Use-Case Appropriateness; Data Protection in Practice; Policy, Ethics, and Diligence

## Composition and coverage audit

Measured across all 140 questions (2026-12-10 workplace-action alignment):

- **Distribution**: 21 / 28 / 21 / 25 / 21 / 24 (0 delta vs 2× target); 140/140 `reviewed`.
- **Formats & difficulty**: 108 single-select (1 easy, 91 medium, 16 hard), 32
  multi-select (31 select-two, 1 select-three; 17 medium, 15 hard).
- **Sourcing**: 51 distinct authoritative pages (`support.claude.com`,
  `platform.claude.com`, `academy.claude.com`, `anthropic.com/legal/{aup,commercial-terms}`,
  and the exam guide PDF). Five D6 items (`responsible-...-009`, `-010`, `-016`,
  `-017`, `-018`) cite only the guide for organizational-policy reasoning; first
  candidates to re-cite if a fitting product page appears.
- **Bias guards (all PASS)**: Positions 24 A / 30 B / 25 C / 29 D (max 27.8%);
  length delta mean -1.28 chars (median -0.50); longest-is-key 15/108 (13.9%,
  "always longest" 16.5%); "eliminate absolutes" 25.1% expected with 0/108
  uniquely solved; 100% distractor notes.

### Known coverage limits

- **Skill granularity**: Verified manually on 2026-11-23 at ≥5 items per skill.
- **Appropriateness classification**: D6 exercises inappropriate (`responsible-...-001`,
  `-026`) and appropriate (`-002`, `-025`), while "appropriate with safeguards"
  is tested only indirectly (`-003`).
- **Cowork-sourced D4 items**: `workflow-...-008`, `-029`, etc. cite Cowork docs
  (not named in the candidate profile) as the sole first-party source for those
  delegation/approval principles; recorded as intent, not drift.

## Source classification

| Candidate Source                                    | Gate | Authority | Disposition       | Notes                                                                                  |
| --------------------------------------------------- | ---- | --------- | ----------------- | -------------------------------------------------------------------------------------- |
| Official Exam Guide PDF (`cc.sj-cdn.net`)           | Pass | Pass      | **Citable**       | Canonical blueprint on Skilljar instructor CDN.                                        |
| Claude Help Center (`support.claude.com/en/articles/*`) | Pass | Pass  | **Citable**       | Projects, Artifacts, Connectors, Skills, Memory, Incognito mode.                       |
| Claude Platform Docs (`platform.claude.com/docs/*`) | Pass | Pass      | **Citable**       | Prompting, model tiers, reasoning parameters (`.md`).                                  |
| Claude Academy Tutorials (`academy.claude.com/tutorials/*`) | Pass | Pass | **Citable**      | Public tutorials and AI Fluency Index competencies.                                    |
| Anthropic Usage Policy (`www.anthropic.com/legal/aup`) | Pass | Pass   | **Citable**       | Appropriate use, high-risk requirements, data protection boundaries.                   |
| Anthropic Partner Academy courses                   | Fail | Pass      | **Excluded**      | Gated behind login (test is registration, not price).                                  |
| Course landing pages / marketing syllabi            | Pass | Pass      | **Readable only** | Curriculum scope only; never cite for technical facts.                                 |
| Third-party dumps, GitHub mirrors, unofficial guides | Pass | Fail     | **Excluded**      | Unverified third-party copies fail authority.                                          |

## Official sample question inventory

Guide Section 7 provides 3 v1.1 samples (re-read 2026-11-23 after v1.1 revised
the v1.0 samples; domain mapping and shape parameters only, per `AGENTS.md`
§ The calibration firewall):

- **Domain distribution**: Sample 1 (D2), Sample 2 (D5), Sample 3 (D6).
- **Shape parameters**: All three are 4-option single-select workplace scenarios
  turning on a stated constraint (~60–80 word stems observed in samples —
  descriptive only, never a target), followed by 4 imperative practitioner-action
  options separated by how each action responds to the stated constraint. D1, D3,
  and D4 mirror this decision depth by analogy.

## Calibration

- **Anchor & firewall**: Anchors on the 3 samples, Section 5 task statements,
  the candidate profile (business analysts, PMs, marketing/ops leads), and the
  AI Fluency Framework (Delegation, Description, Discernment, Diligence). No
  third-party question sets were used.
- **Deliberate headroom**: D2 and D6 sit deliberately above the sample anchor,
  combining multiple workplace constraints rather than transparent elimination.

## Architectural and sourcing adjudications

- **Guide vs product sourcing**: Exam guide backs blueprint-level judgements;
  Help Center/Platform docs back product behavior (`output-...-001` grounded in
  `academy.claude.com` diligence tutorial; `workflow-...-001` grounded in
  platform support guidance).
- **D1 (`task-...-020`, `-024`)**: Prompt revisions are evaluated on an unused,
  labeled mix rather than the editing example (`task-...-001` retired as
  stem-solvable); prompt chaining specifies `claude.ai` context.
- **D2 (`output-...-005`, `-012`, `-016`, `-021`, `-025`)**: Separates
  detecting vs locating discrepancies, preserves zero downtime, scopes order risk
  to non-returnable stock, and isolates calculation checks.
- **D3 (`capability-...-001`, `-005`, `-008`, `-020`)**: Strictly separates
  conversation history vs memory, chat image attachments vs project files, search
  previews vs retrieved pages, and project instructions vs project memory.
- **D4 (`workflow-...-003`, `-005`, `-010`, `-014`, `-018`, `-019`, `-022`, `-031`)**:
  Separates web vs connected evidence, blanks vs missing records, handoffs vs
  error-free outcomes; browser/computer-use exclusion requires connector
  integration (`-031`).
- **D5 (`configuration-...-003`, `-004`, `-006`, `-007`, `-009`, `-015`, `-017`)**:
  Enforces project scope, isolation, freshness, and onboarding constraints;
  bounds Gmail retrieval, Drive images, and project content management.
- **D6 (`responsible-...-001`, `-006`, `-010`)**: Scopes policy claims to actual
  product guidance and distinguishes indirect identification from name removal.

## Maintenance audits

- **2026-11-21 — Full build (6→140), cold eval, and hardening**: Expanded to 140
  items (21 / 28 / 21 / 25 / 21 / 24). Cold evaluation confirmed 108 intact and
  refined 32 for precision with unchanged keys (0 miskeys); difficulty hardening
  tightened 19 items across D1 (5), D3 (7), D4 (3), D5 (4) and confirmed D2/D6
  above anchor; all 54 cited URLs verified HTTP 200.
- **2026-11-23 — Duplicate & weak-stem replacement**: Net-zero replacement of 20
  items (11 from 9 duplicate clusters, 9 weak stems/stem giveaways) with 20 new
  items across D1 (3), D2 (2), D3 (1), D4 (6), D5 (4), D6 (4) plus re-citation
  of `responsible-...-020` from guide to Anthropic bias tutorial. Cold eval
  verified 20/20 (0 miskeys; 5 refined in place); bank remains 140/140 `reviewed`.
  *Standing note*: minor stem-to-key echoes flagged for future hardening in
  `configuration-...-022`–`025`, `output-...-029`, `task-...-022`, `-024`,
  `workflow-...-026`, `-031`.
- **2026-12-10 — Workplace-action alignment & tail triage (`plans/claude-style-alignment-and-prevention.md` Phase 4)**:
  Triaged all 20 `since`/`because`/`so that` option items across all 6 domains:
  kept `output-...-030` (`edit-access`: integral action-purpose `"so that"` +
  time-sense `"since Monday"`) and `responsible-...-002` distractor claim-clauses
  (`workplace-benefit`, `financial-subject`) while trimming `responsible-...-002`'s
  keyed-option justification tail (`general-education`); stripped extraneous
  distractor tails on `capability-001`, `configuration-008/-009`,
  `output-006/-010/-016/-018`, `responsible-005`, and `task-021`. Converted
  statement/noun-phrase options to imperative non-developer practitioner actions
  (0 API/SDK/CLI jargon) across 26 items: `capability-002/-006/-009/-014/-022`,
  `configuration-022/-023/-025`, `output-003/-024/-028/-029`,
  `responsible-001/-009/-012/-015/-016/-019`, `task-010`, and
  `workflow-003/-013/-020/-024/-026/-027/-031` (replacing `workflow-031`'s
  former `share-login` option with `project-instructions`). Fresh independent cold
  evaluation (`evaluate-questions`, all 36 modified items) confirmed 31 intact
  and fixed-and-reconfirmed 5 (`capability-009`, `responsible-005`,
  `workflow-026/-027/-031`, 0 miskeys); bank remains 140/140 `reviewed` with
  `manifest.status: "draft"`.
