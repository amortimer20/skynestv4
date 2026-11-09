// Check: every text color in src/styles/tokens.css is readable against the
// colors it sits on, for every background and every accent. The lowest
// acceptable ratio is 4.5:1 (docs/design-system.md, "Contrast").
//
// It reads the hex values straight from tokens.css, so changing a token
// there is all it takes to re-check. Values written as var(…) or
// color-mix(…) are worked out here instead (accent, partner).

import fs from "node:fs";
import path from "node:path";

const MINIMUM = 4.5;
const GROUNDS = ["midnight", "nebula", "projector"];
const ACCENTS = ["cyan", "magenta", "lime", "blue", "violet", "orange", "yellow"];

/** { ":root": { "sn-page": "#08070d", … }, '[data-sn-ground="nebula"]': { … }, … } */
function readBlocks(css) {
  const blocks = {};
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, selector, body] of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const values = (blocks[selector.trim()] ??= {});
    for (const [, name, hex] of body.matchAll(/--([\w-]+)\s*:\s*(#[0-9a-f]{6})\b/gi)) {
      values[name] = hex.toLowerCase();
    }
  }
  return blocks;
}

/** WCAG relative luminance of "#rrggbb". */
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function checkContrast({ root }) {
  const source = "src/styles/tokens.css";
  const blocks = readBlocks(fs.readFileSync(path.join(root, source), "utf8"));
  const problems = [];
  const report = (message) => problems.push({ source, message });

  for (const ground of GROUNDS) {
    for (const accent of ACCENTS) {
      // The tokens as the browser would see them with these two settings on <html>.
      const t = {
        ...blocks[":root"],
        ...blocks[`[data-sn-ground="${ground}"]`],
        ...blocks[`[data-sn-accent="${accent}"]`],
      };
      const shade = ground === "projector" ? "light" : "dark";
      t["sn-accent"] = t[`sn-accent-${shade}`];
      t["sn-partner"] = t[`sn-partner-${shade}`];

      // [text, background] pairs to check.
      const pairs = [];
      for (const bg of ["sn-page", "sn-surface", "sn-surface-2"]) {
        for (const fg of ["sn-text", "sn-heading", "sn-muted", "sn-accent", "sn-partner"]) pairs.push([fg, bg]);
      }
      for (const bg of ["sn-page", "sn-surface"]) {
        for (const fg of ["sn-warning", "sn-error", "sn-success"]) pairs.push([fg, bg]);
      }
      pairs.push(["sn-warning", "sn-warning-bg"], ["sn-on-accent", "sn-accent"], ["sn-on-accent", "sn-partner"]);

      for (const [fg, bg] of pairs) {
        // Status and gray colors don't change with the accent, so report them once, under cyan.
        const followsAccent = [fg, bg].some((n) => /accent|partner/.test(n));
        if (!followsAccent && accent !== "cyan") continue;
        const where = followsAccent ? `${ground} / ${accent}` : ground;

        if (!t[fg] || !t[bg]) {
          report(`${where}: couldn't find a hex value for --${!t[fg] ? fg : bg}`);
          continue;
        }
        const r = ratio(t[fg], t[bg]);
        if (r < MINIMUM) {
          report(`${where}: --${fg} (${t[fg]}) on --${bg} (${t[bg]}) is ${r.toFixed(2)}:1, below ${MINIMUM}:1`);
        }
      }
    }
  }
  return problems;
}
