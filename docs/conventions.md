# Course Content Conventions

What a good Skynest activity looks like. [authoring.md](authoring.md) covers the mechanics (files, frontmatter, components); this file covers the choices. Follow it for every new activity, and only deviate when the instructor asks.

Agreed with the instructor on 2026-11-24, after reviewing the old site's conventions. The old site is the source of some of these ideas, but nothing here depends on it.

**The goal is rhythm.** Every activity has the same steps in the same order, so students always know where they are and what comes next.

## Who you're writing for

**High school students, often 14 or 15, with no programming or hardware experience.** Read every sentence as one of them would. If a ninth grader would have to ask what a word means, explain it in a few words or swap it for something they already know:

| Instead of | Write |
|---|---|
| SSD, hard drive | storage, "what fills up when your phone says its storage is full" |
| "saves to the drive" | "saves it so it's still there tomorrow" |
| flash chip | storage chip |
| motor, actuator | something they've seen move or buzz, like a phone vibrating |
| sensor (unexplained) | "a sensor, like the motion sensor that opens an automatic door" |

Examples come from their world: phones, games, headphones, school. A new term gets a `<Term>` and a one-sentence explanation where it first appears, and nothing in a task should depend on a word the page never explained. (Added 2026-11-25, after the instructor flagged SSD and motor in CE 1.1.)

## Status

Everything here is built as of 2026-11-24.

| Convention | Where it lives |
|---|---|
| The seven activity kinds | `content.config.ts`, `KIND_LABELS` in `src/lib/content.ts` |
| Intro order (objectives, then deck) | The activity page |
| Key terms step, built from the glossary | `src/components/site/KeyTerms.astro` |
| Course page tabs titled "Unit 1: First Programs" | `src/pages/[course]/index.astro` |
| Build checks: numbered task headings, missing alt text | `build-checks/conventions.mjs` |

## Activity kinds

Four core kinds make up the required path. Three optional kinds sit beside it.

| Kind | What it is | Required? |
|---|---|---|
| **Lesson** | New ideas, taught in small pieces inside guided tasks. The default. A lecture day is a Lesson with only a deck. | Core |
| **Lab** | Apply what was taught with less hand-holding: build, wire, test. Works for code, electronics and fabrication. | Core |
| **Project** | A multi-day build with milestones. | Core |
| **Review** | Unit review and test prep. | Core |
| **Foundation** | Extra practice on required ideas, before or beside a core activity. | Optional |
| **Challenge** | A brief to turn into a program, including debugging challenges. | Optional, or assigned as "any 2 of these 3" |
| **Enrichment** | Goes beyond the required path. | Optional |

Foundation and Enrichment serve opposite needs and must stay distinct. Foundation helps a student who needs more practice; Enrichment stretches a student who's ready for more. Later required work may build on the ideas a Foundation activity practices, but never on having done it. No required activity may assume a student did an Enrichment activity, or use its syntax without teaching it again.

Each kind has a starter file in [`templates/`](../templates/). Start from the template, not from another activity: copying an activity carries over whatever that activity happened to need.

## Every activity has the same steps

The task pager shows these as steps, in this order:

| Step | Contents | Required? |
|---|---|---|
| **Intro** | Objectives, then the deck | Objectives always; deck optional |
| **Tasks** | One step per task. Each explains what it needs in a few sentences, then the student does it. Each ends with the expected output, where there is output. | Always |
| **Wrap up** | Check Yourself questions, then reflection questions, then what to submit | Always |
| **Key terms** | Every glossary term used on the page, with its definition | Automatic |

There's no separate reading step. An earlier idea, a "Guide" step holding the explanation before the tasks, was set aside: the instructor expects high school students to skip a long block of reading, but to read a few sentences that sit right above what they're about to do.

## Intro

- **Objectives** start with a verb students can check themselves against: "Read text from the user with `input()`", not "Understand input".
- **The deck** comes after the objectives. Leave it out when the activity doesn't need one.
- Write nothing else in the Intro unless it's a sentence or two that sets up the first task.

## Tasks

**Headings say what the student does.** Write `## Ask for the bill and the tip`, not `## Task 1: Ask for the bill`. The pager already numbers tasks; a number in the heading shows twice.

**Explain in small pieces, right where it's needed.** Two to four sentences at the top of a task, about the one idea that task uses, then the steps. If a task needs more explanation than that, split it into two tasks. The page is the explanation students come back to when reviewing or catching up, so everything they need is on it; the deck stays lean.

**Steps** go in `<Steps>`, one action each.

**The first coding task creates the project:** "Create a new project named **1-3-tips**." Say *project*, not *file*. Creating files later in the activity is fine; name them.

**Say "your code editor", never an editor's name**, and leave out editor-specific buttons and menus ("run your program", not "press F5"). The instructor moves between editors (Phosphor for Computer Engineering unit 1), and generic wording keeps every activity working in any of them.

