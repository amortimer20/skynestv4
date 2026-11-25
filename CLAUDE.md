# CLAUDE.md

Project instructions for Claude Code in this repository.

## What this is

Skynest v4 rebuilds skynest.nexus from scratch for the 2027–28 school year. **Starting a session: read [docs/handoff.md](docs/handoff.md)** for where the work stands, then [docs/plan.md](docs/plan.md). Update the handoff before ending any session that changes it. Before working on anything they cover, read:
- [docs/architecture.md](docs/architecture.md): how the code is laid out;
- [docs/authoring.md](docs/authoring.md): how content is written;
- [docs/conventions.md](docs/conventions.md): what a good activity looks like (steps, kinds, code, decks, project names, images); start new activities from `templates/`;
- [docs/design-system.md](docs/design-system.md): the theme.

`src/content/python-fundamentals/` is a **sample course** for building and testing. It isn't taught, and it never ships in a production build.

## Commands

```
npm run dev              # dev server, sample course included
npm run build            # production build (no samples, no drafts)
npm run build:samples    # production build that keeps samples, for checking
npm run preview          # serve dist/
npm run check            # type-check .astro and .ts files; run before committing code changes
npm run deploy           # production build, then Firebase Hosting; only when the instructor asks
```

The old site lives in a separate repository, `skynest-nexus`: on this machine at `C:\Users\agm20\Workspace\skynest-nexus`, on GitHub at https://github.com/amortimer20/skynest-nexus. It keeps serving 2026–27, so never change it from a v4 session. **Nothing carries over from it automatically.** The instructor brings content across themselves, deciding piece by piece. Don't copy code, styles or content from the old site unless asked, and don't use it as a style reference.

## Working rules

- **Keep the structure easy to navigate.** The instructor edits content and code by hand. Prefer plain `.astro` components and small scoped `<script>`s. Avoid clever abstractions, and comment each file's purpose at its top.
- **Use Bootstrap 6 class names, not Bootstrap 5's.** See the table in architecture.md. Theme through CSS variables only; there's no Sass.
- **Check the current docs before using an Astro or Bootstrap API.** Astro 7 and Bootstrap 6 are newer than Claude's training data. Before hand-building something, check whether Astro already does it, and say so either way.
- **Don't add a dependency without asking.** The instructor prefers to own the code. Bootstrap's CSS, not Tailwind or shadcn.
- **Don't spawn subagents** unless asked.
- **Keep the docs current.** When a decision is made or changed, update the doc that records it in the same change.
- **Commit freely. Raise force-pushes and history rewrites first.**

## Content conventions

**Before writing or editing any activity or deck, read [docs/conventions.md](docs/conventions.md) and start new activities from [`templates/`](templates/README.md).** It sets the step order, the activity kinds, how tasks and code are written, deck choreography and voice, project names and images. The build enforces some of it (see "Build checks" in architecture.md), not all. The rules below are the ones most often missed.

- **Write for 14–15-year-olds with no programming or hardware experience.** Swap jargon for what they know ("phone storage", not "SSD"). See "Who you're writing for" in conventions.md.
- **American spelling:** `color`, `gray`, `center`, `behavior`.
- **Allman braces** in every brace-language example taught. Inline one-liners and empty `{}` stay on one line.
- **Expressive Code line ranges in a component prop** use `mark={{ range: "8-13" }}`. A bare `mark={8-13}` is JavaScript arithmetic (−5) and marks nothing; the build catches it. Inside a code fence, Expressive Code's own ```` ```python {8-13} ```` or `mark={8-13}` is fine.
- **Code:** fenced blocks in MDX go through Expressive Code (frames, titles, line numbers, markers), for longer and task code. Astro's built-in `<Code />` is for simple snippets. See authoring.md, "Code".
- **No instructor-only material and no answer keys for graded work** in this repository. Self-check answers ship to students' browsers, so use them for practice only.
- **AP CSP stays language-swappable** until the College Board names its languages in summer 2027.
