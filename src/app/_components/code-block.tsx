"use client";

import { useRef, useState } from "react";

/**
 * A fenced code block in a post or case: a header bar with the line count and
 * a copy button, and — past `COLLAPSE_AFTER` lines — a folded body with a
 * button that unfolds it.
 *
 * The whole text is in the server-rendered HTML either way; folding only
 * clips it with `max-height`. A crawler, a reader without JavaScript and
 * "find in page" all still see every line.
 */

/** Blocks longer than this start folded. */
const COLLAPSE_AFTER = 24;

export interface CodeBlockLabels {
  copy: string;
  copied: string;
  /** `{n}` is replaced by the line count. */
  expand: string;
  collapse: string;
  /** `{n}` is replaced by the line count. */
  lines: string;
}

export function CodeBlock({
  lineCount,
  labels,
  children,
}: {
  lineCount: number;
  labels: CodeBlockLabels;
  children: React.ReactNode;
}) {
  const pre = useRef<HTMLPreElement>(null);
  const foldable = lineCount > COLLAPSE_AFTER;
  const [open, setOpen] = useState(!foldable);
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = pre.current?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused (insecure origin, permissions): the text stays
      // selectable by hand, so there is nothing to recover.
    }
  }

  return (
    <div data-post-code="" data-open={open ? "" : undefined}>
      <div data-post-code-bar="">
        <span>{labels.lines.replace("{n}", String(lineCount))}</span>
        <button type="button" onClick={copy} aria-live="polite">
          {copied ? labels.copied : labels.copy}
        </button>
      </div>
      <div data-post-code-body="">
        <pre ref={pre}>{children}</pre>
      </div>
      {foldable ? (
        <button
          type="button"
          data-post-code-toggle=""
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open
            ? labels.collapse
            : labels.expand.replace("{n}", String(lineCount))}
        </button>
      ) : null}
    </div>
  );
}
