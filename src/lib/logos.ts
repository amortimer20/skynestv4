// The ASCII "SKYNEST" logos, ready to draw. Used at build time by the home
// page (AsciiLogo.astro) and the Logo previews in Settings (ThemeSettings.astro).
//
// The art is plain text in src/components/site/logos/<id>.txt, made once with
// FIGlet (its Big Money and 3-D fonts). FIGlet is not a dependency. Keep the
// art to plain keyboard characters: the mono font has no block characters.
//
// To add a logo: add its .txt file, an entry in ART below, an entry in LOGOS
// (src/lib/theme.ts, which gives it a name), and a "show" line in
// AsciiLogo.astro's style block.

import banner from "../components/site/logos/banner.txt?raw";
import bannerMirror from "../components/site/logos/banner-mirror.txt?raw";
import stars from "../components/site/logos/stars.txt?raw";

// face: the character the letter faces are drawn with. Everything else is the
// letters' depth, which the CSS draws in a dimmer shade of the accent.
// (Line endings are normalized, since Git may check the files out with CRLF.)
const ART = [
  { id: "banner", text: banner, face: "$" },
  { id: "banner-mirror", text: bannerMirror, face: "$" },
  { id: "stars", text: stars, face: "*" },
].map((a) => ({ ...a, text: a.text.replace(/\r\n/g, "\n") }));

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Wraps each run of face characters in <b>.
function toHtml(text: string, face: string) {
  const runs = text.trimEnd().split(new RegExp(`(\\${face}+)`));
  return runs.map((r) => (r.startsWith(face) ? `<b>${escape(r)}</b>` : escape(r))).join("");
}

/** Each logo as HTML for a <pre>, and its width in characters. */
export const LOGO_ART = Object.fromEntries(
  ART.map((a) => [
    a.id,
    {
      html: toHtml(a.text, a.face),
      cols: Math.max(...a.text.split("\n").map((line) => line.length)),
    },
  ]),
);
