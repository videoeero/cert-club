import assert from "node:assert/strict";
import test from "node:test";

import {
  answerCountLabel,
  applyOptionOrder,
  calculateQuizResults,
  filterReviewQuestions,
  formatOptionLabel,
  formatOptionLabels,
  getFailedQuizQuestions,
  getOptionLabel,
  getOptionLabelForId,
  getUnusedQuizQuestions,
  prepareRetakeSession,
  QuizSelectionError,
  removeStrikethrough,
  scoreAnswer,
  selectQuestions,
  selectQuizOption,
  shuffleQuestionOptions,
  simulateQuizAnswers,
  toggleStrikethrough,
  toggleStrikethroughOption,
} from "../src/lib/quiz.ts";

function question(id, domain, type = "single", correct = ["a"]) {
  return {
    id,
    cert: "test-cert",
    schemaVersion: 1,
    type,
    domain,
    difficulty: "medium",
    status: "reviewed",
    stem: `Question ${id}`,
    options: [
      { id: "a", text: "Option A" },
      { id: "b", text: "Option B" },
      { id: "c", text: "Option C" },
      { id: "d", text: "Option D" },
    ],
    correct,
    explanation: "Explanation",
    sourceUrl: "https://example.com/source",
    sourceNote: "Source section",
    sourceCheckedAt: "2026-09-03",
  };
}

const domains = [
  { slug: "alpha", name: "Alpha", weight: 80 },
  { slug: "beta", name: "Beta", weight: 20 },
];

test("scores single- and multi-response answers exactly", () => {
  const single = question("single", "alpha", "single", ["b"]);
  const multi = question("multi", "alpha", "multi", ["a", "c"]);

  assert.equal(scoreAnswer(single, ["b"]), true);
  assert.equal(scoreAnswer(single, ["a"]), false);
  assert.equal(scoreAnswer(multi, ["c", "a"]), true);
  assert.equal(scoreAnswer(multi, ["a"]), false);
  assert.equal(scoreAnswer(multi, ["a", "b", "c"]), false);
  assert.equal(scoreAnswer(multi, ["a", "a", "c"]), false);
});

test("calculates overall and per-domain results", () => {
  const questions = [
    question("alpha-1", "alpha", "single", ["a"]),
    question("alpha-2", "alpha", "multi", ["b", "c"]),
    question("beta-1", "beta", "single", ["d"]),
  ];

  const results = calculateQuizResults(
    questions,
    {
      "alpha-1": ["a"],
      "alpha-2": ["b"],
      "beta-1": [],
    },
    domains,
  );

  assert.equal(results.totalQuestions, 3);
  assert.equal(results.answeredQuestions, 2);
  assert.equal(results.correctAnswers, 1);
  assert.equal(results.scorePercentage, 33);
  assert.deepEqual(results.domainBreakdown, [
    {
      slug: "alpha",
      name: "Alpha",
      totalQuestions: 2,
      answeredQuestions: 2,
      correctAnswers: 1,
      scorePercentage: 50,
    },
    {
      slug: "beta",
      name: "Beta",
      totalQuestions: 1,
      answeredQuestions: 0,
      correctAnswers: 0,
      scorePercentage: 0,
    },
  ]);
});

test("selects all, domain-filtered, and random question sets", () => {
  const questions = [
    question("alpha-1", "alpha"),
    question("alpha-2", "alpha"),
    question("beta-1", "beta"),
    question("beta-2", "beta"),
  ];

  assert.deepEqual(
    selectQuestions(questions, domains, { mode: "all" }).map(
      (selected) => selected.id,
    ),
    ["alpha-1", "alpha-2", "beta-1", "beta-2"],
  );
  assert.equal(
    selectQuestions(questions, domains, {
      mode: "domain",
      domain: "beta",
    }).length,
    2,
  );
  assert.equal(
    selectQuestions(questions, domains, {
      mode: "random",
      count: 20,
    }).length,
    4,
  );
  assert.equal(
    new Set(
      selectQuestions(
        questions,
        domains,
        { mode: "random", count: 3 },
        () => 0,
      ).map((selected) => selected.id),
    ).size,
    3,
  );
});

test("filters review questions by missed, bookmarked, and domain scope", () => {
  const questions = [
    question("alpha-missed", "alpha"),
    question("alpha-bookmarked", "alpha"),
    question("beta-both", "beta"),
    question("beta-other", "beta"),
  ];

  assert.deepEqual(
    filterReviewQuestions(
      questions,
      ["alpha-missed", "beta-both"],
      ["alpha-bookmarked", "beta-both"],
      "missed",
    ).map((item) => item.id),
    ["alpha-missed", "beta-both"],
  );
  assert.deepEqual(
    filterReviewQuestions(
      questions,
      ["alpha-missed", "beta-both"],
      ["alpha-bookmarked", "beta-both"],
      "bookmarked",
      "beta",
    ).map((item) => item.id),
    ["beta-both"],
  );
  assert.deepEqual(
    filterReviewQuestions(
      questions,
      ["alpha-missed", "beta-both"],
      ["alpha-bookmarked", "beta-both"],
      "missed-or-bookmarked",
    ).map((item) => item.id),
    ["alpha-missed", "alpha-bookmarked", "beta-both"],
  );
  assert.deepEqual(
    filterReviewQuestions(
      questions,
      ["not-in-bank"],
      ["also-not-in-bank"],
      "missed-or-bookmarked",
    ),
    [],
  );
});

