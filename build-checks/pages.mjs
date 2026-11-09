// Shared helpers for the build checks: finding the built pages, turning a
// built page back into the source file that made it, and pulling out the
// text a student reads.

import fs from "node:fs";
import path from "node:path";

/** Every file under a folder, as absolute paths. */
export function walk(dir) {
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));
}

/** "dist/python-fundamentals/unit-1/index.html" → "/python-fundamentals/unit-1/" */
export function pageUrl(distDir, file) {
  const rel = path.relative(distDir, file).split(path.sep).join("/");
  return "/" + rel.replace(/(^|\/)index\.html$/, "$1");
}

/**
 * The source file a page comes from, so a problem names the file to fix.
 *   /python-fundamentals/unit-1/1-1-hello-python/        → src/content/…/1-1-hello-python.mdx
 *   /python-fundamentals/unit-1/1-1-hello-python/slides/ → src/content/…/1-1-hello-python.slides.mdx
 *   /settings/                                           → src/pages/settings.astro
 */
export function sourceFor(root, url) {
  const parts = url.split("/").filter(Boolean);
  if (parts.length === 0) return "src/pages/index.astro";

  if (fs.existsSync(path.join(root, "src/content", parts[0]))) {
    const base = "src/content/" + parts.slice(0, 3).join("/");
    if (parts.length === 1) return base + "/course.yaml";
    if (parts.length === 2) return base + "/unit.yaml";
    if (parts.length === 3) return base + ".mdx";
    if (parts.length === 4 && parts[3] === "slides") return base + ".slides.mdx";
  }
  return "src/pages/" + parts.join("/") + ".astro";
}

/** True when a page comes from an activity marked `draft: true` (a deck counts as its activity). */
export function isDraft(root, url) {
  const source = sourceFor(root, url).replace(/\.slides\.mdx$/, ".mdx");
  if (!source.endsWith(".mdx")) return false;
  const file = path.join(root, source);
  if (!fs.existsSync(file)) return false;
  const frontmatter = fs.readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return Boolean(frontmatter && /^draft:\s*true\s*$/m.test(frontmatter[1]));
}

/** Turn &amp;, &lt;, &#39;, &#x27; and the like back into characters. */
export function decodeEntities(text) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return text.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (whole, name) => {
    if (name[0] === "#") {
      const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return String.fromCodePoint(code);
    }
    return named[name.toLowerCase()] ?? whole;
  });
}

/**
 * The HTML with code, scripts, styles, SVG and comments removed. Code is
 * left out on purpose: a `# TODO` or a British spelling inside a code
 * example is the example's business.
 */
export function withoutCode(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|pre|code|svg)\b[\s\S]*?<\/\1>/gi, " ");
}

/**
 * The words a student reads on a page: its text, plus the alt, title and
 * aria-label attributes (glossary definitions live in `title`) and the
 * meta description. Code is left out.
 */
export function readableText(html) {
  const stripped = withoutCode(html);
  const attributes = [...stripped.matchAll(/\s(?:alt|title|aria-label)="([^"]*)"/gi)].map((m) => m[1]);
  const description = stripped.match(/<meta name="description" content="([^"]*)"/i);
  if (description) attributes.push(description[1]);
  const text = stripped.replace(/<[^>]+>/g, " ");
  return decodeEntities([text, ...attributes].join("\n")).replace(/[ \t]+/g, " ");
}

/** A short piece of text around a match, for the error message. */
export function around(text, index, length) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + length + 30);
  return "…" + text.slice(start, end).replace(/\s+/g, " ").trim() + "…";
}
