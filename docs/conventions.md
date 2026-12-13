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

- **Clean Lab Manual** for explanations: 2–3 plain, matter-of-fact sentences stating what something does and why it matters for the task ahead.
- **Task-First Minimalist** for procedures, comparisons, and slides: short bullet lists, tables, and `<Steps>` with one action per step.
- **Matter-of-fact feedback** in callouts and `<CheckYourself>`: state what happens and why directly. Skip cheerleading ("Great job!") and scolding.
- **Direct, active prose:** prefer active voice and literal verbs (`Python stores`, `Python stops with an error`) over passive voice or personified code (`Python remembers`, `the compiler complains`).
- **Mechanics:** American spelling (`color`, `gray`, `center`, `behavior`), Allman braces in brace languages, and no flashing banners or decorative filler.

## Anti-Slop Ban List (Explicitly Forbidden Patterns)

Do not use these patterns in activities, callouts, or slide decks:

- **No stacked "X, not Y" antitheses** (`Fast, not smart`, `a brief, not a walkthrough`).
- **No aphoristic or TED-Talk closing punchlines** (`Where you were wrong is where the learning is`, `That's output, but only one kind`).
- **No forced dramatic arcs or cliffhangers** at the start or end of every deck.
- **No rhetorical filler questions** (`So what happens when...?`, `Ever wondered why...?`).
- **No colon-heavy compound sentences** when two short sentences or a bullet list are clearer.
- **No uniform 3-sentence paragraph templates** repeated across every section.
- **No trailing `-ing` participle padding** that adds no new fact (`…, ensuring your code stays clean`, `…, highlighting the difference`).
- **No AI buzzwords or inflated verbs:** cut `delve`, `crucial`, `pivotal`, `enhance`, `foster`, `showcase`, `underscore`, `landscape`; write `use` instead of `utilize`/`leverage`, `is`/`has` instead of `serves as`/`boasts`/`features`, `to` instead of `in order to`, and delete `"It is important to note that"`.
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
> Runs billions of simple instructions per second, in order.
>
> *(Fragment)* It follows every instruction literally—even if the instruction has a mistake.

### 2. Task intro

**Before:**
> For each program below, write down what you think it prints before you run it. Then run it and compare. Where you were wrong is where the learning is.

**After:**
> Predict what each program prints **before** you run it, then run it and compare the output to your prediction. Note any differences.

### 3. Concept explanation

**Before:**
> Memory comes in two kinds. RAM holds what the computer is working on right now, and it's erased when the power goes off. Storage keeps files even with the power off. It's what fills up when your phone says its storage is full, and it's why your saved games are still there tomorrow.

**After:**
> Computers keep data in two places: **RAM** (active workspace while the computer is on; clears when power is lost) and **storage** (long-term files like apps, photos, and saved games; stays after shutdown). When you click Save, the computer copies your work from RAM into storage.

## Activity Kinds & Structure

Seven activity kinds split into four core kinds and three optional kinds. Start every new activity from its starter file in [`templates/`](../templates/README.md).

| Kind | Role | Path |
|---|---|---|
| **Lesson** | Introduces new ideas in guided tasks. Default kind. A lecture day is a Lesson with only a deck. | Core |
| **Lab** | Applies taught ideas with less scaffolding: build, wire, test. | Core |
| **Project** | Multi-day build split into one-period milestones, each ending with **Done when:** and an observable result. | Core |
| **Review** | Unit review and test prep. Teaches nothing new. | Core |
| **Foundation** | Extra practice on one required idea in smaller steps. Teaches nothing new; later required work never depends on completing it. | Optional |
| **Challenge** | Open-ended requirements specification (`Brief` → `Before you code` → `Sample output` → `Test cases` → `Wrap up`). Debugging challenges state the symptom and ask students to classify, find, fix, and test the fault. | Optional (or assigned as "any 2 of 3") |
| **Enrichment** | Explores an idea beyond the required path, compares it with what students already know, runs a short experiment, and requires no submission. No later required activity may assume it. | Optional |

### Fixed step order

The task pager shows every activity in this order:

| Step | Contents | Required |
|---|---|---|
| **Intro** | Objectives (starting with checkable action verbs), then the embedded deck if present. Add text before the first `##` only to set up Task 1. | Objectives always; deck optional |
| **Tasks** | One `##` section per task. | Always |
| **Wrap up** | `<CheckYourself>` practice questions (2–3), `### Reflection` questions, and submission instruction. | Always |
| **Key terms** | Every `<Term>` used on the page with its glossary definition. | Automatic |

## Writing Tasks

- **Action headings with no numbers:** Write `## Ask for the bill and the tip`. Never write `## Task 1: ...`—the pager numbers tasks, and numbered headings fail the build.
- **Short context before `<Steps>`:** Keep explanations to 2–4 sentences before `<Steps>`. Put one action in each numbered step. Split the task if it needs more setup.
- **Generic editor wording:** Say `"your code editor"` and `"run your program"`. Never name a specific editor or editor-only keyboard shortcut.
- **Expected output:** End every coding task that produces output with `Your run should look like this:` followed by a `text` code block.
- **Non-code tasks and reflections:** Answer sorting, tracing, diagram-reading, and reflection questions as comments inside the activity's project so the entire activity stays one project and one submission.
- **Callouts:** At most one per task (`warning` for things that break, `tip` for shortcuts, `note` for brief context).
- **Verify every step:** Run every program, trace every value, and test every interactive instruction against real behavior before publishing.

