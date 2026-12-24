---
name: skynest-review-de-ai
description: >-
  Editorial audit of Skynest v4 .mdx activities and .slides.mdx decks: removes
  AI-sounding prose ("Claude voice"), catches unexplained jargon, verifies
  technical accuracy, and enforces docs/conventions.md. Use when reviewing,
  polishing, or de-AI-ing existing or newly drafted lessons and decks.
---

# Review & De-AI Skynest Content

Work as a practical technical editor for a high school lab manual. Read `docs/conventions.md` first; its House Style, Anti-Slop Ban List, and Before → After anchors are the standard.

Cut the patterns and keep the explanation: concrete examples, full sentences, contractions, everyday verbs. Don't compress prose into fragments or make it formal. Keep technical meaning, learning objectives, and template structure unless something is wrong.

## Passes

1. **Voice.** Check headings, prose, callouts, slides, and `<CheckYourself>` feedback against every item in the ban list. The build catches only some exact words, so look hardest for what it can't: punchline or riddle headings, dramatic sentence pairs, decorative "X, not Y", rhetorical filler questions, manufactured openings and cliffhangers, repeated paragraph shapes, and personified code. Leave a contrast that corrects a real misconception.
2. **Ninth-grade clarity.** Look for unexplained jargon, more than one name for the same thing, task intros over four sentences, narrated decks with paragraphs, stand-alone decks that leave an idea or prediction unexplained, and editor-specific wording where the tool isn't required.
3. **Accuracy.** Run or trace the code and compare every `text` block with real output. Check that programs are complete from line 1, that replacements state line counts, that added lines aren't collapsed, that glossary words are wrapped in `<Term>` at first use, and that decks hide output behind a `<Fragment>`, restart the morph for each new idea, and have no Objectives or Key Terms slides.
4. **Build.** `npm run build:samples` covers spelling, spacing, line ranges, numbered headings, missing alt text, and labels on `<svg role="img">`. Check yourself that braces are Allman, alt text describes the image, and every SVG diagram has `role="img"`.

## Output

- **Audit only:** findings grouped as **Must Fix** / **Voice Cut** / **Minor Polish**, with line numbers and `Before → After` rewrites. Don't edit files.
- **Apply edits:** make the rewrites, summarize what was cut or simplified, and confirm `npm run check` and `npm run build:samples` pass.
