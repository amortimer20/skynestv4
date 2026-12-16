---
name: skynest-author-deck
description: >-
  Drafts or revises Skynest v4 .slides.mdx Reveal.js slide decks with
  incremental morph choreography and minimalist classroom pacing. Use when
  creating or editing slide decks beside course activities. Do not use for
  activity body .mdx pages (use skynest-author-activity) or voice-only
  editorial audits (use skynest-review-de-ai).
---

# Author a Skynest Slide Deck

Draft or revise `.slides.mdx` Reveal.js decks designed for live classroom narration, following `docs/conventions.md` and `docs/authoring.md`.

## Workflow

1. **Read the companion material.** Read the companion `.mdx` activity (if one exists), plus `docs/conventions.md` (Decks and Anti-Slop sections) and `docs/authoring.md` (Add a deck).
2. **Create or edit the deck file.** Save it beside the activity as `<same-name>.slides.mdx` with `title:` frontmatter (quote the value if it contains a colon).
3. **Pick the register.** A deck embedded beside an activity is narrated live: put only visual beats, short comparisons, diagrams, and incremental code reveals on slides, and keep full written explanations on the activity page. A deck students review alone (a lecture day with no tasks) explains each idea in a plain sentence or two, reveals the answer to every prediction on the next click, and names what any callback refers to (`In Activity 1.7…`). Split an idea across slides rather than crowding one.
4. **Verify the build.** Run `npm run check` and `npm run build:samples` and confirm 0 errors.

## Reveal.js Choreography Rules

- **Restart morphs per idea:** Start every new concept with `<Slide morph restart>` so it does not morph from an unrelated previous slide.
- **Concept → Demo morph pair:** Use `<Slide morph>` on the demo slide with the exact same `##` heading word for word as the concept slide before it, swapping the short text for code or a diagram.
- **Separate code and output:** Never display code and its output simultaneously. Wrap `<div class="sn-output">...</div>` or a `Value Trace` in `<Fragment>` so students predict before the result appears.
- **Build snippets incrementally:** Reveal multi-line code across consecutive `<Slide morph>` slides (adding one line or moving highlights step by step) instead of showing a finished program at once.
- **No duplicate slides:** Omit Objectives slides and Key Terms slides—the activity page already displays both.
- **Speaker notes:** Include `<Notes>` only for genuinely helpful teacher pacing cues or demo reminders; leave out filler scripts.

## Slide Voice & Anti-Slop Rules

- **Plain headings:** Use a topic (`RAM vs. Storage`), an action (`Using an I²C Display`), or a plain factual claim (`The Screen Stays Blank Until You Call show()`). Avoid clever punchlines, riddles, aphorisms, or decorative "X, not Y" titles (`The CPU Is Fast, Not Smart`, `We Are Leaving This Broken`).
- **Brief slide copy:** In a narrated deck, limit each slide to one short sentence, 2–4 concise bullets, a diagram, or a code block. Never put a paragraph on a slide in either register.
- **Natural opening and closing:** Start directly with the lesson's topic and end cleanly when the demonstration is complete. Opening on a real limitation from the previous activity is fine when stated plainly; do not force callbacks or dramatic cliffhangers, and avoid short dramatic sentence pairs.
- **Mechanics:** American spelling, Allman braces in brace languages, inline SVG diagrams with `role="img" aria-label="..."`, and `mark={{ range: "8-13" }}` for component prop line ranges.