## Code Blocks

- **Cumulative from line 1:** Show the complete program in every task block with `ins`, `del`, `mark`, and `collapse` highlighting changes. Never collapse the lines being added.
- **Allowed fragment exception:** Only use a fragment when adding to student-written code that the page cannot reproduce; title it `title="Add to the end of 1-3-tips"`.
- **Replacing or deleting code:** State the line count before and after (`Replace the last line with these four. The program goes from 4 lines to 7.`).
- **Project titles:** Use the project name with no file extension (`title="1-3-tips"`).
- **Output vs. variable snapshots:** Reserve `text` blocks (OUTPUT) strictly for real program output. Use `title="Value Trace"` for variable state snapshots.
- **Line numbers:** On by default for code blocks (`ec.config.mjs`) and off for output and shell commands.
- **Markers & braces:** Start labeled mark ranges on a blank line above the labeled code. In component props, write `mark={{ range: "8-13" }}`. Use Allman braces in brace languages (inline one-liners and empty `{}` stay on one line).

## Decks (`.slides.mdx`)

- **Lean for live narration:** Slides hold key phrases, comparisons, and code reveals while the instructor talks. Full written explanations belong on the activity page.
- **Direct headings:** Use clear topic or action headings (`RAM vs. Storage`, `Using an I²C Display`). Avoid clever punchlines or forced cliffhangers.
- **Reveal.js choreography:**
  1. Concept slide (`<Slide morph restart>`): direct heading and one short point.
  2. Demo slide (`<Slide morph>`): identical heading with code replacing the text.
  3. Output reveal: wrap output or `Value Trace` in `<Fragment>` so students predict first.
- **Incremental reveals:** Never display code and its output simultaneously. Build multi-line snippets across consecutive slides instead of dumping finished code at once.
- **No duplicate frames:** Omit Objectives and Key Terms slides; the activity page displays both.

## Glossary & Key Terms

`KeyTerms.astro` builds the final Key terms step automatically from every `<Term id="…">` used on the page.

- Write each `glossary.yaml` definition as one plain sentence ending in a period.
- Keep `term` lowercase unless it is a proper noun or a case-sensitive code identifier (`print`, `input`).
- Use the optional `group:` field in `glossary.yaml` (for example, `group: Design terms` and `group: Unity terms`) when a course separates conceptual terms from tool-specific terms. Groups appear in the order they first appear in `glossary.yaml`; courses without `group:` render one flat list.

## Project Names, Filenames & Images

- **Activity filenames:** `<unit>-<num>-<slug>.mdx` for core activities (`1-3-input-and-f-strings.mdx`) and `<unit>-<num>[a-z]-<slug>.mdx` for optional activities placed directly after the lesson they support (`1-3a-loops-practice.mdx` → `1.3a`). Invalid filenames fail the build.
- **Project names:** Match the activity number prefix plus one or two short words, with no file extension, formatted in **bold** on the page:

| Activity | Project |
|---|---|
| Core activity 1.3 | `1-3-tips` |
| Two programs in 1.3 | `1-3-tips`, `1-3-receipt` |
| Foundation after 1.3 (`1.3a`) | `1-3a-loops-practice` |
| Challenge after 1.4 (`1.4a`) | `1-4a-bmi-calculator` |
| Enrichment after 1.4 (`1.4b`) | `1-4b-turtle-art` |

- **Images:** Store unit images in `unit-<n>/img/` named `<unit>-<num>-<what>.<ext>` (`.jpg` photos, `.png` screenshots, `.svg` diagrams). Put course-wide images in `src/content/<course>/img/` and site-wide images in `src/assets/`. Link unit images with relative paths (`![A labeled motherboard](./img/1-1-motherboard.jpg)`).
- **Accessible names (enforced by build):** Every `<img>` requires descriptive `alt` text. Every inline SVG diagram uses theme CSS variables (`var(--sn-accent)`, `var(--sn-surface)`, `var(--sn-heading)`, `var(--sn-muted)`, `var(--sn-font-mono)`), sets `width="100%"` and `height: auto`, includes a `<title>`, and is imported with `role="img" aria-label="…"`:

```mdx
import FourJobs from "./img/1-1-four-jobs.svg";

<FourJobs role="img" aria-label="Input flows into processing…" />
```

## Interactive Components & Playable Embeds

- **Focused interactive components:** Build small, single-purpose `.astro` components in `src/components/content/` (like `<BitToggler />`) when hands-on interaction teaches an idea better than reading. Use real keyboard-accessible `<button>` elements, follow all site themes (`Midnight`, `Nebula`, `Projector`), and work cleanly at phone width.
- **Playable web builds:** Use `<PlayableGame slug="…" title="…" />` for lazy-loaded Unity or Godot WebGL embeds. Exported builds live in `public/games/<slug>/index.html` (gitignored; copied in before deploy) and only load when a student clicks Launch.
