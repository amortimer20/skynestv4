# Authoring Conventions for the Old Site (Game Design)

For writing the Game Design course on the old site (`skynest-nexus`) during 2026–27, so that it moves to v4 over summer 2027 with as little rework as possible. It adapts v4's [conventions.md](conventions.md) to what the old site can do. Where the two disagree, this file wins on the old site and conventions.md wins on v4.

Written 2026-11-25. A v4 session never changes the old repository, so this file lives here; copy it into `skynest-nexus/docs/` to use it there.

The main differences from v4: every activity is one long page instead of steps, the deck is a `<Presentation>` with raw `<section>` slides, code lives in frontmatter constants, and nothing is automatic (no Key terms step, no build checks). Everything else, the order, the voice, how tasks and code are written, carries over unchanged.

## Who you're writing for

**High school students, often 14 or 15, with no programming, game-engine or hardware experience.** Read every sentence as one of them would. If a ninth grader would have to ask what a word means, explain it in a few words where it first appears, or swap it for something they know.

Game design has its own jargon to watch: *node*, *scene*, *sprite*, *signal*, *collision shape*, *delta*, *physics body*, *export*. Each gets a one-sentence explanation the first time it's used, in words from games they already play ("a sprite is a 2D picture the game can move around, like Mario"). Examples come from their world: games, phones, school.

## Every page has the same sections, in the same order

The old site shows the whole activity as one page, so the sections are `<section>` blocks separated by `<Divider>`s. Keep this order on every page; it's the same order v4's step view uses, so migration is mostly a copy.

| Section | Contents | v4 equivalent |
|---|---|---|
| **Header** | Back link, `<h1>Activity 1.3: Title</h1>`, a line naming the kind (see below), then an **Objectives** list | Intro: objectives |
| **Launch** | The `<Presentation>` deck, if there is one | Intro: deck |
| **Build** | The tasks, one `<h3>` each | One step per task |
| **Wrap up** | An optional practice quiz, then reflection questions, then what to submit | Wrap up |
| **Key terms** | Every term the page explained, with its definition | Key terms (automatic on v4) |

**Changes from the old template**, on purpose:

- **Objectives go on the page, under the title**, not on a slide at the end of the deck.
- **No separate Checkpoint section.** Each task ends with its own expected result (see Tasks).
- **Key terms are a page section at the end**, not slides. On v4 they become glossary entries.
- **No "Activity Complete" flashing banner**, no decoration. The Submit line is plain text inside Wrap up.

## Activity kinds

Use v4's seven kinds so the course index and migration line up. Name the kind on the page under the `<h1>`, and on the course index.

| Kind | What it is | Required? |
|---|---|---|
| **Lesson** | New ideas, taught in small pieces inside guided tasks. The default. | Core |
| **Lab** | Apply what was taught with less hand-holding. | Core |
| **Project** | A multi-day build. Each task is a milestone ending in "Done when:". | Core |
| **Review** | Unit review and test prep. Teaches nothing new. | Core |
| **Foundation** | Extra practice on a required idea. Later work may use the idea, never depend on having done this. | Optional |
| **Challenge** | A brief to turn into a game feature, including debugging. | Optional, or assigned as "any 2 of these 3" |
| **Enrichment** | Goes beyond the required path. No later required work may assume it. | Optional |

## Tasks

**Headings say what the student does**: `<h3>Task 1: Add the player</h3>`. On the old site, keep the "Task N:" prefix, because a long page has no step counter; migration deletes it. Everything after the colon is an action, never a label ("Add the player", not "The Player Node").

**Explain in small pieces, right where it's needed.** Two to four sentences at the top of a task, about the one idea that task uses, then the steps. More than that, and the task should be split in two. Students skip long blocks of reading; they read a few sentences that sit right above what they're about to do.

**Steps** are a numbered list (`<ol>`), one action each.

**Two kinds of task, mixed as the activity needs:**

- **Editor steps** (add a node, set a property, import an asset): a numbered list, then a still image of what the screen should look like.
- **Scripting steps** (writing or changing GDScript): the explanation, then the code (see Code).

Name Godot, its panels and its buttons freely: the engine is the subject of the course, not an interchangeable editor. Name the panel every time ("in the **Inspector**, set **Speed** to 200"), since students won't know where things are.

**Every task ends with its expected result:** "Run the scene. You should see…" followed by a still (or a clip when the result is motion). If the task prints debug output, add a terminal block too.

**Callouts:** at most one per task.

**Check every instruction against what really happens.** Do each step in Godot and confirm it produces what the page says, with the same version students will use.

**Tasks without a build** (sorting, tracing, reading a diagram) are answered where the reflection is answered, so the activity is still one submission.

## Code

Code snippets stay in the `//#region CodeSnippets` frontmatter block as template-literal constants and are passed to `<Code code={Task1}>`, never written inline. Otherwise, write code exactly as on v4:

- **Code is cumulative.** Each task's block is the whole script from line 1, every time, never a fragment. A block that starts mid-script leaves students unsure whether to add it or start over.
- **Mark what changed:** `ins={{ range: "5-8" }}` for added lines, `del` for removed lines, `mark` for a line the explanation is about. (In a component prop, always `{{ range: "…" }}`; a bare `mark={8-13}` is arithmetic and marks nothing.)
- **A task that replaces code says so**, with the line counts before and after: "The script goes from 12 lines to 15."
- **Fold the earlier tasks** once a block gets long: `collapse={[...]}` hides unchanged lines, never the ones being added.
- **Titles name the script**, because a Godot project has many: `title="player.gd"`. A block for a second script is titled with that script.
- **The only fragment allowed** adds to code the student wrote themselves, and its title says so: `title="Add to the end of player.gd"`.
- **Line numbers on** (`showLineNumbers`) for every block students follow, so tasks can say "line 4". Output blocks have none.
- **Output vs. values:** a terminal frame is only for what the game actually prints. To show what variables hold, title the block **Value Trace**.
- **Allman braces** in any brace language. GDScript has no braces, so this only applies if another language appears.

