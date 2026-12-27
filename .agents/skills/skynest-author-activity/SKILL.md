---
name: skynest-author-activity
description: >-
  Drafts or revises Skynest v4 .mdx course activities and glossary.yaml entries.
  Use when creating, porting, or editing activity pages and their glossary
  definitions. Do not use for Reveal.js slide decks (use skynest-author-deck)
  or voice-only editorial audits (use skynest-review-de-ai).
---

# Author a Skynest Activity

`docs/conventions.md` is the source of truth for voice, structure, code blocks, and naming; `docs/authoring.md` covers syntax. Read both before drafting. This file is the order of work and the points that are easy to miss.

## Workflow

1. **Pick the kind** (`lesson`, `lab`, `project`, `review`, `foundation`, `challenge`, `enrichment`) and start from its file in `templates/`. A Challenge Set is `kind: challenge` from `templates/challenge-set.mdx`. If the activity is in `docs/curriculum-blueprints.md`, take its scope and session count from there.
2. **Name the file and projects.** The file is `src/content/<course>/unit-<n>/<unit>-<num>[a-z]-<slug>.mdx`. Core activities have no letter; optional activities, and Reviews that follow a lesson, take the next free letter after that lesson. Activities in an entirely optional unit take plain numbers. Projects are the activity prefix plus one or two words, bold on the page (`**1-3-tips**`).
3. **Draft in the fixed step order:** Intro, one `##` per task, `## Wrap up`. What Wrap up holds depends on the kind, so follow the "Fixed step order" table in `docs/conventions.md`. Key terms is generated from `<Term>` tags; don't write it. A lecture day is only frontmatter and a deck, with no tasks or Wrap up.
4. **For a Lesson, write its deck too,** with `skynest-author-deck`. Follow "How a lesson runs" in `docs/conventions.md`: a 10–15 minute presentation teaches the new ideas, then students use them in tasks at their own pace. Decide what the deck teaches before you write the tasks.
5. **Update `glossary.yaml`** for every new `<Term id="…">`, following "Glossary & Key Terms" in `docs/conventions.md`.
6. **Run what you wrote.** Run every program and paste its real output into the `text` block. Trace each Value Trace. For steps you can't perform (Unity, Thonny, hardware, CAD), list them for the instructor to try.
7. **Build.** `npm run check` and `npm run build:samples` must pass.

## Easy to miss

- Plan the visuals along with the tasks: "Visuals" in `docs/conventions.md`.
- Add up the time for each task. If the tasks pass about 35 minutes, consider moving something to another lesson.
- When tasks build one program, every block shows the whole program from line 1. Separate short programs (predict-and-run, a bug hunt) are each shown complete.
- When code is replaced or deleted, state the line count before and after. Never collapse lines being added.
- Game Design follows "Unity Activities" in `docs/conventions.md` and the full Unity sharing, tour, and testing rules in `docs/game-design-conventions.md`: one project per game, whole scripts titled with their filename, and tour headings synced to page headings.
- Keep the phrases "your code editor" and "run your program" word for word. They'll be replaced once the class editor is named.
- Reflection and non-code answers go in the project as comments, or in a Google Doc when the activity has no program.
- Submission lines stay general ("then submit it").
- Cutting slop must not cut the explanation. Telegraphic prose is also a failure.
