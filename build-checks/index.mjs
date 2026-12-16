// Build checks: an Astro integration that runs after every `npm run build`
// and `npm run build:samples`, and fails the build if any check finds a
// problem. Each problem names the page and the source file to fix.
// Conventions are enforced by the build, not by memory.
//
// One file per check, in this folder:
//   links.mjs         broken internal links and #fragments
//   placeholders.mjs  TODO, TBD, FIXME, XXX, lorem ipsum, [STILL …]/[CLIP …] shot notes outside drafts
//   spelling.mjs      British spellings
//   voice.mjs         exact words and phrases from the Anti-Slop Ban List
//   code-fences.mjs   line ranges written as JSX arithmetic, mark={8-13} (reads the MDX sources)
//   spacing.mjs       spaces lost next to inline tags
//   contrast.mjs      token contrast in src/styles/tokens.css
//   conventions.mjs   numbered task headings, images without alt text (docs/conventions.md)
//
// `npm run dev` doesn't run them; only builds do.

import { fileURLToPath } from "node:url";
import { pageUrl, sourceFor, walk } from "./pages.mjs";
import { checkLinks } from "./links.mjs";
import { checkPlaceholders } from "./placeholders.mjs";
import { checkSpelling } from "./spelling.mjs";
import { checkVoice } from "./voice.mjs";
import { checkCodeFences } from "./code-fences.mjs";
import { checkSpacing } from "./spacing.mjs";
import { checkContrast } from "./contrast.mjs";
import { checkConventions } from "./conventions.mjs";

const CHECKS = {
  "broken link": checkLinks,
  placeholder: checkPlaceholders,
  spelling: checkSpelling,
  voice: checkVoice,
  "line range": checkCodeFences,
  spacing: checkSpacing,
  contrast: checkContrast,
  convention: checkConventions,
};

export default function buildChecks() {
  let root;
  return {
    name: "skynest-build-checks",
    hooks: {
      "astro:config:done": ({ config }) => {
        root = fileURLToPath(config.root);
      },
      "astro:build:done": ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const pages = walk(distDir)
          .filter((file) => file.endsWith(".html"))
          .map((file) => {
            const url = pageUrl(distDir, file);
            return { file, url, source: sourceFor(root, url) };
          });

        let count = 0;
        for (const [name, check] of Object.entries(CHECKS)) {
          for (const problem of check({ root, distDir, pages })) {
            const where = problem.page ? `${problem.page.source} (${problem.page.url})` : problem.source;
            logger.error(`[${name}] ${where}\n    ${problem.message}`);
            count++;
          }
        }

        if (count > 0) {
          throw new Error(`Build checks found ${count} problem${count === 1 ? "" : "s"}. See the list above.`);
        }
        logger.info(`All build checks passed (${pages.length} pages).`);
      },
    },
  };
}
