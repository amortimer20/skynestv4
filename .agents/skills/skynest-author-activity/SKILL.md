---
name: skynest-author-activity
description: >-
  Drafts or revises Skynest v4 .mdx course activities and glossary.yaml entries
  following Clean Lab Manual and Task-First Minimalist conventions. Use when
  creating, porting, or editing activity pages and their glossary definitions.
  Do not use for Reveal.js slide decks (use skynest-author-deck) or voice-only
  editorial audits (use skynest-review-de-ai).
---

# Author a Skynest Activity

Draft or revise `.mdx` activity pages and matching `glossary.yaml` entries in strict alignment with `docs/conventions.md`, `docs/authoring.md`, and `templates/`.

## Workflow

1. **Confirm the activity kind and read the sources.** Pick one of the seven kinds (`lesson`, `lab`, `project`, `review` = core; `foundation`, `challenge`, `enrichment` = optional). Read the matching starter file in `templates/`, plus `docs/conventions.md` and `docs/authoring.md`.
2. **Confirm filenames and project names.**
   - Activity path: `src/content/<course>/unit-<n>/<unit>-<num>[a-z]-<slug>.mdx`.
   - Core activities omit the sub-letter (`1-3-input-and-f-strings.mdx`), except a Review that follows a lesson (an elective quiz study guide or an AP unit Review Set). Optional activities and those Reviews take the next free lowercase letter directly after the lesson they support (`1-3a-loops-practice.mdx` → `1.3a`). Invalid filenames fail the build.
   - Project names match the activity prefix plus 1–2 words, with no file extension, bolded on the page (`**1-3-tips**`, `**1-3a-loops-practice**`).
3. **Draft in the fixed step order.**
   - **Intro:** Frontmatter (`title`, `kind`, `minutes`, `objectives` starting with checkable action verbs; quote any YAML value containing a colon) plus at most 1–2 setup sentences before the first `##`.
   - **Tasks:** One `##` section per task with an action heading (`## Ask for the bill and the tip`). Never number headings (`## Task 1: ...` fails the build).
   - **Wrap up:** `## Wrap up` containing 2–3 `<CheckYourself>` practice questions, `### Reflection` numbered questions answered as comments in the project, and a general submission line (`then submit it`).
   - **Key terms:** Do not write a Key terms section; `KeyTerms.astro` generates it automatically from `<Term id="...">` tags.
4. **Update `glossary.yaml`.** Add a definition for every new `<Term id="...">` used in the activity:
   - One plain sentence ending in a period, plus at most one more short sentence for one extra fact (such as the matching code word). Two short sentences beat one long one.
   - Lowercase `term` unless proper noun or case-sensitive code identifier (`print`, `input`).
   - Include optional `group:` (e.g., `group: Design terms`, `group: Unity terms`) only if the course groups its Key terms.
5. **Verify the build.** Run `npm run check` and `npm run build:samples` and resolve every error before finishing.

## Voice & Structure Guardrails

- **Voice:** Clean Lab Manual for explanations (2–4 plain, matter-of-fact sentences per task intro) + Task-First Minimalist for procedures (`<Steps>` with one action per step, short bullets, tables).
- **Audience:** 14–15-year-olds with no prior programming or hardware experience. Explain technical terms in plain words on first use, wrap glossary words in `<Term>`, and use one name per concept (avoid rotating synonyms).
- **Editor neutrality:** In programming courses, write (temporary until the class editor is named; keep the phrases word for word so they can be replaced later) `"your code editor"` and `"run your program"`, and never name an editor-only shortcut. When the course requires one tool (Thonny, the Unity Editor, a CAD program), name it and its menus exactly as they appear.
- **Code blocks:**
  - Cumulative from line 1 in every task, using `ins`, `del`, `mark`, and `collapse` (never collapse newly added lines).
  - State line counts before and after when replacing or deleting code (`The program goes from 4 lines to 7.`).
  - Title code blocks with the project name and no extension (`title="1-3-tips"`).
  - Use `text` blocks strictly for real program output (`Your run should look like this:`). Use `title="Value Trace"` for variable snapshots.
- **Callouts & practice feedback:** At most one `<Callout>` per task (`note`, `tip`, `warning`). Keep `<CheckYourself>` explanations direct and matter-of-fact—no cheerleading ("Great job!") or scolding.
- **Anti-Slop Ban List (see `docs/conventions.md` for Before → After anchors):**
  - No decorative "X, not Y" antitheses (`Fast, not smart`, `a brief, not a walkthrough`). A contrast that corrects a real misconception and states a fact is fine.
  - No aphoristic or TED-Talk closing zingers (`Where you were wrong is where the learning is`) and no short dramatic sentence pairs (`Neither is wrong. One of them looks like a form.`).
  - No rhetorical filler questions (`So what happens when...?`, `Ever wondered why...?`).
  - No colon-heavy compound sentences when two short sentences or a bullet list are clearer.
  - No uniform 3-sentence paragraph templates repeated across every section.
  - Cut these patterns and keep the explanation: concrete examples, full sentences, contractions and everyday verbs. Telegraphic prose is also a failure.
  - No trailing `-ing` participle padding (`…, ensuring…`), AI buzzwords/inflated verbs (`delve`, `crucial`, `leverage`, `serves as`), forced rule-of-three lists, fake `"from X to Y"` scales, decorative emojis, redundant `**Label:**` lead-ins, or personified code.

## Pre-Finish Checklist

- [ ] Every step, program output, and interactive instruction is verified against actual behavior.
- [ ] American spelling (`color`, `gray`, `center`, `behavior`); no words touching inline tags (write `` `str` values ``, never `` `str`s ``).
- [ ] Allman braces used in every brace-language example (inline one-liners and empty `{}` stay on one line).
- [ ] Every `<img>` has descriptive `alt` text; every inline SVG diagram uses `--sn-*` variables and `role="img" aria-label="..."`.
- [ ] Any Expressive Code line range in a JSX component prop uses `mark={{ range: "8-13" }}` (never bare `mark={8-13}`).
- [ ] `npm run check` and `npm run build:samples` pass with 0 errors.
