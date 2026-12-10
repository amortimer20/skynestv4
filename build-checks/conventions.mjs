// Check: content conventions from docs/conventions.md.
//   - Task headings say what the student does, with no number: the task
//     pager already numbers tasks, so "## Task 1: Write a program" shows
//     "Task 1" twice. Write "## Write a program".
//   - Every <img> has non-empty alt text that says what it shows.
//   - Every inline <svg role="img"> diagram has a non-empty aria-label or <title>.

import fs from "node:fs";

const TASK_HEADING = /<h2\b[^>]*>([\s\S]*?)<\/h2>/g;
const NUMBERED = /^\s*(?:##\s*)?Task\s+\d+\b/i;
const IMAGE = /<img\b[^>]*>/g;
const ALT = /\balt\s*=\s*("([^"]*)"|'([^']*)')/i;
const SVG = /<svg\b([^>]*?)(?:\/>|>([\s\S]*?)<\/svg>)/gi;
const ROLE_IMG = /\brole\s*=\s*(?:"img"|'img')/i;
const ARIA_LABEL = /\baria-label\s*=\s*(?:"([^"]*)"|'([^']*)')/i;
const SVG_TITLE = /<title\b[^>]*>([\s\S]*?)<\/title>/i;

const text = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

export function checkConventions({ pages }) {
  const problems = [];
  for (const page of pages) {
    const html = fs.readFileSync(page.file, "utf8");

    for (const [, inner] of html.matchAll(TASK_HEADING)) {
      const heading = text(inner);
      if (NUMBERED.test(heading)) {
        problems.push({
          page,
          message: `task heading "${heading}": leave the number out, the pager adds it ("## Write a program", not "## Task 1: Write a program")`,
        });
      }
    }

    for (const [tag] of html.matchAll(IMAGE)) {
      const alt = tag.match(ALT);
      if (!alt || !(alt[2] ?? alt[3]).trim()) {
        const src = tag.match(/\bsrc\s*=\s*"([^"]*)"/)?.[1] ?? "an image";
        problems.push({ page, message: `image without alt text: ${src}. Describe what it shows: ![A labeled motherboard](./img/…)` });
      }
    }

    for (const [, attrs, inner = ""] of html.matchAll(SVG)) {
      if (!ROLE_IMG.test(attrs)) continue;
      const ariaLabel = attrs.match(ARIA_LABEL);
      const hasLabel = Boolean(ariaLabel && (ariaLabel[1] ?? ariaLabel[2]).trim());
      const title = inner.match(SVG_TITLE);
      const hasTitle = Boolean(title && text(title[1]));
      if (!hasLabel && !hasTitle) {
        const where = page.url ? ` on ${page.url}` : "";
        problems.push({
          page,
          message: `SVG diagram${where} without an accessible name: add aria-label="…" (e.g., <Diagram role="img" aria-label="Description of what the diagram shows" />) or a non-empty <title>`,
        });
      }
    }
  }
  return problems;
}
