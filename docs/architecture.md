# Architecture

How Skynest v4 is built. For writing content, see [authoring.md](authoring.md).

## Stack

Pinned to exact versions in `package.json`.

| Package | Version | Role |
|---|---|---|
| `astro` | 7.4.7 | Site framework, static output |
| `@astrojs/mdx` | 8.1.3 | MDX content |
| `bootstrap` | 6.0.0-alpha.1 | Compiled CSS only, no Sass. Themed through its CSS variables. |
| `reveal.js` | 6.0.2 | Slide decks |
| `svelte` + `@astrojs/svelte` | 5.57.3 + 9.1.2 | Interactive islands (none built yet) |
| `astro-expressive-code` | 0.44.3 | Draws fenced code blocks: frames, titles, terminal windows, line markers. Settings in `ec.config.mjs`. Added 2026-11-09 at the instructor's request. |
| `@expressive-code/plugin-line-numbers` + `plugin-collapsible-sections` | 0.44.3 | Line numbers; folding long stretches of code |
| `@shikijs/colorized-brackets` | 4.6.0 | Colors matching brackets by depth. Pinned to the Shiki version Astro already installs, so there's one copy of Shiki. |
| `@astrojs/check` + `typescript` | 0.9.12 + 6.0.3 | Dev only: type checking with `npm run check` |

**Code:** fenced blocks in MDX go through Expressive Code, which must come before `mdx()` in the integrations list. Astro's built-in `<Code />` (Shiki, using `markdown.shikiConfig`) is for simple snippets and is in the MDX components map. Both use the `tokyo-night` theme for syntax colors, on the site's dark surface `#0f0d17` instead of the theme's gray, so every code element (blocks, output, snippets, slides) has the same background; tab and title bars are `#15131f`. Site and slide CSS style `pre.astro-code` only, so they don't fight Expressive Code's own styles. **Changing `astro.config.mjs` or `ec.config.mjs` needs a dev server restart.**

