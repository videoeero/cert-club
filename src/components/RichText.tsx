import { Fragment } from "react";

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

interface RichStemBaseProps {
  headingAs: "h2" | "h3";
  headingId: string;
  promptId: string;
  contextId: string;
  focusRef?: (node: HTMLElement | null) => void;
  className?: string;
  headingClassName?: string;
}

export type RichStemProps = RichStemBaseProps &
  ({ text: string; layout?: never } | { layout: StemLayout; text?: never });

export function RichStem({
  text,
  layout: providedLayout,
  headingAs,
  headingId,
  promptId,
  contextId,
  focusRef,
  className,
  headingClassName,
}: RichStemProps) {
  const Heading = headingAs;
  const layout = providedLayout ?? layoutStemBlocks(parseRichBlocks(text));
  const ariaIds = getStemAriaIds(layout, { headingId, promptId, contextId });

  if (!layout.isMultiBlock) {
    return (
      <Heading
        id={ariaIds.labelId}
        ref={focusRef}
        tabIndex={focusRef ? -1 : undefined}
        className={headingClassName}
      >
        <InlineRuns runs={layout.headingRuns ?? []} />
      </Heading>
    );
  }

  const hasLeading = layout.leadingBlocks.length > 0;
  const hasTrailing = layout.trailingBlocks.length > 0;

  return (
    <div
      ref={focusRef}
      tabIndex={focusRef ? -1 : undefined}
      role={focusRef ? "group" : undefined}
      aria-labelledby={focusRef ? ariaIds.labelId : undefined}
      className={[styles.richStem, className].filter(Boolean).join(" ")}
    >
      {layout.headingRuns === null && (
        <Heading id={ariaIds.labelId} className="sr-only">
          Question
        </Heading>
      )}
      {hasLeading && (
        <div id={ariaIds.leadingContextId} className={styles.stemContext}>
          <ContextBlocks blocks={layout.leadingBlocks} />
        </div>
      )}
      {layout.headingRuns !== null && (
        <Heading id={ariaIds.labelId} className={headingClassName}>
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
