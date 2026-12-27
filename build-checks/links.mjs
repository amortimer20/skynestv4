// Check: every link and file reference inside the site points at something
// the build actually made. Covers href and src on every built page,
// including #fragments, which must match an id on the target page.
// Links to other sites (https:, mailto: and so on) aren't checked.

import fs from "node:fs";
import path from "node:path";
import { decodeEntities, withoutCode } from "./pages.mjs";

export function checkLinks({ distDir, pages }) {
  const problems = [];
  const idCache = new Map();

  // The ids on a built page, read once and remembered.
  const idsIn = (file) => {
    if (!idCache.has(file)) {
      const html = fs.readFileSync(file, "utf8");
      const ids = [...html.matchAll(/\s(?:id|name)="([^"]*)"/g)].map((m) => decodeEntities(m[1]));
      idCache.set(file, new Set(ids));
    }
    return idCache.get(file);
  };

  for (const page of pages) {
    // Code blocks are skipped so an example like <a href="page.html"> isn't checked.
    const html = withoutCode(fs.readFileSync(page.file, "utf8"));

    for (const match of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
      const link = decodeEntities(match[2]).trim();
      if (link === "" || link === "#") continue;
      if (/^[a-z][a-z0-9+.-]*:/i.test(link) || link.startsWith("//")) continue; // another site

      const report = (message) => problems.push({ page, message: `${match[1]}="${link}": ${message}` });

      const resolved = new URL(link, "https://site.invalid" + page.url);
      const pathname = decodeURIComponent(resolved.pathname);
      const fragment = decodeURIComponent(resolved.hash.slice(1));

      // Find the built file the link lands on.
      let target;
      const exact = path.join(distDir, pathname);
      if (pathname.endsWith("/")) {
        target = path.join(exact, "index.html");
        if (!fs.existsSync(target)) {
          report("no such page");
          continue;
        }
      } else if (fs.existsSync(exact) && fs.statSync(exact).isFile()) {
        target = exact;
      } else if (fs.existsSync(path.join(exact, "index.html"))) {
        report(`add the trailing slash: ${pathname}/`);
        continue;
      } else {
        if (pathname.startsWith("/downloads/game-design/")) {
          report("missing download file — export it from unity-game-projects and copy it to public/downloads/game-design/");
        } else {
          report("no such page or file");
        }
        continue;
      }

      // Reveal's own slide links look like #/2; they aren't page ids.
      if (fragment && !fragment.startsWith("/") && target.endsWith(".html") && !idsIn(target).has(fragment)) {
        report(`the page exists, but nothing on it has id="${fragment}"`);
      }
    }
  }
  return problems;
}
