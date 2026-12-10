// Check: American spelling in everything students read (AGENTS.md and
// docs/conventions.md). Each rule below matches a British form and says what to
// write instead. Code is skipped.
//
// To add a word, add a line to RULES. If a rule catches a word that is
// correct (a name or a quotation, say), make its pattern narrower rather
// than turning the check off.

import fs from "node:fs";
import { around, readableText } from "./pages.mjs";

// Each rule: a pattern for the British form, and a function that gives the American one.
const RULES = [
  // colour → color, behaviour → behavior, favourite → favorite …
  [
    /\b(colo|behavio|favo|hono|labo|neighbo|rumo|flavo|humo|harbo|armo|vapo|odo|endeavo|savo|rigo|vigo|valo|splendo|parlo)ur(s|ed|ing|ite|ites|able|ful|fully|hood|er|ers|less)?\b/gi,
    (w) => w.replace(/our/i, "or"),
  ],
  // centre → center, theatre → theater, fibre → fiber …
  [
    /\b(cent|theat|fib|lit|calib|sab|spect|meag|somb|lust)re(s|d)?\b/gi,
    (w) => w.replace(/re(s|d)?$/i, (_, end) => "er" + (end === "d" ? "ed" : end ?? "")),
  ],
  [/\b(kilo|centi|milli)?metres?\b/gi, (w) => w.replace(/re(s?)$/i, "er$1")],
  // organise → organize, recognised → recognized …
  [
    /\b(organi|recogni|reali|apologi|categori|customi|initiali|minimi|maximi|optimi|prioriti|summari|visuali|utili|emphasi|standardi|normali|seriali|synchroni|authori|finali|memori|speciali|critici|digiti|tokeni|randomi|capitali|centrali|personali|stabili|saniti|symboli|characteri|generali|moderni|globali|locali|vectori|parameteri|sympathi|familiari|legali|mobili|neutrali|penali|publici|hypothesi|theori|vandali|patroni|harmoni)s(e|es|ed|ing|er|ers|ation|ations|able)\b/gi,
    (w) => w.replace(/s(e|es|ed|ing|er|ers|ation|ations|able)$/i, "z$1"),
  ],
  // analyse → analyze ("analyses" is left alone: it's also the plural of analysis)
  [/\b(analy|paraly|cataly)s(e|ed|ing)\b/gi, (w) => w.replace(/s(e|ed|ing)$/i, "z$1")],
  // travelled → traveled, labelling → labeling …
  [
    /\b(travel|cancel|model|label|level|signal|fuel|channel|tunnel|total|dial|equal|counsel|jewel|marvel|rival|shovel)l(ed|ing|er|ers)\b/gi,
    (w) => w.replace(/l(ed|ing|er|ers)$/i, "$1"),
  ],
  [/\bgrey(s|ed|ing|ish|scale)?\b/gi, (w) => w.replace(/ey/i, "ay")],
  [/\bprogrammes?\b/gi, (w) => w.replace(/me(s?)$/i, "$1")],
  [/\b(catalo|analo)gue(s|d)?\b/gi, (w) => w.replace(/ue(s|d)?$/i, "$1")],
  [/\blicence(s|d)?\b/gi, (w) => w.replace(/cence/i, "cense")],
  [/\b(defen|offen|preten)ce(s)?\b/gi, (w) => w.replace(/ce(s?)$/i, "se$1")],
  [/\bpractis(e|es|ed|ing)\b/gi, (w) => w.replace(/s(e|es|ed|ing)$/i, "c$1")],
  [/\b(judge|acknowledge)ments?\b/gi, (w) => w.replace(/ement/i, "ment")],
  [/\b(skil|wil)ful(ly)?\b/gi, (w) => w.replace(/lful/i, "llful")],
  [/\benrol(s|ment|ments)?\b/gi, (w) => w.replace(/rol/i, "roll")],
  [/\bfulfil(s|ment|ments)?\b/gi, (w) => w.replace(/fil/i, "fill")],
  [/\binstalments?\b/gi, (w) => w.replace(/stal/i, "stall")],
  [/\bmanoeuvr(e|es|ed|ing)\b/gi, (w) => w.replace(/manoeuvre?/i, "maneuver").replace(/rd$/i, "red")],
  [/\bscepti(c|cs|cal|cism)\b/gi, (w) => w.replace(/sc/i, "sk")],
  [/\bageing\b/gi, () => "aging"],
  [/\baluminium\b/gi, () => "aluminum"],
  [/\bmaths\b/gi, () => "math"],
  [/\bcheques?\b/gi, (w) => w.replace(/cheque/i, "check")],
  [/\btyres?\b/gi, (w) => w.replace(/tyre/i, "tire")],
  [/\bmoulds?\b|\bmoulded\b/gi, (w) => w.replace(/ou/i, "o")],
  [/\bploughs?\b/gi, (w) => w.replace(/plough/i, "plow")],
  [/\bcosy\b/gi, () => "cozy"],
  [/\bjewellery\b/gi, () => "jewelry"],
  [/\bwhilst\b/gi, () => "while"],
  [/\bamongst\b/gi, () => "among"],
  [/\bamidst\b/gi, () => "amid"],
  [/\b(learnt|spelt|spilt)\b/gi, (w) => w.replace(/t$/i, "ed")],
];

export function checkSpelling({ pages }) {
  const problems = [];
  for (const page of pages) {
    const text = readableText(fs.readFileSync(page.file, "utf8"));
    for (const [pattern, american] of RULES) {
      for (const match of text.matchAll(pattern)) {
        problems.push({
          page,
          message: `"${match[0]}" → "${american(match[0])}": ${around(text, match.index, match[0].length)}`,
        });
      }
    }
  }
  return problems;
}
