# AWS Certified Developer – Associate (DVA-C03) review record

Standing record of how this bank was built and reviewed, and of the judgement
calls a future author should not have to rediscover. Chronology lives in git;
this file holds the reasons.

Follows the public AWS Certified Developer - Associate (DVA-C03) exam guide
(`docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html`),
in use beginning December 1, 2026 ("Registration for the updated version of the
exam (DVA-C03) opened on October 27, 2026. The last day to take the current
version of the exam (DVA-C02) is November 30, 2026."). Recon performed
2026-12-09.

## Bank status: `draft`

`manifest.status` is `draft`. Currently holds **130** questions (all 130
`reviewed`: 101 recycled intact from `aws-dva-c02`, 1 relocated D1→D4 Lambda
concurrency item, 4 C03 seed questions, and 24 net-new C03 items), meeting the
130-item 2× target across all four domains.

Promote to `stable` only when coverage is genuinely proportional across all
domains, judged per domain against the manifest weights rather than by total
question count, and record that reasoning here. The standard bank authoring
target is 2× the official exam question count (`2 * 65 = 130`), providing two
full non-overlapping mock exam sessions. **Coverage audit recommendation
(2026-12-09): ready for human-gated promotion to `stable`.**

## Recon verdict: `GO`

Approved 2026-12-09: public canonical exam guide (`developer-associate-03.html`
/ `.md`), exact integer domain weights summing to 100, natively supported item
formats, and public first-party documentation for every in-scope service across
all four domains (including new C03 AI services: Amazon Bedrock, Amazon Bedrock
AgentCore, Amazon Quick, and Kiro).

**Constraints and scope notes:**

- **No standalone public DVA-C03 sample-question PDF**: AWS moved official
  practice question sets to AWS Skill Builder (`skillbuilder.aws`), which is
  registration-gated and therefore excluded. Cognitive depth anchors on the
  DVA-C03 target candidate profile (1+ years hands-on AWS development), the
  domain task/skill statements, and the 10 historical AWS DVA-C02 sample items
  recorded in `certs/aws-dva-c02/review-progress.md`.
- **In-scope vs out-of-scope**: DVA-C03 adds AI-assisted development and AI
  security (Task 2.3, 5 skills), Amazon Bedrock, Amazon Bedrock AgentCore,
  Amazon Quick, Kiro, and container packaging/deployment (Amazon ECR, ECS, EKS,
  Fargate). AppSync, Amazon Q Developer, and CodeCommit are absent from the C03
  in-scope list. Out-of-scope services include Amazon Polly, Amazon
  Rekognition, Amazon SageMaker AI, Strands Agents, Amazon Quick Sight, AWS
  Shield, Snow Family, and Storage Gateway.
- **Format audit (verbatim from guide)**:
  > "There are two types of questions on the exam:
  > - **Multiple choice:** Has one correct response and three incorrect responses (distractors)
  > - **Multiple response:** Has two or more correct responses out of five or more response options. You must select all the correct responses to receive credit for the question."
  > "Unanswered questions are scored as incorrect; there is no penalty for guessing. The exam includes 50 questions that affect your score."
  > "The exam includes 15 unscored questions that do not affect your score."
  Both formats are natively supported by `schemas/question-bank.mjs`; no new
  question type is needed.

## Blueprint and weights

Exam specs: 65 items (50 scored, 15 unscored), 130 minutes, scaled pass 720 on
100–1,000. Domain weights are exact integers summing to 100 (no normalization
needed). The guide does not publish per-skill weights, so `domains[*].skills`
is omitted from `manifest.json`.

| Domain                           | Slug                               |   Weight | Target (1×: 65) | Target (2×: 130) | Questions |
| -------------------------------- | ---------------------------------- | -------: | --------------: | ---------------: | --------: |
| Development with AWS Services    | `development-with-aws-services`    |      30% |              20 |               39 |        39 |
| Security                         | `security`                         |      26% |              17 |               34 |        34 |
| Testing and Deployment           | `testing-and-deployment`           |      22% |              14 |               29 |        29 |
| Troubleshooting and Optimization | `troubleshooting-and-optimization` |      22% |              14 |               28 |        28 |
| **Total**                        |                                    | **100%** |          **65** |          **130** |   **130** |

## Source classification

| Candidate Source | Gate | Authority | Disposition | Notes |
| --- | --- | --- | --- | --- |
| DVA-C03 Exam Guide (`docs.aws.amazon.com/aws-certification/latest/developer-associate-03/...`) | Pass | Pass | **Citable** | Canonical blueprint, domain outlines, comparison table, and in/out-of-scope lists (`.md` supported). |
| AWS Service Docs (`docs.aws.amazon.com/{bedrock,bedrock-agentcore,quick,AmazonECR,AmazonECS,eks,lambda,amazondynamodb,apigateway,eventbridge,AWSSimpleQueueService,sns,cognito,IAM,kms,secretsmanager,serverless-application-model,codedeploy,codebuild,codepipeline,AWSCloudFormation,xray,AmazonCloudWatch,...}/...`) | Pass | Pass | **Citable** | Primary technical reference across all four domains; `.md` endpoints return clean markdown. |
| AWS Kiro Documentation (`kiro.dev/docs/*` and `aws.amazon.com/documentation-overview/kiro/`) | Pass | Pass | **Citable** | Official AWS Kiro docs (`kiro.dev/docs/` is linked directly from `aws.amazon.com/documentation-overview/kiro/` and serves `.md` files). |
| AWS Certification Landing Page (`aws.amazon.com/certification/certified-developer-associate/`) | Pass | Pass | **Citable** | Confirms exam duration (130 min), question count (65), and current guide link. |
| AWS Skill Builder (`skillbuilder.aws` / `explore.skillbuilder.aws`) | Fail | Pass | **Excluded** | Account-registration gated (fails gate test). |
| Third-party exam dumps or mirrors | Pass | Fail | **Excluded** | Fails authority and content boundary rules. |

## Calibration and firewall

> **The firewall.** A set informs how deep and how scenario-shaped a question
> should be — never what a question says. No question, option, rationale, or a
> tested fact at a specific angle derives from it, no matter how thoroughly
> reworded.

**Calibration material:** AWS Skill Builder — *Official Practice Question Set: AWS Certified Developer – Associate (DVA-C03)* (20 items; free-to-register, non-paywalled; inspected 2026-12-09 for calibration parameters only, never stored in the repository).

**Extracted calibration parameters (difficulty floor):**

- **Format mix:** 90% single-select (4 options, A–D; 18/20) and 10% multiple-response (5 options, A–E, Select TWO; 2/20). The pre-batch 106-item bank sat at 85.8% single / 14.2% multi; the completed 130-item bank sits at 86.2% single / 13.8% multi, well aligned.
- **Stem shape & length:** 2–4 plain-English sentences (typical ~35–85 words, median ~55; occasional multi-paragraph migration scenario ~120–145 words), closing with a crisp single-sentence question (often qualified with *MOST cost-effectively* or *MOST operationally efficient*). No raw code/YAML blocks; only short inline error strings or API/parameter names. The pre-batch bank (median 55 words, mean 56.6, max 97) matched closely.
- **Option shape & style:** Mostly concise 1–2 sentence parallel action statements (~12–28 words; occasional ~55-word multi-step options) plus ~10% short bare-service/API-list items (~4–8 words). Frequently uses a 2×2 paired-lever matrix (requiring candidates to get two coupled mechanics right). No "since…" / "because…" justification tails. The pre-batch bank (median 16 words, mean 15.6) matched closely.
- **Distractor closeness & floor:** Typically 1–2 clearly wrong options (anti-pattern, wrong service tier, or unsupported feature) and 2 close options separated by one specific AWS mechanic (e.g., least-privilege vs broad policy, masking vs encryption at rest, resource policy vs execution role). Practice set skews easy-to-medium; treated as a **difficulty floor**, keeping the 24 net-new C03 items slightly above it using parallel 2-lever options and plain English.
- **Aggregate C03 signal:** Confirms that core serverless/API/security/caching/observability items remain representative of the exam, and that new AI-service and AI-security items follow the same developer-facing AWS mechanic style (IAM, logging/masking, service configuration) rather than ML theory.

Historical anchor: the 10 public AWS DVA-C02 sample items recorded in the retired `aws-dva-c02` review record (preserved in git history) remain a secondary depth reference.

## Migration from `aws-dva-c02` (completed 2026-12-09)

Migrated **102** verified, in-scope `aws-dva-c02` items (zero stale-service
mentions verified across stems, options, and notes) alongside the 4 C03 seed
items (**106 total**, leaving **24 net-new C03 items** to author):

- **Dropped 6 stale/out-of-scope C02 items**:
  `development-with-aws-services-037`, `-038` (AppSync); `-042` (Amazon Q
  Developer); `deployment-016`, `-027`, `-028` (CodeCommit).
- **Dropped 22 overlapping/duplicate C02 items** to open clean slots for new
  C03 topics:
  - D1 (6): `008` (DAX, covered in D4), `010` (Lambda best practices, covered
    in D4), `011` (Lambda compute/memory, covered by D4 seed), `017` (duplicate
    Lambda async), `018` (Lambda env vars, covered in D2), `032` (API GW stage
    variables, covered in D3).
  - D2 (8): `003`, `005` (extra Cognito), `016` (Lambda exec role), `020`
    (extra API GW Lambda authorizer), `023`, `024`, `028` (extra KMS/Encryption
    SDK), `031` (extra SSM Parameter Store).
  - D3 (7): `011` (duplicate CodeBuild buildspec), `012` (extra CodeDeploy
    AppSpec hook), `018`, `020` (extra Elastic Beanstalk), `024` (extra
    AppConfig), `029` (extra CloudFormation), `031` (duplicate SAM safe
    deploy).
  - D4 (1): `012` (Lambda memory/CPU, covered by C03 D4 seed `-001`).
- **Relocated 1 item across domains**: `development-with-aws-services-012`
  (Lambda provisioned concurrency / cold starts) → `troubleshooting-and-optimization-024`
  (C03 Skill 4.3.1, set to `draft` for fresh evaluation).
- **Remaining 24 net-new C03 slots**: D1 **6** (Kiro / AI dev + Bedrock /
  AgentCore / Quick), D2 **7** (Task 2.3 AI security + S3/CloudFront presigned
  URLs), D3 **7** (ECR/Docker, ECS/EKS/Fargate, AI testing & CI/CD), D4 **4**
  (AI troubleshooting & optimization).

## 2026-12-09 — 24-item C03 batch orchestration, cold evaluation, hardening & coverage audit

Completed `orchestrate-bank` across all four domains in a fresh, firewall-isolated session to close the 24-item delta to the 130-item 2× baseline:

- **Stage A (Authoring, +24 net-new items):**
  - `development-with-aws-services` (`034`–`039`, +6 → 39): Kiro workspace steering (`fileMatch`), Bedrock Converse client-side tool use, Bedrock Knowledge Bases S3 metadata filtering, Bedrock explicit prompt caching (multi), Bedrock AgentCore Gateway, Bedrock AgentCore Memory (chosen over Amazon Quick after verifying Quick docs focus on business-user workflows rather than developer SDK APIs).
  - `security` (`028`–`034`, +7 → 34): Bedrock least-privilege IAM deny (`InvokeModel`/`Converse`), Bedrock Runtime PrivateLink VPC interface endpoint & endpoint policy, Bedrock Guardrails sensitive-info `Mask` exclusion of `toolUse.input`, AgentCore Runtime V2 session context (`aws:AgentCoreRuntimeSourceSid`) & handler-scoped SDK client (multi), Bedrock Agents `RETURN_CONTROL` human-in-the-loop approval, Bedrock model invocation logging to SSE-KMS S3 (`kms:GenerateDataKey`), S3 presigned URL expiration bounded by EC2 temporary role credentials.
  - `testing-and-deployment` (`023`–`029`, +7 → 29): ECR `IMMUTABLE_WITH_EXCLUSION` tag mutability, multi-stage Dockerfile & CodeBuild ECR auth, ECS Fargate task execution vs task IAM role, ECS deployment circuit breaker (`resetOnHealthyTask: false`), EKS Pod Identity (multi), CodeBuild JUnit XML test reports & S3 export beyond 30-day retention, Kiro event-driven Hooks (`PostFileSave`).
  - `troubleshooting-and-optimization` (`025`–`028`, +4 → 28): CloudWatch Investigations (investigation groups), Bedrock Geographic Cross-Region Inference & CloudTrail `additionalEventData.inferenceRegion` (replaced an initial prompt-caching draft that overlapped D1-037), AgentCore Observability (CloudWatch Transaction Search + ADOT SDK), Lambda SnapStart uniqueness across restored snapshots.
- **Stage B (Fresh-context cold evaluation on all 29 `draft` items):** Every draft item (4 seeds, 1 relocated, 24 new) was cold-solved and verified against its live `.md` documentation. 22 passed clean; 7 were repaired (`D1-039`, `D2-001`, `D3-024`, `D3-027`, `D3-029`, `D4-024`, `D4-027`) to remove weak distractors, fix stem telegraphing, or align `sourceUrl` to the exact page (`provisioned-concurrency.html`). All 29 were promoted to `status: "reviewed"` (`130/130 reviewed`).
- **Stage C (Difficulty hardening & option hints):** 7 items hardened (`D1-036`, `D1-038`, `D1-039`, `D2-028`, `D3-023`, `D3-024`, `D4-001`) by upgrading near-miss distractors without changing keys or tested facts; 22 unchanged. Option hints check: 0 new hints needed (all new items are statement-style or unhintable filename triplets).
- **Stage D (Verification & coverage audit):**
  - `npm run check-sources -- aws-dva-c03`: all **124/124** distinct source URLs `[ok]`.
  - `npm run check-claims -- aws-dva-c03`: 0 advisory findings.
  - Domain balance (2× target 130): D1 `39/39` (30.0% vs 30%), D2 `34/34` (26.2% vs 26%), D3 `29/29` (22.3% vs 22%), D4 `28/28` (21.5% vs 22%) — `0` short, `0` surplus.
  - Pattern & bias metrics: 112 single (86.2%) / 18 multi (13.8%); positions **28/28/28/28**; mean length delta **+1.17 chars** (median +1.00); longest option is key **15/112 (13.4%)**; `distractorNotes` **100%**; always-longest baseline **14.7%**; eliminate-absolutes baseline **26.0%** (0/112 uniquely solved). All guards **PASS**.
  - **Coverage audit verdict:** Every domain hits its exact 2× target with zero stale C02 references, 100% `reviewed` status, and all quality guards green. `manifest.status` remains `draft` awaiting human approval to promote to `stable`.
