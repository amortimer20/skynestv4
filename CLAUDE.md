# CLAUDE.md

Project instructions for Claude Code in this repository.

## What this is

Skynest v4 rebuilds skynest.nexus from scratch for the 2027–28 school year. Read [docs/plan.md](docs/plan.md) first, then [docs/design-system.md](docs/design-system.md) and [docs/architecture.md](docs/architecture.md) before working on anything they cover.

The old site lives in a separate repository (`skynest-nexus`). **Nothing carries over from it automatically.** The instructor brings content across themselves, deciding piece by piece. Don't copy code, styles or content from the old site unless asked, and don't use it as a style reference.

## Working rules

- **Check the current docs before using an Astro or Bootstrap API.** Astro 7 and Bootstrap 6 are newer than Claude's training data. Before hand-building something, check whether Astro already does it, and say so either way.
- **Don't add a dependency without asking.** The instructor prefers to own the code. Bootstrap's CSS, not Tailwind or shadcn.
- **Don't spawn subagents** unless asked.
- **Keep the docs current.** When a decision is made or changed, update the doc that records it in the same change.
- **Commit freely. Raise force-pushes and history rewrites first.**

## Content conventions

- **American spelling:** `color`, `gray`, `center`, `behavior`.
- **Allman braces** in every brace-language example taught. Inline one-liners and empty `{}` stay on one line.
- **Expressive Code line ranges** use `{{ range: "8-13" }}`, not `mark=`.
- **No instructor-only material and no answer keys for graded work** in this repository. Self-check answers ship to students' browsers, so use them for practice only.
- **AP CSP stays language-swappable** until the College Board names its languages in summer 2027.
