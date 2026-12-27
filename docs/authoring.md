# Writing Content

How to add and edit courses, units, activities, and decks. The sample course in `src/content/python-fundamentals/` shows every piece in use.

This file is the mechanics. What a good activity contains, in what order, and how it's written is in [conventions.md](conventions.md), with a starter file for each kind of activity in [`templates/`](../templates/).

## Where everything lives

Each course is one folder. Everything about that course is inside it.

```
src/content/python-fundamentals/
  course.yaml                       the course: title, code, blurb
  glossary.yaml                     the course's terms
  unit-1/
    unit.yaml                       the unit: title, summary
    1-1-hello-python.mdx            an activity
    1-1-hello-python.slides.mdx     that activity's deck
    1-2-variables-and-types.mdx
    …
```

The folders say which course and unit a file belongs to, and the number at the start of an activity's file name sets its order. You never write the course, unit, or order in frontmatter.

The URL is the path: `1-1-hello-python.mdx` in `python-fundamentals/unit-1/` is served at `/python-fundamentals/unit-1/1-1-hello-python/`, and its deck at `…/1-1-hello-python/slides/`.

## Run the site

```
npm run dev              # http://localhost:4321, sample course included
npm run build            # production build: no sample courses, no drafts
npm run build:samples    # production build that keeps sample courses, for checking
npm run preview          # serve the last build
```

## Add a course

Create `src/content/<course>/course.yaml`:

```yaml
title: AP Cybersecurity
code: AP CYBER          # the short label on cards
blurb: Defending systems, networks, and data.
order: 2                # position on the home page
new: true               # optional: marks it as new, in the partner color
sample: false           # optional: true keeps it out of production builds
```

And `src/content/<course>/glossary.yaml`, even if it starts empty (`terms: []`).

## Add a unit

Create `src/content/<course>/unit-<n>/unit.yaml`:

```yaml
title: First Programs
summary: Print output, store values in variables, take input, and fix your first errors.
```

## Add an activity

Create `src/content/<course>/unit-<n>/<n>-<m>-<name>.mdx` (for example, `1-3-input-and-f-strings.mdx`). Optional activities (Foundation, Challenge, Enrichment), and Reviews that follow a lesson (an elective quiz study guide or an AP unit Review Set), take the next free lowercase letter after that lesson: `<n>-<m>[a-z]-<name>.mdx` (for example, `1-3a-loops-practice.mdx`, shown as `1.3a` right after `1.3`). Activities in an entirely optional unit take plain numbers (`3-1-marble-run.mdx`). Invalid filenames fail the build. Only these frontmatter fields exist:

```yaml
---
title: Input and f-strings
kind: lesson            # lesson | lab | project | review | foundation | challenge | enrichment (see conventions.md)
minutes: 55             # optional
objectives:             # optional
  - Read text from the user with input()
tasks: false            # optional: show the whole activity as one page (see below)
draft: true             # optional: shown in dev and build:samples only
---
```

The title, objectives and deck are added for you. The body starts with your first paragraph. There are no links to the previous or next activity: students choose activities on the course page, and the path at the top (`~/course/unit-1/1.3`) is the way back. Its `unit-1` link opens that unit on the course page. (There are no separate unit pages.)

### One task at a time

Every activity is shown in steps instead of one long page:

1. **Intro:** the title, the objectives, the deck, and anything you write before the first `##`.
2. **One step per `##` section.** Each `##` heading starts a task, which runs to the next `##`. Only the current task shows, with nothing else on the page.

A progress bar at the top moves between steps (click a segment to jump), with back and next buttons under each task. The buttons say just where they go: `< Intro`, `Task 2 >`. The last step has no next button.

