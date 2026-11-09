# Architecture

How Skynest v4 is built. This is a draft: settle each section when its phase starts, and record changes here.

## Stack

Latest versions as of 2026-11-09. Pin exact versions when the project is set up.

| Package | Version | Role |
|---|---|---|
| `astro` | 7.4.7 | Site framework, static output |
| `@astrojs/mdx` | 8.1.3 | MDX content |
| `bootstrap` | 6.0.0-alpha.1 (`next` tag) | Base CSS and components |
| `reveal.js` | 6.0.2 | Slide decks (proposed) |
| `svelte` + `@astrojs/svelte` | to be decided | Interactive islands (proposed) |
| `astro-expressive-code` | to be decided | Code blocks |

**Check the current docs before writing any code.** Astro 7 is newer than Claude's training data. Read the Astro docs and upgrade notes for whatever version is current when phase 0 starts, and don't assume older APIs still work. The same goes for Bootstrap 6. Record each Astro feature the site relies on in [Astro features in use](#astro-features-in-use).

Don't add any other runtime dependency without asking first.

## Content model

Content is stored in content collections. Each collection has a schema in `src/content.config.ts`, and the build fails if any file doesn't match its schema.

| Collection | Format | One entry per | Becomes a page |
|---|---|---|---|
| `courses` | YAML | course | yes (course home) |
| `units` | YAML | unit | yes (unit page) |
| `activities` | MDX | activity | yes |
| `decks` | MDX | slide deck | yes (presented with Reveal) |
| `glossary` | YAML | term | no; shown by a `<Term>` component wherever the word is used |

### Activity frontmatter (draft)

```yaml
title: Reaction Timer
course: foce            # reference to courses
unit: foce-2            # reference to units
order: 7                # position within the unit
kind: build             # tutorial | investigation | build | debug | challenge | project | review | reading
minutes: 50             # optional
objectives:
  - Read a button with a pull-down resistor
deck: foce-2-7          # optional reference to decks
prerequisites: []       # optional references to activities
draft: false            # drafts are built locally but never deployed
```

These fields are all that's required. The body is free-form MDX built from content components. The `kind` field labels the activity and gives authors a starting pattern; it never forces a layout.

### What gets generated rather than written

These come from the collections, never written by hand:
- course and unit index pages;
- previous/next links;
- breadcrumbs and the path bar;
- the unit list on activity pages;
- the deck link on activity pages;
- the glossary.

## Folder layout (draft)

```
src/
  content.config.ts
  content/
    courses/          ap-cyber.yaml, ap-csp.yaml, …
    units/            ap-cyber-1.yaml, …
    activities/       <course>/<unit>/<slug>.mdx
    decks/            <course>/<unit>/<slug>.mdx
    glossary/         <course>.yaml
  components/         content components used in MDX: Callout, Figure, Objectives, CheckYourself, Steps, Term, …
  components/slides/  Slide, Fragment, Morph, …
  islands/            interactive Svelte components
  layouts/            Base, Loud, Calm, Deck
  pages/              route files only (one per content type), plus home, settings, gallery
  styles/             tokens.css, theme.css (tokens mapped onto Bootstrap), content.css, slides.css
scripts/              build checks and deploy-time generators
docs/                 these documents
```

## URLs (draft)

| Page | URL |
|---|---|
| Home | `/` |
| Course | `/<course>/` |
| Unit | `/<course>/<unit>/` |
| Activity | `/<course>/<unit>/<activity>/` |
| Deck | `/<course>/<unit>/<activity>/slides/` |
| Settings | `/settings/` |
| Component gallery | `/gallery/` (not linked from the site) |

Short course slugs: `ap-csp`, `ap-cyber`, and so on. Once a URL has been given to students, it never changes; a moved page gets a redirect.

## Pages, MDX and components

- **Content pages are MDX.** Prose is Markdown. Components appear where the content needs them.
- **Layouts, components and route files are `.astro`.**
- **Plain Markdown elements are mapped to the site's components.** Tables, images, code and blockquotes get the theme without any per-page markup, so changing the theme never means editing content.
- **Content uses the site's own components and classes**, not Bootstrap utility classes. That keeps Bootstrap alpha upgrades away from content files.
- **Writing MDX:** a bare `{` or `<` outside backticks is read as code. Always put code in backticks.

## Interactive content (deferred)

The shared framework for animated and interactive content gets designed when that work starts, together with Mieru. Constraints already known:

- **Svelte islands, loaded with `client:visible`,** so each interactive loads only when it scrolls into view.
- **Large applications** (Godot exports, code runners) run in a sandboxed `<iframe>`.
- **Every interactive has a text fallback** and works with the keyboard.
- **Progress is saved in `localStorage` only.**
- **Components must still work inside a scaled Reveal slide.** Mouse coordinates have to account for the slide's scale.
- **Test on a Chromebook and through the school's web filter.**

## Slides (proposed: Reveal.js)

- **Decks are entries in the `decks` collection,** written in MDX with slide components (`<Slide>`, `<Fragment>`, `<Morph>`).
- **The reveal choreography lives in those components,** so decks don't hand-write Reveal's markup.
- **Decks share content components with activity pages** where the components fit a slide.
- **The slides theme is built from the same tokens,** with Projector as the default background. See [design-system.md](design-system.md#slides).

## Assessments and answers

- **Graded assessments live in Google Drive.** Pages link to them; the site never copies them.
- **Self-check answers ship to every student's browser.** Use them only for practice, never for anything graded.
- **Instructor-only material never goes in this repository.**

## Build checks

Conventions that can be checked automatically are checked during the build, by an Astro integration hook or a script run before deploy. A failure names the file. Planned checks:

- **Frontmatter:** checked by the collection schemas.
- **Internal links and references:** none broken.
- **Placeholders:** no `[PLACEHOLDER]` or `TODO` text in pages that aren't drafts.
- **American spelling:** a list of British spellings to reject (`colour`, `grey`, `behaviour`, `centre`, …).
- **Code-block line highlights:** use `{ range: "…" }`, not `mark=`.
- **Lost spaces next to inline tags:** check the built output for spaces dropped beside inline tags, if MDX still causes it.
- **Theme contrast:** design tokens still meet the contrast minimums.

## Large files

Never commit generated downloads (workspace ZIPs, game exports). Generate them at deploy time.

## Hosting

To be decided: Firebase Hosting as the old site uses, or something else. Requirements: static hosting, redirects, and a custom domain.

## Astro features in use

Record each feature the site relies on, and what it replaces, as it's adopted.

| Feature | Replaces | Adopted |
|---|---|---|
| | | |
