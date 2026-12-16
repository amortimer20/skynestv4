// Check: words and phrases from the Anti-Slop Ban List in docs/conventions.md,
// in everything students read. Only exact words go here: patterns that need
// judgment (dramatic sentence pairs, punchline headings, decorative
// "X, not Y") are left to the review skill, because a regex can't tell a
// punchline from a plain claim. Code is skipped.
//
// Each rule: a pattern and what to write instead. To add one, add a line to
// RULES. If a rule catches a correct use, make its pattern narrower rather
// than turning the check off. Banned examples on the teachers page
// are shown as code, and code is skipped.
//
// Practice feedback that opens with a verdict ("Right. Python works out…")
// is checked only inside <CheckYourself> explanations (.sn-check-why), so
// "Yes." in dialogue or "Press Right." elsewhere on a page is left alone.

import fs from "node:fs";
import { around, decodeEntities, readableText } from "./pages.mjs";

const RULES = [
  [/\bdelv(e|es|ed|ing)\b/gi, "cut it, or say what students actually do (look at, read, try)"],
  [/\bcrucial(ly)?\b/gi, "cut it, or say why it matters"],
  [/\bpivotal\b/gi, "cut it, or say why it matters"],
  // Verb forms only: "leverage" as a noun is real physics in Eng Design.
  [/\bleverag(es|ed|ing)\b|\bto leverage\b/gi, `"use"`],
  // Verb forms only: "CPU utilization" is a real term.
  [/\butiliz(e|es|ed|ing)\b/gi, `"use"`],
  [/\bin order to\b/gi, `"to"`],
  [/\bit(?: is|'s|’s) (?:important|worth) (?:to note|noting) that\b/gi, "delete it and state the fact"],
  [/\bserves as\b/gi, `"is"`],
  [/\bboasts\b/gi, `"has"`],
  // Verb forms only: a class "showcase" is a real event in the blueprints.
  [/\bshowcas(es|ed|ing)\b|\bto showcase\b/gi, `"show"`],
  [/\bfoster(s|ed|ing)?\b/gi, "cut it, or name the result"],
  [/\b(?:great|nice|awesome) (?:job|work)\b/gi, "state what happens and why, with no praise"],
  [/(?:^|[.!?]\s+)well done[.!]/gim, "state what happens and why, with no praise"],
  [/\bdive (?:in|into|deeper)\b/gi, "say what students do"],
];

const FEEDBACK = /<div class="sn-check-why"[^>]*>([\s\S]*?)<\/div>/g;
const VERDICT = /^\s*(?:Right|Correct|Exactly|Yes|Nope|Wrong)[.!,:](?:\s|$)/;

export function checkVoice({ pages }) {
  const problems = [];
  for (const page of pages) {
    const html = fs.readFileSync(page.file, "utf8");
    const text = readableText(html);
    for (const [pattern, instead] of RULES) {
      for (const match of text.matchAll(pattern)) {
        const word = match[0].replace(/^[\s.!?]+/, "");
        problems.push({
          page,
          message: `"${word}" (Anti-Slop Ban List): ${instead}. ${around(text, match.index, match[0].length)}`,
        });
      }
    }
    for (const [, inner] of html.matchAll(FEEDBACK)) {
      const why = decodeEntities(inner.replace(/<[^>]+>/g, "")).trim();
      if (VERDICT.test(why)) {
        problems.push({
          page,
          message: `practice feedback opens with a verdict: "${why.slice(0, 60)}…". Start with the fact; the answer is already marked.`,
        });
      }
    }
  }
  return problems;
}
