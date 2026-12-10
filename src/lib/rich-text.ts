export type InlineRun =
  { type: "text"; value: string } | { type: "code"; value: string };

export type RichBlock =
  | { type: "paragraph"; runs: InlineRun[] }
  | { type: "code"; language: string | null; content: string };

export interface StemLayout {
  isMultiBlock: boolean;
  leadingBlocks: RichBlock[];
  headingRuns: InlineRun[] | null;
  trailingBlocks: RichBlock[];
}

export interface StemAriaIds {
  labelId: string;
  contextIds: string[];
  leadingContextId?: string;
  trailingContextId?: string;
}

const FENCE_OPEN_RE = /^\s*```([^`]*)$/;
const FENCE_CLOSE_RE = /^\s*```\s*$/;

function pushTextRun(runs: InlineRun[], value: string): void {
  if (!value) return;
  const last = runs[runs.length - 1];
  if (last && last.type === "text") {
    last.value += value;
  } else {
    runs.push({ type: "text", value });
  }
}

/**
 * Split single-backtick inline code spans (`...`) out of plain text.
 * Unmatched backticks and contiguous runs of two or more backticks stay as
 * plain text so malformed or literal backticks never swallow prose.
 */
export function parseInlineRuns(text: string): InlineRun[] {
  if (!text) return [];

  const runs: InlineRun[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    const tick = text.indexOf("`", cursor);
    if (tick === -1) {
      pushTextRun(runs, text.slice(cursor));
      break;
    }

    if (tick > cursor) {
      pushTextRun(runs, text.slice(cursor, tick));
    }

    // Leave runs of 2+ consecutive backticks (e.g. `` or unclosed ```) literal.
    if (text[tick + 1] === "`") {
      let end = tick + 1;
      while (end < text.length && text[end] === "`") {
        end += 1;
      }
      pushTextRun(runs, text.slice(tick, end));
      cursor = end;
      continue;
    }

    const close = text.indexOf("`", tick + 1);
    if (close === -1) {
      pushTextRun(runs, text.slice(tick));
      break;
    }

    runs.push({ type: "code", value: text.slice(tick + 1, close) });
    cursor = close + 1;
  }

  return runs;
}

/**
 * Parse a stem string into paragraphs (split on blank lines) and fenced code
 * blocks (```[lang]\n...\n```). Content inside fenced blocks stays literal;
 * unclosed fences fall back safely to plain paragraph text.
 */
export function parseRichBlocks(text: string): RichBlock[] {
  if (!text) return [];

  const normalized = text.replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");
  const blocks: RichBlock[] = [];
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return;
    blocks.push({
      type: "paragraph",
      runs: parseInlineRuns(paragraphLines.join("\n")),
    });
    paragraphLines = [];
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const openMatch = FENCE_OPEN_RE.exec(line);
    if (openMatch) {
      let closeIndex = -1;
      for (let j = i + 1; j < lines.length; j += 1) {
        if (FENCE_CLOSE_RE.test(lines[j])) {
          closeIndex = j;
          break;
        }
      }

      if (closeIndex !== -1) {
        flushParagraph();
        const rawLanguage = openMatch[1].trim();
        blocks.push({
          type: "code",
          language: rawLanguage.length > 0 ? rawLanguage : null,
          content: lines.slice(i + 1, closeIndex).join("\n"),
        });
        i = closeIndex + 1;
        continue;
      }
    }

    if (line.trim() === "") {
      flushParagraph();
    } else {
      paragraphLines.push(line);
    }
    i += 1;
  }

  flushParagraph();
  return blocks;
}

/**
 * Partition parsed stem blocks so single-paragraph stems render as one heading,
 * while multi-block stems separate context/code artifacts from the closing
 * question paragraph (without ever nesting `<pre>` inside a heading).
 */
export function layoutStemBlocks(blocks: readonly RichBlock[]): StemLayout {
  if (blocks.length === 0) {
    return {
      isMultiBlock: false,
      leadingBlocks: [],
      headingRuns: [],
      trailingBlocks: [],
    };
  }

  if (blocks.length === 1 && blocks[0].type === "paragraph") {
    return {
      isMultiBlock: false,
      leadingBlocks: [],
      headingRuns: blocks[0].runs,
      trailingBlocks: [],
    };
  }

  let lastParagraphIndex = -1;
  for (let i = blocks.length - 1; i >= 0; i -= 1) {
    if (blocks[i].type === "paragraph") {
      lastParagraphIndex = i;
      break;
    }
  }

  if (lastParagraphIndex === -1) {
    return {
      isMultiBlock: true,
      leadingBlocks: [...blocks],
      headingRuns: null,
      trailingBlocks: [],
    };
  }

  const headingBlock = blocks[lastParagraphIndex];
  return {
    isMultiBlock: true,
    leadingBlocks: blocks.slice(0, lastParagraphIndex),
    headingRuns: headingBlock.type === "paragraph" ? headingBlock.runs : null,
    trailingBlocks: blocks.slice(lastParagraphIndex + 1),
  };
}

/**
 * Compute the accessible heading (`aria-labelledby`) and context
 * (`aria-describedby`) element IDs for a partitioned stem.
 */
export function getStemAriaIds(
  layout: StemLayout,
  ids: { headingId?: string; promptId?: string; contextId?: string },
): StemAriaIds {
  if (!layout.isMultiBlock) {
    return { labelId: ids.headingId ?? "", contextIds: [] };
  }

  const hasLeading = layout.leadingBlocks.length > 0;
  const hasTrailing = layout.trailingBlocks.length > 0;
  const leadingContextId = hasLeading ? ids.contextId : undefined;
  const trailingContextId = hasTrailing
    ? hasLeading && ids.contextId
      ? `${ids.contextId}-after`
      : ids.contextId
    : undefined;
  const contextIds = [leadingContextId, trailingContextId].filter(
    (id): id is string => Boolean(id),
  );

  const labelId =
    layout.headingRuns !== null
      ? (ids.promptId ?? ids.headingId ?? "")
      : (ids.headingId ?? "");
  return { labelId, contextIds, leadingContextId, trailingContextId };
}