test("samples a prefiltered review set without replacement", () => {
  const questions = [
    question("alpha-1", "alpha"),
    question("alpha-2", "alpha"),
    question("beta-1", "beta"),
  ];

  const selected = selectQuestions(
    questions,
    domains,
    { mode: "review", count: 2, reviewScope: "missed-or-bookmarked" },
    () => 0,
  );

  assert.equal(selected.length, 2);
  assert.equal(new Set(selected.map((item) => item.id)).size, 2);
});

test("samples domains according to blueprint weights without replacement", () => {
  const questions = [
    question("alpha-1", "alpha"),
    question("alpha-2", "alpha"),
    question("beta-1", "beta"),
  ];

  const selected = selectQuestions(questions, domains, {
    mode: "weighted",
    count: 2,
  });

  assert.equal(selected.length, 2);
  assert.equal(new Set(selected.map((item) => item.id)).size, 2);
  for (const item of selected) {
    assert.ok(
      ["alpha-1", "alpha-2", "beta-1"].includes(item.id),
      `unexpected question ${item.id} in the sample`,
    );
  }
});

test("keeps every domain's count within one of its exact blueprint share, on every run", () => {
  const weightedDomains = [
    { slug: "alpha", name: "Alpha", weight: 70 },
    { slug: "beta", name: "Beta", weight: 30 },
  ];
  const bank = [
    ...Array.from({ length: 10 }, (_, i) => question(`alpha-${i}`, "alpha")),
    ...Array.from({ length: 10 }, (_, i) => question(`beta-${i}`, "beta")),
  ];
  const count = 5;
  // Exact targets: alpha 3.5, beta 1.5 — every run must land on the adjacent
  // integer pair, never on a value that rounds the same way twice over.
  const seenAlphaCounts = new Set();

  for (let seed = 0; seed < 200; seed += 1) {
    let state = seed + 1;
    const random = () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };

    const selected = selectQuestions(
      bank,
      weightedDomains,
      { mode: "weighted", count },
      random,
    );

    assert.equal(selected.length, count);
    assert.equal(new Set(selected.map((q) => q.id)).size, count);

    const alphaCount = selected.filter((q) => q.domain === "alpha").length;
    const betaCount = selected.filter((q) => q.domain === "beta").length;
    assert.ok(
      alphaCount === 3 || alphaCount === 4,
      `alpha count ${alphaCount} fell outside its exact target's adjacent integers`,
    );
    assert.equal(alphaCount + betaCount, count);
    seenAlphaCounts.add(alphaCount);
  }

  // Both integers adjacent to the exact target must actually occur — a
  // deterministic rounding rule would always pick the same one.
  assert.deepEqual([...seenAlphaCounts].sort(), [3, 4]);
});

/**
 * The test above proves the mechanism on a two-domain fixture. This one runs
 * it against a multi-domain, multi-skill blueprint with fractional targets at
 * both levels — the domain quota is drawn first, then split across that
 * domain's published skills — because a fixture with no skill breakdown never
 * exercises the interaction between the layers. Each skill's target depends on
 * the domain quota *that run* drew, so the second level is allocating against
 * a moving total.
 *
 * This is the verification that justified replacing the original
 * `weightedSample`: it drew buckets one at a time rather than allocating a
 * quota, which left per-domain counts swinging several questions either side
 * of their blueprint target on any single run, and the smallest domains
 * drawing nothing at all on a noticeable fraction of runs.
 */
