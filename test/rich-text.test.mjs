import assert from "node:assert/strict";
import { join } from "node:path";
import test from "node:test";

import {
  listCertFolders,
  readCertQuestions,
} from "../scripts/lib/read-certs.mjs";
import {
  buildExplainPrompt,
  formatQuestionForClaude,
} from "../src/lib/claude.ts";
import {
  getStemAriaIds,
  layoutStemBlocks,
  parseInlineRuns,
  parseRichBlocks,
} from "../src/lib/rich-text.ts";

const CERTS_DIR = new URL("../certs/", import.meta.url).pathname;

function reconstructInline(runs) {
  return runs
    .map((run) => (run.type === "code" ? `\`${run.value}\`` : run.value))
    .join("");
}

test("parseInlineRuns handles plain text, empty string, and matched code spans", () => {
  assert.deepEqual(parseInlineRuns(""), []);
  assert.deepEqual(parseInlineRuns("Plain text without code."), [
    { type: "text", value: "Plain text without code." },
  ]);
  assert.deepEqual(parseInlineRuns("`only-code`"), [
    { type: "code", value: "only-code" },
  ]);
  assert.deepEqual(parseInlineRuns("Run `npm test` and check `dist/`."), [
    { type: "text", value: "Run " },
    { type: "code", value: "npm test" },
    { type: "text", value: " and check " },
    { type: "code", value: "dist/" },
    { type: "text", value: "." },
  ]);
  assert.deepEqual(parseInlineRuns("`foo``bar`"), [
    { type: "code", value: "foo" },
    { type: "code", value: "bar" },
  ]);
});

test("parseInlineRuns leaves unmatched and repeated backticks as plain text", () => {
  assert.deepEqual(parseInlineRuns("Unclosed `token stays plain"), [
    { type: "text", value: "Unclosed `token stays plain" },
  ]);
  assert.deepEqual(parseInlineRuns("Matched `ok` then `dangling"), [
    { type: "text", value: "Matched " },
    { type: "code", value: "ok" },
    { type: "text", value: " then `dangling" },
  ]);
  assert.deepEqual(parseInlineRuns("Empty `` ticks stay literal"), [
    { type: "text", value: "Empty `` ticks stay literal" },
  ]);
  assert.deepEqual(parseInlineRuns("Triple ```json stays literal"), [
    { type: "text", value: "Triple ```json stays literal" },
  ]);
});

test("parseRichBlocks parses plain single-paragraph stems", () => {
  assert.deepEqual(parseRichBlocks(""), []);
  assert.deepEqual(parseRichBlocks("Which service stores `objects`?"), [
    {
      type: "paragraph",
      runs: [
        { type: "text", value: "Which service stores " },
        { type: "code", value: "objects" },
        { type: "text", value: "?" },
      ],
    },
  ]);
});

test("parseRichBlocks splits multi-paragraph stems and normalizes CRLF", () => {
  const stem =
    "A team deploys a service behind a gateway.\r\n\r\n   \r\nWhich policy enforces mTLS?";
  assert.deepEqual(parseRichBlocks(stem), [
    {
      type: "paragraph",
      runs: [
        { type: "text", value: "A team deploys a service behind a gateway." },
      ],
    },
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Which policy enforces mTLS?" }],
    },
  ]);
});

test("parseRichBlocks extracts fenced code blocks with and without language tags", () => {
  const stem = [
    "Review this tool schema:",
    "",
    "```json",
    '{ "name": "lookup", "strict": true }',
    "```",
    "",
    "And this raw output:",
    "",
    "```",
    "status=timeout retries=3",
    "```",
    "",
    "What happens next?",
  ].join("\n");

  assert.deepEqual(parseRichBlocks(stem), [
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Review this tool schema:" }],
    },
    {
      type: "code",
      language: "json",
      content: '{ "name": "lookup", "strict": true }',
    },
    {
      type: "paragraph",
      runs: [{ type: "text", value: "And this raw output:" }],
    },
    {
      type: "code",
      language: null,
      content: "status=timeout retries=3",
    },
    {
      type: "paragraph",
      runs: [{ type: "text", value: "What happens next?" }],
    },
  ]);
});

test("parseRichBlocks handles fenced blocks without surrounding blank lines", () => {
  const stem =
    "Inspect:\n```python\ndef run():\n    return 1\n```\nWhy does it fail?";
  assert.deepEqual(parseRichBlocks(stem), [
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Inspect:" }],
    },
    {
      type: "code",
      language: "python",
      content: "def run():\n    return 1",
    },
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Why does it fail?" }],
    },
  ]);
});