Steps are named **Intro**, then **Task 1**, **Task 2** and so on. A `##` heading that's one of these keeps its own name instead of a number: **Wrap up**, **Reflection**, **Review**, **Extension**, **Challenge**, **Enrichment**, **DLC**, a Challenge activity's **Brief**, **Where to start**, **Before you code**, **Sample output** and **Test cases**, and a Challenge Set's **Debug check**. So `## Wrap up` shows as `Wrap up >` and `## Debug check` shows as `Debug check >`. A heading that starts with `Challenge:` (`## Challenge: Mail Call`) is one brief in a Challenge Set: it's counted as **Challenge 1**, **Challenge 2** and so on, separately from tasks. The prefix is reserved for that, so don't start an ordinary task heading with `Challenge:`. Don't number your own headings: `## Task 1: Write a program` fails the build; write `## Write a program`.

**Key terms** is added as the last step automatically: every glossary word you used with `<Term>`, with its definition. You write nothing for it, and an activity with no `<Term>`s has no Key terms step. Entries in `glossary.yaml` may include an optional `group:` field (for example, `group: Design terms` or `group: Unity terms`) to split Key terms under subheadings in the order those groups first appear in `glossary.yaml`; courses without `group:` keep a single flat list. The list of named steps is at the top of the script in `src/components/site/TaskPager.astro`.

The open task is in the address bar (`…/1-3-input-and-f-strings/#build-tip-calculator`), so you can link straight to a task from Blackbaud.

You don't write anything extra in the body: the `##` headings you already have become the tasks. An activity with no `##` headings shows as one page.