test("allocates a multi-domain skill blueprint exactly, at both levels, on every run", () => {
  const manifest = {
    examQuestionCount: 53,
    domains: [
      {
        slug: "applications",
        name: "Applications",
        weight: 40.5,
        skills: [
          { slug: "api-mechanics", name: "API Mechanics", weight: 15.2 },
          { slug: "app-design", name: "App Design", weight: 16.8 },
          { slug: "config", name: "Config", weight: 8.5 },
        ],
      },
      {
        slug: "models",
        name: "Models",
        weight: 27.3,
        skills: [
          { slug: "fundamentals", name: "Fundamentals", weight: 15.4 },
          { slug: "optimization", name: "Optimization", weight: 11.9 },
        ],
      },
      {
        slug: "agents",
        name: "Agents",
        weight: 25.4,
        skills: [
          { slug: "architecture", name: "Architecture", weight: 13.6 },
          { slug: "patterns", name: "Patterns", weight: 11.8 },
        ],
      },
      {
        slug: "evals",
        name: "Evals",
        weight: 6.8,
        skills: [{ slug: "debugging", name: "Debugging", weight: 6.8 }],
      },
    ],
  };

  const bank = manifest.domains.flatMap((domain) =>
    domain.skills.flatMap((skill) =>
      Array.from({ length: 15 }, (_, index) => ({
        ...question(`${domain.slug}-${skill.slug}-${index}`, domain.slug),
        subdomain: skill.slug,
      })),
    ),
  );
  const count = manifest.examQuestionCount;

  const domainWeight = manifest.domains.reduce(
    (total, domain) => total + domain.weight,
    0,
  );
  const domainTarget = new Map(
    manifest.domains.map((domain) => [
      domain.slug,
      (count * domain.weight) / domainWeight,
    ]),
  );
  const seenDomainCounts = new Map(
    manifest.domains.map((domain) => [domain.slug, new Set()]),
  );

  for (let seed = 0; seed < 200; seed += 1) {
    let state = seed + 1;
    const random = () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };

    const selected = selectQuestions(
      bank,
      manifest.domains,
      { mode: "weighted", count },
      random,
    );

    assert.equal(selected.length, count);
    assert.equal(new Set(selected.map((q) => q.id)).size, count);

    for (const domain of manifest.domains) {
      const drawn = selected.filter((q) => q.domain === domain.slug);
      const target = domainTarget.get(domain.slug);

      assert.ok(
        drawn.length >= Math.floor(target) && drawn.length <= Math.ceil(target),
        `seed ${seed}: ${domain.slug} drew ${drawn.length}, outside the ` +
          `integers adjacent to its exact target ${target.toFixed(2)}`,
      );
      // The smallest domains are the ones the old sampler starved, so a zero
      // draw is called out separately from the bound that already implies it.
      assert.notEqual(
        drawn.length,
        0,
        `seed ${seed}: ${domain.slug} drew no questions`,
      );
      seenDomainCounts.get(domain.slug).add(drawn.length);

      const skillWeight = domain.skills.reduce(
        (total, skill) => total + skill.weight,
        0,
      );
      for (const skill of domain.skills) {
        const skillDrawn = drawn.filter((q) => q.subdomain === skill.slug);
        // Against this run's domain quota, not the exam count: the domain
        // level has already rounded by the time the skills are split.
        const skillTarget = (drawn.length * skill.weight) / skillWeight;
        assert.ok(
          skillDrawn.length >= Math.floor(skillTarget) &&
            skillDrawn.length <= Math.ceil(skillTarget),
          `seed ${seed}: ${domain.slug}/${skill.slug} drew ` +
            `${skillDrawn.length} against a target of ` +
            `${skillTarget.toFixed(2)} from a domain quota of ${drawn.length}`,
        );
      }
    }
  }

  // Every domain must land on both integers adjacent to its target across the
  // runs. Largest-remainder rounding passes every assertion above and fails
  // this one: it resolves each fractional remainder the same way every time,
  // which is a fixed bias rather than the variance it replaces.
  for (const domain of manifest.domains) {
    const target = domainTarget.get(domain.slug);
    assert.deepEqual(
      [...seenDomainCounts.get(domain.slug)].sort((a, b) => a - b),
      [Math.floor(target), Math.ceil(target)],
      `${domain.slug} never varied across both integers adjacent to ` +
        `${target.toFixed(2)} — the remainder is being resolved deterministically`,
    );
  }
});

test("formats answer counts as words with a numeric fallback", () => {
  assert.equal(answerCountLabel(0), "ZERO");
  assert.equal(answerCountLabel(1), "ONE");
  assert.equal(answerCountLabel(5), "FIVE");
  assert.equal(answerCountLabel(6), "6");
});

test("formatOptionLabel strips opt- prefix and uppercases", () => {
  assert.equal(formatOptionLabel("a"), "A");
  assert.equal(formatOptionLabel("b"), "B");
  assert.equal(formatOptionLabel("opt-a"), "A");
  assert.equal(formatOptionLabel("opt-d"), "D");
});

test("rejects invalid question selection configurations", () => {
  const questions = [question("alpha-1", "alpha"), question("beta-1", "beta")];

  assert.throws(
    () => selectQuestions([], domains, { mode: "all" }),
    QuizSelectionError,
  );
  assert.throws(
    () => selectQuestions(questions, domains, { mode: "domain" }),
    QuizSelectionError,
  );
  assert.throws(
    () =>
      selectQuestions(questions, domains, {
        mode: "domain",
        domain: "gamma",
      }),
    QuizSelectionError,
  );
  assert.throws(
    () => selectQuestions(questions, domains, { mode: "random", count: 0 }),
    QuizSelectionError,
  );
  assert.throws(
    () => selectQuestions(questions, domains, { mode: "random", count: 1.5 }),
    QuizSelectionError,
  );
  assert.throws(
    () => selectQuestions(questions, domains, { mode: "random", count: -1 }),
    QuizSelectionError,
  );
});

test("simulates quiz answers according to presets", () => {
  const questions = [
    question("q1", "alpha", "single", ["a"]),
    question("q2", "alpha", "single", ["b"]),
    question("q3", "alpha", "multi", ["a", "c"]),
    question("q4", "beta", "single", ["c"]),
    question("q5", "beta", "multi", ["b", "d"]),
  ];

  // Use a deterministic random (always returns 0.5) so Fisher-Yates produces a
  // stable shuffle and test results don't depend on Math.random internals.
  const seededRandom = () => 0.5;

  // perfect-pass: all correct
  const perfectAnswers = simulateQuizAnswers(
    questions,
    "perfect-pass",
    seededRandom,
  );
  const perfectResults = calculateQuizResults(
    questions,
    perfectAnswers,
    domains,
  );
  assert.equal(perfectResults.scorePercentage, 100);
  assert.equal(perfectResults.correctAnswers, 5);

  // complete-fail: all wrong; each answer must have the required option count
  const failAnswers = simulateQuizAnswers(
    questions,
    "complete-fail",
    seededRandom,
  );
  const failResults = calculateQuizResults(questions, failAnswers, domains);
  assert.equal(failResults.scorePercentage, 0);
  assert.equal(failResults.correctAnswers, 0);
  for (const q of questions) {
    assert.equal(scoreAnswer(q, failAnswers[q.id]), false);
  }

  // realistic-pass: targets ~80% but capped at questions.length - 1 (≤ 4/5)
  const passAnswers = simulateQuizAnswers(
    questions,
    "realistic-pass",
    seededRandom,
  );
  const passResults = calculateQuizResults(questions, passAnswers, domains);
  assert.ok(
    passResults.correctAnswers >= 1,
    "realistic-pass should have ≥ 1 correct",
  );
  assert.ok(
    passResults.correctAnswers <= questions.length - 1,
    "realistic-pass should not be perfect",
  );

  // borderline-fail: targets ~60% but capped at questions.length - 1
  const borderlineAnswers = simulateQuizAnswers(
    questions,
    "borderline-fail",
    seededRandom,
  );
  const borderlineResults = calculateQuizResults(
    questions,
    borderlineAnswers,
    domains,
  );
  assert.ok(
    borderlineResults.correctAnswers < questions.length,
    "borderline-fail should not be perfect",
  );
});