test("parseRichBlocks preserves backticks and blank lines verbatim inside fences", () => {
  const stem = [
    "Consider this handler:",
    "",
    "```typescript",
    "export function greet(name: string) {",
    "  const msg = `Hello, ${name}!`;",
    "",
    "  return { body: msg };",
    "}",
    "```",
    "",
    "What does `greet` return?",
  ].join("\r\n");

  assert.deepEqual(parseRichBlocks(stem), [
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Consider this handler:" }],
    },
    {
      type: "code",
      language: "typescript",
      content:
        "export function greet(name: string) {\n  const msg = `Hello, ${name}!`;\n\n  return { body: msg };\n}",
    },
    {
      type: "paragraph",
      runs: [
        { type: "text", value: "What does " },
        { type: "code", value: "greet" },
        { type: "text", value: " return?" },
      ],
    },
  ]);
});

test("parseRichBlocks ignores indented and 4-backtick fences", () => {
  const indented = "Context:\n\n  ```json\n  {}\n  ```";
  const indentedBlocks = parseRichBlocks(indented);
  assert.equal(
    indentedBlocks.every((block) => block.type === "paragraph"),
    true,
  );

  const fourTicks = "Context:\n\n````json\n{}\n````";
  const fourTickBlocks = parseRichBlocks(fourTicks);
  assert.equal(
    fourTickBlocks.every((block) => block.type === "paragraph"),
    true,
  );

  const indentedInnerClose = [
    "Context:",
    "",
    "```text",
    "before",
    "  ```",
    "after",
    "```",
  ].join("\n");
  assert.deepEqual(parseRichBlocks(indentedInnerClose), [
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Context:" }],
    },
    {
      type: "code",
      language: "text",
      content: "before\n  ```\nafter",
    },
  ]);
});

test("parseRichBlocks falls back safely to paragraph text on unclosed fences", () => {
  const stem = 'Context:\n\n```json\n{"retries": 3}\n\nWhich setting applies?';
  const blocks = parseRichBlocks(stem);

  assert.equal(
    blocks.every((block) => block.type === "paragraph"),
    true,
  );
  assert.deepEqual(blocks, [
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Context:" }],
    },
    {
      type: "paragraph",
      runs: [{ type: "text", value: '```json\n{"retries": 3}' }],
    },
    {
      type: "paragraph",
      runs: [{ type: "text", value: "Which setting applies?" }],
    },
  ]);
});

test("layoutStemBlocks and getStemAriaIds separate single, multi-block, and trailing-code stems", () => {
  const ids = {
    headingId: "h-1",
    promptId: "p-1",
    contextId: "c-1",
  };

  const single = layoutStemBlocks(parseRichBlocks("Single question?"));
  assert.equal(single.isMultiBlock, false);
  assert.deepEqual(getStemAriaIds(single, ids), {
    labelId: "h-1",
    contextIds: [],
  });

  const multi = layoutStemBlocks(
    parseRichBlocks('Lead:\n\n```json\n{"ok":true}\n```\n\nClosing question?'),
  );
  assert.equal(multi.isMultiBlock, true);
  assert.equal(multi.leadingBlocks.length, 2);
  assert.deepEqual(multi.headingRuns, [
    { type: "text", value: "Closing question?" },
  ]);
  assert.equal(multi.trailingBlocks.length, 0);
  assert.deepEqual(getStemAriaIds(multi, ids), {
    labelId: "p-1",
    contextIds: ["c-1"],
    leadingContextId: "c-1",
    trailingContextId: undefined,
  });

  const endsWithCode = layoutStemBlocks(
    parseRichBlocks('Which flaw is in this config?\n\n```json\n{"a":1}\n```'),
  );
  assert.equal(endsWithCode.isMultiBlock, true);
  assert.equal(endsWithCode.leadingBlocks.length, 0);
  assert.deepEqual(endsWithCode.headingRuns, [
    { type: "text", value: "Which flaw is in this config?" },
  ]);
  assert.equal(endsWithCode.trailingBlocks.length, 1);
  assert.deepEqual(getStemAriaIds(endsWithCode, ids), {
    labelId: "p-1",
    contextIds: ["c-1"],
    leadingContextId: undefined,
    trailingContextId: "c-1",
  });

  const sandwiched = layoutStemBlocks(
    parseRichBlocks("First context.\n\nQuestion?\n\n```text\nlog line\n```"),
  );
  assert.deepEqual(getStemAriaIds(sandwiched, ids), {
    labelId: "p-1",
    contextIds: ["c-1", "c-1-after"],
    leadingContextId: "c-1",
    trailingContextId: "c-1-after",
  });

  const codeOnly = layoutStemBlocks(parseRichBlocks("```json\n{}\n```"));
  assert.equal(codeOnly.isMultiBlock, true);
  assert.equal(codeOnly.headingRuns, null);
  assert.deepEqual(getStemAriaIds(codeOnly, ids), {
    labelId: "h-1",
    contextIds: ["c-1"],
    leadingContextId: "c-1",
    trailingContextId: undefined,
  });
});

