// Check: no placeholder text (TODO, TBD, FIXME, XXX, lorem ipsum, or a
// [STILL …] / [CLIP …] shot note for a capture not taken yet) on a page
// students can see. Draft activities and their decks are skipped, and so is
// code, where a `# TODO` can be part of the lesson. A TODO in an MDX comment,
// {/* TODO: … */}, never reaches the page, so it's allowed.

import fs from "node:fs";
import { around, isDraft, readableText } from "./pages.mjs";

const PLACEHOLDERS = [/\bTODO\b/g, /\bTBD\b/g, /\bFIXME\b/g, /\bXXX\b/g, /\blorem ipsum\b/gi, /\[(?:STILL|CLIP|PLAYABLE BUILD)\b[^\]]*\]/g];

export function checkPlaceholders({ root, pages }) {
  const problems = [];
  for (const page of pages) {
    if (isDraft(root, page.url)) continue;
    const text = readableText(fs.readFileSync(page.file, "utf8"));
    for (const pattern of PLACEHOLDERS) {
      for (const match of text.matchAll(pattern)) {
        problems.push({ page, message: `placeholder "${match[0]}": ${around(text, match.index, match[0].length)}` });
      }
    }
  }
  return problems;
}
