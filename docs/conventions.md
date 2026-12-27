# Course Content Conventions

House style and authoring rules for Skynest v4 activities, decks, glossaries, and assets. For file layouts, frontmatter fields, and component syntax, see [authoring.md](authoring.md).

## Audience & Vocabulary

Write for high school students (ages 14–15) with no prior programming or hardware experience.

- Explain technical terms in plain words on first use and wrap glossary terms in `<Term id="…">`.
- **One name per thing:** pick one term for a concept and repeat it. Avoid rotating synonyms ("variable", "container", "label") in the same explanation.
- Use examples from students' daily experience: phones, games, headphones, and school.
- Swap unexplained jargon for plain equivalents:

| Avoid | Write |
|---|---|
| SSD, hard drive | storage ("what fills up when your phone says its storage is full") |
| "saves to the drive" | "saves it so it stays after shutdown" |
| flash chip | storage chip |
| motor, actuator | a part that moves or buzzes, like a phone vibrating |
| sensor (unexplained) | "a sensor, like the motion sensor that opens an automatic door" |

## House Style (Voice & Tone)

Skynest uses two complementary modes:

- **Clean Lab Manual** for explanations: 2–4 plain, matter-of-fact sentences stating what something does and why it matters for the task ahead.
- **Task-First Minimalist** for procedures, comparisons, and slides: short bullet lists, tables, and `<Steps>` with one action per step.
- **Matter-of-fact feedback** in callouts and `<CheckYourself>`: state what happens and why directly. Skip cheerleading ("Great job!") and scolding.
- **Plain, not formal:** cutting slop never means swapping plain words for textbook ones. Keep contractions (`don't`, `it's`) and everyday verbs (`works out`, `decides`, `prints`) over `evaluates`, `determines`, `displays`.
- **Direct, active prose:** prefer active voice and literal verbs (`Python stores`, `Python stops with an error`) over passive voice or personified code (`Python remembers`, `the compiler complains`).
- **Mechanics:** American spelling (`color`, `gray`, `center`, `behavior`), Allman braces in brace languages, and no flashing banners or decorative filler.

## Anti-Slop Ban List (Explicitly Forbidden Patterns)

Do not use these patterns in activities, callouts, or slide decks:

- **No decorative "X, not Y" antitheses** (`Fast, not smart`, `a brief, not a walkthrough`). A contrast that corrects a real misconception is fine when it states a fact (`` `=` stores a value. It does not test whether two values are equal. ``).
- **No aphoristic or TED-Talk punchlines** (`Where you were wrong is where the learning is`, `That's output, but only one kind`), and no short dramatic sentence pairs (`Neither is wrong. One of them looks like a form.`, `The Final Project will thank you.`).
- **No forced dramatic arcs or cliffhangers** at the start or end of every deck. Opening on a real limitation from the previous activity is fine when you state it plainly.
- **No rhetorical filler questions** (`So what happens when...?`, `Ever wondered why...?`).
- **No colon-heavy compound sentences** when two short sentences or a bullet list are clearer.
- **No uniform 3-sentence paragraph templates** repeated across every section.
- **No trailing `-ing` participle padding** that adds no new fact (`…, ensuring your code stays clean`, `…, highlighting the difference`).
- **No AI buzzwords or inflated verbs:** cut `delve`, `crucial`, `pivotal`, `enhance`, `foster`, `showcase`, `underscore`, `landscape`; write `use` instead of `utilize`/`leverage`, `is`/`has` instead of `serves as`/`boasts`/`features`, `to` instead of `in order to`, and delete `"It is important to note that"`. Skip praise like `Great job` and `Well done`, and `dive into` for starting something.
- **No forced rule-of-three lists or fake `"from X to Y"` scales** when X and Y do not sit on a real continuum.
- **No decorative emojis or redundant `**Label:**` lead-ins** that restate the sentence (`**Output:** The output shows…`).

## Before → After Style Anchors