test("formatQuestionForClaude and buildExplainPrompt preserve fenced code blocks intact", () => {
  const fencedStem = [
    "An engineer configures this retry payload:",
    "",
    "```json",
    "{",
    '  "max_retries": 3,',
    '  "backoff": "exponential"',
    "}",
    "```",
    "",
    "What happens on HTTP 429?",
  ].join("\n");

  const question = {
    id: "q-fence",
    cert: "demo",
    schemaVersion: 1,
    type: "single",
    domain: "api",
    difficulty: "medium",
    status: "reviewed",
    stem: fencedStem,
    options: [
      { id: "a", text: "Retries with `exponential` backoff." },
      { id: "b", text: "Fails immediately." },
    ],
    correct: ["a"],
    explanation: "The `max_retries` setting retries transient 429 responses.",
    sourceUrl: "https://example.com/docs",
    sourceNote: "API retries",
    sourceCheckedAt: "2026-12-10",
  };

  const formatted = formatQuestionForClaude(question, ["b"], "API");
  assert.equal(formatted.includes(fencedStem), true);
  assert.equal(
    formatted.includes("A. Retries with `exponential` backoff."),
    true,
  );

  const prompt = buildExplainPrompt("Demo Cert", question, ["b"], "API");
  assert.equal(prompt.includes(fencedStem), true);
});

test("corpus audit: every shipped question parses cleanly with zero unclosed fences or stray backticks", async () => {
  const certs = await listCertFolders(CERTS_DIR);
  assert.ok(certs.length > 0, "expected at least one certification folder");

  let totalQuestions = 0;
  let questionsWithBackticks = 0;
  const issues = [];

  for (const slug of certs) {
    const questions = await readCertQuestions(join(CERTS_DIR, slug));
    for (const q of questions) {
      totalQuestions += 1;
      let hasBacktick = false;

      // Check stem with parseRichBlocks
      const normalizedStem = q.stem.replace(/\r\n?/g, "\n");
      if (normalizedStem.includes("`")) hasBacktick = true;

      const blocks = parseRichBlocks(q.stem);
      assert.ok(blocks.length > 0, `${q.id}: stem produced zero blocks`);

      for (const block of blocks) {
        if (block.type === "paragraph") {
          for (const run of block.runs) {
            if (run.type === "text" && run.value.includes("```")) {
              issues.push(`${q.id} stem: unclosed fence in paragraph text`);
            } else if (run.type === "text" && run.value.includes("`")) {
              issues.push(`${q.id} stem: unmatched backtick in paragraph text`);
            }
            if (run.type === "code" && run.value.length === 0) {
              issues.push(`${q.id} stem: empty inline code span`);
            }
            if (run.type === "code" && run.value.includes("\n")) {
              issues.push(`${q.id} stem: inline code span crosses a newline`);
            }
          }
        } else {
          for (const line of block.content.split("\n")) {
            if (/^\s*```/.test(line)) {
              issues.push(`${q.id} stem: fence marker inside code block`);
              break;
            }
          }
        }
      }

      const roundTrip = blocks
        .map((b) =>
          b.type === "paragraph"
            ? reconstructInline(b.runs)
            : `\`\`\`${b.language ?? ""}\n${b.content}\n\`\`\``,
        )
        .join("\n\n");
      if (roundTrip !== normalizedStem) {
        issues.push(`${q.id} stem: round-trip mismatch`);
      }

      // Check inline-rendered fields with parseInlineRuns
      const inlineFields = [
        ["explanation", q.explanation],
        ...q.options.flatMap((o) => [
          [`option:${o.id}`, o.text],
          ...(o.hintText ? [[`hint:${o.id}`, o.hintText]] : []),
        ]),
      ];

      for (const [fieldName, value] of inlineFields) {
        if (value.includes("`")) hasBacktick = true;
        const runs = parseInlineRuns(value);

        for (const run of runs) {
          if (run.type === "text" && run.value.includes("`")) {
            issues.push(`${q.id} ${fieldName}: unmatched backtick`);
          }
          if (run.type === "code" && run.value.length === 0) {
            issues.push(`${q.id} ${fieldName}: empty inline code span`);
          }
          if (run.type === "code" && run.value.includes("\n")) {
            issues.push(
              `${q.id} ${fieldName}: inline code span crosses a newline`,
            );
          }
        }

        if (reconstructInline(runs) !== value) {
          issues.push(`${q.id} ${fieldName}: round-trip mismatch`);
        }
      }

      if (hasBacktick) questionsWithBackticks += 1;
    }
  }

  assert.deepEqual(
    issues,
    [],
    `Corpus rich-text issues:\n${issues.join("\n")}`,
  );
  assert.ok(totalQuestions > 0, "expected shipped questions in corpus");
  assert.ok(
    questionsWithBackticks > 0,
    `expected backtick-bearing questions in corpus, found ${questionsWithBackticks}`,
  );
});
