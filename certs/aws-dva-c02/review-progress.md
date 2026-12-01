# AWS Certified Developer - Associate (DVA-C02) review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Follows the public AWS Certified Developer - Associate (DVA-C02) exam guide
(Version 2.1, published December 12, 2024). Recon performed 2026-10-11.

## Bank status: `draft`

`manifest.status` is `draft`. Holds 130 `reviewed` questions (0 `draft`),
matching 2× the 65-question exam baseline across all four domains with zero
delta (42 / 34 / 31 / 23). Promotion to `stable` is human-gated.

## Recon verdict: `GO`

Approved 2026-10-11: public versioned guide (`developer-associate-02.md`), exact
integer weights summing to 100, 10 official sample items, and public AWS docs
for all four domains.

**Lifecycle & scope constraints:**

- **Version boundary**: DVA-C03 opens registration 2026-10-27 (last DVA-C02
  sitting 2026-11-30); items remain strictly faithful to DVA-C02 v2.1.
- **In-scope vs out-of-scope**: v2.1 added Amazon Q Developer (Skills 1.1.11,
  3.3.6) and removed AWS Copilot and Amazon CodeGuru; VPC/network design,
  Direct Connect, and server/OS administration are out of scope.
- **Item format verdict**: Guide specifies 4-option multiple choice and ≥5-option
  multiple response (50 scored items, no guessing penalty); natively supported
  by `schemas/question-bank.mjs`.

## Blueprint and weights

Exam specs: 65 items (50 scored, 15 unscored), 130 minutes, scaled pass 720 on
100–1,000.

| Domain                           | Slug                               |   Weight | 1× (65) | 2× (130) | Bank |
| -------------------------------- | ---------------------------------- | -------: | ------: | -------: | ---: |
| Development with AWS Services    | `development-with-aws-services`    |      32% |      21 |       42 |   42 |
| Security                         | `security`                         |      26% |      17 |       34 |   34 |
| Deployment                       | `deployment`                       |      24% |      15 |       31 |   31 |
| Troubleshooting and Optimization | `troubleshooting-and-optimization` |      18% |      12 |       23 |   23 |
| **Total**                        |                                    | **100%** |  **65** |  **130** | **130** |

## Composition and coverage audit

Measured across all 130 questions (post-2026-11-21 drift audit):

- **Distribution**: 42 / 34 / 31 / 23 (0 delta vs 2× target); 130/130 `reviewed`.
- **Formats & difficulty**: 108 single-select (85 medium, 23 hard), 22
  multi-select (21 select-2, 1 select-3; 9 medium, 13 hard).
- **Sourcing**: 118 distinct `docs.aws.amazon.com` pages.
- **Option hints**: 26/130 items (20.0%, 108 options: D1 9, D2 5, D3 9, D4 3)
  carry `hintText`; 104 statement-style items intentionally omit hints.
- **Bias guards (all PASS)**: Positions 27 A / 28 B / 27 C / 26 D (max 25.9%);
  length delta mean +1.82 chars (median +1.67); longest-is-key 17/108 (15.7%);
  0/108 uniquely solved by eliminating absolutes; 100% distractor notes.

## Source classification

| Candidate Source                                                                       | Gate | Authority | Disposition  | Notes                                                                                  |
| -------------------------------------------------------------------------------------- | ---- | --------- | ------------ | -------------------------------------------------------------------------------------- |
| Exam Guide (`docs.aws.amazon.com/aws-certification/latest/developer-associate-02/...`) | Pass | Pass      | **Citable**  | Canonical v2.1 blueprint.                                                              |
| AWS Service Docs (`docs.aws.amazon.com/{dynamodb,lambda,apigateway,eventbridge,sqs,sns,cognito,kms,secretsmanager,serverless-application-model,codedeploy,codepipeline,xray,AmazonCloudWatch}/...`) | Pass | Pass | **Citable** | Appending or substituting `.md` yields clean markdown text instead of client HTML. |
| AWS Skill Builder (`explore.skillbuilder.aws`)                                         | Fail | Pass      | **Excluded** | Account-registration gated (fails gate test).                                          |
| Third-party dumps or unverified mirrors                                                | Pass | Fail      | **Excluded** | Fails authority and content rules.                                                     |

## Official sample question inventory

`AWS-Certified-Developer-Associate_Sample-Questions.pdf` (10 items) anchors
cognitive depth:

1. **Sample 1 (D2 Security)**: Secrets Manager automatic DB credential rotation on EC2 without code changes. Key: D.
2. **Sample 2 (D1 Development)**: AppSync real-time comments and offline sync via GraphQL subscriptions. Key: A, B.
3. **Sample 3 (D2 Security)**: Cognito User Pools (social sign-in) vs Identity Pools (temporary AWS credentials). Key: A, E.
4. **Sample 4 (D2 Security)**: API Gateway resource policy for cross-account REST API access with SigV4. Key: A, D.
5. **Sample 5 (D1 Development)**: SQS + Lambda async processing with execution role granting SQS/S3 access. Key: A.
6. **Sample 6 (D2 Security)**: KMS envelope encryption (`GenerateDataKey`) for objects >4 KB. Key: D.
7. **Sample 7 (D1/D4 Optimization)**: ElastiCache Memcached lazy-loading cache population on miss. Key: B.
8. **Sample 8 (D3 Deployment)**: API Gateway stages, stage variables, and Lambda aliases for release environments. Key: B.
9. **Sample 9 (D4 Troubleshooting)**: Unified CloudWatch agent on EC2 for app logs and OS metrics. Key: C.
10. **Sample 10 (D1/D3 Deployment)**: Lambda layers for shared utilities, libraries, and SDK dependencies. Key: D.

## Calibration and firewall

> **Calibration only.** No question, option, or rationale here derives from that
> set, or from any other third-party bank. It informed how deep and how
> scenario-shaped a question should be, never what a question says.

No third-party calibration set was used; depth anchors exclusively on the 10
official AWS sample questions above and public AWS documentation.

## Adjudications

- **Bare-term vs statement-style hints**: Items testing bare AWS services, APIs,
  CloudFormation intrinsics, deployment policies, or lifecycle hooks carry
  neutral, non-telegraphing `hintText` on all options (disentangled from
  embedded glosses in items like `troubleshooting-...-018`, `deployment-...-030`,
  `security-...-008`). Statement-style decision/CLI/IAM items remain unhinted.
- **No absolute-qualifier tells**: Verified at 0/108 single-select items across
  both option `text` and `hintText`.

## Maintenance audits

- **2026-10-12 — Expansion (4→130), cold evaluation, and hardening**: Authored
  126 items via `orchestrate-bank`. Cold evaluation confirmed 127/130 intact and
  repaired 3 in place (`deployment-005` bracket typo, `deployment-017` trailing
  space, `troubleshooting-021` removed outdated SQS 256 KB reference), 0 miskeys,
  all 130 `reviewed`. Hardening confirmed 113 intact and tightened 17 (D1: 11,
  D2: 4, D3: 2, D4: 0).
- **2026-10-13 — Option hints pass**: Added `hintText` across 26 items (108
  options) with zero adverse impact on bias guards.
- **2026-11-21 — Source drift audit**: Audited all 120 unique endpoints (130
  questions). 0% blueprint drift (guide v2.1 verified live); re-cited 10
  directory-root redirects in `development-with-aws-services` (`011`, `013`,
  `015`, `025`, `032`, `036`, `037`, `039`, `041`, `042`) to canonical pages; 120
  bumps, 0 retires/rewrites, 100% HTTP 200.