**Every task with output ends with it**, introduced with "Your run should look like this:" and shown in a `text` block (the OUTPUT terminal). Students check their work before moving on.

**Tasks without code are answered as comments in the activity's project.** Sorting, tracing, reading a diagram: each task adds a block of question comments to the program (`# 1. Game controller:`), and students write their answers after them. Reflection goes at the bottom the same way, so the whole activity is one project and one submission. CE 1.1 does this for every task.

**Check every instruction against what really happens.** Run the code, flip the switches, follow the steps, and make sure each one produces what the page says it will. ("Make A, then flip the last switch" sounds right, but A's last switch is already on, and flipping it gives `@`, not B.)

**Callouts:** at most one per task. `warning` for something that will break, `tip` for a shortcut, `note` for an aside. If a task wants two, one of them belongs in the explanation.

## Code

**Code is cumulative.** Each task's block is the whole program from line 1, every time, never a fragment. A block that starts mid-program leaves students unsure whether to add it or start over; on the old site this was the most common confusion in live lessons.

- **Mark what changed:** `ins` for added lines, `del` for removed lines, `mark` to point at a line the explanation is about. Students rely on these highlights.
- **A task that replaces code says so**, with the line counts before and after ("Replace the last line with these four. The program goes from 4 lines to 7."), because `ins` alone can't show a deletion.
- **Fold the earlier tasks** once a cumulative block gets long: `collapse={3-21}` hides lines 3 to 21 behind a "show more" bar, so the new lines stay in view. Never collapse the lines being added.
- **Separate programs** are fine when an activity has truly separate tasks. Each gets its own project name, and every code block is titled with its project.
- **The only fragment allowed** is a block that adds to code the student wrote themselves, so the page can't show the whole program. Its title says so: `title="Add to the end of 1-3-tips"`.
- **Titles** are the project name: `title="1-3-tips"`. Students work in projects, so no file names or extensions.
- **A labeled mark** draws its label over the first line of its range, so start the range on a blank line just before the code it labels.
- **Output vs. values:** a `text` block (OUTPUT) is only for what the program actually prints. To show what variables hold at some point, title the block `Value Trace`.
- **Line numbers are on** for every code block students follow, which is nearly all of them: beginners keep their place by line, and tasks can say "line 4". They're on by default (`ec.config.mjs`); output and shell commands have none. Turn them off only for a block nobody follows along with.

## Wrap up

In this order, under `## Wrap up`:

1. **Check Yourself questions** (`<CheckYourself>`): two or three, practice only, on ideas this activity taught. Students see the answers in their browser, so these are never graded.
2. **Reflection questions** under `### Reflection`, numbered. In a coding activity, students answer them as comments at the bottom of their program: "Answer these as comments at the bottom of your **1-3-tips** program, then submit it."
3. **What to submit.** Kept general for now ("then submit it"): the instructor is building submission features into Phosphor, and this line will firm up then.

## Key terms

The Key terms step is built from every `<Term>` used on the page, so there's nothing to write. Use `<Term>` the first time a glossary word appears in an activity.

Glossary entries (`glossary.yaml`):

- **One plain sentence**, ending in a period.
- **Terms in lowercase** unless they're proper nouns. A code word stays exactly as written in code (`print`, `input`).
- Define the word as this course uses it, in words students already know.

## Decks

**Decks are lean.** The instructor narrates them in class, and the activity page holds the full explanation, so slides carry beats and reveals, not paragraphs. If a slide needs a paragraph, that paragraph belongs on the page.

**Choreography** carries most of a deck:

1. **Concept slide:** a heading that names the idea, and a sentence.
2. **Demo slide:** the same heading, word for word, with the sentence replaced by code. Use `<Slide morph>` on both so the heading stays put while the body turns into its own demonstration.
3. **The result arrives on a click:** the output or Value Trace is a `<Fragment>`.

- **Never show code and its output at the same time.** The gap is where students predict.
- **Build a snippet up across slides** (same heading, one more line or one more mark each time) instead of showing it finished.
- **No Objectives or Key Terms slides.** The activity page shows both, so the deck doesn't repeat them.
- **Start each new idea with `<Slide morph restart>`**, so it doesn't morph from the unrelated slide before it.

**Voice:**

- **Headings make a claim or give an instruction.** "Somebody Else Wrote the Hard Part", not "I²C Basics".
- **Open on what the previous activity couldn't do**, a limitation students already ran into.
- **Every claim carries its consequence.** Not "the buffer holds a copy" but "the first two lines only change a copy, and forgetting the third is the classic way to get a blank screen and no error."
- **Name the failure concretely:** "unplugged cable, wrong port, dead board", not "the device may be unavailable".
- **Close on what's still unsolved**, so the next activity has a reason to exist.

## Projects, Foundation, Challenge, Enrichment

**Project:** each `##` is a milestone, one class period's work, ending with **Done when:** and something students can run or show ("the player moves with the arrow keys").

**Foundation:** the same steps as a Lesson, with more, smaller practice tasks on one required idea. It teaches nothing new.

**Challenge:** a brief, not a walkthrough. Students work out the requirements themselves.

- Steps: Intro (objective, difficulty) → **Brief** → **Before you code** (the questions to answer first) → **Sample output** → **Test cases** → Wrap up.
- **Debugging challenges** give a symptom or the expected behavior, then ask students to classify, find, fix and test the fault. Never reduce one to spotting a typo.
- When several challenges are offered together, the unit says how many to do ("any 2 of these 3"). Unused ones are neither missing work nor extra credit.

**Enrichment:** compares the new feature with what students already know, includes a small experiment to run, and ends without anything to submit.

## Interactive components

**Build one when students would understand an idea better by doing it than by reading it.** Binary is the example: "eight bits make a byte" is abstract, and flipping switches while a letter appears is not (`<BitToggler />`, CE 1.1). Prefer a small, focused tool over a general one.

- **Mock it up first** in an artifact the instructor can click through, before building it into the site.
- **It must work for everyone:** real buttons that work from the keyboard, the student's theme (Midnight, Nebula, Projector), and a phone screen.
- **Keep the task easy to do with it.** Steps should lead to a discovery in a few clicks, not a search ("find your initial in 8 bits" was too much trial and error).
- **It's a plain `.astro` component** with a small script, added to `src/components/content/` and listed in authoring.md, so any activity or deck can use it. No new dependency without asking.

## Porting from the old site

The instructor brings activities across from the old site one at a time and reviews each before the next. For each one:

1. **Read the old page** (in `skynest-nexus`, which is never changed) and keep its strongest ideas. A good task survives; rushed slides and decoration don't.
2. **Rewrite it to these conventions**: the step order, small explanations inside tasks, cumulative code, a lean deck with claim headings, `<Term>`s and project names.
3. **Read it as a ninth grader** (see "Who you're writing for") and replace any jargon.
4. **Redraw old diagrams** as theme-following SVGs, and mock up anything interactive before building it.
5. **Check every instruction** against the real result, then show the instructor in the browser. The course folder stays uncommitted unless the instructor asks.

## Project names

**Activity number, then a short name.** It's a project name, not a file name: no extension (`1-3-tips`, never `1-3-tips.py`), and lowercase with hyphens is the habit, not a requirement. One convention for every course and editor.

| Activity | Project |
|---|---|
| Core activity 1.3 | `1-3-tips` |
| Two programs in 1.3 | `1-3-tips`, `1-3-receipt` |
| Foundation in unit 1 | `1-f-loops-practice` |
| Challenge in unit 1 | `1-c-bmi-calculator` |
| Enrichment in unit 1 | `1-e-turtle-art` |

Keep the short name to one or two words. The page always gives the project name in bold.

## Images

**Images live next to the activity that uses them**, in an `img` folder inside the unit:

```
src/content/computer-engineering/unit-1/
  1-1-computer-organization.mdx
  img/
    1-1-motherboard.jpg
```

- **Names:** activity number, then what the image shows: `1-1-motherboard.jpg`, never `image1.png`.
- **Link with a relative path:** `![A labeled motherboard](./img/1-1-motherboard.jpg)`. Astro resizes and compresses it.
- **Shared images:** used across a course go in `src/content/<course>/img/`; used across the site, in `src/assets/`.
- **Formats:** `.jpg` for photos, `.png` for screenshots, `.svg` for diagrams.
- **Every image has alt text** that says what the image shows, as a student would need it described.
- **Diagrams are SVGs that follow the theme.** Draw them with the site's colors as CSS variables (`style="fill: var(--sn-accent)"`, `var(--sn-surface)`, `var(--sn-heading)`, `var(--sn-muted)`, fonts as `var(--sn-font-mono)`), give the root `width="100%"`, `height: auto` and a `<title>`, and no fixed width. Import the file in the activity or deck and use it as a component with `role` and `aria-label`, so it's drawn inline and changes with the student's accent and background:

  ```mdx
  import FourJobs from "./img/1-1-four-jobs.svg";

  <FourJobs role="img" aria-label="Input flows into processing…" />
  ```

  The activity column sets a diagram's width; in a deck it fills the slide up to 520px tall (`slides.css`). Computer Engineering 1.1 has three examples.

Keeping images beside their activity means nothing has to be kept in step with a separate folder tree, and moving or deleting an activity takes its images with it.

## Course page

One accordion for the whole course, one tab per unit, titled with a "Unit N:" prefix: **Unit 1: First Programs**. Foundation, Challenge and Enrichment activities sit in their unit's tab, labeled with their kind so they're never mistaken for required work.

## Writing style

- Talk to the student: "you", short sentences, plain words.
- American spelling (`color`, `center`), checked by the build.
- Allman braces in every brace-language example.
- No banners, flashing text or other decoration. The page is for working.
