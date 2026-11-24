// Check: two content conventions from docs/conventions.md.
//   - Task headings say what the student does, with no number: the task
//     pager already numbers tasks, so "## Task 1: Write a program" shows
//     "Task 1" twice. Write "## Write a program".
//   - Every image has alt text that says what it shows.

import fs from "node:fs";

const TASK_HEADING = /<h2\b[^>]*>([\s\S]*?)<\/h2>/g;
const NUMBERED = /^\s*(?:##\s*)?Task\s+\d+\b/i;
const IMAGE = /<img\b[^>]*>/g;
const ALT = /\balt\s*=\s*("([^"]*)"|'([^']*)')/i;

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
  }
  return problems;
}
