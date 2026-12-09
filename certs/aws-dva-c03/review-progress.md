# AWS Certified Developer – Associate (DVA-C03) review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Follows the public AWS Certified Developer – Associate (DVA-C03) exam guide
(`docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html`),
effective December 1, 2026 (replacing DVA-C02, retired November 30, 2026). Recon
and bank build completed 2026-12-09 (**verdict: GO**).

## Bank status: `draft`

`manifest.status` is `draft`. The bank holds **130** questions (all 130
`reviewed`: 101 migrated from `aws-dva-c02`, 1 relocated D1→D4, 4 C03 seeds,
and 24 net-new C03 items), meeting the 2× target (`2 × 65 = 130`) across all
four domains. **Coverage audit (2026-12-09): ready for human-gated promotion
to `stable`.**

## Blueprint and weights

- **Exam specs:** 65 items (50 scored, 15 unscored), 130 minutes, passing score
  720/1,000, no guessing penalty.
- **Formats:** Multiple choice (1 of 4) and multiple response (2+ of 5+, all
  required for credit) — natively supported by `schemas/question-bank.mjs`.
- **Weights:** Exact integers summing to 100 (no normalization). Per-skill
  weights are unpublished, so `domains[*].skills` is omitted from
  `manifest.json`.

| Domain                           | Slug                               |   Weight | Target (1×) | Target (2×) | Questions |
| -------------------------------- | ---------------------------------- | -------: | ----------: | ----------: | --------: |
| Development with AWS Services    | `development-with-aws-services`    |      30% |          20 |          39 |        39 |
| Security                         | `security`                         |      26% |          17 |          34 |        34 |
| Testing and Deployment           | `testing-and-deployment`           |      22% |          14 |          29 |        29 |
| Troubleshooting and Optimization | `troubleshooting-and-optimization` |      22% |          14 |          28 |        28 |
| **Total**                        |                                    | **100%** |      **65** |     **130** |   **130** |

## Composition

- **Format mix:** 112 single-select (86.2%), 18 multi-select (13.8%: 17
  select-2, 1 select-3).
- **Source diversity:** 124 distinct public source pages (all `[ok]`).
- **Bias & pattern guards (all PASS):** single-select positions `28/28/28/28`;
  mean length delta `+1.23` chars (median `+0.67`); longest option is key
  `14/112` (12.5%); `distractorNotes` 100%; always-longest baseline 13.8%;
  eliminate-absolutes baseline 26.0% (`0/112` uniquely solved).

## Source classification

| Candidate Source                                                                                                                               | Gate | Authority | Disposition | Notes                                                                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---- | --------- | ----------- | ----------------------------------------------------------------------------------------- |
| DVA-C03 Exam Guide (`docs.aws.amazon.com/aws-certification/latest/developer-associate-03/...`)                                                   | Pass | Pass      | **Citable** | Canonical blueprint, domain outlines, and in/out-of-scope lists (`.md` supported).        |
| AWS Service Docs (`docs.aws.amazon.com/{bedrock,bedrock-agentcore,quick,AmazonECR,AmazonECS,eks,lambda,amazondynamodb,apigateway,...}/...`)    | Pass | Pass      | **Citable** | Primary technical reference across all four domains; `.md` endpoints return markdown.     |
| AWS Kiro Documentation (`kiro.dev/docs/*` and `aws.amazon.com/documentation-overview/kiro/`)                                                   | Pass | Pass      | **Citable** | Official AWS Kiro docs (`kiro.dev/docs/` linked from AWS overview; supports `.md`).       |
| AWS Certification Landing Page (`aws.amazon.com/certification/certified-developer-associate/`)                                                 | Pass | Pass      | **Citable** | Confirms exam duration (130 min), item count (65), and current guide link.                |
| AWS Skill Builder (`skillbuilder.aws` / `explore.skillbuilder.aws`)                                                                            | Fail | Pass      | **Excluded** | Account-registration gated (fails gate test; calibration-only under firewall below).     |
| Third-party exam dumps or mirrors                                                                                                              | Pass | Fail      | **Excluded** | Fails authority and content boundary rules.                                               |

## Sample question inventory and calibration

> **Calibration firewall:** A practice set informs depth and scenario shape —
> never what a question says. No question, option, rationale, or tested fact at
> a specific angle derives from it, and no item text enters this repository.

