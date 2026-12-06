/**
 * What a post's header and margin show about the body before it renders:
 * the section list for the table of contents, and the reading time.
 *
 * Both read the raw Markdown line by line rather than running the remark
 * pipeline, so the page can compute them outside the cached `PostBody` and
 * the e2e suite can import this file without Next.js. Fenced code is skipped
 * in both: a `##` inside a code block is not a section, and a 150-line prompt
 * is copied, not read.
 */

import { toRoman } from "./remark-post-structure";

export interface OutlineSection {
  /** The id `remark-post-structure` gives the section heading. */
  id: string;
  roman: string;
  title: string;
}

/** Words a reader gets through per minute. Lower than the usual 238 for English: half the posts are Dutch, and they are technical. */
const WORDS_PER_MINUTE = 200;

const FENCE = /^\s*(```|~~~)/;

/** The lines of a Markdown body that sit outside fenced code. */
function proseLines(markdown: string): string[] {
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of markdown.split("\n")) {
    const match = FENCE.exec(line);
    if (match) {
      const marker = match[1]!;
      if (fence === null) fence = marker;
      else if (fence === marker) fence = null;
      continue;
    }
    if (fence === null) out.push(line);
  }
  return out;
}

/** Heading text without the inline Markdown around it: links, code, emphasis. */
function plainText(inline: string): string {
  return inline
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_]/g, "")
    .trim();
}

/**
 * One entry per `##`, numbered the way the structure plugin numbers them, so
 * every entry links to the heading it names.
 */
export function postOutline(markdown: string): OutlineSection[] {
  return proseLines(markdown)
    .map((line) => /^##\s+(.+?)\s*#*\s*$/.exec(line)?.[1])
    .filter((title): title is string => title !== undefined)
    .map((title, i) => {
      const roman = toRoman(i + 1);
      return {
        id: `section-${roman.toLowerCase()}`,
        roman,
        title: plainText(title),
      };
    });
}

/** Whole minutes to read the prose of a body, never less than one. */
export function readingMinutes(markdown: string): number {
  const words = proseLines(markdown)
    .join(" ")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