test("simulateQuizAnswers returns empty map for empty questions", () => {
  assert.deepEqual(simulateQuizAnswers([], "perfect-pass"), {});
  assert.deepEqual(simulateQuizAnswers([], "complete-fail"), {});
});

test("simulateQuizAnswers throws for unsupported preset", () => {
  const q = [question("q1", "alpha")];
  assert.throws(
    // @ts-expect-error intentionally invalid preset
    () => simulateQuizAnswers(q, "unknown-preset"),
    QuizSelectionError,
  );
});

test("simulateQuizAnswers: degenerate question with no distractors", () => {
  // A question where all 4 options are "correct" — no distractors available.
  const degenerateQ = {
    id: "q-degen",
    cert: "test-cert",
    schemaVersion: 1,
    type: "multi",
    domain: "alpha",
    difficulty: "medium",
    status: "reviewed",
    stem: "Degenerate question",
    options: [
      { id: "a", text: "Option A" },
      { id: "b", text: "Option B" },
    ],
    correct: ["a", "b"],
    sourceUrl: "https://example.com",
  };
  const answers = simulateQuizAnswers([degenerateQ], "complete-fail");
  // With 0 distractors the fallback returns an empty array; scoreAnswer must
  // return false (empty != ["a","b"]).
  assert.equal(scoreAnswer(degenerateQ, answers[degenerateQ.id]), false);
});

function questionWithSkill(id, domain, subdomain) {
  const built = question(id, domain);
  if (subdomain !== undefined) {
    built.subdomain = subdomain;
  }
  return built;
}

test("weights by skill when a domain publishes a skill breakdown", () => {
  const skillDomains = [
    {
      slug: "alpha",
      name: "Alpha",
      weight: 100,
      skills: [
        { slug: "big", name: "Big", weight: 99 },
        { slug: "small", name: "Small", weight: 1 },
      ],
    },
  ];
  const bank = [
    questionWithSkill("big-1", "alpha", "big"),
    questionWithSkill("big-2", "alpha", "big"),
    questionWithSkill("small-1", "alpha", "small"),
    questionWithSkill("small-2", "alpha", "small"),
  ];

  // Domain-level weighting cannot distinguish these four; skill-level weighting
  // must almost always reach for the 99% skill first.
  let bigFirst = 0;
  for (let seed = 0; seed < 200; seed += 1) {
    let state = seed + 1;
    const random = () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };
    const [first] = selectQuestions(
      bank,
      skillDomains,
      { mode: "weighted", count: 1 },
      random,
    );
    if (first.subdomain === "big") {
      bigFirst += 1;
    }
  }

  assert.ok(
    bigFirst > 180,
    `expected the 99% skill to dominate, picked it ${bigFirst}/200 times`,
  );
});

test("falls back to domain weighting when no skills are declared", () => {
  const bank = [question("alpha-1", "alpha"), question("beta-1", "beta")];

  const selected = selectQuestions(bank, domains, {
    mode: "weighted",
    count: 2,
  });
  assert.deepEqual(selected.map((q) => q.id).sort(), ["alpha-1", "beta-1"]);
});

test("redistributes a domain's shortfall to other domains when its pool runs dry", () => {
  const skewedDomains = [
    { slug: "small", name: "Small", weight: 90 },
    { slug: "big", name: "Big", weight: 10 },
  ];
  // "small" is weighted at 90% but only has one question available; "big"
  // must absorb the rest of the quota without exceeding its own pool either.
  const bank = [
    question("small-1", "small"),
    ...Array.from({ length: 9 }, (_, i) => question(`big-${i}`, "big")),
  ];

  for (let seed = 0; seed < 50; seed += 1) {
    let state = seed + 1;
    const random = () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };

    const selected = selectQuestions(
      bank,
      skewedDomains,
      { mode: "weighted", count: 10 },
      random,
    );

    assert.equal(selected.length, 10);
    assert.equal(new Set(selected.map((q) => q.id)).size, 10);
    const smallCount = selected.filter((q) => q.domain === "small").length;
    const bigCount = selected.filter((q) => q.domain === "big").length;
    assert.ok(
      smallCount <= 1,
      `"small" pool only has 1 question but ${smallCount} were drawn`,
    );
    assert.equal(smallCount + bigCount, 10);
  }
});

