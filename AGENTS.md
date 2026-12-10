# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project overview

Skynest v4 is the static course site for St. Edward High School's computer science and engineering courses, launching for the 2027–28 school year.

- **Stack:** Astro 7, MDX, Bootstrap 6 (compiled CSS only, no Sass), Expressive Code, Reveal.js, and Svelte.
- **Sample course:** `src/content/python-fundamentals/` (`sample: true`) is for development and build verification. It never ships in `npm run build`.

## Documentation

Read the relevant guide before changing code or authoring content:

- [`docs/architecture.md`](docs/architecture.md) — stack, project layout, content collections, URLs, and build checks
- [`docs/design-system.md`](docs/design-system.md) — colors, fonts, shapes, effects, contrast, and theme settings
- [`docs/authoring.md`](docs/authoring.md) — mechanics of courses, units, activities, components, code blocks, and decks
- [`docs/conventions.md`](docs/conventions.md) — house writing style, anti-slop rules, activity structure, decks, naming, and embeds
- [`docs/curriculum-blueprints.md`](docs/curriculum-blueprints.md) — locked-in 2027–28 course maps, unit pacing, and activity blueprints
- [`templates/`](templates/README.md) — starter MDX files for each activity kind (always start new activities from a template)

## Commands

```bash
npm run dev              # dev server (includes sample courses and drafts)
npm run build            # production build (excludes sample courses and drafts)
npm run build:samples    # production build including sample courses, for verification
npm run preview          # serve dist/
npm run check            # type-check .astro and .ts files (run before committing code)
npm run deploy           # production build + Firebase Hosting (only when asked)
```

## Engineering rules

- **Keep the structure simple and hand-editable.** Prefer plain `.astro` components and small scoped `<script>` blocks over heavy abstractions. Comment each file's purpose at the top.
- **Bootstrap 6 CSS only.** Use Bootstrap 6 class names (see `docs/architecture.md`) and theme through CSS variables only. No Sass, no Tailwind.
- **Ask before adding dependencies.** Do not install new runtime or dev packages without explicit approval.
- **Keep docs and `/teachers/` in sync.** Whenever a convention, component, or build check changes, update the matching doc(s) and `src/pages/teachers.astro` in the same change.
- **Protect private and large files.** Never commit instructor-only material, graded answer keys, or exported builds under `public/games/` (gitignored). `<CheckYourself>` ships answers to students' browsers and is for practice only.
- **Leave the legacy site untouched.** Never modify the separate `skynest-nexus` repository from this workspace.

## Content rules summary

Follow [`docs/conventions.md`](docs/conventions.md) for all course writing. Key rules:

- **Voice:** Clean Lab Manual (plain, matter-of-fact explanations) + Task-First Minimalist (short lists, tables, lean slides), written for 14–15-year-olds with no prior programming or hardware experience. Avoid AI cliché patterns listed in the Anti-Slop Ban List.
- **Spelling & code style:** American spelling (`color`, `gray`, `center`, `behavior`); Allman braces in brace languages.
- **Expressive Code prop ranges:** Write `mark={{ range: "8-13" }}` in component props. Bare `mark={8-13}` evaluates as JavaScript arithmetic (`-5`) and fails the build. Inside Markdown code fences, `{8-13}` or `mark={8-13}` is valid.
- **AP CSP language neutrality:** Keep AP CSP concepts language-swappable until the College Board announces allowed languages in Summer 2027.

## Skills

Workspace skills in `.agents/skills/` encode Skynest's content workflows:

- [`skynest-author-activity`](.agents/skills/skynest-author-activity/SKILL.md) — draft or revise `.mdx` course activities and `glossary.yaml` entries
- [`skynest-author-deck`](.agents/skills/skynest-author-deck/SKILL.md) — draft or revise `.slides.mdx` Reveal.js slide decks
- [`skynest-review-de-ai`](.agents/skills/skynest-review-de-ai/SKILL.md) — run as a second pass after drafting (or when polishing existing lessons/decks) to eliminate AI-sounding prose, check clarity, and enforce `docs/conventions.md`
