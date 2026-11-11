// Expressive Code: how fenced code blocks in MDX are drawn (frames, titles,
// terminal windows, line numbers, collapsible sections, line markers).
// astro.config.mjs loads it through the expressiveCode() integration.
//
// Simple snippets can use Astro's built-in <Code /> instead, which is plain
// Shiki with no frame (see docs/authoring.md, "Code").
//
// Docs: https://expressive-code.com

import { defineEcConfig } from "astro-expressive-code";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { transformerColorizedBrackets } from "@shikijs/colorized-brackets";

export default defineEcConfig({
  // The same theme as Astro's own highlighting (markdown.shikiConfig), so
  // fenced blocks and <Code /> snippets match. Code stays dark on every
  // background, because the highlighting colors are designed for dark.
  themes: ["github-dark-dimmed"],
  // No light/dark switching by the student's background: one dark theme.
  useDarkModeMediaQuery: false,

  frames: {
    // Students type the code; they don't paste it.
    showCopyToClipboardButton: false,
  },

  shiki: {
    // Matching brackets share a color by nesting depth.
    transformers: [transformerColorizedBrackets()],
  },

  plugins: [pluginCollapsibleSections(), pluginLineNumbers()],

  defaultProps: {
    collapseStyle: "collapsible-auto",
    // Line numbers are opt-in: add showLineNumbers to a block that a task
    // refers to by line ("change line 14"). On short snippets they're noise.
    showLineNumbers: false,
    // Plain-text blocks are program output: draw them as a terminal window,
    // which site.css labels OUTPUT, so they never look like code to type.
    // (Shell languages get a terminal frame automatically.)
    overridesByLang: {
      "text,txt,plaintext,output,ansi": { frame: "terminal" },
    },
  },

  // Fit the Skynest theme: square edges, theme lines and fonts, no shadow.
  styleOverrides: {
    borderRadius: "0",
    borderColor: "var(--sn-line)",
    codeFontFamily: "var(--sn-font-mono)",
    uiFontFamily: "var(--sn-font-mono)",
    textMarkers: {
      backgroundOpacity: "25%",
    },
    frames: {
      frameBoxShadowCssValue: "none",
      // Output sits on a darker background than code, so the two read differently.
      terminalBackground: "#0b0a12",
      editorActiveTabIndicatorTopColor: "var(--sn-accent)",
    },
  },
});
