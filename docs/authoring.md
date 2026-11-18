# Writing Content

How to add and edit courses, units, activities, and decks. The sample course in `src/content/python-fundamentals/` shows every piece in use.

## Where everything lives

Each course is one folder. Everything about that course is inside it.

```
src/content/python-fundamentals/
  course.yaml                       the course: title, code, blurb
  glossary.yaml                     the course's terms
  unit-1/
    unit.yaml                       the unit: title, summary
    1-1-hello-python.mdx            an activity
    1-1-hello-python.slides.mdx     that activity's deck (optional)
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

Create `src/content/<course>/unit-<n>/<n>-<m>-<name>.mdx`. Only these frontmatter fields exist:

```yaml
---
title: Input and f-strings
kind: build             # tutorial | investigation | build | debug | challenge | project | review | reading
minutes: 50             # optional
objectives:             # optional
  - Read text from the user with input()
tasks: false            # optional: show the whole activity as one page (see below)
draft: true             # optional: shown in dev only
---
```

The title, objectives and deck are added for you. The body starts with your first paragraph. There are no links to the previous or next activity: students choose activities on the course page, and the path at the top (`student@skynest:~/course/unit-1/1.3# Writing Content

How to add and edit courses, units, activities, and decks. The sample course in `src/content/python-fundamentals/` shows every piece in use.

## Where everything lives

Each course is one folder. Everything about that course is inside it.

```
src/content/python-fundamentals/
  course.yaml                       the course: title, code, blurb
  glossary.yaml                     the course's terms
  unit-1/
    unit.yaml                       the unit: title, summary
    1-1-hello-python.mdx            an activity
    1-1-hello-python.slides.mdx     that activity's deck (optional)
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

Create `src/content/<course>/unit-<n>/<n>-<m>-<name>.mdx`. Only these frontmatter fields exist:

```yaml
---
title: Input and f-strings
kind: build             # tutorial | investigation | build | debug | challenge | project | review | reading
minutes: 50             # optional
objectives:             # optional
  - Read text from the user with input()
tasks: false            # optional: show the whole activity as one page (see below)
draft: true             # optional: shown in dev only
---
```

The title, objectives and deck are added for you. The body starts with your first paragraph. There are no links to the previous or next activity: students choose activities on the course page, ) is the way back. Its `unit-1` link opens that unit on the course page. (There are no separate unit pages.)

### One task at a time

Every activity is shown in steps instead of one long page:

1. **Intro:** the title, the deck, the objectives, and anything you write before the first `##`.
2. **One step per `##` section.** Each `##` heading starts a task, which runs to the next `##`. Only the current task shows, with nothing else on the page.

A progress bar at the top moves between steps (click a segment to jump), with back and next buttons under each task. The buttons say just where they go: `[ < Intro ]`, `[ Task 2 > ]`. The last step has no next button.

Steps are named **Intro**, then **Task 1**, **Task 2** and so on. A `##` heading that's one of these keeps its own name instead of a number: **Reflection**, **Wrap up**, **Review**, **Extension**, **Challenge**. So `## Reflection` at the end shows as `Reflection >`. The list is at the top of the script in `src/components/site/TaskPager.astro`.

The open task is in the address bar (`…/1-3-input-and-f-strings/#build-tip-calculator`), so you can link straight to a task from Google Classroom.

You don't write anything extra in the body: the `##` headings you already have become the tasks. An activity with no `##` headings shows as one page.

To show an activity as one long page anyway, for a reading, say, add `tasks: false` to its frontmatter. (Tasks became the default on 2026-11-13; before that, `tasks: true` turned them on, and it still works but isn't needed.)

If you get a field wrong, the build stops and names the file.

The build also checks every page for broken links, leftover `TODO`s (drafts are allowed them), British spellings, line ranges written as `mark={8-13}` in a component prop (see "Code" below), and words run into inline code or a `<Term>` (write "`str` values", not `` `str`s ``). Each problem names the file. The full list is in [architecture.md](architecture.md#build-checks).

## Writing the body

The body is Markdown. Use `##` for sections and `###` below that.

### Code

There are two ways to show code.

**Fenced code blocks** are drawn by [Expressive Code](https://expressive-code.com), for longer code and code students work from in a task. Options go after the language:

````md
```python title="tips.py" {3-4}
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
| `title="tips.py"` | A file tab above the code |
| `{3-4}` or `mark={3-4}` | Highlights lines 3 to 4 (also `{2, 5-7}`) |
| `ins={5}` / `del={2}` | Marks lines as added / removed |
| `showLineNumbers` | Shows line numbers. They're off by default; turn them on when the task refers to lines ("change line 14"). |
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

**Watch for `{` and `<` in prose.** MDX reads them as code. Inside backticks they're fine: write `` `{name}` ``, never a bare `{name}`.

### Components

These work in any activity or deck with no import:

| Component | Use |
|---|---|
| `<Callout type="note">…</Callout>` | An aside. Types: `note`, `tip`, `warning`. |
| `<Steps>` + a numbered list | Numbered instructions in boxes |
| `<Term id="variable">variable</Term>` | A glossary word; the definition comes from `glossary.yaml` |
| `<CheckYourself question="…" choices={[…]} />` | A practice question with feedback on every choice |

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

Put `<same-name>.slides.mdx` next to the activity. The deck plays inside the activity page, at the top (in the Intro step), with a full-screen button. On the page it uses the student's own background; opened on its own at `…/slides/`, it starts on Projector for the classroom.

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
| `<Fragment>` | Arrives on the next click |
| `<Notes>` | Speaker notes (press S while presenting) |
| `<div class="sn-output">` | Program output, styled as a terminal line |

The activity components (`Callout`, `Term`, and the others) work in decks too.

While presenting: arrow keys move, **S** opens speaker view, **T** switches between the Projector and Midnight backgrounds, **F** goes full screen.
