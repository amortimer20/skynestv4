// Check: no line range written as JSX arithmetic (CLAUDE.md, "Content
// conventions"). In a component prop, mark={8-13} is JavaScript for 8 - 13,
// which is -5, so Expressive Code silently marks nothing. Write
// mark={{ range: "8-13" }} instead. Also checks ins= and del=.
//
// Inside a code fence the same text is fine: ```python {8-13} and
// ```python mark={8-13} are Expressive Code's own syntax, not JSX. So this
// reads the MDX sources and skips everything between fences.

import fs from "node:fs";
import path from "node:path";
import { walk } from "./pages.mjs";

// mark={8-13}, ins={3, 5-7}, del={2}: braces holding only numbers, commas, spaces and dashes.
const ARITHMETIC = /\b(mark|ins|del)=\{\s*\d[\d\s,-]*\}/g;

export function checkCodeFences({ root }) {
  const problems = [];
  const files = walk(path.join(root, "src/content")).filter((f) => /\.mdx?$/.test(f));

  for (const file of files) {
    const source = path.relative(root, file).split(path.sep).join("/");
    let inFence = false;
    fs.readFileSync(file, "utf8")
      .split(/\r?\n/)
      .forEach((line, i) => {
        if (/^\s*(```|~~~)/.test(line)) {
          inFence = !inFence;
          return;
        }
        if (inFence) return;
        for (const match of line.matchAll(ARITHMETIC)) {
          const range = match[0].slice(match[1].length + 2, -1).trim();
          problems.push({
            source: `${source}:${i + 1}`,
            message: `${match[0]} is arithmetic in JSX; write ${match[1]}={{ range: "${range}" }}`,
          });
        }
      });
  }
  return problems;
}