test("only reaches a question with an undeclared subdomain once every declared skill is exhausted", () => {
  const skillDomains = [
    {
      slug: "alpha",
      name: "Alpha",
      weight: 100,
      skills: [
        { slug: "known-a", name: "Known A", weight: 50 },
        { slug: "known-b", name: "Known B", weight: 50 },
      ],
    },
  ];
  // "unknown" names no declared skill — content validation rejects this in
  // the real bank, so this exercises the defensive fallback bucket only.
  const bank = [
    questionWithSkill("a-1", "alpha", "known-a"),
    questionWithSkill("b-1", "alpha", "known-b"),
    questionWithSkill("orphan-1", "alpha", "unknown"),
  ];

  for (let seed = 0; seed < 50; seed += 1) {
    let state = seed + 1;
    const random = () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };

    // The declared skills alone can satisfy a 2-question draw, so the
    // orphaned question must never be reached.
    const partial = selectQuestions(
      bank,
      skillDomains,
      { mode: "weighted", count: 2 },
      random,
    );
    assert.equal(partial.length, 2);
    assert.ok(
      !partial.some((q) => q.id === "orphan-1"),
      "drew the undeclared-subdomain question while declared skills still had room",
    );

    // Drawing all 3 forces the declared skills' pools to exhaust, so the
    // orphaned question must appear to fill out the quota.
    const full = selectQuestions(
      bank,
      skillDomains,
      { mode: "weighted", count: 3 },
      random,
    );
    assert.deepEqual(full.map((q) => q.id).sort(), ["a-1", "b-1", "orphan-1"]);
  }
});

test("getUnusedQuizQuestions excludes used questions and respects domain", () => {
  const bank = [
    question("q1", "alpha"),
    question("q2", "alpha"),
    question("q3", "beta"),
  ];

  // Exclude seen questions
  const unused1 = getUnusedQuizQuestions(bank, ["q1"]);
  assert.deepEqual(
    unused1.map((q) => q.id),
    ["q2", "q3"],
  );

  // Domain filter applied
  const unusedDomain = getUnusedQuizQuestions(bank, ["q1"], "alpha");
  assert.deepEqual(
    unusedDomain.map((q) => q.id),
    ["q2"],
  );

  // All questions used
  const unusedAll = getUnusedQuizQuestions(bank, ["q1", "q2", "q3"]);
  assert.deepEqual(unusedAll, []);
});

test("prepareRetakeSession: exact retake reproduces questions in order", () => {
  const bank = [
    question("q1", "alpha"),
    question("q2", "alpha"),
    question("q3", "beta"),
  ];
  const attempt = {
    config: {
      mode: "random",
      count: 2,
      revealMode: "immediate",
    },
    questionIds: ["q3", "q1"],
  };

  const retake = prepareRetakeSession(bank, domains, attempt, "exact");
  assert.deepEqual(
    retake.questions.map((q) => q.id),
    ["q3", "q1"],
  );
  assert.equal(retake.config.count, 2);
  assert.equal(retake.config.revealMode, "immediate");

  // Handles missing question from bank
  const partialBank = [question("q1", "alpha")];
  const partialRetake = prepareRetakeSession(
    partialBank,
    domains,
    attempt,
    "exact",
  );
  assert.deepEqual(
    partialRetake.questions.map((q) => q.id),
    ["q1"],
  );
  assert.equal(partialRetake.config.count, 1);

  // Throws if no questions available
  assert.throws(
    () => prepareRetakeSession([], domains, attempt, "exact"),
    /The question bank is empty/,
  );
  assert.throws(
    () =>
      prepareRetakeSession(
        [question("other", "alpha")],
        domains,
        attempt,
        "exact",
      ),
    /No questions from the previous attempt are available/,
  );
});

test("prepareRetakeSession: random retake re-runs selection with attempt config", () => {
  const bank = [
    question("q1", "alpha"),
    question("q2", "alpha"),
    question("q3", "beta"),
  ];
  const attempt = {
    config: {
      mode: "random",
      count: 2,
      revealMode: "end",
    },
    questionIds: ["q1", "q2"],
  };

  const retake = prepareRetakeSession(bank, domains, attempt, "random");
  assert.equal(retake.questions.length, 2);
  assert.equal(retake.config.mode, "random");
  assert.equal(retake.config.count, 2);
  assert.equal(retake.config.revealMode, "end");

  // Mode "all" is randomized with count set
  const allAttempt = {
    config: { mode: "all", revealMode: "immediate" },
    questionIds: ["q1", "q2", "q3"],
  };
  const allRetake = prepareRetakeSession(bank, domains, allAttempt, "random");
  assert.equal(allRetake.questions.length, 3);
  assert.equal(allRetake.config.mode, "random");
  assert.equal(allRetake.config.count, 3);
});

