// Check: no `mark=` on a code block's opening fence (CLAUDE.md, "Content
// conventions"). Unlike the other page checks, this reads the MDX sources,
// because the fence options are gone by the time the page is built.

import fs from "node:fs";
import path from "node:path";
import { walk } from "./pages.mjs";

export function checkCodeFences({ root }) {
  const problems = [];
  const files = walk(path.join(root, "src/content")).filter((f) => /\.mdx?$/.test(f));

  for (const file of files) {
    const source = path.relative(root, file).split(path.sep).join("/");
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((line, i) => {
      if (/^\s*(```|~~~)/.test(line) && /\bmark=/.test(line)) {
        problems.push({ source: `${source}:${i + 1}`, message: `\`mark=\` on a code fence: ${line.trim()}` });
      }
    });
  }
  return problems;
}
