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
  themes: ["tokyo-night"],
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
    // Line numbers are on: beginners follow along by line. (Changed
    // 2026-11-25 from opt-in.) Turn them off on one block with
    // showLineNumbers={false}.
    showLineNumbers: true,
    // Plain-text blocks are program output: draw them as a terminal window,
    // which site.css labels OUTPUT, so they never look like code to type.
    // Output and shell commands get no line numbers: nobody types them by line.
    // (Shell languages get a terminal frame automatically.)
    overridesByLang: {
      "text,txt,plaintext,output,ansi": { frame: "terminal", showLineNumbers: false },
      "bash,sh,shell,zsh,powershell,ps,ps1,cmd,bat": { showLineNumbers: false },
    },
  },

  // Fit the Skynest theme: square edges, theme lines and fonts, no shadow.
  // Every code element uses the site's dark surface instead of the color
  // theme's own gray, so code, output and <Code /> snippets all match:
  //   #0f0d17  code and output (--sn-surface on Midnight)
  //   #15131f  file tabs and terminal title bars (--sn-surface-2 on Midnight)
  // These are hex, not var(), because Expressive Code checks text contrast
  // against them. Code stays dark on every background, Projector included.
  styleOverrides: {
    borderRadius: "0",
    borderColor: "var(--sn-line)",
    codeBackground: "#0f0d17",
    codeFontFamily: "var(--sn-font-mono)",
    uiFontFamily: "var(--sn-font-mono)",
    textMarkers: {
      backgroundOpacity: "25%",
    },
    frames: {
      frameBoxShadowCssValue: "none",
      editorTabBarBackground: "#15131f",
      editorActiveTabBackground: "#0f0d17",
      editorTabBarBorderBottomColor: "var(--sn-line)",
      editorActiveTabIndicatorTopColor: "var(--sn-accent)",
      terminalBackground: "#0f0d17",
      terminalTitlebarBackground: "#15131f",
      terminalTitlebarBorderBottomColor: "var(--sn-line)",
    },
  },
});