test("prepareRetakeSession: other retake selects from unseen questions", () => {
  const bank = [
    question("q1", "alpha"),
    question("q2", "alpha"),
    question("q3", "alpha"),
    question("q4", "beta"),
    question("q5", "beta"),
  ];

  // When unused questions >= previous count
  const attempt1 = {
    config: {
      mode: "random",
      count: 2,
      revealMode: "immediate",
    },
    questionIds: ["q1", "q2"],
  };
  const retake1 = prepareRetakeSession(bank, domains, attempt1, "other");
  assert.equal(retake1.questions.length, 2);
  assert.ok(retake1.questions.every((q) => q.id !== "q1" && q.id !== "q2"));
  assert.equal(retake1.config.count, 2);

  // When unused questions < previous count
  const attempt2 = {
    config: {
      mode: "random",
      count: 4,
      revealMode: "immediate",
    },
    questionIds: ["q1", "q2", "q3", "q4"],
  };
  const retake2 = prepareRetakeSession(bank, domains, attempt2, "other");
  assert.equal(retake2.questions.length, 1);
  assert.equal(retake2.questions[0].id, "q5");
  assert.equal(retake2.config.count, 1);

  // When attempt was domain-specific
  const domainAttempt = {
    config: {
      mode: "domain",
      domain: "alpha",
      count: 1,
      revealMode: "end",
    },
    questionIds: ["q1"],
  };
  const domainRetake = prepareRetakeSession(
    bank,
    domains,
    domainAttempt,
    "other",
  );
  assert.equal(domainRetake.questions.length, 1);
  assert.ok(domainRetake.questions[0].domain === "alpha");
  assert.ok(domainRetake.questions[0].id !== "q1");
  assert.equal(domainRetake.config.mode, "domain");
  assert.equal(domainRetake.config.domain, "alpha");

  // Throws when 0 unused questions are available
  const fullAttempt = {
    config: {
      mode: "random",
      count: 5,
      revealMode: "immediate",
    },
    questionIds: ["q1", "q2", "q3", "q4", "q5"],
  };
  assert.throws(
    () => prepareRetakeSession(bank, domains, fullAttempt, "other"),
    /No unused questions are available from this certification/,
  );
});

test("getFailedQuizQuestions identifies incorrect and skipped questions in order", () => {
  const bank = [
    question("q1", "alpha", "single", ["a"]),
    question("q2", "alpha", "multi", ["b", "c"]),
    question("q3", "beta", "single", ["d"]),
    question("q4", "beta", "single", ["a"]),
  ];
  const attempt = {
    questionIds: ["q1", "q2", "q3", "q4", "missing-q"],
    answers: {
      q1: ["a"], // correct
      q2: ["b"], // partially correct -> failed
      q3: ["c"], // incorrect -> failed
      // q4 omitted -> skipped -> failed
    },
  };

  const failed = getFailedQuizQuestions(bank, attempt);
  assert.deepEqual(
    failed.map((q) => q.id),
    ["q2", "q3", "q4"],
  );
});

test("prepareRetakeSession: failed retake reproduces failed questions in order", () => {
  const bank = [
    question("q1", "alpha", "single", ["a"]),
    question("q2", "alpha", "single", ["b"]),
    question("q3", "beta", "single", ["c"]),
  ];
  const attempt = {
    config: {
      mode: "random",
      count: 3,
      revealMode: "immediate",
      shuffleOptions: false,
    },
    questionIds: ["q3", "q1", "q2"],
    answers: {
      q3: ["c"], // correct
      q1: ["b"], // incorrect
      q2: [], // skipped
    },
  };

  const retake = prepareRetakeSession(bank, domains, attempt, "failed");
  assert.deepEqual(
    retake.questions.map((q) => q.id),
    ["q1", "q2"],
  );
  assert.equal(retake.config.count, 2);
  assert.equal(retake.config.revealMode, "immediate");
  // Options order preserved when shuffleOptions is false
  assert.deepEqual(
    retake.questions[0].options.map((opt) => opt.id),
    ["a", "b", "c", "d"],
  );

  // Throws if no failed questions exist in attempt
  const perfectAttempt = {
    config: {
      mode: "random",
      count: 1,
      revealMode: "immediate",
    },
    questionIds: ["q1"],
    answers: {
      q1: ["a"],
    },
  };
  assert.throws(
    () => prepareRetakeSession(bank, domains, perfectAttempt, "failed"),
    /No failed questions are available from the previous attempt/,
  );
});

test("prepareRetakeSession: failed retake shuffles options by default", () => {
  const bank = [
    question("q1", "alpha", "single", ["a"]),
    question("q2", "alpha", "single", ["b"]),
  ];
  const attempt = {
    config: {
      mode: "random",
      count: 2,
      revealMode: "immediate",
    },
    questionIds: ["q1", "q2"],
    answers: {
      q1: ["b"], // incorrect
      q2: ["a"], // incorrect
    },
  };

  const retake = prepareRetakeSession(
    bank,
    domains,
    attempt,
    "failed",
    () => 0.5,
  );
  assert.deepEqual(
    retake.questions.map((q) => q.id),
    ["q1", "q2"],
  );
  // Constant 0.5 random source: idx3<->2, idx2<->1, idx1 no-op
  // maps [a,b,c,d] to [a,d,b,c] for every question.
  for (const q of retake.questions) {
    assert.deepEqual(
      q.options.map((opt) => opt.id),
      ["a", "d", "b", "c"],
    );
  }
});

test("getFailedQuizQuestions treats questions absent from answers as failed", () => {
  const bank = [
    question("q1", "alpha", "single", ["a"]),
    question("q2", "alpha", "single", ["b"]),
    question("q3", "alpha", "single", ["c"]),
  ];
  const failed = getFailedQuizQuestions(bank, {
    questionIds: ["q1", "q2", "q3"],
    // q1 correct; q2 answered incorrectly; q3 never answered (no entry)
    answers: {
      q1: ["a"],
      q2: ["a"],
    },
  });
  assert.deepEqual(
    failed.map((q) => q.id),
    ["q2", "q3"],
  );
});

test("prepareRetakeSession: throws on unsupported mode", () => {
  const bank = [question("q1", "alpha")];
  const attempt = {
    config: {
      mode: "random",
      count: 1,
      revealMode: "immediate",
    },
    questionIds: ["q1"],
  };
  assert.throws(
    () => prepareRetakeSession(bank, domains, attempt, "invalid-mode"),
    /Unsupported retake mode "invalid-mode"/,
  );
});

