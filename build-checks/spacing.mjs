// Check: no space lost next to an inline tag. MDX can drop the space between
// a word and a tag such as <Term> or `code` when they're split across lines,
// so "a<dfn>variable</dfn>stores" runs together on the page. This looks for a
// letter or digit touching the outside of an inline tag.
//
// A plural written straight after code, like `str`s, is caught too: write
// "`str` values" instead. <span>, <sub> and <sup> aren't checked, because
// they're often meant to touch the word next to them (H<sub>2</sub>O).

import fs from "node:fs";
import { around, decodeEntities } from "./pages.mjs";

const INLINE = "a|code|strong|em|b|i|dfn|kbd|abbr|mark|q|s|u|small";
const BEFORE = new RegExp(`[A-Za-z0-9]<(${INLINE})[\\s>]`, "g");
const AFTER = new RegExp(`</(${INLINE})>[A-Za-z0-9]`, "g");

/** The text around a match with the tags taken out and a ‸ where the space is missing. */
function snippet(html, match) {
  // The missing space is after the first character (BEFORE) or before the last one (AFTER).
  const gap = match[0].startsWith("</") ? match.index + match[0].length - 1 : match.index + 1;
  const text = (html.slice(Math.max(0, gap - 300), gap) + "‸" + html.slice(gap, gap + 300))
    .replace(/^[^<]*?>/, "") // half a tag at the start
    .replace(/<[^>]*$/, "") // half a tag at the end
    .replace(/<[^>]+>/g, "");
  const plain = decodeEntities(text);
  return around(plain, plain.indexOf("‸"), 1);
}

export function checkSpacing({ pages }) {
  const problems = [];
  for (const page of pages) {
    // Code blocks (<pre>), scripts, styles, SVG and comments are left out.
    // Inline <code> stays in: it's one of the tags being checked.
    const html = fs
      .readFileSync(page.file, "utf8")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|pre|svg)\b[\s\S]*?<\/\1>/gi, " ");

    for (const pattern of [BEFORE, AFTER]) {
      for (const match of html.matchAll(pattern)) {
        problems.push({ page, message: `no space beside <${match[1]}> (at the ‸): ${snippet(html, match)}` });
      }
    }
  }
  return problems;
}