Use these rewrites as calibration targets:

### 1. Slide

**Before:**
> The CPU Is Fast, Not Smart
>
> It carries out billions of tiny instructions a second, each one exactly as written. A wrong instruction gets carried out just as fast as a right one.

**After:**
> **The CPU**
>
> The CPU runs billions of simple instructions a second, one after another.
>
> *(Fragment)* It follows every instruction exactly as written, even one with a mistake in it.

### 2. Task intro

**Before:**
> For each program below, write down what you think it prints before you run it. Then run it and compare. Where you were wrong is where the learning is.

**After:**
> Predict what each program prints **before** you run it, then run it and compare the output to your prediction. Note any differences.

### 3. Concept explanation

**Before:**
> Memory comes in two kinds, and the difference matters more than you might think. RAM is the computer's short-term memory—it holds what you're working on right now, ensuring fast access. Storage is the long haul: it keeps your files safe even with the power off. Forget the difference, and you'll lose your work.

**After:**
> A computer keeps data in two places. **RAM** holds what the computer is working on right now and is erased when the power goes off. **Storage** keeps files with the power off; it's what fills up when your phone says its storage is full. When you click Save, the computer copies your work from RAM into storage.

The *Before* stacks a dash, a colon, an `-ing` clause, and a closing warning, and switches between "memory", "short-term memory", and "the long haul". The *After* uses one name per thing, short direct sentences, and an example from a phone.

## Activity Kinds & Structure

Seven activity kinds split into four core kinds and three optional kinds. Start every new activity from its starter file in [`templates/`](../templates/README.md).

