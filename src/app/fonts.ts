import { JetBrains_Mono, Source_Serif_4 } from "next/font/google";

/**
 * JetBrains Mono is the monospace font used throughout the terminal UI. Both
 * the root layout and global-not-found.tsx render their own <html>, so both
 * import it from here; the four weights used by the design plus italic.
 */
export const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
  // System monospace fonts to fall back on: when the webfont fails to load, and
  // per glyph for characters outside the latin subset (e.g. box drawing).
  fallback: [
    "Menlo",
    "Consolas",
    "DejaVu Sans Mono",
    "ui-monospace",
    "monospace",
  ],
  // Next's automatic metrics fallback is Arial for anything non-serif, which is
  // proportional and would break the terminal's column alignment.
  adjustFontFallback: false,
});

/**
 * Source Serif 4 sets the running text of a blog post: paragraphs, list items
 * and quotes. Mono at reading length tires the eye; everything around the
 * text — titles, headings, labels, numbers, code — stays JetBrains Mono.
 * Imported by the post page only, so no other page preloads it.
 */
export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  axes: ["opsz"],
  fallback: ["Georgia", "Times New Roman", "serif"],
});