**Check the current docs before using an Astro or Bootstrap API.** Astro 7 and Bootstrap 6 are recent releases; Bootstrap 6 in particular renamed a lot from 5 (see [Bootstrap 6 notes](#bootstrap-6-notes)).

Don't add any other dependency without asking first.

## Project layout

```
astro.config.mjs        integrations, fonts, the theme for <Code /> snippets
ec.config.mjs           Expressive Code: how fenced code blocks look
build-checks/           checks run after every build (see Build checks)
templates/              starter MDX files, one per activity kind (docs/conventions.md); never built
src/
  content.config.ts     the collection schemas: what each file must contain
  content/<course>/     all of a course's content (see authoring.md)
  lib/
    content.ts          reads the collections: ordering, URLs, hiding samples and drafts
    theme.ts            theme settings: options, save, apply
  layouts/
    BaseLayout.astro    every page except decks: head, theme script, top bar, footer
    DeckLayout.astro    slide decks (Reveal.js, no Bootstrap)
  components/
    site/               the top bar, the path bar, the course pages' grid light trails,
                        DeckEmbed (deck inside an activity), TaskPager (one task at a time),
                        SettingsDialog + ThemeSettings (the theme controls, in a dialog),
                        AsciiLogo (the home page logo; its art is in site/logos/)
    content/            components MDX pages use: Callout, Steps, Term, CheckYourself, Table, BitToggler, PlayableGame, ProjectDownload
    slides/             components decks use: Slide, Fragment, Notes
  pages/                route files only
    index.astro                               home
    [course]/index.astro                      course
    [course]/[unit]/[activity]/index.astro    activity
    [course]/[unit]/[activity]/slides.astro   deck
    settings.astro                            theme settings as a page (the dialog's no-JavaScript fallback)
    gallery.astro                             every component, for design checks
    teachers.astro                            the instructor's short authoring reference
  styles/
    tokens.css          every color, font and effect (docs/design-system.md)
    bootstrap-theme.css points Bootstrap's variables at the tokens
    site.css            Skynest's own classes (sn-*), in Bootstrap's "custom" layer
    slides.css          the deck theme
public/                 files served as-is
```

## Content model

Each course is a folder under `src/content/`. Five collections read from those folders; their schemas are in `src/content.config.ts`.

| Collection | Files | Entry id |
|---|---|---|
| `courses` | `<course>/course.yaml` | `python-fundamentals` |
| `units` | `<course>/<unit>/unit.yaml` | `python-fundamentals/unit-1` |
| `activities` | `<course>/<unit>/<n>-<m>[a-z]-<name>.mdx` | `python-fundamentals/unit-1/1-3-input-and-f-strings` |
| `decks` | `<course>/<unit>/<n>-<m>[a-z]-<name>.slides.mdx` | the same id as its activity |
| `glossary` | `<course>/glossary.yaml` | `python-fundamentals` |

**Folders and file names carry the structure.** An activity's course and unit come from its folders, and its order from the `n-m` at the start of its file name (optional activities, and Reviews that follow a lesson, take the next free lowercase sub-letter, like `1-3a`, to sit right after `1.3`; activities in an entirely optional unit take plain numbers; invalid filenames fail the build). A deck belongs to the activity with the same name. None of this is repeated in frontmatter, so it can't disagree with itself.

**Generated from the collections, never written by hand:** the home page's course list, course pages, the path bar, the embedded deck on activity pages, the task steps (from the `##` headings), and glossary definitions.

## Course pages

- **Units are collapsible `<details>` sections**, closed at first: the title with a "Unit N:" prefix ("Unit 1: First Programs") and the activity count, with `[+]` / `[-]`. Inside: the unit summary, then one line per activity (number, title, kind and minutes; the optional kinds, Foundation, Challenge and Enrichment, are labeled in the partner color). This scales to courses with 40–50+ activities.
- **There are no unit pages** (removed 2026-11-11: an extra level of navigation that confused more than it helped). A unit is a section of its course page; `unitUrl()` in `src/lib/content.ts` returns `/<course>/#<unit>`, which is where the activity page's `unit-1` breadcrumb goes.
- **The one-line activity list** is `src/components/site/ActivityRows.astro`.
- **A small script** adds expand all / collapse all, remembers which units were open in `localStorage` (`sn-course-open:<course>`), and opens the unit named in the URL hash (`/python-fundamentals/#unit-2`). Without JavaScript the sections still open and close.

## Activity pages

- **One centered column, no sidebar, no previous/next activity links.** Students pick activities from the course page; the path bar is the way back (its unit crumb opens that unit on the course page).
- **The frame:** the header (kind, title), the objectives, the embedded deck, then the MDX body, then the Key terms step (`KeyTerms.astro`, built from the `<Term id>`s in the MDX source and the course glossary).
- **Embedded deck:** `DeckEmbed.astro` loads the deck page in an `<iframe>` with `?embed`. `DeckLayout` then runs Reveal in embedded mode (no URL hash, arrow keys only after the deck is clicked), hides its back link, and uses the student's background instead of Projector.
- **Tasks (on unless `tasks: false`):** `TaskPager.astro` wraps the body. If the body has no `<h2>`, it leaves the page whole. Its script splits the body at each `<h2>` into tasks, makes the header plus anything before the first `##` the Intro step, and shows one step at a time. The progress bar moves above the header; each segment is a button. The open task goes in the URL hash (the heading's id), so `#hash` links and reloads preserve the step; revisiting without a `#hash` starts on Intro. Steps have short names, used on the back / next buttons (`< Intro`, `Task 2 >`) and in the readout: "Intro", then "Task 1", "Task 2"…, except that a `##` heading in the `NAMED_STEPS` list at the top of the script (such as Wrap up, Reflection or Debug check; the full list is in [authoring.md](authoring.md#one-task-at-a-time)) keeps its own name, and a heading that starts with `Challenge:` is counted as "Challenge 1", "Challenge 2"…. The last step has no next button: there is no "next activity". Without JavaScript, and in print, every step shows.

**Sample courses and drafts:** `sample: true` on a course and `draft: true` on an activity show in `npm run dev` and `npm run build:samples` (Astro mode `samples`), never in `npm run build`. The rule lives in `src/lib/content.ts`.

## URLs

The URL is the content path, with a trailing slash:

| Page | URL |
|---|---|
| Course | `/python-fundamentals/` |
| Course, with a unit open | `/python-fundamentals/#unit-2` |
| Activity | `/python-fundamentals/unit-1/1-3-input-and-f-strings/` |
| A task in an activity | `/python-fundamentals/unit-1/1-3-input-and-f-strings/#build-tip-calculator` (the `##` heading's id) |
| Deck | `/python-fundamentals/unit-1/1-3-input-and-f-strings/slides/` |
| Deck, embedded | `…/slides/?embed` (used by the activity page) |
| Settings | `/settings/` |
| Gallery | `/gallery/` (not linked) |
| Authoring guide | `/teachers/` (not linked; the short version of conventions.md, kept in step with it, public once deployed) |

Renaming or renumbering a file changes its URL. Before launch that's free. Once students have a URL, a moved page needs a redirect in `astro.config.mjs`.

## Theme

- **Tokens:** `tokens.css` defines every value as a `--sn-*` variable. The student's settings are `data-sn-*` attributes on `<html>`, and the tokens switch on those attributes.
- **Bootstrap mapping:** `bootstrap-theme.css` sets Bootstrap's `--bs-*` variables from the tokens. Bootstrap 6 declares those variables on `:root` outside any cascade layer, so this file stays unlayered and loads after Bootstrap.
- **Skynest's own classes:** `site.css` is in Bootstrap's `custom` layer, which comes after Bootstrap's components and before its utilities. A Bootstrap utility class can still override a Skynest style.
- **Settings dialog:** the top bar's `/settings` link opens `SettingsDialog.astro` (on every page, inside `SiteHeader`) instead of navigating; without JavaScript it goes to `/settings`. It's a native `<dialog>` with Bootstrap 6's `.dialog` classes and no Bootstrap JavaScript: `showModal()` handles Esc, keeping focus inside, the inert page behind and returning focus. Because Bootstrap's dialog fades in from `visibility: hidden`, the script moves focus to the close button once it's visible. The controls are `ThemeSettings.astro`, also used on the `/settings` page; its script keeps every copy in sync.
- **Settings:** `src/lib/theme.ts` holds the settings logic. An inline script in `BaseLayout` applies saved settings before the page draws, so there's no flash. The two must use the same names.
- **Home page banner:** `AsciiLogo.astro` draws the art one `<span>` per character (for the gradient, the decrypt intro and the sweep) in `src/components/site/logos/banner.txt`, made once with FIGlet's Big Money-ne font; FIGlet is not a dependency. Edit the text file to change the art. It's not a setting. The hero section has the `.sn-dark-on-projector` class (`tokens.css`), which redefines the background tokens to Midnight for that section only, and only on Projector.
- **Decks:** they load the tokens and `slides.css`, but not Bootstrap.

## Bootstrap 6 notes

Changes from Bootstrap 5 found so far, as of `6.0.0-alpha.1`:

| Bootstrap 5 | Bootstrap 6 |
|---|---|
| `col-lg-5` | `lg:col-5` |
| `btn btn-primary` | `btn-solid theme-primary` (also `btn-outline`, `btn-subtle`, `btn-text`) |
| `text-body-secondary` | `fg-3` (also `fg-1` … `fg-4`) |
| Spacing scale 0–5 | Spacing scale 0–12, smaller steps (`mb-4` is 0.75rem) |
| `--bs-body-bg`, `--bs-body-color` | `--bs-bg-body`, `--bs-fg-body` |
| — | Colors use `light-dark()`, switched by `data-bs-theme` |
| — | CSS is split into cascade layers: `colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities` |

Add to this table as more differences come up.

## Slides

- **One file per deck:** each deck is an `.slides.mdx` file written with `<Slide>`, `<Fragment>` and `<Notes>`.
- **Morphs:** `<Slide morph>` sets Reveal's `data-auto-animate`.
- **Settings:** decks open on the Projector background with no glow, and **T** switches to Midnight. They use the student's saved accent and Animations setting. Embedded in an activity page, they use the student's background instead.
- **Reveal's white frame:** Reveal's stylesheet paints `.reveal-viewport` white; `slides.css` sets it to `--sn-page`, or **T** and embedded decks show light text on white.
- **Code colors:** code blocks stay dark on both backgrounds, because the highlighting colors are designed for dark.
- **Code size:** Expressive Code sizes text in rem, which is tiny on a slide; `slides.css` sets `--ec-codeFontSize: 27px` (0.8 of the slide's 34px text) on the fixed 1280×720 canvas.

## Interactive content (deferred)

Svelte islands loaded with `client:visible`. Large applications go in a sandboxed `<iframe>`. Constraints already known:
- Every interactive needs a text fallback and keyboard support.
- Progress is saved in `localStorage` only.
- Components must still register clicks in the right place when Reveal scales the slide.

The shared animation framework is designed when this work starts, together with Mieru.

The task view and the embedded deck (see [Activity pages](#activity-pages)) are page features with small scoped scripts, not interactive islands, so they don't wait on this.

`PlayableGame.astro` is a plain `.astro` content component for lazy-loaded Unity/Godot WebGL embeds: exported builds live under `public/games/<slug>/` (gitignored so large builds aren't committed, copied in before deploy) and the `<iframe>` is only created when a student clicks Launch.

## Assessments and answers

- Graded assessments live in Google Drive; pages link to them.
- `<CheckYourself>` answers ship to the browser, so it's for practice only.
- Instructor-only material never goes in this repository.

## Build checks

`build-checks/` is a small Astro integration, added in `astro.config.mjs`. It uses Astro's `astro:build:done` hook, so it runs after every `npm run build` and `npm run build:samples` and **fails the build** if anything turns up. Each problem names the source file to fix and the page URL. `npm run dev` doesn't run the checks.

Astro has no built-in link checker or content linter, so these are hand-written: plain Node, no extra packages, one file per check.

| Check | File | What fails |
|---|---|---|
| Broken links | `links.mjs` | An `href` or `src` inside the site that points at no built page or file, a page link missing its trailing slash, or a `#fragment` with no matching `id` on the target page. Links to other sites aren't checked. |
| Placeholders | `placeholders.mjs` | `TODO`, `TBD`, `FIXME`, `XXX`, "lorem ipsum", or a `[STILL …]` / `[CLIP …]` shot note on a page students see. Draft activities (and their decks), code, and MDX comments (`{/* TODO */}`) are skipped. |
| Spelling | `spelling.mjs` | A British spelling from its list (`colour`, `centre`, `organise`, `travelled`, `grey`, …), with the American form in the message. Add words to the list there. |
| Voice | `voice.mjs` | An exact word or phrase from the Anti-Slop Ban List in conventions.md (`delve`, `leverage`, `in order to`, `It is important to note that`, `Great job`, practice feedback opening with `Right.`), with what to write instead. Judgment calls (punchline headings, dramatic sentence pairs) are left to the `skynest-review-de-ai` skill. Verdict openers are checked only in `<CheckYourself>` explanations. |
| Line ranges | `code-fences.mjs` | A line range written as JSX arithmetic, `mark={8-13}` (also `ins=`, `del=`), outside a code fence in any MDX file under `src/content/`. It's 8 − 13 = −5, so nothing gets marked; write `mark={{ range: "8-13" }}`. Inside a fence, `{8-13}` is Expressive Code's own syntax and is allowed. Reads the sources, with the line number. |
| Spacing | `spacing.mjs` | A letter or digit touching the outside of an inline tag (`code`, `a`, `strong`, `em`, `dfn`, …), the space MDX drops across a line break. Also catches `` `str`s ``: write "`str` values". |
| Conventions | `conventions.mjs` | A numbered task heading (`## Task 1: …`; the pager numbers tasks), an `<img>` without alt text, or an inline `<svg role="img">` diagram without `aria-label` or `<title>`. See conventions.md. |
| Contrast | `contrast.mjs` | Any text token in `tokens.css` below 4.5:1 on the colors it sits on (`--sn-page`, `--sn-surface`, `--sn-surface-2`, the accent fills, the warning background), for every background and accent. |

The page checks read what students read: text plus `alt`, `title` (glossary definitions) and `aria-label`, but not code blocks or inline code. `pages.mjs` holds the shared helpers.

Frontmatter is checked by the schemas, and `npm run check` type-checks every `.astro` and `.ts` file.

## Hosting

Firebase Hosting, project `skynestv4` (`.firebaserc`), set up by the instructor on 2026-11-13. `firebase.json` serves `dist/`, runs `npm run build` before every deploy (so samples and drafts never ship), keeps trailing slashes to match Astro's `trailingSlash: "always"`, caches the hashed files in `/_astro/` for a year, and sets `Content-Encoding: br` plus MIME types for Brotli-compressed Unity WebGL builds under `/games/`. `dist/404.html` is Firebase's not-found page automatically. Deploy with `npm run deploy` (`firebase deploy --only hosting`), which needs the Firebase CLI installed globally and a `firebase login`; it isn't a project dependency.

## Astro features in use

| Feature | Replaces | Adopted |
|---|---|---|
| Content collections, `glob()` loader with `generateId` | Hand-built page lists and indexes | 2026-11-09 |
| Collection schemas (`astro/zod`) | Checking frontmatter by eye | 2026-11-09 |
| `render()` with a `components` map | Importing components in every MDX file | 2026-11-09 |
| Fonts API (`fonts` in config, `<Font />`) | Google Fonts links | 2026-11-09 |
| Built-in `<Code />` component (Shiki) | A highlighting package, for simple snippets | 2026-11-09 |
| Build modes (`--mode samples`) | An environment-variable package | 2026-11-09 |
| Scoped `<script>` in components (bundled) | A framework for small behaviors | 2026-11-09 |
| `astro check` | Finding type errors in the browser | 2026-11-09 |
| `?raw` imports (from Vite, which Astro builds on) | Pasting text art into code, where `\` and `$` need escaping | 2026-11-18 |
| SVG components (`import Diagram from "./img/x.svg"`) | `<img>` diagrams with fixed colors, which can't follow the theme | 2026-11-25 |
| Integration hook `astro:build:done` (`build-checks/`) | A separate pre-deploy script you have to remember to run | 2026-11-09 |