## Wrap up

1. **A practice quiz** (optional): `PracticeQuiz.svelte`, two or three questions on ideas this activity taught. Answers ship to the browser, so never grade with it.
2. **Reflection questions**, numbered.
3. **What to submit**, in a plain sentence.

## Key terms

A last section listing every term the page explained:

```html
<section id="key-terms">
  <h2>Key Terms</h2>
  <dl>
    <dt>sprite</dt>
    <dd>A 2D picture the game can move around.</dd>
  </dl>
</section>
```

- **One plain sentence** per term, ending in a period, in words students already know.
- **Lowercase** unless it's a proper noun. A code word stays exactly as written in code (`_process`, `move_and_slide`).
- These become the course's `glossary.yaml` on v4, and each first use on the page becomes a `<Term>`.

## Decks

**Decks are lean.** You narrate them in class, and the page holds the full explanation, so slides carry beats and reveals, not paragraphs.

**Choreography** carries most of a deck, the same as on v4 with the old site's attributes:

1. **Concept slide:** `<section data-auto-animate data-auto-animate-restart>`, a heading that names the idea, and a sentence.
2. **Demo slide:** `<section data-auto-animate>` with **the same heading, word for word**, and the sentence replaced by code or a still.
3. **The result arrives on a click:** the output, Value Trace or result image has `class="fragment"`.

- **Never show code and its result at the same time.** The gap is where students predict.
- **Build a snippet up across slides**: same heading, one more line or one more mark each time.
- **`data-auto-animate-restart`** on the first slide of each new idea, so unrelated slides don't morph.
- **No Objectives, Key Concepts or Key Terms slides.** The page shows objectives and terms.

**Voice:**

- **Headings make a claim or give an instruction.** "Every Frame Is a Fresh Drawing", not "The Game Loop".
- **Open on what the previous activity couldn't do**: "Your player can move, but nothing can stop them."
- **Every claim carries its consequence**: not "delta is the time since the last frame" but "multiply by delta, or your game runs twice as fast on a faster computer."
- **Name the failure concretely**: "the player falls through the floor", not "collisions may not work".
- **Close on what's still unsolved**, so the next activity has a reason to exist.

## Images and media

The old template's media rules stay; they're good:

- **A still by default**: it survives Godot version changes and printing. **A clip only when motion is the point** (a drag, an easing curve, a value tuned while the game responds), and every clip gets a text description under it.
- **Placeholders carry their own shot spec** until the media exists: `[STILL — the Inspector with Speed set to 200 · from tag u1-a3]`.
- **Every image has alt text** that says what it shows, as a student would need it described.
- **Names:** activity number, then what it shows: `1-3-inspector-speed.png`, never `screenshot1.png`. Keep them in one folder per unit (`src/assets/courses/game-design/unit-1/`), so each unit's images move to v4's `unit-1/img/` as a group.
- **Formats:** `.png` for screenshots, `.jpg` for photos, `.svg` for diagrams, short `.webm` or `.mp4` for clips.

**Playable examples:** the old site's `PlayableGame.astro` embeds a web export of a Godot project. Use it where trying the finished feature teaches more than a description ("play this, then build it").

## Project names

**Activity number, then a short name**: `1-3-platformer`. It's a project name, not a file name. If the course builds one game across several activities, name it once per unit (`unit-1-platformer`) and say so on every page that continues it.

## Writing style

- Talk to the student: "you", short sentences, plain words.
- American spelling: `color`, `center`, `behavior`.
- No banners, flashing text or other decoration.

## Moving to v4 next summer

| Old site | v4 |
|---|---|
| `<h1>Activity 1.3: Title</h1>` and the kind line | `title:` and `kind:` in frontmatter |
| Objectives list | `objectives:` in frontmatter |
| `<Presentation>` with `<section>` slides | `1-3-name.slides.mdx` with `<Slide>`, `<Slide morph>`, `<Slide morph restart>` |
| `data-auto-animate` / `data-auto-animate-restart` | `morph` / `morph restart` |
| `class="fragment"` | `<Fragment>` |
| `<h3>Task 1: Add the player</h3>` | `## Add the player` (drop the number) |
| Frontmatter code constants and `<Code code={Task1}>` | Code fences (```` ```gdscript title="player.gd" ins={5-8} ````) |
| `ins={{ range: "5-8" }}` in a prop | `ins={5-8}` in the fence |
| `PracticeQuiz.svelte` questions | `<CheckYourself>` |
| Key Terms `<dl>` | `glossary.yaml` entries, and `<Term>` on first use |
| Unit image folder | `src/content/game-design/unit-1/img/` |
| Diagrams | Redrawn as theme-following SVGs (conventions.md, "Images") |
| `PlayableGame.astro` | Not built on v4 yet; raise it when migrating |

Writing to this file during the year keeps that table mechanical: if a page follows these conventions, migrating it is moving pieces, not rewriting.
