# Handoff

Where Skynest v4 stands, for an agent starting a fresh session. **Last updated 2026-12-02**, before the instructor reinstalled the OS on the development machine (see "Setting up on a new machine"). Update this file at the end of any session that changes what's below, and update the date.

Read [`../CLAUDE.md`](../CLAUDE.md) first, then [plan.md](plan.md). This file only covers the current state and what's next; the decisions and reasons are in the other docs.

## Background in one paragraph

The instructor (Anthony Mortimer, St. Edward High School) is rebuilding skynest.nexus from scratch for the 2027–28 school year. AP CSP is turning into an AI-driven software development course, and the College Board names its allowed languages in summer 2027. AP Cybersecurity is new and has almost no published material. Keeping Google Workspace files in sync with the old site was a constant headache, so teaching content now lives on the site and graded assessments stay in Google Drive. The old site is the separate repository `C:\Users\agm20\Workspace\skynest-nexus`. It keeps running for 2026–27, and **nothing comes over from it** unless the instructor brings it across.

## What exists

| Area | State | Where |
|---|---|---|
| Plan, design system, architecture, authoring docs | Written and current | `docs/` |
| Astro 7 project with MDX, Svelte, Reveal.js, Bootstrap 6 alpha (CSS only) | Builds cleanly | `astro.config.mjs`, `package.json` |
| Content collections: courses, units, activities, decks, glossary | Working | `src/content.config.ts`, `src/lib/content.ts` |
| Theme: 7 accents, 3 backgrounds, mono reading text, glow and animation switches. Changed in a dialog from the top bar on any page (`SettingsDialog.astro`, `ThemeSettings.astro`); `/settings` is the no-JavaScript fallback. | Working, saved in `localStorage` key `sn-theme`, applied before first paint | `src/styles/tokens.css`, `src/lib/theme.ts`, `src/pages/settings.astro` |
| Bootstrap mapping | Unlayered `--bs-*` overrides; Skynest classes in Bootstrap's `custom` layer | `src/styles/bootstrap-theme.css`, `src/styles/site.css` |
| Pages | Home (an ASCII "SKYNEST" banner, white faces with gradient depth, a decrypt intro and a 12-second sweep, `AsciiLogo.astro`, in a hero band that stays Midnight on Projector), course (Tron-style light trails on the header grid, `src/components/site/GridTrails.astro`), activity, deck, settings, gallery, and `/teachers/` (the instructor's short authoring reference, not linked, public once deployed; keep it in step with conventions.md). No unit pages (removed 2026-11-11). | `src/pages/` |
| Course pages | Units as collapsible sections (closed at first), "Unit N:" tab titles, one line per activity (optional kinds in the partner color), expand / collapse all, open units remembered, `#unit-2` opens a unit; tested with 53 activities. The activity breadcrumb's unit link goes here. | `src/pages/[course]/index.astro`, `src/components/site/ActivityRows.astro`, [architecture.md](architecture.md#course-pages) |
| Activity pages | One centered column, no sidebar, no previous/next activity links (the path bar is the way back). The deck plays embedded at the top. Tasks on by default (`tasks: false` turns them off): an Intro step (title, objectives, deck), then one `##` task at a time in full view, then an automatic Key terms step (`KeyTerms.astro`), with a clickable progress bar. Buttons say `< Intro`, `Task 2 >`; `## Reflection` and a few other headings keep their own names. An activity with no `##` stays one page. | `src/pages/[course]/[unit]/[activity]/index.astro`, `src/components/site/TaskPager.astro`, `src/components/site/DeckEmbed.astro`, [architecture.md](architecture.md#activity-pages) |
| Code | Fenced blocks go through Expressive Code 0.44.3 (titles, collapsible sections, colorized brackets, `tokyo-night`, no copy button). Line numbers are on by default (changed from opt-in on 2026-11-25, at the instructor's request: beginners follow along by line); output and shell blocks have none. `text` blocks are output: a terminal window labeled OUTPUT. Every code element has the site's `#0f0d17` background. Astro's built-in `<Code />` is for simple snippets. Sample 1.3 shows both. | `ec.config.mjs`, [authoring.md](authoring.md#code) |
| Content components | `Code` (Astro's built-in), `Callout`, `Steps`, `Table`, `Term`, `CheckYourself`, `BitToggler` (the first interactive one, asked for by the instructor on 2026-11-25 for CE 1.1's binary task) | `src/components/content/` |
| Slide components | `Slide` (with `morph`, and `morph restart` to start a new run), `Fragment`, `Notes` | `src/components/slides/` |
| Sample course | Python Fundamentals, Unit 1: five activities (three lessons, a challenge, a review), one deck, 12 glossary terms. `sample: true`, so it never ships in `npm run build`. | `src/content/python-fundamentals/` |
| Type checking | `npm run check`: 0 errors, 0 warnings, 0 hints | `@astrojs/check`, `typescript` (dev only) |
| Hosting | Firebase Hosting, project `skynestv4`, live at https://skynestv4.web.app. First deployed 2026-11-21 (commit a230a0f). **Last deployed 2026-11-25** (commit a335306: Computer Engineering 1.1 Computer Architecture with its deck, diagrams and BitToggler; line numbers on; the `/teachers/` guide, unlinked but public), each time including the instructor's Computer Engineering content (then uncommitted; the folder was committed on 2026-11-25 at the instructor's request): home, settings, gallery, and Computer Engineering Unit 1 (activity 1.1). `npm run deploy` builds production and deploys; it ships the working folder, committed or not. Deploy only when the instructor asks. | `firebase.json`, [architecture.md](architecture.md#hosting) |
| Build checks | Run after every build and fail it: links, placeholders, spelling, line ranges written as JSX arithmetic (`mark={8-13}`), spacing, token contrast, numbered task headings and images without alt text. Each was tested by planting an error. | `build-checks/`, [architecture.md](architecture.md#build-checks) |
| GitHub | `origin` is https://github.com/amortimer20/skynestv4; `master` tracks `origin/master`. Push only when the instructor asks. | |

Build results (2026-12-02): `npm run build` makes 7 pages (no sample course), `npm run build:samples` makes 14.

## Running it

```
npm install
npm run dev          # http://localhost:4321
npm run check        # type check
npm run build:samples
```

`.claude/launch.json` defines a `dev` preview on port **4400**, so the desktop app's browser pane can open it with `preview_start {name: "dev"}`.

**Screenshots:** the built-in browser pane has worked for screenshots since mid-November. If it times out again, the fallback that worked once was a small Playwright script using Microsoft Edge (`channel: "msedge"`), with Playwright loaded from the old repo's `node_modules` (run `npm install` there first on a fresh machine), because Playwright is not a dependency here. Don't add Playwright to this repo without asking.

## Setting up on a new machine

The instructor reinstalled the OS after 2026-12-02. Everything the site needs is in this repository and on GitHub; these are the things that aren't:

1. **Node.js** (v26.13.0 and npm 12 were used), then `npm install` in this folder.
2. **The Firebase CLI**, for `npm run deploy`: `npm install -g firebase-tools` (15.x was used), then `firebase login` with the instructor's Google account. The project, `skynestv4`, is already set in `.firebaserc`.
3. **The GitHub CLI** (`gh auth login`), to read the instructor's private repositories (Phosphor, Mieru).
4. **The old site** cloned to `C:Usersagm20Workspaceskynest-nexus` (CLAUDE.md names that path), with `npm install` there if the screenshot fallback is needed.
5. **Claude Code's own notes** lived in the instructor's user folder, not here, so they don't survive a reinstall. What they held is now in "Ideas for later" below.

`.claude/launch.json` (the `dev` preview on port 4400) is in the repository, so the browser pane works again once `npm install` has run.

## Porting content

The instructor is bringing Computer Engineering across from the old site (FoCE) one activity at a time, rewritten to [conventions.md](conventions.md), and reviewing each before the next. The steps for each port are in conventions.md, "Porting from the old site". **1.1 Computer Architecture** was ported on 2026-11-25: five tasks answered as comments in one `1-1-hello` program, a rewritten deck, three theme-following SVG diagrams in `unit-1/img/`, and a revised glossary. Content says "your code editor", never an editor's name (the instructor uses Phosphor for unit 1, where students make real projects), and code titles are project names with no file extension. The content talks about microcontrollers in general, mentioning the Pico as the one the class uses. The course folder was committed on 2026-11-25, when the instructor asked. It's their content: commit changes to it only when they ask.

**Game Design is being written on the old site** during 2026–27 and moves to v4 over summer 2027. The instructor keeps old-site conventions in that repository, written to match these so migration is mostly moving pieces.

## Ideas for later

These were in Claude Code's local notes, which didn't survive the reinstall.

- **Rich, real interactive content** (raised 2026-11-12). As each course is written, think about where interactivity fits, especially AP Cybersecurity, which the instructor wants "very interactive, with real simulations, not simple basic components". Suggested split: web-native components (like `BitToggler`) for most simulations (terminals, logs, packets, inboxes); lazy-loaded embeds for game-like or 3D builds (Unity or Godot web exports); real environments (an in-browser Linux, external labs) where realism matters. Chromebook performance is untested and matters for large embeds. Mock up before building (conventions.md, "Interactive components").
- **Phosphor** (`amortimer20/phosphor`, private, readable with `gh`): the instructor's own browser IDE for CS classes, modeled on Replit for Education (SvelteKit and Bun; code runs on a server, Piston first, then gVisor sandboxes with a shell; Google sign-in; school-only; activities with starter code and autograding). It was in early scaffolding in November 2026, and Computer Engineering unit 1 will use it. Skynest is public, static and account-free while Phosphor is signed in and holds student data, so the recommendation is to link the two loosely, not embed one in the other. Phosphor's sandbox shell could become the "real environment" for AP Cybersecurity. Open question: whether a task's instructions live in Skynest or in Phosphor's own activity files. Activities say "your code editor" so they work in Phosphor or anything else.

## Not done yet

In rough priority order.

1. **Testing on hardware:** the classroom projector and a Chromebook. Deck type sizes are waiting on the projector test. The site is live (https://skynestv4.web.app), and Computer Engineering 1.1's deck is deployed (`/computer-engineering/unit-1/1-1-computer-architecture/slides/`), so the whole test, deck type sizes included, can happen any time.
2. **Interactive components and Mieru** (`amortimer20/mieru`): **deferred by the instructor.** Don't start them until asked. (The task view and embedded deck are page features the instructor asked for, not this work.)
3. **Instructor material (`course-docs`):** out of scope for now.

The open questions (which courses run in 2027–28, audience, the AP Cybersecurity framework, which unit to pilot) are listed in [plan.md](plan.md#open-questions). Don't decide them; ask.

## Things learned the hard way

- **Bootstrap 6 renamed a lot from 5.** Bootstrap 5 class names silently do nothing. Check the table in [architecture.md](architecture.md#bootstrap-6-notes) and add to it. The spacing scale is 0–12 with smaller steps, so `mb-4` is only 0.75rem; when a utility doesn't give enough space, use page CSS.
- **Bootstrap 6 declares its variables on `:root` outside any layer.** Overrides must also be unlayered and load after `bootstrap.css`, or they lose.
- **`.sn-steps` items can't be `display: flex`.** Flex splits inline text and `<code>` into separate items. The step number is an absolutely positioned `::before` instead.
- **Reveal slides:** setting `section { height: 100% }` breaks vertical centering. The deck's back link sits at the bottom left so it never covers a heading.
- **The hero title overflowed at phone width.** It now uses `clamp(2.25rem, 1rem + 6vw, 5.75rem)` with `overflow-wrap: anywhere`. Check 390px width after any heading change.
- **Check contrast against the surface colors, not just the page.** The first contrast check missed that Projector cyan, lime and yellow were below 4.5:1 on `--sn-surface`, where inline code sits. The build now checks every pair.
- **What the instructor means by "steps":** whole tasks (each `##` section) shown one at a time with nothing else on screen, not a stepped box inside a long page. A stepped-block version was built and rejected on 2026-11-09. A "calm pass" of borders and colors was set aside at first, then adopted on 2026-11-11 after a student walkthrough: output as a labeled terminal, line numbers opt-in (later turned on by default, 2026-11-25), no accent on inline code or `##`, unboxed steps, left-edge callouts, one navigation row on the last task. The instructor likes the theme; clutter comes from how much is boxed and colored, not the look. Show mock-ups (screenshots) before committing design changes.
- **Reveal paints its frame white** (`.reveal-viewport` in `reveal.css`). `slides.css` overrides it; without that, **T** and embedded decks show light text on white.
- **The dev server doesn't pick up `astro.config.mjs` or `ec.config.mjs` changes.** Restart it (stop and start the `dev` preview) before judging a config change in the browser.
- **Expressive Code's styles are unlayered**, so they beat `site.css` (which is in a layer) except where `site.css` uses `!important`. Scope code-block rules to `pre.astro-code` so they never hit Expressive Code's `<pre>`.
- **Moving an `<iframe>` in the DOM reloads it**, so TaskPager hides and shows the intro (with the deck) instead of moving it.
- **`npx` can hang on an interactive install prompt** when a package is missing. Run checks through the `npm run` scripts.
- **Reveal isn't on `window`** in decks, so to step through one in the browser pane, dispatch `keydown` events with `keyCode` 39 on `document` and read `section.present` and `.fragment.visible`. The sample deck was stepped through this way on 2026-11-13: every fragment and morph works (the morph matches the heading and Expressive Code's `<pre>`).
- **Use Astro's `--mode samples`, not an environment-variable package**, to switch sample content on.
- **A terminal / ASCII-art look was tried and rolled back on 2026-11-18.** Two passes (a figlet "$$" banner copied from a reference image, then a home page terminal window with a homemade ASCII font, scanlines, a prompt-style path bar, tree lines, bracketed buttons) didn't work, and the instructor asked to start from scratch. The code is on the branch `terminal-fixes`, which was only ever on the development machine (never pushed); if it isn't on GitHub, it was lost in the 2026-12 reinstall, and this note is what remains. What was learned: the instructor likes the terminal aesthetic and scanlines, but page-wide scanlines clashed with everything, loose terminal text cluttered the screen, and copying the reference art wasn't wanted. Mock up a direction first (an artifact, not the real site) before building.
- **The ASCII logo came from a comparison page, not a guess.** On 2026-11-18 the instructor picked from 37 FIGlet styles in an artifact (https://claude.ai/artifact/D9TDMmWuEYVLK9ZZoqvSKZ). Three became a Settings choice, which the instructor removed the same day: it cluttered the settings dialog for little gain. Only Big Money-ne remains, in two tones where only the depth follows the accent. Keep the settings dialog lean; for a new art choice, show options in an artifact first.
- **Use a timer, not `requestAnimationFrame`, for one-time page effects.** The browser pane (and any background tab) paused animation frames, which left the banner stuck scrambled. `setInterval` still finishes there.
- **In a CSS keyframe that flashes a color, name the resting color in the later keyframes too.** Otherwise the color fades back over the whole animation (12 seconds for the banner sweep), and the art looks washed out.
- **Text-art characters must be in the mono font.** The Google Fonts subset of JetBrains Mono has no block characters (`█`, `░`, `◢`), so browsers draw them from another font at a different width and the art falls apart.
- **Quote frontmatter values that contain a colon.** An objective like `Sort parts by job: input, output` parsed as a YAML key and stopped the build on 2026-11-25.
- **In a Node script, replace text with a function, not a string.** `s.replace(a, b)` treats `$` followed by a backtick (and `$&`, `$'`) in `b` as special patterns. On 2026-11-18 that pasted copies of two docs into themselves; use `s.replace(a, () => b)`.

## Working agreements with the instructor

These are in `CLAUDE.md` too; they're the ones most easily missed.

- Ask before adding any dependency, dev dependencies included.
- Don't spawn subagents unless asked.
- Commit freely; raise force-pushes and history rewrites first.
- Bootstrap's own class names and CSS variables, not Tailwind or shadcn. Keep the structure easy for the instructor to edit by hand.
- **The instructor is new to MDX and content collections** (first used 2026-11-06). When you bring in an Astro feature, say what it replaces and why it saves work, and record it in the "Astro features in use" table in [architecture.md](architecture.md#astro-features-in-use).
- When a decision changes, update the doc that records it in the same commit.
- Mockups for the theme are in the artifact "Skynest Cyberpunk Theme Mockups" (https://claude.ai/artifact/39L9tAtXSrHC9KGbUjWp8r). [design-system.md](design-system.md) wins where they disagree.