- **No public DVA-C03 sample PDF:** AWS moved official practice sets to
  registration-gated AWS Skill Builder. Depth anchors on the DVA-C03 target
  candidate profile (1+ years hands-on AWS development), the 10 historical
  DVA-C02 sample items (preserved in git history), and calibration parameters
  extracted 2026-12-09 from the free-to-register 20-item *AWS Skill Builder
  Official Practice Question Set (DVA-C03)*.
- **Calibration parameters (difficulty floor):**
  - *Format:* 90% single-select (4 options) / 10% multi-select (5 options,
    Select TWO); bank sits at 86.2% / 13.8%.
  - *Stems:* 2–4 plain-English sentences (~35–85 words, median ~55), single
    closing question, no raw code/YAML blocks.
  - *Options:* Parallel 1–2 sentence single-claim actions (~12–28 words, no
    "since…/because…" tails), frequently 2×2 paired-lever matrices, ~10% short
    bare-service/API lists.
  - *Difficulty floor:* 1–2 clearly wrong options plus 2 close near-misses
    separated by one AWS mechanic; practice set skews easy-to-medium, so new
    C03 items sit deliberately above this floor.
  - *C03 signal:* New AI-service and AI-security items test developer-facing
    AWS mechanics (IAM, networking, logging/masking, SDK/service config) rather
    than ML theory.

## Scope boundaries and adjudications

- **In-scope vs out-of-scope:** C03 adds AI-assisted development, AI security
  (Task 2.3), Amazon Bedrock, Bedrock AgentCore, Amazon Quick, Kiro, and
  containers (ECR, ECS, EKS, Fargate). AppSync, Amazon Q Developer, and
  CodeCommit are absent from C03. Out-of-scope services include Polly,
  Rekognition, SageMaker AI, Strands Agents, Quick Sight, Shield, Snow Family,
  and Storage Gateway.
- **Migration from `aws-dva-c02`:** Migrated 102 verified, zero-stale-reference
  items (relocating Lambda provisioned concurrency `D1-012` → `D4-024`,
  re-cited to `provisioned-concurrency.html`). Dropped 6 out-of-scope items
  (AppSync ×2, Q Developer ×1, CodeCommit ×3) and 22 overlapping duplicates to
  open 24 clean C03-native slots.
- **Deliberate non-defects:**
  - *Amazon Quick omitted (`D1-039`):* Quick docs focus on business-user
    workflows rather than developer SDK/API mechanics, so `D1-039` tests
    Bedrock AgentCore Memory instead.
  - *Cross-domain deduplication (`D4-026`):* Replaced an initial prompt-caching
    draft (which overlapped `D1-037`) with Bedrock Geographic Cross-Region
    Inference and CloudTrail `additionalEventData.inferenceRegion`.
  - *No new option hints:* All 24 net-new C03 items use statement-style action
    options (and `D1-001` uses filename triplets where neutral glosses would
    reveal the key), so 0 `hintText` fields were added.

## Maintenance audits

- **2026-12-09 (Initial C03 build, evaluation, hardening & coverage audit):**
  - *Authoring:* Added 24 net-new C03 items covering Kiro (specs, steering,
    hooks), Bedrock (Converse tool use, Knowledge Bases metadata filtering,
    prompt caching, Guardrails PII/toolUse, Agents `RETURN_CONTROL`, IAM,
    PrivateLink, invocation logging KMS, Cross-Region Inference), AgentCore
    (Gateway, Memory, Runtime V2 session isolation, Observability), containers
    (ECR immutability/lifecycle, multi-stage Docker/CodeBuild, ECS Fargate
    roles & circuit breaker, EKS Pod Identity), S3 presigned URLs, CodeBuild
    JUnit reports, CloudWatch Investigations, and Lambda SnapStart.
  - *Cold evaluation (29 `draft` items — 4 seeds, 1 relocated, 24 new):* 22
    clean, 7 repaired (`D1-039`, `D2-001`, `D3-024`, `D3-027`, `D3-029`,
    `D4-024`, `D4-027`); all 130 items `reviewed`.
  - *Hardening:* 7 items hardened (`D1-036`, `D1-038`, `D1-039`, `D2-028`,
    `D3-023`, `D3-024`, `D4-001`), 22 unchanged.
  - *Verification:* `check-sources` 124/124 `[ok]`, `check-claims` 0 findings,
    all domain targets (39/34/29/28) and bias guards green.
