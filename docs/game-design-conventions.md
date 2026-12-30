# Game Design Conventions

Course-specific rules for **Game Design** (`src/content/game-design/` and `unity-game-projects`).

All text, voice, formatting, code-block, deck, and accessibility rules from [conventions.md](conventions.md) and [authoring.md](authoring.md) still apply here—except where [Unity Activities](conventions.md#unity-activities) says otherwise (project naming, script titles, written answers, and Play mode results). This document adds the rules unique to Unity projects, asset sharing, and in-editor tours.

## 1. Sharing Projects and Assets

Students keep **one Unity project per game** across all of that game's lessons and DLCs. Name projects after the game (`eagle-force`, `space-shooter`) with no activity-number prefix so renumbering lessons never breaks project paths.

| Format | When to use | Student action |
|---|---|---|
| **Starter project `.zip`** | Eagle Force (`1.2`), bonus games, and group project starters where project setup would distract from the goal | Extract to a local folder, add in Unity Hub, and open |
| **Starter `.unitypackage`** | Space Shooter (`1.3`) and later main games where students learn project creation | Create a new Universal 2D project, then import the package |
| **Lesson update `.unitypackage`** | New tours, supplied scripts, or new assets added mid-game | Import into the existing project with everything checked |
| **Asset pack `.zip`** | Loose sprites, sound effects, or music (with a credits/license file) | Extract and drag chosen files into Unity |
| **Catch-up project `.zip`** | Major checkpoints for absences or broken projects | Extract into a **separate** folder and continue from the named checkpoint |

### Packaging and download rules

- **Pin the Unity version.** All projects and releases target the tested lab release, currently **Unity 6.7 LTS (`6000.7.1f1`)**. Locally exported `.unitypackage` files are unsigned, so Unity 6.7 shows a "no signature" notice and labels the button **Import Anyway**—use that exact button label in lesson steps and tell students it's expected.
- **Top-level zip layout and filenames.** Put `Assets/`, `Packages/`, and `ProjectSettings/` at the top level of every project `.zip` so Windows **Extract All** creates one folder named after the zip, not a nested `space-shooter/space-shooter/`. Publish starter zips under the plain game name (`eagle-force.zip`, `space-shooter.zip`), and give catch-up zips distinct checkpoint names (`space-shooter-02-ship-movement.zip`).
- **Project settings in starter packages.** A `.unitypackage` only carries files inside `Assets/`, not `ProjectSettings/`. When a starter package needs custom tags (`Enemy`, `Obstacle`, `Bullet`), layers, scene lists, or package changes (such as removing `com.unity.2d.physics`), include a small, transparent setup script under `Assets/Skynest/` and test it on a blank Universal 2D project. Let students do setup by hand when that setup is a learning objective.
- **Updates never overwrite student work.** Lesson update packages may replace files under `Assets/Skynest/` and add net-new files elsewhere. The exporter must reject any update package that overwrites a student-editable file or ships a script students are meant to write.
- **No teacher tools or finished games in student downloads.** Exclude `complete/` reference projects, automated test scripts, and teacher-only menu tools (such as scene/prefab rebuilders). Because `git archive` exports a project subtree, put a `.gitattributes` file **inside each exported project folder** with `export-ignore` on teacher tools, their `.meta` files, and `.gitattributes` itself, committed before tagging. Move any shared constants (such as `EagleForceSetup.ScenePath`) out of excluded files first so student projects still compile.
- **Build from tags, never working copies.** Export student artifacts from committed milestone tags (`<game>/<NN>-<milestone>`, with `-r2` suffixes for fixes). Keep generated downloads out of Git in `public/downloads/game-design/` (gitignored), and verify every referenced file exists before deploying.
- **Download UI on SkyNest.** Place downloads in the task that needs them using a reusable download block showing the filename, size, Unity version, and a one-line instruction. Put catch-up downloads behind a clearly labeled disclosure (for example, *Need to catch up? — Through Ship Movement*). Catch-up zips may include finished scripts already taught up to the named checkpoint, never `complete/` levels or graded answer keys.

### Local storage and backups

Students use the same lab PC each class, with no network drive assumed.

- **Work locally.** Keep Unity projects in a local folder on the lab PC (not inside Downloads or an unextracted `.zip`).
- **End-of-class backup routine.** At the end of class, save the scene and choose **Skynest > Back Up Project**, which writes a dated zip of `Assets/`, `Packages/`, and `ProjectSettings/` (including `.meta` files; never `Library/`, `Temp/`, `Logs/`, or `obj/`) and keeps the last three. Practice restoring a backup on Group Project 1 Day 1.
- **Group project backups.** Keep each team's main project in a local folder teammates can access on that PC, and save an off-PC copy at major milestones so a single PC failure cannot lose the project.

## 2. In-Editor Tours

In-editor tours are a core teaching surface alongside the slide deck and SkyNest activity page.

| Surface | Job |
|---|---|
| **Slides** | Introduce new ideas, run live demos, and prompt predictions |
| **SkyNest page** | Hold objectives, downloads, plain-English explanations, full scripts, fallback or new-skill `<Steps>`, expected results, reflection, and submission |
| **Unity Tour** | Guide hands-on clicks inside the editor, highlight controls with **Show me**, and check observable progress |

### Authoring and UX rules

- **One shared panel.** Every game uses one reusable, editor-only panel opened from **Skynest > Open Tour** with a lesson list, Back, Next, Skip, and Restart.
- **Stable internal IDs.** Name each tour lesson file and internal ID by topic (`MakeTheShipDrift`), not curriculum number, and save progress by lesson ID and step ID rather than step index.
- **Sync with the SkyNest page by heading.** Group tour steps under the same action headings as the SkyNest page. Never write "steps 5–8" on the page, so adding or removing a tour step never breaks the page.
- **Keep guided steps bite-sized and text-only.** On Guided lessons, write one action per step, about 50 words max, and 8–14 steps per lesson. Keep the in-editor tour panel text-only (the live Unity Editor and **Show me** highlights are the visuals); screenshots and diagrams belong on the SkyNest lesson pages and slides.
- **Written steps on SkyNest:**
  - **Guided lessons (`1.2–1.5`, `2.1`, `2.9`):** Inside **each task** that uses the tour, include a collapsed `<details><summary>Steps without the tour</summary>` block containing numbered `<Steps>` (with blank lines around the Markdown inside). Keep explanations, screenshots, and expected results visible outside the disclosure.
  - **Goals and Checklist lessons:** Keep visible `<Steps>` on the SkyNest page for new skills so absent students—or any student whose tour won't open—still have complete written instructions.

### Fading scaffolding

| Level | Where | What the tour gives |
|---|---|---|
| **Guided** | `1.2–1.5`, `2.1`, `2.9` | Every click, **Show me** highlights, and live checks |
| **Goals** | Most other lessons (`1.6–1.15`, etc.) | Full steps for new skills; one-line goals for familiar ones; **Show me** hidden so students navigate Unity on their own |
| **Checklist** | Level-building and playtest labs (`1.16–1.17`, etc.) | Requirements only; **Show me** hidden |
| **None** | Group projects | Backup menu only |

### Checks and guardrails

- **Check observable state.** Verify real project state (correct scene open, component attached, value changed, Play mode tested, scene saved) and accept equivalent valid solutions.
- **Never grade or trap students.** Tours do not grade, collect student data, perform steps automatically, or reveal challenge answers. Always keep **Skip** and **Back** available. Use self-checks for design feel, aesthetics, and understanding.
- **Keep checks read-only.** Any helper action that changes a student's project must be explicit, explained, and undoable where practical.
- **Survive student compile errors.** Put the tour panel in an **Editor-only** assembly definition (`.asmdef`, inside `Assets/Skynest/Editor/` or `Assets/Skynest/Tour/`, never at the root of `Assets/Skynest/`) with no dependencies on student code. Inspect student components by type name or `SerializedObject` so a student's broken C# script does not unload the tour, and point students to the first red Console message when compilation fails.
- **Shared-PC layout hygiene.** Store tour progress locally per project outside `Assets/`. Auto-open only for introductory lessons, then respect dismissal. Never auto-open during batch exports or after script recompilation. Remove the panel before Unity saves its shutdown layout (handling canceled quits and unrelated projects cleanly), and keep a floating-window fallback if docking fails.

## 3. Unity Project Structure and Code

Target ownership boundary inside `Assets/`:

```text
Assets/
  Skynest/      course-owned: Tour, Editor tools, and supplied scripts
  Scripts/      student-authored or student-completed C# scripts
  Levels/       student-editable game scenes
  Playground/   practice scenes outside the finished game
  Prefabs/      game prefabs students make or customize
  Toy Box/      ready-to-drag teaching prefabs
  Sprites/      game artwork
  Audio/        sound effects and music
  Settings/     Universal 2D render settings
```

- **One student rule:** *"Don't edit anything inside `Assets/Skynest/`. Course updates replace it."* Everything outside `Assets/Skynest/` is student-owned once imported.
- **Preserve GUIDs.** Commit every asset and folder `.meta` file. When moving existing course files into `Assets/Skynest/`, move each `.meta` file alongside its asset so scene and prefab references stay intact.
- **Naming.** Use **PascalCase** for C# classes, methods, script filenames, and new prefabs (`PlayerMovement.cs`, `BouncePad`, `WildcatDrone`), and **camelCase** for fields and local variables. Match every `MonoBehaviour` filename to its class name. On SkyNest pages, refer to Inspector fields using the label Unity displays (for example, **Shot Delay**). Existing Space Shooter prefabs with spaces (`Big Obstacle`, `Small Obstacle`, `Finish Line`) stay as-is unless renamed together with `AgentScripts/Check.cs`; sprites keep their own filenames.
- **C# conventions.** Use Allman braces, one class per file, public fields for Inspector tuning, and only C# syntax already taught up to that lesson. Start every supplied script with a short `// Supplied.` comment stating what it does and which line students write to use it.
- **Tags and layers.** Reuse `Player`, `Enemy`, `Obstacle`, `Bullet`, and `Finish`. Add a physics layer only when collision rules require it, and document every custom tag and layer in `unity-game-projects/README.md`.
- **Toy Box prefabs.** Ship ready-to-drag prefabs with working references, sensible defaults, and predictable placement.

## 4. Lesson Authoring, Visuals, and Testing

Game Design lessons follow the 55-minute rhythm in [conventions.md](conventions.md#how-a-lesson-runs) (10–15 minutes presentation, 30–35 minutes tasks, about 5 minutes wrap-up).

- **Budget setup time honestly.** Count first project creation, package import, and compilation inside the 30–35 minute task budget. In `1.3`, trim the early move/turn/resize warmup slightly to make room for creating the Universal 2D project and importing the Space Shooter package.
- **Mark a safe stopping point.** Put the open-ended build or tuning task last, and mark a clear save point before it so students who run short of time still finish cleanly.
- **Written answers.** Use a Google Doc named after the activity (`1-4-make-things-fall`) for reflections and written answers, since a Unity project has no place for them. Tabletop lessons with no computer work use paper.
- **Game kickoffs.** Each taught game opens with a playable browser build (`<PlayableGame>`), a labeled Gameplay Overview Screen, its core loop, and a plain-English list of mechanics.
- **Whole scripts and expected results.** Follow [conventions.md](conventions.md#unity-activities): show every modified script in full with `title="Filename.cs"` and `ins` on new lines, and end every task that changes the game with a capture or a sentence starting `In Play mode,` describing what students should see. Reserve `text` code blocks for Console messages.
- **Visuals and captures.** Capture in the pinned Unity version using the default layout at a fixed window size, cropped to the action. Hide the tour panel unless the tour itself is the subject. Use screenshots (`.png`) for locations and Inspector values, and short clips (`.webp` or `.mp4`, 10 seconds or less) for motion or dragging.
- **Group projects.** Each team keeps one main project on one PC, rotates who drives, assigns clear file ownership (avoiding simultaneous edits to the same scene or prefab), and backs up at the end of every session.

### Required release verification

Before publishing a lesson or release, test the **actual downloaded artifact** (not the repo working copy) in Unity `6000.7.1f1`:

- [ ] Fresh extraction or import into a blank Universal 2D project succeeds with zero Console errors, missing scripts, or broken references.
- [ ] Lesson update packages import cleanly into a deliberately customized student project without overwriting student scripts, scenes, or prefabs.
- [ ] Every tour step completes normally, and edge cases work (Skip, Back, Undo, deleting a key object, accidental Prefab mode, broken student script—including reopening Unity with an existing compile error).
- [ ] Quitting, canceling quit with unsaved changes, reopening, recompiling, and opening an unrelated project leave the layout clean.
- [ ] The backup zip restores cleanly.
- [ ] No `complete/` files or teacher-only rebuild tools exist in the exported archive.
- [ ] Screenshots, clips, filenames, sizes, and catch-up labels on SkyNest match the published artifacts.
- [ ] Before class, run the main path once on a real lab PC with a student account.

## 5. Pending Implementation

Both Eagle Force (`1.2`) and Space Shooter (`1.3–1.5`) now use `Assets/Skynest/` with the shared tour panel (`Skynest > Open Tour` in `Skynest.Editor.asmdef`), `Skynest > Back Up Project`, `<ProjectDownload>`, and clean student exporters (`.gitattributes` `export-ignore` for Eagle Force teacher tools, `export-student-package.sh` for Space Shooter). Remaining items:

- **Remaining captures:** capture the `[STILL]` / `[CLIP]` visuals for `1.2–1.5` (Unity Hub setup, **Import Anyway** dialog, and short clips) and recapture `1-2-tour.png`, `1-2-jump-force.png`, and `1-2-toy-box.png` showing the shared **Skynest Tour** panel once those lessons are finalized.
- **Interactive lab PC verification:** test the `1.2` zip and `1.3–1.5` packages live on a student lab PC.
