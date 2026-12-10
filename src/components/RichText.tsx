import { Fragment, type Ref } from "react";

import {
  getStemAriaIds,
  layoutStemBlocks,
  parseInlineRuns,
  parseRichBlocks,
  type InlineRun,
  type RichBlock,
  type StemLayout,
} from "../lib/rich-text";
import styles from "./RichText.module.css";

export interface InlineRichTextProps {
  text: string;
}

function InlineRuns({ runs }: { runs: readonly InlineRun[] }) {
  return (
    <>
      {runs.map((run, index) =>
        run.type === "code" ? (
          <code key={index} className={styles.inlineCode}>
            {run.value}
          </code>
        ) : (
          <Fragment key={index}>{run.value}</Fragment>
        ),
      )}
    </>
  );
}

export function InlineRichText({ text }: InlineRichTextProps) {
  return <InlineRuns runs={parseInlineRuns(text)} />;
}

function ContextBlocks({ blocks }: { blocks: readonly RichBlock[] }) {
  return (
    <>
      {blocks.map((block, index) =>
        block.type === "code" ? (
          <div key={index} className={styles.codeBlock}>
            {block.language && (
              <span className={styles.codeLanguage} aria-hidden="true">
                {block.language}
              </span>
            )}
            <pre className={styles.codePre}>
              <code>{block.content}</code>
            </pre>
          </div>
        ) : (
          <p key={index} className={styles.stemParagraph}>
            <InlineRuns runs={block.runs} />
          </p>
        ),
      )}
    </>
  );
}

export interface RichStemProps {
  text: string;
  /** Optional precomputed layout to avoid reparsing when the caller already computed it. */
  layout?: StemLayout;
  headingAs: "h2" | "h3";
  headingId?: string;
  promptId?: string;
  contextId?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  className?: string;
  headingClassName?: string;
}

export function RichStem({
  text,
  layout: providedLayout,
  headingAs,
  headingId,
  promptId,
  contextId,
  headingRef,
  className,
  headingClassName,
}: RichStemProps) {
  const Heading = headingAs;
  const layout = providedLayout ?? layoutStemBlocks(parseRichBlocks(text));
  const ariaIds = getStemAriaIds(layout, { headingId, promptId, contextId });

  if (!layout.isMultiBlock) {
    return (
      <Heading
        id={ariaIds.labelId || undefined}
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className={headingClassName}
      >
        <InlineRuns runs={layout.headingRuns ?? []} />
      </Heading>
    );
  }

  const hasLeading = layout.leadingBlocks.length > 0;
  const hasTrailing = layout.trailingBlocks.length > 0;

  return (
    <div className={[styles.richStem, className].filter(Boolean).join(" ")}>
      {layout.headingRuns === null && (
        <Heading
          id={ariaIds.labelId || undefined}
          ref={headingRef}
          tabIndex={headingRef ? -1 : undefined}
          className="sr-only"
        >
          Question
        </Heading>
      )}
      {hasLeading && (
        <div id={ariaIds.leadingContextId} className={styles.stemContext}>
          <ContextBlocks blocks={layout.leadingBlocks} />
        </div>
      )}
      {layout.headingRuns !== null && (
        <Heading
          id={ariaIds.labelId || undefined}
          ref={headingRef}
          tabIndex={headingRef ? -1 : undefined}
          className={headingClassName}
        >
          <InlineRuns runs={layout.headingRuns} />
        </Heading>
      )}
      {hasTrailing && (
        <div id={ariaIds.trailingContextId} className={styles.stemContext}>
          <ContextBlocks blocks={layout.trailingBlocks} />
        </div>
      )}
    </div>
  );
}