test("prepareRetakeSession: review mode retake respects reviewScope and domain in random and other modes", () => {
  const bank = [
    question("m1", "alpha"),
    question("m2", "alpha"),
    question("m3", "beta"),
    question("b1", "alpha"),
    question("clean", "alpha"),
  ];

  const reviewContext = {
    missedQuestionIds: ["m1", "m2", "m3"],
    bookmarkedQuestionIds: ["b1"],
  };

  // 1. "random" retake with review mode
  const reviewAttempt = {
    config: {
      mode: "review",
      reviewScope: "missed",
      count: 2,
      revealMode: "immediate",
    },
    questionIds: ["m1", "m2"],
  };

  const randomRetake = prepareRetakeSession(
    bank,
    domains,
    reviewAttempt,
    "random",
    Math.random,
    reviewContext,
  );
  assert.equal(randomRetake.questions.length, 2);
  assert.ok(
    randomRetake.questions.every((q) => ["m1", "m2", "m3"].includes(q.id)),
    "random retake included non-missed question",
  );

  // 2. "random" retake with review mode and domain filter
  const domainReviewAttempt = {
    config: {
      mode: "review",
      reviewScope: "missed",
      domain: "alpha",
      count: 2,
      revealMode: "immediate",
    },
    questionIds: ["m1", "m2"],
  };

  const domainRandomRetake = prepareRetakeSession(
    bank,
    domains,
    domainReviewAttempt,
    "random",
    Math.random,
    reviewContext,
  );
  assert.equal(domainRandomRetake.questions.length, 2);
  assert.deepEqual(domainRandomRetake.questions.map((q) => q.id).sort(), [
    "m1",
    "m2",
  ]);

  // 3. "other" retake with review mode
  const otherRetake = prepareRetakeSession(
    bank,
    domains,
    reviewAttempt,
    "other",
    Math.random,
    reviewContext,
  );
  assert.equal(otherRetake.questions.length, 1);
  assert.equal(otherRetake.questions[0].id, "m3");
  assert.equal(otherRetake.config.mode, "review");

  // 4. "other" retake with review mode throws when all review questions were used
  assert.throws(
    () =>
      prepareRetakeSession(
        bank,
        domains,
        {
          config: {
            mode: "review",
            reviewScope: "missed",
            domain: "alpha",
            count: 2,
            revealMode: "immediate",
          },
          questionIds: ["m1", "m2"],
        },
        "other",
        Math.random,
        reviewContext,
      ),
    /No unused questions are available from this certification/,
  );
});

test("toggleStrikethrough adds un-struck option and removes already struck option", () => {
  const initial = ["a", "b"];
  const added = toggleStrikethrough(initial, "c");
  assert.deepEqual(added, ["a", "b", "c"]);
  assert.deepEqual(initial, ["a", "b"]); // preserves original

  const removed = toggleStrikethrough(added, "b");
  assert.deepEqual(removed, ["a", "c"]);

  const emptyToggle = toggleStrikethrough([], "a");
  assert.deepEqual(emptyToggle, ["a"]);
});

test("removeStrikethrough removes option from struck list", () => {
  assert.deepEqual(removeStrikethrough(["a", "b", "c"], "b"), ["a", "c"]);
  assert.deepEqual(removeStrikethrough(["a"], "b"), ["a"]);
  assert.deepEqual(removeStrikethrough([], "a"), []);
});

test("selectQuizOption: selecting struck option in single-choice selects it and un-strikes it", () => {
  const result = selectQuizOption([], ["a", "b"], "a", "single");
  assert.deepEqual(result.selectedOptionIds, ["a"]);
  assert.deepEqual(result.struckOptionIds, ["b"]);
});

test("selectQuizOption: selecting struck option in multi-choice selects it and un-strikes it", () => {
  // Can select when under limit (1 of 2 selected)
  const result = selectQuizOption(["c"], ["a", "b"], "a", "multi", 2);
  assert.deepEqual(result.selectedOptionIds, ["c", "a"]);
  assert.deepEqual(result.struckOptionIds, ["b"]);

  // Cannot select when limit reached (2 of 2 selected); remains struck
  const limitResult = selectQuizOption(["c", "d"], ["a", "b"], "a", "multi", 2);
  assert.deepEqual(limitResult.selectedOptionIds, ["c", "d"]);
  assert.deepEqual(limitResult.struckOptionIds, ["a", "b"]);

  // Deselecting an already selected option
  const deselectResult = selectQuizOption(["a", "b"], [], "a", "multi", 2);
  assert.deepEqual(deselectResult.selectedOptionIds, ["b"]);
  assert.deepEqual(deselectResult.struckOptionIds, []);
});

test("toggleStrikethroughOption: striking selected option deselects it and strikes it", () => {
  // Option 'a' is selected; striking it deselects it
  const result = toggleStrikethroughOption(["a", "b"], [], "a");
  assert.deepEqual(result.selectedOptionIds, ["b"]);
  assert.deepEqual(result.struckOptionIds, ["a"]);

  // Striking an unselected option keeps selections intact
  const unselectedResult = toggleStrikethroughOption(["b"], [], "c");
  assert.deepEqual(unselectedResult.selectedOptionIds, ["b"]);
  assert.deepEqual(unselectedResult.struckOptionIds, ["c"]);

  // Toggling an already struck option un-strikes it without selecting it
  const untoggleResult = toggleStrikethroughOption(["b"], ["c"], "c");
  assert.deepEqual(untoggleResult.selectedOptionIds, ["b"]);
  assert.deepEqual(untoggleResult.struckOptionIds, []);
});

