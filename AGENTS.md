# AGENTS.md

Instructions for AI coding agents working in this repository. `CLAUDE.md` imports this file, so edit only this one.

## Project overview

Skynest v4 is the static course site for St. Edward High School's computer science and engineering courses, launching for the 2027–28 school year.

- **Stack:** Astro 7, MDX, Bootstrap 6 (compiled CSS only, no Sass), Expressive Code, Reveal.js, and Svelte.
- **Sample course:** `src/content/python-fundamentals/` (`sample: true`) is for development and build verification. It never ships in `npm run build`.

## Documentation

Read the guide that covers what you're changing:

| Guide | Covers |
|---|---|
| [`docs/architecture.md`](docs/architecture.md) | stack, project layout, content collections, URLs, Bootstrap 6 class names, build checks |
| [`docs/design-system.md`](docs/design-system.md) | colors, fonts, shapes, effects, contrast, theme settings |
| [`docs/authoring.md`](docs/authoring.md) | mechanics of courses, units, activities, components, code blocks, decks |
| [`docs/conventions.md`](docs/conventions.md) | the source of truth for voice, the Anti-Slop Ban List, activity structure, decks, naming, embeds |
| [`docs/game-design-conventions.md`](docs/game-design-conventions.md) | Game Design rules for Unity project/asset sharing, in-editor tours, folder ownership, and release checks |
| [`docs/curriculum-blueprints.md`](docs/curriculum-blueprints.md) | 2027–28 course maps and pacing. Locked in for every course except Game Design, which is approved for a January 2027 pilot and may change after it |
| [`templates/`](templates/README.md) | starter MDX for each activity kind. Start every new activity from one |

## Commands

```bash
npm run dev              # dev server (includes sample courses and drafts)
npm run build            # production build (excludes sample courses and drafts)
npm run build:samples    # production build including sample courses, for verification
npm run preview          # serve dist/
npm run check            # type-check .astro and .ts files
npm run deploy           # production build + Firebase Hosting (only when asked)
```

Before committing, `npm run check` and `npm run build:samples` must pass. `npm run build` and `npm run build:samples` also run `build-checks/`, which fail on broken links, placeholders, British spelling, some ban-list words, bad line ranges, lost spaces beside inline tags, numbered task headings, missing alt text or SVG labels, and low contrast between theme colors. Fix everything they report. They can't judge wording, whether alt text describes the image, or ban-list words missing from `voice.mjs` (such as `enhance` and `landscape`), so read for those.

## Engineering rules

- **Keep the structure simple and hand-editable.** Prefer plain `.astro` components and small scoped `<script>` blocks over heavy abstractions. Comment each file's purpose at the top.
- **Bootstrap 6 CSS only.** Use Bootstrap 6 class names and theme through CSS variables. No Sass, no Tailwind.
- **Ask before adding dependencies,** runtime or dev.
- **Keep docs and `/teachers/` in sync.** When a convention, component, or build check changes, update the matching doc and `src/pages/teachers.astro` in the same change.
- **Protect private and large files.** Never commit instructor-only material, graded answer keys, exported builds under `public/games/`, or generated student downloads under `public/downloads/game-design/` (both gitignored). `<CheckYourself>` ships answers to students' browsers and is for practice only.
- **v4 stands alone.** Work on v4 never edits `skynest-nexus` (v3), and v3 pages are not a reference or a justification for v4 content.

## Content rules

Follow [`docs/conventions.md`](docs/conventions.md) for all course writing. Points that also apply outside activity pages:

- Write for 14–15-year-olds with no programming or hardware experience.
- American spelling; Allman braces in brace languages.
- The school's LMS is Blackbaud, never Google Classroom. Google Docs are fine for written answers.
- Keep AP CSP concepts language-swappable until the College Board announces allowed languages in summer 2027.

## Collaboration and review

The user works with three agents that review one another. The session the user is talking to is the orchestrator: it splits up the work, does or delegates each part, checks what comes back, and reports where the reviewers disagreed.

| Agent | Model | Effort |
|---|---|---|
| Claude Code | Opus 5.6 | high |
| Codex | Astra 6.3 (`gpt-6.3-astra`) | medium |
| Gemini (Antigravity) | Neon (`gemini-4-neon`) | medium |

- **Before every commit, at least one agent other than the author reviews the change.** Prefer a different model. For conventions, skills, and new course content, prefer all three.
- Give a reviewer the brief and the diff, not your own verdict. Check each finding before acting on it.
- If you were started as a sub-agent or reviewer, do only the task you were given. Don't delegate further, commit, or push.
- If a model isn't available, say so. Don't quietly swap in another.

## Git

**Commit and push freely once the change has been reviewed** (see above). Raise force-pushes, rebases of pushed commits, and any other history rewrite first. Deploy only when asked.

## Skills

In `.agents/skills/` (linked from `.claude/skills/`): `skynest-author-activity` for activity pages and glossary entries, `skynest-author-deck` for slide decks, and `skynest-review-de-ai` as a second pass on either.