To show an activity as one long page anyway, for a reading, say, add `tasks: false` to its frontmatter. (Tasks became the default on 2026-11-13; before that, `tasks: true` turned them on, and it still works but isn't needed.)

If you get a field wrong, the build stops and names the file.

The build also checks every page for broken links, leftover `TODO`s and shot notes (drafts are allowed them), British spellings, words from the Anti-Slop Ban List, line ranges written as `mark={8-13}` in a component prop (see "Code" below), and words run into inline code or a `<Term>` (write "`str` values", not `` `str`s ``). Each problem names the file. The full list is in [architecture.md](architecture.md#build-checks).

## Writing the body

The body is Markdown. Use `##` for sections and `###` below that.

### Code

There are two ways to show code.

**Fenced code blocks** are drawn by [Expressive Code](https://expressive-code.com), for longer code and code students work from in a task. Options go after the language:

````md
```python title="1-3-tips" {3-4}
bill = float(input("Bill amount: "))
percent = float(input("Tip percent: "))
tip = bill * percent / 100
total = bill + tip
```

```text
Bill amount: 42.50
```
````

**Program output goes in a `text` block.** It's drawn as a terminal window labeled OUTPUT, on a darker background than code, so students can tell what they type from what they'll see. Give it a `title="…"` to use another label.

| Option | Does |
|---|---|
| `title="1-3-tips"` | A tab above the code naming the project (no file extension). Unity scripts use their filename instead: `title="PlayerMovement.cs"` |
| `{3-4}` or `mark={3-4}` | Highlights lines 3 to 4 (also `{2, 5-7}`) |
| `ins={5}` / `del={2}` | Marks lines as added / removed |
| `showLineNumbers={false}` | Hides line numbers. They're on by default for code, because beginners follow along by line; output (`text`) and shell commands never have them. |
| `frame="terminal"` | A terminal window. `text` blocks and shell languages get one automatically. |
| `collapse={1-20}` | Folds lines 1 to 20 behind a "show more" bar |

The settings are in `ec.config.mjs`. There's no copy button: students type the code.

**Astro's built-in `<Code />`** is for simple snippets: no frame, no line numbers. It works in any activity or deck with no import:

```mdx
<Code lang="python" code={`price = 4.5
print(f"Total: \${price:.2f}")`} />
```

Inside the backtick string, write `\${` for a literal `${`.

**Line ranges in a component prop** use `mark={{ range: "8-13" }}`. A bare `mark={8-13}` is JavaScript arithmetic (8 minus 13), so it marks nothing; the build catches it. In a fence, `{8-13}` is correct.

**Quote a frontmatter value that contains a colon.** `- Sort parts by job: input, output` is read as a key, and the build stops; write `- "Sort parts by job: input, output"`.

**Diagrams** are SVG files imported into the activity and used as components, so they follow the student's colors. See conventions.md, "Images".

**Watch for `{` and `<` in prose.** MDX reads them as code. Inside backticks they're fine: write `` `{name}` ``, never a bare `{name}`.

### Components

These work in any activity or deck with no import:

| Component | Use |
|---|---|
| `<Callout type="note">…</Callout>` | An aside. Types: `note`, `tip`, `warning`. |
| `<Steps>` + a numbered list | Numbered instructions in boxes |
| `<Term id="variable">variable</Term>` | A glossary word; the definition comes from `glossary.yaml` |
| `<CheckYourself question="…" choices={[…]} />` | A practice question with feedback on every choice |
| `<BitToggler />` | Bit switches students flip, showing the pattern, number and (at 8 bits) letter; with 1–3 bits it lists the patterns found. `start={8}` starts on 8 bits. |
| `<PlayableGame slug="…" title="…" />` | Click-to-launch WebGL build from `public/games/<slug>/index.html` (gitignored; optional `src`, `aspect`, and controls or notes between the tags) |
| `<ProjectDownload file="…" kind="package" size="…" unity="…" />` | Student download card for files in `public/downloads/game-design/` (gitignored; kinds: `project`, `package`, `update`, `assets`, `catch-up`; pass `catchUpLabel` for a custom `<details>` summary) |

Leave a blank line after an opening tag and before a closing tag whenever the content inside is Markdown (lists, code blocks, several paragraphs):

```mdx
<Steps>

1. Open the editor.
2. Type the program.

</Steps>
```

A `<CheckYourself>` question:

```mdx
<CheckYourself
  question="What does `print(2 + 3)` display?"
  choices={[
    { text: "`2 + 3`", why: "Without quotes, Python does the math first." },
    { text: "`5`", correct: true, why: "Python adds the numbers, then prints the result." },
  ]}
/>
```

**Backticks mark code**, as in Markdown, in the question, the choices and the explanations.

When the question itself contains double quotes, wrap it in braces and single quotes: ``question={'What does `print("hi")` display?'}``.

**Answers ship to every student's browser.** Use `<CheckYourself>` for practice only.

## Add a deck

A Lesson normally has a deck, which the instructor presents before students start the tasks. Other kinds can have one. Put `<same-name>.slides.mdx` next to the activity. The deck plays inside the activity page, at the top (in the Intro step), with a full-screen button. On the page it uses the student's own background; opened on its own at `…/slides/`, it starts on Projector for the classroom.

````mdx
---
title: Hello, Python
---

<Slide>

# Hello, Python

</Slide>

<Slide morph>

## print() shows a value

```python
print("Hello, world!")
```

</Slide>

<Slide morph>

## print() shows a value

```python
print("Hello, world!")
```

<Fragment>

<div class="sn-output">Hello, world!</div>

</Fragment>

</Slide>
````

| Component | Use |
|---|---|
| `<Slide>` | One slide |
| `<Slide morph>` | Consecutive `morph` slides animate what they share, such as the same heading or code block |
| `<Slide morph restart>` | Starts a new morph run, so the first slide of a new idea doesn't morph from the slide before it |
| `<Fragment>` | Arrives on the next click |
| `<Notes>` | Speaker notes (press S while presenting) |
| `<div class="sn-output">` | Program output, styled as a terminal line |
| `<div class="sn-split">` | A picture on the left and a few words on the right. Put the image first, then a `<div>` holding the words. |
| `<div class="sn-pair">` | Two pictures side by side, to compare. Wrap each picture and its caption in a `<div>` (or a `<Fragment>` in a deck). Works on activity pages too. |

**Reveal a diagram in steps** by putting `class="fragment"` on a `<g>` in its SVG file. Each one appears on a click in the deck. On an activity page the whole diagram shows at once.

The activity components (`Callout`, `Term`, and the others) work in decks too.

While presenting: arrow keys move, **S** opens speaker view, **T** switches between the Projector and Midnight backgrounds, **F** goes full screen.