| Kind | Role | Path |
|---|---|---|
| **Lesson** | Introduces new ideas in a short presentation, then has students use them in tasks at their own pace. Default kind. See "How a lesson runs". A lecture day is a Lesson with only a deck. | Core |
| **Lab** | Applies taught ideas with less scaffolding: build, wire, test. | Core |
| **Project** | Multi-day build split into one-period milestones, each ending with **Done when:** and an observable result. May include an optional `## DLC` step before Wrap up. | Core |
| **Review** | Unit review and test prep. Teaches nothing new. A Review that sits after a lesson (an elective quiz's homework study guide, or an AP unit Review Set) takes the next free sub-letter after that lesson (for example, `1-10b-quiz-1-review.mdx`). | Core |
| **Foundation** | Extra practice on one required idea in smaller steps. Teaches nothing new; later required work never depends on completing it. | Optional |
| **Challenge** | Open-ended requirements specification (`Brief` → `Before you code` → `Sample output` → `Test cases` → `Wrap up`), or a single-page Pattern A Challenge Set packet (`templates/challenge-set.mdx`). Debugging challenges state the symptom and ask students to classify, find, fix, and test the fault. | Optional (or assigned as "any 2 of 3") |
| **Enrichment** | Explores an idea beyond the required path, or adds an optional standalone DLC feature to an existing build, and requires no submission. No later required activity may assume it. | Optional |

### How a lesson runs

A Lesson usually fills one class session (about 55 usable minutes), in three parts:

| Part | Time | What happens |
|---|---|---|
| **Presentation** | 10–15 minutes | The instructor teaches the new ideas from the deck, with a guided demo when students need to see something done. |
| **Tasks** | 30–35 minutes | Students work through the page at their own pace, alone or in their group. The instructor helps individuals and sometimes checks in with the whole class. |
| **Wrap up** | About 5 minutes | Students answer the practice and reflection questions and submit their work. |

These are defaults, so change them when a lesson needs something else. A lecture day has only the presentation: no tasks, no Wrap up, and no closing slide about tasks.

- **Write the deck with the page,** and plan them together.
- **Teach new ideas in the deck first.** Tasks have students use those ideas. The page still explains each one in 2–4 sentences, for students who were absent or need to look back.
- **Show it as well as say it.** Give new ideas a visual in the deck when seeing them helps: a diagram, a screenshot, a photo, or a short clip. Put the most useful ones on the page too. See "Visuals".
- **Limit the new ideas to what fits in the presentation.** If the deck runs past 15 minutes or the tasks past 35, move an idea to another lesson instead of shortening its explanation.
- **Let students move at different speeds.** A task never waits for the whole class to reach the same step. If a task needs another student or group, say what to do while waiting.
- **Put an open task last** when the lesson has one, and say what a student who runs short of time can leave out.
- **Leave class routines to the instructor.** Warm-ups, sharing, and discussions happen when they're needed, so the page doesn't have to include them.
- **Count the whole session in `minutes`,** including the presentation.

### Fixed step order

The task pager shows every activity in this order:

| Step | Contents | Required |
|---|---|---|
| **Intro** | Objectives (starting with checkable action verbs), then the embedded deck if present. Add text before the first `##` only to set up Task 1. | Objectives always; deck expected in a Lesson, optional in other kinds |
| **Tasks** | One `##` section per task. | Always |
| **Wrap up** | Lesson, Lab: 2–3 `<CheckYourself>` questions, `### Reflection` questions, and the submission line. Project, Challenge: `### Reflection` and the submission line; a Challenge Set ends with `### What to submit`, and its Debug check stands in for practice questions. Review: `### Reflection` only, since its practice questions sit in each task. Foundation and Enrichment: 2–3 `<CheckYourself>` questions and nothing to submit. | Always; contents by kind |
| **Key terms** | Every `<Term>` used on the page with its glossary definition. | Automatic |

## Challenge Sets & DLC Enrichment

Two optional patterns from the curriculum blueprints. Both use existing kinds and frontmatter.

### Pattern A Challenge Sets (`templates/challenge-set.mdx`)

A Pattern A Challenge Set is a single-page `kind: challenge` TaskPager packet placed as a sub-letter activity beneath the core lesson it follows (for example, `1-7a-challenge-set-1.mdx` → `1.7a`).

- **Fixed packet steps:** **Intro** (skills practiced, how many briefs to pick, and a quick menu table linking to each brief) → **`## Debug check`** → one **`## Challenge: [Name]`** step per brief → optional **`## Enrichment`** → **`## Wrap up`**. Courses with an extra required step add it before `## Wrap up` as an ordinary task with an action heading (`## Draw a two-frame enemy`), which the pager numbers.
- **Debug check:** Put 2–3 short broken cases in `## Debug check`. For each case, state what the program should do and what happens instead, then ask students to classify (syntax, runtime, or logic error), find, fix, and test the fault inside one project named `<prefix>-debug` (for example, `1-7a-debug`). For non-code debug checks (circuits or rule tables), have students answer in a Google Doc instead.
- **Tiered "Pick N" briefs:** Give each brief its own step with a heading that starts with `Challenge:` (`## Challenge: Mail Call`). The pager labels these **Challenge 1 / 3** instead of **Task N**, so students don't read them as a list to finish. The Intro table links to each one (`#challenge-mail-call`). Keep stars out of the heading so the link stays clean, and put the pick-N rule and the three planning questions in the Intro.
- **Difficulty stars:** Show difficulty with text-only stars plus words (`★☆☆ (1 star)`, `★★☆ (2 stars)`, `★★★ (3 stars)`) in the Intro table, under each brief heading, and at the top of standalone `templates/challenge.mdx` pages. Never use color star emojis.
- **1-star scaffolding only:** Give 1-star briefs a collapsed `<details><summary>Where to start</summary>` nudge (or a `## Where to start` step on a standalone 1-star `challenge.mdx`). Leave 2-star and 3-star briefs without starter hints.
- **Multi-project naming and submission:** Every brief gets its own project name using the packet's prefix (`1-7a-mail-call`, `1-7a-display-clock`, `1-7a-mad-lib`), with planning comments at the top. Put the packet's `### Reflection` comments at the bottom of `<prefix>-debug` so every student writes them in the same place, and list the required projects under `### What to submit` in `## Wrap up` without naming a specific LMS dropbox. Nothing in `## Enrichment` is submitted.

### DLC Enrichment

DLC add-ons give fast finishers optional "juice" (visual/audio polish), extra mechanics, or custom art/content without slowing the core pace. No later required activity may depend on a DLC, and no extra submission is required.

- **Inline `## DLC` (`templates/project.mdx`):** For short bonus add-ons attached to a multi-day Project, add a `## DLC` step right before `## Wrap up`. List each add-on as a `###` subsection (typically grouped by Juice, Mechanic, or Art/Content) ending with `**Done when:**` and an observable check.
- **Standalone DLC (`templates/enrichment.mdx`, `kind: enrichment`):** When a build that spans several activities has full-length add-ons (such as Game Design's `1.15a` Explosions and `1.15b` Screen shake), create a separate sub-letter `enrichment` file for each one, under the lesson that teaches what it needs. Students work inside their existing build project instead of creating a new one, and end with `**Done when:**`.

## Writing Tasks

- **Action headings with no numbers:** Write `## Ask for the bill and the tip`. Never write `## Task 1: ...`—the pager numbers tasks, and numbered headings fail the build.
- **Short context before `<Steps>`:** Keep explanations to 2–4 sentences before `<Steps>`. Put one action in each numbered step. Split the task if it needs more setup.
- **Generic editor wording:** In a programming course, say `"your code editor"` and `"run your program"`, and never name an editor-only keyboard shortcut. This is temporary: the class editor (Phosphor, final name not yet decided) will be named once it is stable, so keep these two phrases word for word to allow a find-and-replace later. When the course requires one tool (Thonny for a microcontroller, the Unity Editor, a CAD program), name it and its menus and buttons exactly as they appear.
- **Expected output:** End every coding task that produces output with `Your run should look like this:` followed by a `text` code block.
- **Non-code tasks and reflections:** Answer sorting, tracing, diagram-reading, and reflection questions as comments inside the activity's project so the entire activity stays one project and one submission. In an activity with no program (CAD and CAM work, most of AP Cybersecurity), answer them in a Google Doc instead: `Answer these in a Google Doc, then submit it.`
- **Callouts:** At most one per task (`warning` for things that break, `tip` for shortcuts, `note` for brief context).
- **Verify every step:** Run every program, trace every value, and test every interactive instruction against real behavior before publishing.

## Code Blocks

- **Every block is a whole program:** When tasks build one program, show it cumulative from line 1 in every task block, with `ins`, `del`, `mark`, and `collapse` highlighting changes. Never collapse the lines being added. A task that uses separate short programs (a predict-and-run set, a bug hunt, a one-line demo) shows each one complete; that isn't a fragment.
- **Allowed fragment exception:** Only use a fragment when adding to student-written code that the page cannot reproduce; title it `title="Add to the end of 1-3-tips"`.
- **Replacing or deleting code:** State the line count before and after (`Replace the last line with these four. The program goes from 4 lines to 7.`).
- **Project titles:** Use the project name with no file extension (`title="1-3-tips"`).
- **Output vs. variable snapshots:** Reserve `text` blocks (OUTPUT) strictly for real program output. Use `title="Value Trace"` for variable state snapshots.
- **Line numbers:** On by default for code blocks (`ec.config.mjs`) and off for output and shell commands.
- **Markers & braces:** Start labeled mark ranges on a blank line above the labeled code. In component props, write `mark={{ range: "8-13" }}`. Use Allman braces in brace languages (inline one-liners and empty `{}` stay on one line).

## Unity Activities

Game Design builds one Unity project per game across many lessons, using SkyNest pages alongside in-editor Unity tours. See [game-design-conventions.md](game-design-conventions.md) for the full sharing, tour, folder, and testing rules. The core differences from other courses are:

- **One project per game:** Name it after the game (`space-shooter`, `eagle-force`), with no activity-number prefix, so renumbering lessons never breaks project paths. Games start from either a starter project `.zip` (such as Eagle Force) or a new Universal 2D project plus a starter `.unitypackage` (Space Shooter and later main games). Later lessons and DLCs say `Open your **space-shooter** project.` instead of creating a new one. A bonus game or group project gets its own project.
- **Whole scripts, titled by filename:** Show every script a task changes in full, with `title="PlayerMovement.cs"` and `ins` on the new lines. Don't repeat scripts the task doesn't change. If students use a supplied script without editing it, say what it does and which line they write to use it.
- **Written answers:** Use a Google Doc named after the activity (`1-4-make-things-fall`), since a Unity project has no place for them. A tabletop activity with no computer work uses paper.
- **In-editor tours and visuals:** Pair every new editor workflow (adding a component, editing an Inspector field, dragging a prefab, fitting a collider) with a real Unity Editor screenshot or a short screencast clip (`.webp` or `.mp4`), rather than text steps alone. Match tour section headings to the page's action headings, include a collapsed `Steps without the tour` block inside each task that uses the tour on early guided lessons, and keep visible `<Steps>` for new skills on later lessons.
- **Game kickoffs:** Each taught game starts with a playable browser build (`<PlayableGame>`), a labeled Gameplay Overview Screen, its core loop, and a plain-English list of the mechanics the project will build.
- **Expected result:** End a task that changes the game with a capture, or with a sentence starting `In Play mode,` that says what students should see. Use a `text` block only for messages in the Console.

## Decks (`.slides.mdx`)

- **Lean for live narration:** Slides hold key phrases, comparisons, and code reveals while the instructor talks. Full written explanations belong on the activity page.
- **Guided demos:** When the instructor needs to show something live (a tool, a dice game, the Unity Editor), give the demo its own slide with the few steps or facts students should watch for. Put the instructor's cues in `<Notes>`. Demo a different example from the one students do in the tasks when you can.
- **Last slide:** When a deck leads into tasks, end it with a short list of what students will do in the tasks.
- **Fuller when the deck stands alone:** A deck students review without a teacher, such as a lecture day with no tasks, explains each idea in a plain sentence or two, reveals the answer to every prediction on the next click (a fragment or the next slide), and names what any callback refers to (`In Activity 1.7…`, never `last time`). Split an idea across slides instead of crowding one.
- **Plain headings:** Use a topic (`RAM vs. Storage`), an action (`Using an I²C Display`), or a plain factual claim (`The Screen Stays Blank Until You Call show()`, `RAM Is Erased When the Power Goes Off`). Avoid clever punchlines, riddles, and forced cliffhangers (`The CPU Is Fast, Not Smart`, `We Are Leaving This Broken`).
- **Reveal.js choreography:**
  1. Concept slide (`<Slide morph restart>`): direct heading and one short point.
  2. Demo slide (`<Slide morph>`): identical heading with code replacing the text.
  3. Output reveal: wrap output or `Value Trace` in `<Fragment>` so students predict first.
- **Incremental reveals:** Never display code and its output simultaneously. Build multi-line snippets across consecutive slides instead of dumping finished code at once.
- **No duplicate frames:** Omit Objectives and Key Terms slides; the activity page displays both.

## Visuals

- **Each visual does a job.** It shows a process, a layout, a comparison, a before and after, or what students should see on their screen. Skip decorative pictures and stock art.
- **Pick the right kind:** a real screenshot for software, a real photo for hardware, a diagram for a process or an idea, and a short clip for motion (bouncing, scrolling, screen shake).
- **Slides:** Let the picture do the explaining and keep the words to a line or two. A deck where several slides in a row are only text usually needs a diagram. Reveal a diagram in steps when students should predict the next part.
- **Tasks:** Show a visual when a step is hard to picture from words alone, such as where a button is or who moves to which table.
- **Reuse a diagram in the deck and on the page,** so students see the same picture when they look back.

## Glossary & Key Terms

`KeyTerms.astro` builds the final Key terms step automatically from every `<Term id="…">` used on the page.

- Write each `glossary.yaml` definition as one plain sentence ending in a period. A second short sentence may add one fact, such as the matching code word (`A whole number with no decimal point. Python's type is int.`). Two short sentences beat one long one.
- Keep `term` lowercase unless it is a proper noun or a case-sensitive code identifier (`print`, `input`).
- Use the optional `group:` field in `glossary.yaml` (for example, `group: Design terms` and `group: Unity terms`) when a course separates conceptual terms from tool-specific terms. Groups appear in the order they first appear in `glossary.yaml`; courses without `group:` render one flat list.

## Project Names, Filenames & Images

- **Activity filenames:** `<unit>-<num>-<slug>.mdx` for core activities (`1-3-input-and-f-strings.mdx`) and `<unit>-<num>[a-z]-<slug>.mdx` for optional activities placed directly after the lesson they support (`1-3a-loops-practice.mdx` → `1.3a`). A bonus game sits after its quarter's group project (`1-17a-brick-breaker.mdx`), and its page says when students can start it. In a unit that is entirely optional, activities have no lesson to follow, so they take plain numbers (`3-1-marble-run.mdx`). Invalid filenames fail the build.
- **Project names:** Match the activity number prefix plus one or two short words, with no file extension, formatted in **bold** on the page:

| Activity | Project |
|---|---|
| Core activity 1.3 | `1-3-tips` |
| Two programs in 1.3 | `1-3-tips`, `1-3-receipt` |
| Foundation after 1.3 (`1.3a`) | `1-3a-loops-practice` |
| Challenge after 1.4 (`1.4a`) | `1-4a-bmi-calculator` |
| Challenge Set after 1.7 (`1.7a`) | `1-7a-debug`, `1-7a-mail-call`, `1-7a-display-clock` |
| Enrichment after 1.4 (`1.4b`) | `1-4b-turtle-art` |
| Unity game | `space-shooter` or `eagle-force` (plain game name, no activity prefix) |

- **Captures not taken yet:** In a `draft: true` activity, write a shot note where the image will go, in square brackets, starting with `STILL` or `CLIP`: `[STILL — the Inspector with Speed set to 5 · from tag space-shooter/02-ship-movement]`. Say what the capture shows and which project state it comes from. The build fails on a shot note in any activity that isn't a draft.
- **Images:** Store unit images in `unit-<n>/img/` named `<unit>-<num>-<what>.<ext>` (`.jpg` photos, `.png` screenshots, `.svg` diagrams). Put course-wide images in `src/content/<course>/img/` and site-wide images in `src/assets/`. Link unit images with relative paths (`![A labeled motherboard](./img/1-1-motherboard.jpg)`).
- **Accessible names (enforced by build):** Every `<img>` requires descriptive `alt` text. Every inline SVG diagram uses theme CSS variables (`var(--sn-accent)`, `var(--sn-surface)`, `var(--sn-heading)`, `var(--sn-muted)`, `var(--sn-font-mono)`), sets `width="100%"` and `height: auto`, includes a `<title>`, and is imported with `role="img" aria-label="…"`:

```mdx
import FourJobs from "./img/1-1-four-jobs.svg";

<FourJobs role="img" aria-label="Input flows into processing…" />
```

## Interactive Components & Playable Embeds

- **Focused interactive components:** Build small, single-purpose `.astro` components in `src/components/content/` (like `<BitToggler />`) when hands-on interaction teaches an idea better than reading. Use real keyboard-accessible `<button>` elements, follow all site themes (`Midnight`, `Nebula`, `Projector`), and work cleanly at phone width.
- **Playable web builds:** Use `<PlayableGame slug="…" title="…" />` for lazy-loaded Unity or Godot WebGL embeds. Exported builds live in `public/games/<slug>/index.html` (gitignored; copied in before deploy) and only load when a student clicks Launch.
