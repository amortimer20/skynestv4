---
name: skynest-author-deck
description: >-
  Drafts or revises Skynest v4 .slides.mdx Reveal.js slide decks. Use when
  creating or editing slide decks beside course activities. Do not use for
  activity body .mdx pages (use skynest-author-activity) or voice-only
  editorial audits (use skynest-review-de-ai).
---

# Author a Skynest Slide Deck

Read the companion activity if there is one, "Decks" and the Anti-Slop Ban List in `docs/conventions.md`, and "Add a deck" in `docs/authoring.md`. Save the deck beside its activity as `<same-name>.slides.mdx` with `title:` frontmatter.

## Pick the register first

- **Narrated** (the instructor presents it live, as in every Lesson with tasks): 10–15 minutes including any guided demo, covering every new idea the tasks use. One short sentence, two to four bullets, a diagram, or a code block per slide. The full explanation stays on the activity page.
- **Stand-alone** (students review it without a teacher, such as a lecture day with no tasks): explain each idea in a plain sentence or two, answer every prediction on the next click, and name what a callback refers to ("In Activity 1.7…").

Neither register puts a paragraph on a slide. Split the idea across slides instead.

## Choreography

1. Concept: `<Slide morph restart>` with a heading and one short point. `restart` begins each new idea.
2. Demo: `<Slide morph>` with the same `##` heading word for word, the text replaced by code or a diagram.
3. Result: output in `<div class="sn-output">`, or a `Value Trace`, inside `<Fragment>`. Never show code and its output together; the gap is where students predict.

Build longer snippets across consecutive `<Slide morph>` slides, one line or one highlight at a time.

## Slide rules

- Give an idea a visual when seeing it helps ("Visuals" in `docs/conventions.md`). Look at every slide rendered at 1280×720 before you call the deck finished.
- A heading is a topic (`RAM vs. Storage`), an action (`Using an I²C Display`), or a plain claim (`The Screen Stays Blank Until You Call show()`).
- Start on the topic and stop when the demonstration is done. Opening on a real limitation from the previous activity is fine, stated plainly.
- No Objectives or Key Terms slides; the activity page shows both.
- Give a guided demo its own slide. Use `<Notes>` only for a pacing cue or demo reminder the teacher would miss.
- When a deck leads into tasks, end it with a short list of what students will do in the tasks.

`npm run check` and `npm run build:samples` must pass.
