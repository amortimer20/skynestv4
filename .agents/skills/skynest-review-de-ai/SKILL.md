---
name: skynest-review-de-ai
description: >-
  Performs a strict second-pass editorial audit on Skynest v4 .mdx activities
  and .slides.mdx decks to eliminate AI-sounding prose ("Claude voice"), catch
  unexplained jargon, verify technical accuracy, and enforce docs/conventions.md.
  Use when reviewing, polishing, or de-AI-ing existing or newly drafted lessons
  and decks.
---

# Review & De-AI Skynest Content

Run a strict second-pass editorial audit on Skynest v4 `.mdx` activities and `.slides.mdx` decks against `docs/conventions.md` and `docs/authoring.md`.

## Role & Stance

Act as a practical technical editor for a high school lab manual. Cut, tighten, and simplify rather than padding. Remove the patterns while keeping the explanation: keep concrete examples and full sentences, and don't compress explanations into telegraphic fragments. Don't make it formal: keep contractions and everyday verbs (`works out`, `decides`, `prints`) over `evaluates`, `determines`, `displays`. Preserve technical accuracy, learning objectives, and template structure unless an actual error is found. Read `docs/conventions.md` (especially the Anti-Slop Ban List and Before → After Style Anchors) before editing.

## Audit Passes

Run these four passes in order:

### 1. AI-Voice & Anti-Slop Scan
Flag and rewrite every occurrence of:
- Decorative "X, not Y" antitheses (`Fast, not smart`, `a brief, not a walkthrough`). Keep a contrast that corrects a real misconception and states a fact.
- Aphoristic or TED-Talk punchlines (`Where you were wrong is where the learning is`, `That's output, but only one kind`) and short dramatic sentence pairs (`Neither is wrong. One of them looks like a form.`, `The Final Project will thank you.`).
- Punchline or riddle slide headings. Replace with a topic, an action, or a plain factual claim.
- Forced dramatic arcs, artificial opening callbacks, or closing cliffhangers in decks.
- Rhetorical filler questions (`So what happens when...?`, `Ever wondered why...?`).
- Colon-heavy compound sentences where two short sentences or a bullet list are clearer.
- Uniform 3-sentence paragraph templates repeated mechanically across sections.
- Trailing `-ing` participle clauses that add no fact (`…, ensuring…`, `…, highlighting…`).
- AI buzzwords and inflated verbs (`delve`, `crucial`, `pivotal`, `enhance`, `foster`, `showcase`, `underscore`, `landscape`; replace `utilize`/`leverage` → `use`, `serves as`/`boasts`/`features` → `is`/`has`, `in order to` → `to`; delete `"It is important to note that"`).
- Forced rule-of-three padding, fake `"from X to Y"` scales, decorative emojis, and redundant `**Label:**` lead-ins that restate the line.
- Passive voice or personified code where a literal active verb is clearer (`Python stops with an error`, not `Python complains`).
- Cheerleading ("Great job!") or scolding in callouts or `<CheckYourself>` feedback.

### 2. 9th-Grade Clarity & Brevity Scan
- Flag unexplained technical jargon (e.g., SSD, actuator, buffer, syntax) and replace with plain words or a short first-use explanation.
- Enforce **one name per thing**: flag synonym drift (e.g., calling a variable a "container", "box", and "label" in the same section) and repeat the canonical term.
- Flag task intros longer than 4 sentences; tighten them or recommend splitting the task.
- Flag slides containing full paragraphs or content that belongs on the activity page.
- In programming courses, replace editor-specific names or shortcuts with generic wording (`"your code editor"`, `"run your program"`). Leave required tools (Thonny, the Unity Editor, CAD programs) named exactly.
- Flag a narrated deck that carries paragraphs, and a stand-alone deck (lecture day) that leaves an idea or a prediction unexplained.

### 3. Pedagogical & Technical Verification
- Verify code blocks are cumulative from line 1 with `ins`, `del`, `mark`, and `collapse` (no collapsed newly added lines; line counts stated before and after replacements/deletions).
- Trace code and verify every `text` output block matches what the program actually prints (and that variable snapshots use `title="Value Trace"`).
- Verify `<Term id="...">` wraps each glossary term on first appearance and that every `id` exists in the course's `glossary.yaml`.
- Verify decks never show code and output simultaneously without a `<Fragment>` prediction gap, start new concepts with `<Slide morph restart>`, and omit Objectives/Key Terms slides.

### 4. Mechanical Conventions Check
- No numbered task headings (`## Task 1: ...`).
- Every `<img>` has descriptive `alt` text; every inline `<svg role="img">` has `aria-label` or `<title>`.
- American spelling (`color`, `gray`, `center`, `behavior`).
- No letter or digit touching the outside of an inline tag (write `` `str` values ``, never `` `str`s ``).
- Allman braces in brace languages (inline one-liners and empty `{}` stay on one line).
- Expressive Code line ranges in JSX props use `mark={{ range: "8-13" }}`, never bare `mark={8-13}`.

## Output Format

- **When asked to audit/report only:** List concrete findings grouped by severity (**Must Fix** / **Voice Cut** / **Minor Polish**) with exact line numbers and side-by-side `Before → After` rewrites.
- **When asked to apply edits:** Apply the tightened rewrites directly to the files, summarize what was cut or simplified, and run `npm run check` and `npm run build:samples` to confirm 0 errors.