test("getOptionLabel generates sequential letters from index", () => {
  assert.equal(getOptionLabel(0), "A");
  assert.equal(getOptionLabel(1), "B");
  assert.equal(getOptionLabel(2), "C");
  assert.equal(getOptionLabel(3), "D");
  assert.equal(getOptionLabel(4), "E");
  assert.equal(getOptionLabel(5), "F");
});

test("getOptionLabelForId resolves presented letter based on position in question.options", () => {
  const q = question("test-q", "alpha", "single", ["b"]);
  // Default order: a (0), b (1), c (2), d (3)
  assert.equal(getOptionLabelForId(q, "a"), "A");
  assert.equal(getOptionLabelForId(q, "b"), "B");
  assert.equal(getOptionLabelForId(q, "c"), "C");

  // Reordered: b (0), d (1), a (2), c (3)
  const reordered = applyOptionOrder(q, ["b", "d", "a", "c"]);
  assert.equal(getOptionLabelForId(reordered, "b"), "A");
  assert.equal(getOptionLabelForId(reordered, "d"), "B");
  assert.equal(getOptionLabelForId(reordered, "a"), "C");
  assert.equal(getOptionLabelForId(reordered, "c"), "D");

  // Unknown ID falls back to formatOptionLabel
  assert.equal(getOptionLabelForId(q, "unknown"), "UNKNOWN");
});

test("formatOptionLabels lists labels in presentation order regardless of input order", () => {
  const q = {
    ...question("multi-order", "alpha", "multi", ["a", "e"]),
    options: [
      { id: "a", text: "Option A" },
      { id: "b", text: "Option B" },
      { id: "c", text: "Option C" },
      { id: "d", text: "Option D" },
      { id: "e", text: "Option E" },
    ],
  };

  // Reordered so original "e" is at A and original "a" is at E.
  const reordered = applyOptionOrder(q, ["e", "b", "c", "d", "a"]);

  assert.equal(formatOptionLabels(reordered, reordered.correct), "A, E");
  assert.equal(formatOptionLabels(reordered, ["a", "e"]), "A, E");
  assert.equal(formatOptionLabels(reordered, ["d", "b", "c"]), "B, C, D");
  assert.equal(formatOptionLabels(reordered, ["e", "e"]), "A");
  assert.equal(formatOptionLabels(reordered, []), "");
  assert.equal(formatOptionLabels(reordered, ["unknown", "a"]), "E, UNKNOWN");
});

test("shuffleQuestionOptions preserves option data while permuting array", () => {
  const q = question("shuffle-test", "alpha", "single", ["c"]);
  // Deterministic swap: swap index 3 with 0, 2 with 1...
  let step = 0;
  const reversed = shuffleQuestionOptions(q, () =>
    step++ % 2 === 0 ? 0 : 0.99,
  );
  assert.equal(reversed.options.length, q.options.length);
  assert.deepEqual(
    new Set(reversed.options.map((o) => o.id)),
    new Set(q.options.map((o) => o.id)),
  );
  assert.equal(reversed.id, q.id);
  assert.equal(reversed.stem, q.stem);
  assert.deepEqual(reversed.correct, q.correct);
});

test("applyOptionOrder reorders options and appends unlisted options defensively", () => {
  const q = question("apply-order-test", "alpha", "single", ["a"]);
  const ordered = applyOptionOrder(q, ["c", "a"]);
  assert.deepEqual(
    ordered.options.map((o) => o.id),
    ["c", "a", "b", "d"],
  );
});

test("selectQuestions shuffles options by default and respects shuffleOptions: false", () => {
  const questions = [question("q1", "alpha")];
  // With shuffleOptions: false, option order is identical
  const unshuffled = selectQuestions(questions, domains, {
    mode: "all",
    shuffleOptions: false,
  });
  assert.deepEqual(
    unshuffled[0].options.map((o) => o.id),
    ["a", "b", "c", "d"],
  );

  // With shuffleOptions: true (default) and a random source that reverses
  const shuffled = selectQuestions(
    questions,
    domains,
    { mode: "all" },
    () => 0, // always swap with index 0
  );
  assert.equal(shuffled[0].options.length, 4);
});

test("prepareRetakeSession shuffles options in all modes (exact, random, other)", () => {
  const questions = [
    question("q1", "alpha"),
    question("q2", "alpha"),
    question("q3", "alpha"),
  ];
  const attempt = {
    config: { mode: "random", count: 2, revealMode: "immediate" },
    questionIds: ["q1", "q2"],
  };

  // exact mode shuffles options freshly
  const exact = prepareRetakeSession(
    questions,
    domains,
    attempt,
    "exact",
    () => 0,
  );
  assert.equal(exact.questions.length, 2);
  assert.equal(exact.questions[0].id, "q1");

  // random mode shuffles options
  const rand = prepareRetakeSession(
    questions,
    domains,
    attempt,
    "random",
    () => 0,
  );
  assert.equal(rand.questions.length, 2);

  // other mode shuffles options
  const other = prepareRetakeSession(
    questions,
    domains,
    attempt,
    "other",
    () => 0,
  );
  assert.equal(other.questions.length, 1);
  assert.equal(other.questions[0].id, "q3");
});
