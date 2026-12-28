# Skynest v4: 2027-28 Curriculum Blueprints

**Status:** Blueprints locked in for 4 of 5 courses. Game Design is approved for a pilot starting January 2027 and is the first course being built. `course.yaml` / `unit.yaml` skeletons exist for every course. | **Target Launch:** 2027-28 School Year

# 1. Cross-Course Standards & Constraints

* **Audience & Scope:** Student-first delivery for sole classroom delivery (St. Edward High School). External teacher-support documentation is deferred until after all student curriculum is complete.
* **Course Roster & Schedule:**
  * **One-Semester Electives:** Computer Engineering, Game Design, Engineering Design & Fabrication. Each runs 2 quarters (\~8 weeks/quarter, \~27 one-hour sessions per quarter; \~54-55 usable minutes per session). Plan 23–26 core sessions per quarter, leaving 1–4 buffer sessions. Each elective quiz uses half a buffer session, so 0.5–3 catch-up sessions remain per unit after quizzes; each unit's Quizzes line shows what its quizzes use. Game Design is the exception: one checkpoint quiz per quarter, which shares a full buffer session with catch-up work.
  * **Full-Year Courses:** AP Computer Science Principles (AP CSP), AP Cybersecurity.
* **In-Class vs. Chromebook Workflow:** Coding/hardware/Unity/makerspace labs happen in class on lab workstations and physical kits. Out-of-class work runs on student Chromebooks via Phosphor (the browser coding platform, which runs every course language), browser-based LibreSprite, and reading/debugging packets.
* **House Style & Platform Conventions (Skynest v4):**
  * **Voice:** Clean Lab Manual + Task-First Minimalist.
  * Optional activities attach directly beneath the core lesson they support using sub-letter numbering (e.g., 1.7a, 2.10a) with kinds: Foundation, Challenge, or Enrichment. Bonus games go after the quarter's group project (1.17a), and activities in an entirely optional unit take plain numbers (3.1). A Review that sits after a lesson (an elective quiz study guide or an AP unit Review Set) also takes the next free sub-letter.
  * **Pattern A Challenge Sets:** Single-page TaskPager packets (Intro -> Debug Check -> tiered "Pick N" code briefs with 1-star "Where to Start" scaffolding -> optional Enrichment). In Q1, weekly packets start in Week 2 so freshmen get an easy first week; in Q2, cadence adapts by course (targeted/occasional in Computer Engineering Unit 2). Packets pause during Group Projects. Game Design uses lighter weekly Chromebook formables instead of multi-brief Pattern A packets (see Section 3).
  * **DLC Enrichment Pattern:** Optional "DLC" add-ons ("juice" and bonus features) attached to projects so fast finishers can go deeper without overloading core pacing.
  * **Elective Quizzes:** About 20 minutes in Blackbaud, mostly multiple choice plus one read-the-code (or read-the-drawing) question, given at the start of a session; the rest of the session continues that day's activity. Each quiz uses half a buffer session. The night before, students work through a `kind: review` activity on their Chromebook (a study guide with practice questions), so the review takes no class time. Each unit lists its quizzes under its table. Game Design gives its quiz on the checkpoint day in each unit's table, and its `kind: review` study guide doubles as that week's formative homework.
  * **Group Project Grading:** One team grade per project. Each student keeps a log and writes a reflection, but those are graded as part of the team submission.
  * **Interactives:** 16 Svelte components across Computer Engineering, AP CSP and AP Cyber, none built yet. Build them in the order students first meet them (the AP courses start in August, so BinaryDataLab, FlowchartTracer, PhishingTriage, RiskMatrix and FloorplanMonitor come first), then the most reused (LogHunter, FirewallACLSim). Every lesson that uses one has a static backup (screenshots, a printed table or a worked example) so it still runs if the component isn't ready.
  * **Platform Support Ready:** Grouped glossaries (e.g., Design terms vs. Unity terms) and click-to-launch WebGL embeds via PlayableGame.

# 2. Computer Engineering (`computer-engineering`)

**Status:** Locked In — `course.yaml` / `unit.yaml` skeleton in place

* **Audience:** 9th-grade one-semester elective (no prior coding or electronics experience).
* **Tech Stack:** Unified Python across both quarters — Python in Phosphor (Unit 1) -> MicroPython in Thonny (or Phosphor once Pico support is ready) + SparkFun IoT RedBoard RP2350 Inventor's Kit (Unit 2).
* **Key Structural Decisions (Fixes from v3):**
  * No custom `def` functions in Unit 1 (introduced naturally in Unit 2).
  * Python Lists moved from Unit 1 to Unit 2 so Unit 1 is unhurried before GP-1 and lists have an immediate hardware purpose on LED arrays and servos.
  * Nested loops moved to optional Enrichment (1.17a).
  * `rich` terminal styling added right after 1.9 as a visual breather before control flow (and usable in GP-1).
  * Old Unit 2.3 split into two separate lessons: Ohm's Law & Voltage Drops (2.3) and Meet the RP2350 & Pinout Guide (2.4, with a clear visual pinout handout explaining top header 28-35, bottom analog A0-A5 -> Pin(40)-Pin(45), 3V3 vs. 5V, plus a cumulative MicroPython Quick Reference).
  * 3-pin slide switch and Servo motor promoted into core Unit 2.
  * Photocell kept as the core environmental sensor (2.11); TMP36 temperature sensor moved to optional Enrichment (2.11a), freeing a second session for the SIK 5C rover rebuild (2.15).
  * Group Projects scoped to 7-8 sessions each (freshmen lose momentum past \~8 sessions).

## Unit 1: Programming Fundamentals (24–25 Core Sessions + 2–3 Buffer = 27 Sessions)

| # | Activity | Kind | Sessions | Focus & Optional Pairings |
| :---- | :---- | :---- | :---- | :---- |
| 1.1 | Computer Architecture & Setup | Lesson | 1 | CPU, RAM, storage, I/O + Phosphor / code editor setup (Wk 1; easy first week, no packet) |
| 1.2 | Console Output | Lesson | 1 | print(), strings, comments |
| 1.3 | Variables & Data Types | Lesson | 1 | Variables as containers, str, int, float |
| 1.4 | Arithmetic Operations | Lesson | 1 | Arithmetic operators, order of operations |
| 1.5 | Variable Reassignment | Lesson | 1 | Updating variables, tracing state over time |
| 1.6 | String Interpolation (f-strings) | Lesson | 1 | f-strings and clean console formatting |
| 1.7 | Console Input (input()) | Lesson | 1 | Catching input() return values, interactive prompts. Opt: 1.7a Challenge Set 1 (Wk 2: Syntax & Arithmetic Debug + tiered Basics pool: Mail Call / Display Clock / Mad Lib) |
| 1.8 | Input, Type Casting & Tracebacks | Lesson | 1 | int() / float() casting, reading runtime tracebacks |
| 1.9 | Math Functions (math, round()) | Lesson | 1 | math module, round(), numeric calculations |
| 1.10 | Terminal Styling with rich | Lab | 1 | Visual breather before control flow; colors, panels, and tables usable in GP-1. Opt: 1.10a Challenge Set 2 (Wk 3: Runtime & Casting Debug + tiered pool: Backpack Weight / Tip Calc / Height Converter / Change Calc + Turtle/Raylib Enrichment) |
| 1.11 | Booleans & if Statements | Lesson | 1 | Comparison operators, booleans, single-branch if |
| 1.12 | if/elif/else & random | Lesson | 1 | Multi-branch conditionals, logical operators, random module |
| 1.13 | Nested Conditionals (Dungeon Crawler) | Lab | 1 | Branching game state and nested decisions. Opt: 1.13a Challenge Set 3 (Wk 4: Conditionals Debug + tiered pool: Traffic Light / Magic 8-Ball / Birth Seasons / Build Your Own Dungeon Crawler) |
| 1.14 | while Loops | Lesson | 1 | Loop conditions, counters, accumulators (99 Bottles + Battle) |
| 1.15 | Number Guessing Game (Sentinel Loops) | Lab | 1 | Sentinel values, input validation, break |
| 1.16 | Rock, Paper, Scissors (Game Loop) | Lab | 1 | Replay loops, score tracking, combining random + conditionals |
| 1.17 | for Loops & range() | Lesson | 1 | Fixed repetition, range(), loop variables. Opt: 1.17a Challenge Set 4 (Wk 5: Loops Debug + tiered pool: Heads or Tails / Coin Flip Sim / Quadratics + Nested Loops Enrichment) |
| 1.18 | Group Project 1: Terminal Applications | Project | 7–8 | Text adventure, mini casino, or arcade styled with rich (preceded by 1–2 buffer/check-in sessions; weekly packets paused) |

**Quizzes:** Quiz 1 at the start of 1.11 (covers 1.1–1.10). Quiz 2 at the start of 1.18 (covers 1.11–1.17). Together they use 1 buffer session.

## Unit 2: Physical Computing (26 Core Sessions + 1 Buffer = 27 Sessions)

| # | Activity | Kind | Sessions | Focus & Optional Pairings |
| :---- | :---- | :---- | :---- | :---- |
| 2.1 | What Is Electricity? | Lesson | 1 | CircuitLoop interactive, voltage/current/resistance, open and short circuits |
| 2.2 | Reading Circuits & Breadboards | Lab | 1 | Schematics, multimeter continuity, first 3V3 LED build, measuring voltage drops |
| 2.3 | Ohm's Law & Voltage Drops | Lab | 1 | Dedicated V = I × R lab, LED vs. resistor voltage split, resistor sizing (no code yet) |
| 2.4 | Meet the RP2350 & Pinout Guide | Lesson | 1 | RedBoard pinout guide (GPIO 28-35, A0-A5 -> Pin 40-45, 3V3/5V), Thonny setup, start MicroPython Quick Reference, first GPIO 28 blink |
| 2.5 | Rocket Launch Countdown | Lab | 1 | 3 LEDs on GPIO 28-30, cumulative sequence, for loop repeats |
| 2.6 | Writing Your Own Functions | Lesson | 1 | Refactor countdown with def and parameters (all_on, all_off, light, flash) |
| 2.7 | Lists & LED Array Animation | Lab | 2 | Python lists from scratch (`[]`, `leds[i]`, `len()`, `for led in leds:`), 5-LED chase/fill/blink. Optional: 2.7a Challenge Set 5 (Lists Practice in Phosphor + Mini Cyclone) |
| 2.8 | Digital Input: Buttons & 3-Pin Switch | Lab | 2 | Day 1: Pushbutton + 10K pull-down Reaction Timer (ticks_ms/ticks_diff). Day 2: 3-pin slide switch (momentary vs. latching input) |
| 2.9 | Analog Input (Potentiometer) | Lab | 1 | ADC(Pin(40)), read_u16(), return values, scaling to LED bar with `leds[i]` |
| 2.10 | Servo Motors (PWM & Preset Lists) | Lab | 1 | 50 Hz PWM, knob-to-angle mapping + cycling a list of preset angles. Optional: 2.10a RGB Color Mixing (Enrichment) |
| 2.11 | Thresholds & Alarms (Photocell + Speaker) | Lab | 1 | Photocell voltage divider (A2 / Pin 42), PWM pitch, latching alarm armed/disarmed with 3-pin switch. Optional: 2.11a TMP36 Temperature (Enrichment); 2.11b Challenge Set 6 (Circuit Debug) |
| 2.12 | The OLED Display (Qwiic / I2C) | Lab | 1 | Qwiic OLED, buffers, show(), running unplugged from a laptop |
| 2.13 | Motors & the Motor Driver | Lab | 2 | TB6612FNG (5V VM, STBY), PWM duty cycle as power, motor() and drive(left, right) |
| 2.14 | Ultrasonic Distance (HC-SR04) | Lab | 1 | time_pulse_us(), // 58 conversion, timeout handling, OLED readout |
| 2.15 | Sense & Decide (Autonomous Rover) | Lab | 2 | Day 1: SIK 5C breadboard rebuild + start button + stop-before-wall test. Day 2: back_away(), main.py on batteries, tuning. Optional: 2.15a Bonus Projects (Simon Says / Morse Code) |
| 2.16 | Group Project 2: Sense, Decide, Act | Project | 7 | Rover, Arcade Game, Smart Gadget, or Pitch Your Own (2 design/pin-list, 3 build/tune, Test Day, Showcase/reflection) |

**Quizzes:** One quiz at the start of 2.13 (covers 2.1–2.12). It uses half of the unit's 1 buffer session. A second quiz may be added after the first year of teaching the unit.

# 3. Game Design (`game-design`)

**Status:** Approved for the pilot (starts January 2027); revise it after the pilot. The 1.2 engine demo (*Eagle Force*) and the space shooter live in `unity-game-projects`, each with a playable browser build embedded on its intro page (native Unity WebGL exports follow once Web Build Support is verified on the build PC). The explorer and platformer haven't been run in Unity yet, so test each one first (see "Before each game is taught").

* **Goal:** By the end, each student has helped design small 2D games, watched people play them, and improved them based on what they saw. Each student can read, change and explain a short C# script, and understands how core game-engine systems (rendering, physics, input, audio, scenes) work across engines—not only in Unity.
* **Audience:** One-semester elective, true beginners, mostly grades 9-10. 2 quarters x ~27 sessions of ~55 usable minutes. About 20 students, teams of 3-4.
* **Approach:** Project-based. Each game opens with a playable browser build, a labeled Gameplay Overview Screen, its core loop, and a plain-English Game Mechanics checklist before students open Unity. Each taught game is one Unity project that grows across its lessons. A new idea appears when the game needs it. Each lesson has a short student challenge before the solution is shown.
* **Design routine, used in every tuning and design challenge:** Predict what the player will do. Watch someone play without helping. Change one thing. Test again.
* **What gets in:** An idea is included only if the game needs it or it gives students a design choice. Anything else is a DLC or is left out.
* **Engine:** Unity 6.7 LTS, 2D, the built-in `Rigidbody2D`/`Collider2D` components. The supplied starters are prepared without Physics 2D Core.
* **Starter projects & packages:** Eagle Force (`1.2`), bonus games, and group project starters open from a supplied project `.zip`. Space Shooter (`1.3`) and later main games start from a new Universal 2D project plus a starter `.unitypackage` (with a small setup script for tags and project settings), and later lessons/tours arrive as update `.unitypackage` files. Catch-up `.zip` copies at major checkpoints let an absent student, or one with a broken project, rejoin. See `docs/game-design-conventions.md`.
* **Input:** `Keyboard.current` only, read in `Update`. `isPressed` for held keys, `wasPressedThisFrame` for single presses.
* **Movement:** Set the player's `Rigidbody2D.linearVelocity` from `Update` in all three games. The platformer changes only the horizontal part, so gravity and jumping still work. Walls and the edges of the play area are solid colliders; enemies, bullets, pickups and everything on the shooter's level strip, including its walls, are triggers. This is the simplest version, and it has to pass the movement test under "Before each game is taught". If it fails, all three games switch to one supplied pattern: read input in `Update`, apply velocity in `FixedUpdate`, and remember a jump press until then.
* **Art:** Each taught game has a base set of pixel art. The shooter's is Arcade, and it also has two alternatives, Military and Ocean, with the same file names and sizes, so students can swap or mix them. More walls and obstacles for each set come before 1.11 is written. Students learn browser LibreSprite in 1.13 (right after Checkpoint 1) so they can drop custom art into Level 2, practice pixel-art homework in Q1/Q2, and draw original art for group projects.

**Simplifications**

| Common extra | This course |
|---|---|
| Rule tiles | Paint tiles by hand |
| Cinemachine | Make the camera a child of the player; smooth follow is a DLC |
| Input action maps | Read the keyboard directly |
| Animator states and transitions | Swap two sprites with a timer |
| Coroutines | `Time.deltaTime` timers |
| ScriptableObjects, inheritance, singletons | Not taught |

## Unit 1 / Quarter 1 (25 core + 1 checkpoint and quiz + 1 catch-up = 27)

| # | Activity | Kind | Sessions | C# and Unity | Design focus | Student challenge |
|---|---|---|---|---|---|---|
| 1.1 | What Makes a Game? (tabletop, no computers) | Lesson | 1 | None | Rules, goals, core loop; the design routine | Predict what one rule change will do, then replay |
| 1.2 | What Is a Game Engine? (*Eagle Force* demo) | Lesson | 1 | What engines handle (rendering, physics, input, audio, scenes) vs. what designers decide; Unity vs. Godot vs. Unreal; exploring and hacking a finished 2D action game in the Inspector and Scene view (no code) | How engine systems shape game feel; changing one value at a time | Play the *Eagle Force* web build, hack Eddie's feel, drop in enemies and obstacles from the Toy Box prefabs, build a section of the level in Unity, then watch a classmate play it |
| | **Game 1: Space Shooter** | | **14** | | | |
| 1.3 | START: Space Shooter | Lesson | 1 | Play the Space Shooter browser build; Gameplay Overview Screen and Game Mechanics checklist; create a Universal 2D project and import the starter package (trim move/turn/resize warmup to fit 55 min); Scene, GameObjects, Transform, Play, saving | Deconstructing a game; composition and focal point | Break down Space Shooter's loop and mechanics, then arrange your own space scene |
| 1.4 | Make Things Fall | Lesson | 1 | Components, Rigidbody2D, colliders (hitboxes), physics materials, gravity scale | Predictable behavior and fair hitboxes | Predict and compare two bounce settings, then tune a rock to move like a real ball |
| 1.5 | Your First Script | Lesson | 1 | Attach a script, `Start`, `Update`, `Debug.Log`, reading an error | | Fix a broken script, then change its message |
| 1.6 | Make the Ship Drift | Lesson | 1 | Set up the ship in Level 1 (Rigidbody2D, collider, gravity off, Z rotation frozen), `float` variables, Inspector values, `Vector2`, `linearVelocity`. The Rigidbody2D field is supplied and explained | Tuning; changes made in Play are lost | Make it drift diagonally |
| 1.7 | Fly the Ship | Lesson | 1 | `if`, held keys, stopping when no key is held | Responsive controls | Add up and down |
| 1.8 | Stay on Screen | Lesson | 1 | Solid walls around a fixed play area | Game feel | Tune the speed after watching a classmate play |
| 1.9 | Add an Enemy | Lesson | 1 | Reuse variables and velocity | Readable threats | Make a second, faster enemy |
| 1.10 | Crash and Restart | Lesson | 1 | Triggers, tags, `OnTriggerEnter2D`; restart line supplied | Clear failure | Only enemies cause a restart |
| 1.11 | Build Level 1 | Lesson | 1 | Turn the enemy into a prefab and place copies on the level strip; supplied obstacles, with a second `if` so they also cause a crash; finish line supplied | Formations, gaps and rests | Build a formation, predict where players will crash, then watch someone play it |
| 1.12 | Send in a Swarm | Lesson | 1 | Timer with `Time.deltaTime`, calling a supplied `SpawnEnemy()` method (it uses `Instantiate` and `Random.Range`, which students read but don't write); offscreen cleanup supplied | Difficulty | Compare two spawn rates |
| | **Checkpoint: a complete dodging level.** Quiz (1.1-1.12), then finish, tune or start a DLC | | **1** (buffer) | | | |
| 1.13 | Pixel Art for Your Game | Lesson | 1 | Browser LibreSprite, sprite import settings (PPU, Point filter, Uncompressed) | Silhouette, contrast | Edit one sprite and use it in your shooter |
| 1.14 | Fire! | Lesson | 1 | Supplied bullet prefab and script (it stops at obstacles), `wasPressedThisFrame`, writing and calling your own `Fire()` method, which uses `Instantiate` | Risk and reward | Reuse the 1.12 timer to limit the fire rate |
| 1.15 | Hits and Score | Lesson | 1 | A `Target` script on each enemy: `int points`, the 1.10 trigger and tag check for bullets, `Destroy`, passing the points to the supplied score script; score text supplied | Feedback | Choose points for each kind of enemy, so harder ones are worth more |
| 1.16 | Build Level 2 | Lab | 1 | Apply 1.3-1.15; duplicate the level scene | Designing for a feeling | Choose a feeling, such as tense or frantic, predict which layout will create it, then build it |
| 1.17 | Playtest and Improve | Lab | 1 | Apply 1.3-1.15 | Evidence from silent observation | Mark where players crash, change one thing in the layout for a reason you observed, then retest |
| 1.18 | Group Project 1: Arcade Remix | Project | 8 | Apply Quarter 1; Day 1 includes 10-minute project backup & restore routine | Scope, blind playtest, revision | |

**How the shooter works:** A vertical scrolling shooter in the style of 1942, made of short levels of about a minute. The ship moves in four directions and stays on screen while the level strip slides down past it. Crashing restarts the level, and the finish line loads the next one. Each level is its own scene.

**How students make levels:** They drag prefabs onto the strip: enemies, obstacles, walls, mines and swarms. Obstacles stop bullets; mines can be shot. A ruler in the Scene view shows how many seconds into the level each piece arrives. To add a level, they duplicate a scene and rearrange it; it joins the scene list on its own. They can group pieces under an empty object. The Console warns them about a missing finish line, a piece placed on top of the ship, or a piece past the finish line. The strip, ruler, finish line and scene list are supplied.

**Shooter DLCs, in writing order**

| # | DLC | Adds | Teaches |
|---|---|---|---|
| 1.15a | Explosions | A burst when something is destroyed | Particles |
| 1.15b | Screen Shake | The camera shakes on big hits | Timer reuse |
| 1.15c | Sound and Music | Sounds for shots and explosions, background music | Audio Source |
| 1.15d | Power-Ups | Pickups; students choose triple shot, rapid fire or a force field that absorbs one crash | `bool`, using a pickup to change a variable |
| 1.15e | Health Bar | The ship survives a few hits; students rebalance their levels | Fill bar, difficulty |
| 1.15f | Risky Coins | Bonus points in dangerous spots | Risk and reward |
| 1.15g | Boss Fight | A boss that stops the level until it's beaten | Boss health, changing direction at the edges; the lines that hold and release the level are supplied and explained |
| 1.14a | Enemies That Shoot Back | Enemies fire at a steady rate | Timer and `Instantiate` reuse |
| 1.15h | Armored Enemies | Enemies that take several hits and flash | `int` reuse |
| 1.12a | Zigzag Enemies | Enemies that weave from side to side | Timer reuse |
| 1.11a | Moving Obstacles | Obstacles that spin and drift | Rotation |
| 1.11b | Speed Zones | Parts of a level that scroll faster or slower | Pacing; the zone script is supplied and students tune it (the ruler's times assume a steady speed) |
| 1.8a | Engine Trail | Particles behind the ship | Particles |
| 1.15i | Smart Bomb | Clears the screen once per level | `foreach`, a `bool` that remembers it was used; finding the enemies is supplied |
| 1.15j | High Score | A best score that's still there after the game closes | Saving a value |
| 1.13a | Draw Your Own Ship and Enemies | A full set of student sprites | Consistent style |
| 1.17a | Start Screen | A title screen scene with pixel-art backdrop and Play button | UI Canvas, `SceneManager.LoadScene` |

**DLC rules:** Each one works on its own and doesn't change the lessons' code in a way that breaks another DLC. Test Power-Ups, Health Bar and Boss Fight together, added in different orders, because all three change what a hit does. A DLC that uses an idea the core course teaches later (`bool`, `foreach`) teaches it on its own page.

**Bonus game:** 1.18a Brick Breaker, open from 1.17 on (see "Bonus games").

**Kept out of the core lessons on purpose:** bosses, health, power-ups and weaving enemies. They're DLCs.

## Unit 2 / Quarter 2 (23 core + 1 checkpoint and quiz + 3 catch-up = 27)

| # | Activity | Kind | Sessions | C# and Unity | Design focus | Student challenge |
|---|---|---|---|---|---|---|
| | **Game 2: Top-Down Explorer** | | **8** | | | |
| 2.1 | START: Top-Down Explorer | Lesson | 1 | Play the Explorer browser build; Gameplay Overview Screen and Game Mechanics checklist; Tilemap and a supplied Tile Palette; separate floor and wall layers with merged wall colliders ready | Deconstructing a game; rooms and paths | Break down the Explorer's loop, then join two rooms with a hallway |
| 2.2 | Explore It | Lesson | 1 | Four-way movement with `else if`, camera as child | What the player can see | Choose the camera size |
| 2.3 | Keys and Doors | Lesson | 1 | `bool`, `else`, a visible locked state | Show the goal before the means | Let players see the door before the key |
| 2.4 | Add a Guard | Lesson | 1 | Move between two points in a clear corridor; movement line supplied | Tension | Set a guard speed that's tense but fair |
| 2.5 | Patrol a Path | Lesson | 1 | `List<Transform>`, index, `Count`, back to the first point | Readable patterns | Give a second guard a different route |
| 2.6 | Collect, Escape, Win | Lesson | 1 | `foreach` over a list of gems, which are switched off when collected, not destroyed; exit display supplied | Risk and reward | Hide one gem somewhere risky |
| 2.7 | Design Your Level | Lab | 1 | Apply 2.1-2.6 | Guiding the player | Mark the route you intend on paper, then build |
| 2.8 | Playtest and Improve | Lab | 1 | Apply 2.1-2.6 | Finding where players get lost | Trace the route a player takes, change one cue, retest |
| | **Checkpoint.** Quiz (2.1-2.8), then finish the explorer or start a DLC | | **1** (buffer) | | | |
| | **Game 3: Platformer** | | **7** | | | |
| 2.9 | START: Platformer | Lesson | 1 | Play the Platformer browser build; Gameplay Overview Screen and Game Mechanics checklist; change only horizontal velocity; palette, camera, merged colliders and zero-friction material supplied | Deconstructing a game; layout | Break down the Platformer's loop, then lay out three platforms |
| 2.10 | Jump | Lesson | 1 | Combine a supplied ground check with `wasPressedThisFrame` using `&&` | Reachable distances | Tune the jump to clear a gap |
| 2.11 | Make It Feel Good | Lesson | 1 | Read and tune a supplied forgiving jump | Game feel, forgiveness | Test a floaty and a heavy jump on the same gap |
| 2.12 | Bring It to Life | Lesson | 1 | Two supplied sprites swapped with a timer, `flipX` | Feedback | Add a jumping sprite (optional) |
| 2.13 | Hazards and Checkpoints | Lesson | 1 | Store a respawn position, reset position and velocity; finish trigger supplied | Fair failure | Place a fair checkpoint |
| 2.14 | Design Your Level | Lab | 1 | Apply 2.9-2.13 | Introduce, develop, twist, finish | Build a level around one idea; predict where players first fail |
| 2.15 | Playtest and Improve | Lab | 1 | Apply 2.9-2.13 | Too hard or unfair? | Fix one unfair moment, retest with a new player |
| 2.16 | Group Project 2: Original 2D Game | Project | 8 | Apply the course | The full design process | |

**DLCs to write first:** 2.2a Smooth camera. 2.3a Secret room. 2.11a Double jump. 2.11b Landing dust.

**Backlog:** 2.3b Pushable crate room. 2.5a New guard types. 2.6a Flashlight effect. 2.13a Moving platforms. 2.14a Parallax background.

**Bonus game:** 2.16a Sokoban, open from 2.8 on (see "Bonus games").

## Group projects

| Day | GP1: Arcade Remix | GP2: Original 2D Game |
|---|---|---|
| 1 | Choose a starter, a feeling and one rule change; name one thing to cut | Pitch a player goal, one interesting decision and the smallest playable version |
| 2 | Show the starter with the rule change begun | Show the main player action with placeholder art |
| 3 | Rule change playable, one original sprite in | Add a goal and a way to fail or retry |
| 4 | One complete round, one playtest question ready | One complete round, one playtest question ready |
| 5 | Blind playtest; record what happens | Blind playtest; record what happens |
| 6 | Fix the most important problem you saw | Fix the most important problem you saw |
| 7 | Retest, finish, save a showcase copy | Retest, finish, save a showcase copy |
| 8 | Showcase, individual reflection | Showcase, individual reflection |

* **GP1 starters:** the shooter, a catch-and-dodge game, or a side-scrolling flyer. The last two are supplied as working projects that use only ideas taught in Quarter 1. Teams that choose the shooter or the flyer can also build their own levels.
* **GP1 minimum:** one rule change that affects how people play, plus one original sprite. More features are optional.
* **GP2 starting point:** any 2D game from the course, or a finished 2D bonus game. It must add a new decision, goal or combination of rules. New graphics alone don't count.
* **Sharing a project:** Each team keeps one main project on one PC and rotates who drives. Teammates can test ideas in their own copy of the starter on their own PC, and the team rebuilds the chosen idea in the main project. Only images, sounds and paper plans are handed over as files. At the end of each session the team zips `Assets`, `Packages` and `ProjectSettings` (not `Library`) as a dated local backup (automated by **Skynest > Back Up Project** once built), keeping the last three backups plus an off-PC copy at milestones. Students practice restoring one on GP1 Day 1.
* **Grading (from section 1):** one team grade; individual logs and reflections are part of it.

## Weekly formative homework (Chromebooks)

Game Design is more **design-intensive** than Computer Engineering, so its weekly C# homework stays lighter and shorter—no multi-brief "Pick N" Challenge Sets. Students complete **one focused formative per week (~15–25 minutes, one tool per assignment)**, paused during both Group Projects.

* **C# without console boilerplate:** C# homework runs **Unity-shaped `MonoBehaviour` scripts** in Phosphor using a small hidden Unity shim (~30 lines, never shown to students). Students never see `Console.ReadLine()` or `Main()`. Each C# formative uses the same four light steps: **Predict** output → **Run** and compare → **Fix** one planted bug → **Tweak** 2–5 lines and press **Check**. Each C# assignment also works as a predict-and-fix Google Doc fallback if Phosphor is unavailable. Build and Chromebook-test one pilot (`Ship Controls` after 1.7) before expanding.
* **Study guides replace homework on quiz weeks** so students never get two assignments in one week.

### Quarter 1 weekly formables (Weeks 1–5; paused during GP1)

| Wk | Assign after | Formative | Tool | Est. time |
|---|---|---|---|---|
| 1 | 1.3 | **Game Breakdown:** play a short browser game, name its goal, core loop and one rule to change, and predict the effect | Google Doc | 15–20 min |
| 2 | 1.7 | **Ship Controls (pilot):** predict velocity from held keys, fix a ship that won't stop, add one direction | Phosphor (Unity shim) | 15–20 min |
| 3 | 1.10 | **What Did I Hit?:** trace tags through `OnTriggerEnter2D` and fix one wrong restart | Phosphor (Unity shim) | 15–20 min |
| 4 | 1.12 | **Checkpoint 1 Study Guide (`kind: review`):** practice questions + spawn-timer trace for Quiz 1 (1.1–1.12) | SkyNest | 20–25 min |
| 5 | 1.13 | **Custom Hazard or Enemy Sprite:** draw one readable silhouette with a limited palette to drop into Level 2 | LibreSprite (web) | 20–25 min |

### Quarter 2 weekly formables (Weeks 1–5; paused during GP2)

| Wk | Assign after | Formative | Tool | Est. time |
|---|---|---|---|---|
| 1 | 2.3 | **Locked Door:** `bool` and `else`, write and call `OpenDoor()` | Phosphor (Unity shim) | 15–20 min |
| 2 | 2.5 | **Guard Route:** trace a waypoint list index and fix a guard that runs past its last point *(optional extra: custom key/gem sprite in LibreSprite)* | Phosphor (Unity shim) | 15–20 min |
| 3 | 2.8 | **Checkpoint 2 Study Guide (`kind: review`):** practice questions + `foreach` gem count for Quiz 2 (2.1–2.8) | SkyNest | 20–25 min |
| 4 | 2.11 | **Can It Jump?:** predict `&&` ground-check results and fix a mid-air jump | Phosphor (Unity shim) | 15–20 min |
| 5 | 2.12 | **Two-Frame Hero Sprite:** draw two matching walk/idle frames + a one-sentence GP2 pitch | LibreSprite (web) | 20–25 min |

## Unit 3: Try 3D (100% optional)

One bonus game, Marble Run (3.1), described below. The rest of the course is 2D.

## Bonus games (Enrichment, 100% optional)

Two to four sessions each. A starter project, goals and a few hints instead of full steps. The two 2D games are listed after their quarter's group project, but each page says when students can start it, so fast finishers can begin before the group project. All three also suit catch-up days.

| # | Game | Open after | Supplied | Students build |
|---|---|---|---|---|
| 1.18a | Brick Breaker | 1.17 | Playable ball and paddle, one row of bricks | Brick layouts, scoring, difficulty; rows made with a loop as a guided extra |
| 2.16a | Sokoban | 2.8 | Grid movement | The push rule, a win check over every crate, puzzles |
| 3.1 | Marble Run (3D) | 2.15 | Rolling controls, camera, timer, junkyard pieces | A track through a junkyard: pipes, tire ramps, planks and swinging magnets, made mostly from Unity's basic 3D shapes |

## Left out of the pilot

Multi-brief Pattern A C# packets, console C# (`Console.ReadLine`/`Console.WriteLine`), a physics launcher, programming menus or scene changes (level changes are supplied).

## If the class falls behind

* **Quarter 1:** supply the bullet and score scripts and teach 1.14 and 1.15 as one lesson. Students still write and call `Fire()`, and change the `int points` on each kind of enemy. Keep 1.16-1.17 and all 8 project sessions.
* **Quarter 2:** supply the animated player in 2.12 and use that session to catch up. Keep 2.14-2.15.

## Before each game is taught

Run its starter on a lab PC with a student account: Unity version, keyboard input, saving, reopening, restart, two Play runs in a row, and restoring a backup.

**Movement test, before any lesson uses the pattern:** at 30, 60 and 144 frames per second, the player covers the same distance in the same time, stops cleanly at walls, moves away at once when reversing direction against a wall, reaches the same jump height, and never misses a jump press.

**Results so far:** the shooter passed on December 24, 2026, on a development laptop with simulated key presses. It still needs a run on a lab PC. The jump checks wait for the platformer.

**Learned from the rough shooter, for every starter:** use a zero-friction material on solid edges, or the player slows down when sliding along them. Attach the canvas to the camera, or it covers the level in the Scene view. Remove the `com.unity.2d.physics` package, which the 2D template installs.

## Still to decide

* **Backups:** students use the same lab PC each class with no network drive assumed. Confirm the local folder path teammates can access on a lab PC, plus where teams keep off-PC milestone copies.
* **Chromebook verification:** test browser LibreSprite export + file transfer to lab PCs, and test the `1.7a Ship Controls` Phosphor Unity-shim pilot on a managed student Chromebook.
* **Rubrics** for both group projects.

# 4. Engineering Design & Fabrication (`eng-design-fab`)

**Status:** Locked In — `course.yaml` / `unit.yaml` skeleton in place

* **Audience:** Makerspace elective (2 quarters x \~27 one-hour sessions; \~54-55 usable minutes per session). Prerequisite: introductory 2D/3D CAD in Onshape (every student has it on enrollment), which transfers cleanly to Autodesk Fusion. No prior CAM or engineering background required.
* **Tech Stack & Fabrication Workflow:**
  * **Autodesk Fusion (CAD + CAM):** Full migration away from Onshape and CAM Studio. Students use Fusion for parametric modeling, assemblies, 2D DXF exports, and 2D/3D CNC toolpaths (setups, WCS/origin, pocketing, contouring, tabs, dogbones, simulation, and post-processing).
  * **Shop & Machine Split:** Small class sizes with no machine bottlenecks and room to expand machine count if needed. Power-tool training happens early in Q1; Q1 builds pair power tools with 3D printing and laser cutting; Q2 builds on Fusion CAM and CNC machining toward the multi-process Arcade Cabinet.
  * **Design Cycle & Design for Manufacturing (DFM):** Every build moves through explicit design-cycle stages (requirements/constraints, design, build/implement, test/iterate, review) paired with practical DFM rules (tolerances, clearances, kerf, dogbones, part orientation, workholding, and serviceable/repeatable assemblies).
* **Key Structural Decisions (Fixes from v3):**
  * **Design cycle from Day 1:** Introduce a practical engineering design cycle at the start of Q1 and apply it through every build rather than treating it as an abstract standalone lecture.
  * **Applied Q1 builds instead of dry measurement/Sheets:** Replace isolated caliper/unit-conversion/Sheets drills with hands-on builds where measuring, tolerances, and iteration serve a real part.
  * **Tabletop Pinball replaces the Racquetball Launcher:** Swaps out the high-tension racquetball launcher (where heavy loads and late failures caused deadline stress) for a 7-session Tabletop Pinball capstone using power tools, laser cutting, 3D printing, and Fusion assemblies.
  * **Arcade Cabinet expanded to 12 sessions:** Gives teams a full 12-session Q2 build block (plus hardware/control-panel prep beforehand) to design, CAM/CNC mill, assemble, wire generic USB arcade controls + a pre-imaged Raspberry Pi (RetroPie), and test without rushing.
  * **Cabinet computer & game library:** Raspberry Pi 4 now (Pi 5s later). The school image holds only games that are free to copy: ROMs released for free non-commercial use on MAME's site and freely licensed homebrew. No commercial ROMs. The Pi stays at school; a team may take its finished cabinet home without it.

## Unit 1: Design Cycle, Fusion CAD & Fabrication Foundations (23 Core Sessions + 4 Buffer = 27 Sessions)

| # | Activity | Kind | Sessions | Focus & Optional Pairings |
| :---- | :---- | :---- | :---- | :---- |
| 1.1 | Engineering Design Cycle & Shop Safety | Lesson | 2 | Design cycle phases (requirements, design, build, test, iterate), shop safety, measurement tools & fasteners. Ends with the shop safety test (Blackbaud), which covers every machine, CNC included; students pass it before any power tool in 1.2 and retake it until they do. |
| 1.2 | Power Tools & First Shop Build | Lab | 2 | Miter/band saw, drill press, sander, and DFM basics on a small practical shop build (no standalone Sheets unit) |
| 1.3 | Fusion On-Ramp & Parametric Tolerances | Lab | 3 | Onshape-to-Fusion transition, components/timeline/parameters, and modeling a tolerance/fit test gauge |
| 1.4 | 3D Printing & Fit Testing | Lab | 3 | Slicing, orientation, infill/walls, DFM clearances, and printing/testing functional parts and fit gauges |
| 1.5 | Laser Cutting & Joinery | Lab | 3 | Exporting DXF profiles from Fusion, laser safety/settings, kerf compensation, and press-fit/finger-joint builds |
| 1.6 | Applied Mechanism & CAD Assembly Lab | Lab | 3 | Multi-part Fusion assembly + DFM review (part clearance, assembly order, repeatable motion/fastening) before capstone |
| 1.7 | Group Project 1: Tabletop Pinball Machine | Project | 7 | Design requirements, Fusion playfield/mechanism CAD, power-tool/laser/3D-print fabrication, playtest tuning & showcase |

**Quizzes:** The shop safety test in 1.1 (see above). Quiz 1 at the start of 1.7 (covers 1.2–1.6), using half a buffer session.

## Unit 2: Fusion CAM, CNC Machining & Arcade Cabinet (25 Core Sessions + 2 Buffer = 27 Sessions)

| # | Activity | Kind | Sessions | Focus & Optional Pairings |
| :---- | :---- | :---- | :---- | :---- |
| 2.1 | CNC Foundations & Fusion CAM Setup | Lesson | 2 | CNC safety, workholding, endmills, WCS/origin, Fusion Manufacture setup, stock & 2D toolpaths |
| 2.2 | Toolpath Simulation, Dogbones & Post-Processing | Lab | 2 | Inside-corner dogbones, tabs, feeds/speeds, collision/simulation checks, post-processing & DFM for CNC parts |
| 2.3 | CNC Skill Builder | Lab | 4 | Full CAD -> CAM -> simulate -> post -> machine cycle on a focused milled build (e.g., tray, stand, or bracket) |
| 2.4 | Arcade Hardware & Control Panel Prep | Lab | 5 | Bench-testing pre-imaged Raspberry Pi + USB arcade joystick/button kit, measuring controls, test-cutting control panel layout & parametric cabinet joinery in Fusion |
| 2.5 | Group Project 2: Tabletop Arcade Cabinet | Project | 12 | Full design cycle + DFM: Fusion cabinet CAD & CAM toolpaths, CNC/laser/3D-print fabrication, power-tool assembly, Pi/USB control wiring, playtesting & showcase |

**Quizzes:** Quiz 1 at the start of 2.3 (covers 2.1–2.2). Quiz 2 at the start of 2.5 (covers 2.3–2.4). Together they use 1 buffer session.

## Optional Tiers & Enrichment (eng-design-fab)

* **Foundation (sub-letter `a`):** Onshape-to-Fusion quick-reference / UI refresher and extra tolerance/kerf test strips for students who want extra reps.
* **Challenge / Enrichment (sub-letter `b`/`c`):** Extra pinball flipper/plunger linkages or bumper mechanics in Q1; custom laser-engraved marquee/side art, 3D-printed trim/cable clips, or Fusion rendered/exploded assemblies in Q2.

# 5. AP Computer Science Principles (`ap-csp`)

**Status:** Locked In (Modular Syntax Pending Summer 2027 CED) — `course.yaml` / `unit.yaml` skeleton in place

* **Audience & Prerequisites:** Full-year open-enrollment AP course (10th–12th grade), assuming zero prior programming experience while offering fresh language exploration for repeat students coming from Computer Engineering (Python) and Game Design (C#).
* **Tech Stack & Modular Alignment Strategy:**
  * **Planned Primary Language:** JavaScript running on the Bun runtime inside Phosphor (giving students a third distinct language across the high school CS sequence, instant execution, ES modules, and synchronous prompt() input without async console boilerplate). Specific syntax and final AI Create Project rubric/hours remain modular until the full College Board 2027–28 CED releases in Summer 2027.
  * **CSP JavaScript Subset (Units 1–3):** Restrict core lessons to let/const (no var), ===/!==, Number() casting, console.log(), prompt(), standard counted for (let j = 0; j < n; j++) and for (const item of list) loops, and function name(a, b). Defer async/DOM/browser UI until 3.5 Mini-Create or Unit 5.
  * **Exam Reference Sheet Translation:** Pair coding lessons with a 1-page JS-to-AP-Reference-Sheet guide mapping console.log() to print(), &&/||/! to and/or/not, .length to length(), .push() to append(), and for loops to for j in range(n), taking full advantage of the redesigned Reference Sheet's zero-based list indexing.
  * **Post-Exam TypeScript Track:** Use Phosphor's Bun TypeScript (TS) runtime after the AP Exam for a short static-typing exploration (aligning with the optional non-assessed Unit 5: Exploring Computing Technologies in the 2027–28 Preview Framework) before the open App Jam.
* **Full-Year Session Math (\~96–97 Pre-Exam + \~11–12 Post-Exam Sessions, assuming early-May exam with \~15–16 Q4 pre-exam sessions):**
  * **Quarter 1 (27 sessions):** Unit 1 (18) + Unit 1 Assessment/Buffer (3) + Unit 2 Launch: 2.1–2.2 (5) + Buffer (1).
  * **Quarter 2 (27 sessions):** Unit 2 Remainder (13) + Unit 2 Assessment/Buffer (3) + Unit 3 Part 1: 3.1–3.3 (11).
  * **Quarter 3 (27 sessions):** Unit 3 Remainder (6) + Unit 3 Assessment/Buffer (2) + Unit 4 (14) + Unit 5.1 AI Create Project Launch (5).
  * **Quarter 4 Pre-Exam (15–16 sessions):** Unit 5.1 AI Create Project Finish (6, completing before the April 30 deadline) + Unit 5.2 AP Exam Review (9) + Buffer (0–1).
  * **Quarter 4 Post-Exam (\~11–12 sessions):** Unit 5.3 Static Typing with Bun TypeScript (3–4) + Unit 5.4 Open AI-Assisted App Jam (8).
* **Challenge Sets & Review Sets:** One-page Pattern A Challenge Sets (`kind: challenge`) with tiered 1–3 star coding briefs (1-star "Where to Start" scaffolding only), one pager step per challenge. Unit Review Sets are one-page `kind: review` activities mixing Debug Challenges, Reference-Sheet Pseudocode Traces, and timed MCQs.

## Unit 1: Creating Purposeful Apps and Programs (18 Core Sessions)

| # | Activity | Kind | Sessions | Preview Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 1.1 | Purposeful Design & Collaboration | Lesson | 2 | 1.1–1.2 | Analysis Packet: Identifying user needs, inclusive design, team collaboration norms, and revising designs when bias appears. |
| 1.2 | Responsible AI & Human Decision Making | Lab | 3 | 1.3 | Analysis Packet + AI Audit: Rule-based vs. trained AI models, training data representativeness, model drift, deepfakes, automation vs. augmentation, and critical evaluation of AI output. |
| 1.3 | Data Representation & Abstraction | Lab | 4 | 1.4 | Interactive (BinaryDataLab): Bits/bytes, binary & base conversions, overflow/roundoff limits, analog-to-digital sampling, and lossless vs. lossy compression. |
| 1.4 | Sequential Programs, Output & AI Workflow | Lab | 4 | 1.5 | Phosphor Bun JS (Modular Syntax): Sequencing, console.log() / print(expression), step-by-step execution tracing, and classroom AI dev workflow (read, trace, test, adapt, cite—never blind copy-paste). |
| 1.5 | Variables, Data Types & State Tracing | Lab | 5 | 1.6 | Phosphor Bun JS (Modular Syntax): let/const containers, numbers/booleans/strings, reassignment, arithmetic, prompt() + Number() input, and value-trace tables. Opt: 1.5a Challenge Set 1: Basics & Variables (1–3 stars). Review: 1.5b Unit 1 Review Set (Debug, Value Traces, Timed MCQs). |

## Unit 2: Building Solutions Using Selection and Iteration (18 Core Sessions)

| # | Activity | Kind | Sessions | Preview Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 2.1 | Representing Algorithms & Flowcharts | Lesson | 2 | 2.1, 2.3.A, 2.4.A | Interactive (FlowchartTracer) / Packet: Expressing selection and iteration in plain steps and flowcharts before coding; documenting reuse and citations. |
| 2.2 | Boolean Expressions & Logical Operators | Lab | 3 | 2.2 | Phosphor Bun JS + Trace Drills: Strict comparisons (===, !==, <, <=, >, >=), logical operators (&&, \|\|, ! mapped to and/or/not), grouping, and compound conditions. |
| 2.3 | Selection: if, if-else & Nested Conditionals | Lab | 4 | 2.3 | Phosphor Bun JS (Modular Syntax): Single/two-way/multi-branch selection, sequential vs. chained if traps, nested conditionals, and branch tracing. Opt: 2.3a Challenge Set 2: Selection (1–3 stars). |
| 2.4 | Iteration: while Loops & Loop Control | Lab | 4 | 2.4 | Phosphor Bun JS (Modular Syntax): Pre-test while loops, counters, accumulators, sentinel prompt() loops, and preventing infinite loops. |
| 2.5 | Counted Loops & Algorithm Equivalence | Lab | 3 | 2.4–2.5 | Phosphor Bun JS + Reference-Sheet Drills: Counted for (let j = 0; j < n; j++) mapped to for j in range(n), rewriting for as while, equivalent Boolean/conditional rewrites, and tracking side effects. Opt: 2.5a Challenge Set 3: Iteration (1–3 stars). |
| 2.6 | Spec-Driven Coding & Debugging AI Output | Lab | 2 | 2.5 + AI | Phosphor Bun JS + AI Audit: Writing a behavior spec, testing AI-drafted control-flow code against edge cases, and diagnosing subtle side effects. Review: 2.6a Unit 2 Review Set (Debug, Loop/Equivalence Traces, Timed MCQs). |

## Unit 3: Developing with Abstraction Using Lists and Procedures (17 Core Sessions)

| # | Activity | Kind | Sessions | Preview Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 3.1 | Zero-Based Lists & Traversal | Lab | 4 | 3.1 | Phosphor Bun JS (Modular Syntax): Zero-based arrays/lists, indexing, .length, .push() / insert / remove, and traversing with counted for and for-of loops. |
| 3.2 | List Algorithms: Search, Filter & Aggregate | Lab | 3 | 3.1 / Alg | Phosphor Bun JS + Interactive (AlgoCompare): Linear search, min/max/average/filtering, comparing algorithm approaches, and efficiency/heuristics (modular slot for Summer 2027 CED details). Opt: 3.2a Challenge Set 4: Lists (1–3 stars). |
| 3.3 | Procedural Abstraction: Parameters & Calls | Lab | 4 | 3.2 | Phosphor Bun JS (Modular Syntax): Defining and calling function pName(a1, a2), matching arguments to parameters, tracing call execution flow, and decomposing tasks into subproblems. |
| 3.4 | Return Values, Modularity & Libraries | Lab | 3 | 3.2 | Phosphor Bun JS (Modular Syntax): Return values vs. console output/side effects, combining functions with lists, and using built-in/library functions as abstractions. Opt: 3.4a Challenge Set 5: Procedures & Lists (1–3 stars). |
| 3.5 | Mini-Create Sprint: Modular AI-Era App | Project | 3 | 3.x + PT Prep | Phosphor Bun JS (or optional HTML/JS UI) + AI Workflow: Scoped 3-day rehearsal app using lists + custom procedures with documented AI usage, edge-case testing, and written code explanation. Review: 3.5a Unit 3 Review Set (Debug, List/Procedure Traces, Timed MCQs). |

## Unit 4: Making Data-Driven Decisions Using the Internet and AI (14 Core Sessions)

| # | Activity | Kind | Sessions | Preview Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 4.1 | Data Analysis, Cleaning & Visualization | Lab | 3 | 4.1–4.2 | Interactive (DatasetExplorer) + Phosphor Bun JS (JSON/CSV): Filtering, summarizing, spotting trends, correlation vs. causation, sampling bias, and metadata. |
| 4.2 | How the Internet Works: Packets, Routing & Scale | Lab | 3 | 4.3 | Interactive (PacketRouterSim): Packets, IP/TCP/UDP, DNS, HTTP, redundancy/fault tolerance, and the digital divide. |
| 4.3 | Privacy, Encryption & Safe Computing | Lesson | 2 | 4.4 | Analysis Packet: PII, symmetric vs. public-key concepts, MFA, phishing awareness, and safe computing practices (kept at CSP depth without duplicating AP Cybersecurity). |
| 4.4 | Rule-Driven vs. Model-Driven AI Systems | Lab | 3 | 4.5 | Interactive (ModelVsRulesLab): Comparing deterministic rule-driven logic against data-trained probabilistic models; confidence thresholds, uncertainty, dataset shifts, and model drift. |
| 4.5 | Ethics, Safeguards & Accountability in AI | Lab | 3 | 4.6 | Case-Study Dossier: Evaluating real AI deployments across fairness, transparency, privacy, safety, and accountability; weighing trade-offs (e.g., personalization vs. privacy) and designing human-review safeguards. Review: 4.5a Unit 4 Review Set (Data/Internet/AI Scenario Analysis, Timed MCQs). |

## Unit 5: AI Create Project, AP Exam Review & Post-Exam Explorations

| # | Activity | Kind | Sessions | Focus & Modular Notes |
| :---- | :---- | :---- | :---- | :---- |
| 5.1 | AI Create Project (Performance Task) | Project | 11 | Modular Placeholder (Summer 2027 CED): Spans end of Q3 (5) + start of Q4 (6) before the April 30 submission deadline. 11 sessions is about 9.9 hours against the College Board's 9-hour minimum; Create days are protected, and a lost one is made up from 5.2 review days before April 30. Covers school-approved AI tool workflow, edge-case verification, and final artifact prep (Bun JS or browser HTML/JS). |
| 5.2 | AP Exam Review & Reference-Sheet Bootcamp | Review | 9 | Pre-Exam (Q4): Timed new-reference-sheet Pseudocode Trace sprints (explicit JS-to-Reference-Sheet mapping), Data/Internet/AI rapid review, and full-length timed MCQ practice exams. |
| 5.3 | Post-Exam Exploration: Static Typing with Bun TypeScript | Lab | 3–4 | Post-Exam (Q4, aligns with optional Unit 5: Exploring Computing Technologies): Migrating a JS project into Phosphor's Bun TS image—type annotations, interfaces, catching bugs before runtime, and comparing dynamic vs. static typing. |
| 5.4 | Post-Exam Capstone: Open AI-Assisted App Jam | Project | 8 | Post-Exam (Q4): Creative team or solo app/tool build in Bun JS, Bun TS, or browser HTML/JS applying full AI-assisted development workflows freely, ending with a class showcase. |

## Interactive vs. Phosphor Summary (ap-csp)

* **Web-Native Interactives (Svelte/Astro — 6 lightweight components):** BinaryDataLab (1.3), FlowchartTracer (2.1), AlgoCompare (3.2), DatasetExplorer (4.1), PacketRouterSim (4.2; shared with AP Cyber 3.1–3.2), and ModelVsRulesLab (4.4).
* **Phosphor Runtimes:** Bun JS image for core coding labs (1.4–3.5, 4.1) and Challenge Sets; Bun TS image for 5.3 Static Typing Exploration and optional 5.4 Capstone.

# 6. AP Cybersecurity (`ap-cyber`)

**Status:** Locked In — `course.yaml` / `unit.yaml` skeleton in place

* **Audience & Prerequisites:** Full-year open-enrollment AP course (10th–12th grade), assuming zero prior networking, Linux, or cybersecurity experience.
* **CED & Exam Alignment (Effective Fall 2026 CED):**
  * Mapped directly to all 5 CED units and 24 topics (\~110 suggested 45-minute periods = \~82.5 hours, translating cleanly to 76 core 54–55-minute St. Edward sessions plus \~10 unit assessment/buffer sessions and 10 pre-exam review sessions).
  * Exam is skill-weighted across Analyze Risk (25%–40%), Mitigate Risk (25%–40%), and Detect Attacks (25%–40%), with Skill 4 (Collaborate, including using and verifying AI tools against non-AI primary sources) integrated across classwork.
  * Labs explicitly scaffold the multi-source Device Security Analysis FRQ (one question, 30% of the exam score, 50 minutes): security policies (AUP), firewall rule tables, Unix file permissions (ls -l / chmod), authentication logs, web-server logs, and system activity logs (sudo, package updates, firewall service changes). The CED's sample uses six sources; the exam promises only "several".
* **Full-Year Session Math (\~96–97 Pre-Exam + \~11–12 Post-Exam Sessions, assuming early-May exam like May 5 with \~15–16 Q4 pre-exam sessions):**
  * **Quarter 1 (27 sessions):** Unit 1 (7) + Unit 2 (14) + Unit 3 Launch: 3.1 Networking Primer (2) + Assessments/Buffer (4).
  * **Quarter 2 (27 sessions):** Unit 3 Remainder (17) + Unit 4 Start (7) + Assessments/Buffer (3).
  * **Quarter 3 (27 sessions):** Unit 4 Remainder (9) + Unit 5 Part 1 (15) + Assessments/Buffer (3).
  * **Quarter 4 Pre-Exam (15–16 sessions):** Unit 5 Finish (5) + Unit 6A AP Exam & Mock FRQ Bootcamp (10) + Buffer (0–1).
  * **Quarter 4 Post-Exam (\~11–12 sessions):** Unit 6B Post-Exam Applied Cyber Defense Capstone / Blue-Team CTF.
* **Three-Tier Delivery Model (100% Browser-Native Across Lab PCs & Chromebooks):**
  * **Web-Native Interactives (Svelte/Astro in Skynest v4):** Stateful visual simulators for phishing triage, risk matrices, physical floorplans/badge logs, packet flow and network attacks, network segmentation, firewall ACL precedence, hash/salt rainbow tables, log hunting, and input sanitization.
  * **Phosphor Locked-Down Bash Sandbox:** Verified coreutils (ls, chmod, grep, sort, uniq, sha256sum) and openssl pre-installed in Phosphor's bash and Python images—supporting real Linux permissions, log filtering, file-integrity hashing, and CED Topic 5.4 OpenSSL asymmetric crypto commands with zero VM friction. Local WSL/VMs remain optional strictly for the post-exam capstone.
  * **Analysis Packets & Review Sets:** Scenario dossiers, policy audits, AI-verification labs, and unit-ending Review & Practice Sets (one-page `kind: review` activities with one pager step per part: 1–3 star investigations with 1-star "Where to Start" scaffolding, Config/Rule Fix drills, Mini-FRQs, and timed MCQs).

## Unit 1: Introduction to Security (7 Core Sessions — CED \~10 Periods)

| # | Activity | Kind | Sessions | CED Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 1.1 | Social Engineering & Phishing Triage | Lab | 2 | 1.1 | Interactive (PhishingTriage): Inspect spoofed domains, urgency cues, and malicious links; explain influence tactics and victim impacts (Scenario 1A). |
| 1.2 | Weak Authentication & Suspicious Logins | Lab | 1 | 1.2 | Analysis Packet + Log Snippet: Spot password-attack signs in router/login logs (Scenario 1B); strengthen credentials and MFA habits. |
| 1.3 | Adversaries & Public Wi-Fi Risks | Lesson | 2 | 1.3 | Analysis Packet: Adversary categories (script kiddies, hacktivists, insiders, criminal groups, cyberterrorists); evil-twin, on-path, and rogue hotspot attacks; HTTPS/VPN habits (Scenario 1C). |
| 1.4 | AI-Based Cyberattacks | Lesson | 1 | 1.4 | Analysis Packet: AI-written phishing, deepfakes, voice cloning; verifying AI claims against reputable non-AI sources (Scenario 1D). |
| 1.5 | Using AI in Cyber Defense | Lab | 1 | 1.5 | AI-Audit Lab: Use an AI assistant to review a sample config/code snippet, then verify and critique its recommendations as a human defender (Scenario 1E). Review: 1.5a Unit 1 Review & Practice Set (Phishing/Login Triage, AI-Verification Check, Timed MCQs). |

## Unit 2: Securing Spaces (14 Core Sessions — CED \~21 Periods)

| # | Activity | Kind | Sessions | CED Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 2.1 | Cyber Foundations: Adversaries, Attack Phases & CIA | Lesson | 3 | 2.1 | Packet + Diagrams: Adversary motives, all 6 phases of a cyberattack, social engineering taxonomy, and the CIA Triad. Opt: 2.1a Foundation: Attack-Phase Vocabulary & Case Sort. |
| 2.2 | Risk Assessment, Controls & Defense in Depth | Lab | 3 | 2.1 | Interactive (RiskMatrix): Likelihood x Impact scoring, risk-management strategies, preventative/detective/corrective controls, and layered Defense in Depth. |
| 2.3 | Physical Vulnerabilities & Risk Documentation | Lab | 3 | 2.2 | Interactive (FloorplanMonitor) + Dossier: Tailgating, piggybacking, shoulder surfing, dumpster diving, card cloning; auditing building plans to document physical risk (Scenario 2A: Xtensr Labs). |
| 2.4 | Protecting Physical Spaces | Lesson | 2 | 2.3 | Interactive (FloorplanMonitor): Managerial controls (visitor logs, escorts, AUP) and layered physical mitigations (mantraps, locks, fencing, badges). |
| 2.5 | Detecting Physical Attacks & Badge-Log Forensics | Lab | 3 | 2.4 | Interactive (FloorplanMonitor + Badge Logs): Camera/sensor placement, blind spots, false alarms, and correlating badge-swipe timestamps to detect breaches. Review: 2.5a Unit 2 Review & Practice Set (Floorplan Audit, Risk Documentation Briefs 1–3 stars, Timed MCQs). |

## Unit 3: Securing Networks (19 Core Sessions — CED \~26 Periods)

| # | Activity | Kind | Sessions | CED Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 3.1 | Networking Primer for Defenders | Lesson | 2 | Prep | Interactive (PacketRouterSim — Defender View) + Reference Sheet: IP vs. MAC addresses, client/server flow, and core exam ports/protocols (FTP 21, SSH 22, DNS 53, HTTP 80, HTTPS 443, SMB 445, MySQL 3306, RDP 3389, VNC 5900). Opt: 3.1a Foundation: Port & Protocol Drill. |
| 3.2 | Network Vulnerabilities & Attacks | Lab | 3 | 3.1 | Interactive (PacketRouterSim — Attack Scenarios): On-path, ARP poisoning, MAC flooding, DNS poisoning, DoS/DDoS/Smurf; assessing and documenting network risk. |
| 3.3 | Managerial Controls & Wireless Security | Lesson | 2 | 3.2 | Config Audit Packet: Router/switch/VPN/wireless security policies, WPA3 encryption, MAC filtering, beacon frames, and hardening a small-office AP. |
| 3.4 | Network Segmentation | Lab | 2 | 3.3 | Interactive (NetworkSegmenter): Designing subnets, VLANs, and screened subnets (DMZs) to contain lateral movement and isolate public-facing servers. |
| 3.5 | Firewalls & Access Control Lists (ACLs) | Lab | 5 | 3.4 | Interactive (FirewallACLSim): Stateless vs. stateful vs. NGFW, perimeter/internal/DMZ placement, ACL rule precedence, first-match evaluation, implicit deny, and writing/fixing allow/deny rules (direct FRQ prep). Opt: 3.5a Challenge: Multi-Zone ACL Debugging. |
| 3.6 | Detecting Network Attacks: NIDS, NIPS, SIEM & Logs | Lab | 5 | 3.5 | Interactive (LogHunter): NIDS vs. NIPS vs. SIEM, signature vs. anomaly vs. hybrid detection, AI threat detection, false positives/negatives, and hunting ARP/DNS/DoS IoCs in network logs. Review: 3.6a Unit 3 Review & Practice Set (Firewall Rule Fix, Network Log Hunt, Mini-FRQ #1, Timed MCQs). |

## Unit 4: Securing Devices (16 Core Sessions — CED \~23 Periods)

| # | Activity | Kind | Sessions | CED Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 4.1 | Device Types, Malware & Vulnerabilities | Lesson | 4 | 4.1 | Analysis Packet: Servers, PCs, mobile, and embedded/IoT devices (Scenario 4A: Connected Farm Equipment); malware types (virus, worm, trojan, ransomware, rootkit, fileless); risk documentation. |
| 4.2 | Hashing, Salting & Password Attacks | Lab | 3 | 4.2 | Interactive (HashSaltExplorer): Fixed-length cryptographic hashes, avalanche effect, why salting stops rainbow tables; comparing password spraying, credential stuffing, brute force, and dictionary attacks. |
| 4.3 | Authentication Factors, MFA & Login Policies | Lesson | 2 | 4.2 | Policy/Config Packet: Knowledge, possession, biometric, and location factors; MFA trade-offs; account lockout and password-history login policies. |
| 4.4 | Protecting Devices: Policies, Patching & Host Firewalls | Lab | 3 | 4.3 | Interactive (FirewallACLSim — Host Mode) + Policy Audit: AUP, password/software-install policies, anti-malware limits, patch management, and host-based firewall ACLs. |
| 4.5 | Detecting Device Attacks & Auth-Log Forensics | Lab | 4 | 4.4 | Interactive (LogHunter) + Phosphor Bash (grep): Host-, file-, and behavior-based IoCs; evaluating detection trade-offs; citing timestamps/IPs to distinguish password spraying vs. credential stuffing in auth logs (direct FRQ Part B prep). Review: 4.5a Unit 4 Review & Practice Set (Auth-Log Investigation, Host ACL Fix, Mini-FRQ #2, Timed MCQs). |

## Unit 5: Securing Applications and Data (20 Core Sessions — CED \~30 Periods)

| # | Activity | Kind | Sessions | CED Map | Delivery Mode & Focus / Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 5.1 | Application & Data Vulnerabilities | Lab | 3 | 5.1 | Interactive (InputSanitizerLab — Attack View): File vulnerabilities, SQL injection, XSS, buffer overflow, and directory traversal (../); documenting application risk. |
| 5.2 | Data Classification & Access Control Models | Lesson | 3 | 5.2 | Analysis Packet: Data states (at rest, in transit, in use), regulated data (PII, PHI, PCI), crypto/app policies, and comparing RBAC, RuBAC, DAC, and MAC (Bell-LaPadula). |
| 5.3 | Linux File Permissions & chmod Lab | Lab | 3 | 5.2 | Phosphor Bash Sandbox: Reading ls -l permission strings (owner/group/other rwx) and writing symbolic (ug+rx, o-rwx) and octal chmod commands to lock down a multi-folder server (direct FRQ Part C prep). Opt: 5.3a Foundation: chmod Permission Drills. |
| 5.4 | Symmetric Cryptography | Lab | 3 | 5.3 | Interactive (CipherKeyLab) + Phosphor Bash (openssl enc): Protecting stored data, symmetric key distribution, keyspace and why weak ciphers fail, AES fundamentals. |
| 5.5 | Asymmetric Cryptography & OpenSSL Lab | Lab | 3 | 5.4 | Phosphor Bash Sandbox (openssl): Public/private key pairs, RSA vs. ECC, key length, and hands-on openssl genrsa, rsa -pubout, and pkeyutl -encrypt/-decrypt partner key exchange. |
| 5.6 | Protecting Applications & Input Sanitization | Lab | 2 | 5.5 | Interactive (InputSanitizerLab — Defense View): Secure by design, secure by default, and input validation/sanitization to block SQLi, XSS, and directory traversal. |
| 5.7 | Detecting App/Data Attacks, Integrity & Logs | Lab | 3 | 5.6 | Phosphor Bash (sha256sum) + Interactive (LogHunter): Accounting/logging, honeypot decoy files, DLP, verifying file integrity with hashes, and spotting SQLi, XSS, buffer overflow, and ../ traversal in web-server logs (direct FRQ Part E prep). Review: 5.7a Unit 5 Review & Practice Set (chmod/OpenSSL Verification, App-Log Hunt, Mini-FRQ #3, Timed MCQs). |

## Unit 6: AP Exam Bootcamp & Post-Exam Capstone

| # | Activity | Kind | Sessions | Focus & Delivery Mode |
| :---- | :---- | :---- | :---- | :---- |
| 6.1 | Skill Category MCQ Sprints (Analyze / Mitigate / Detect) | Lesson | 4 | Pre-Exam (Q4): Timed AP-style MCQ sets + AP Classroom Progress Check analysis targeting high-miss topics across Units 1–5. |
| 6.2 | Full Multi-Source Mock FRQ Labs (Device Security Analysis) | Review | 6 | Pre-Exam (Q4): Two full timed multi-source Device Security Analysis FRQs (AUP + Firewall ACLs + ls -l/chmod + Auth, Web-Server & System Logs) with peer rubric scoring and targeted repair. |
| 6.3 | Post-Exam Capstone: Blue-Team Incident Response & CTF | Project | 11–12 | Post-Exam (Q4): Team-based cyber defense investigation / Capture the Flag using Phosphor bash (plus optional local WSL/VM packet analysis or live Linux hardening lab). |

## Interactive vs. Phosphor Build Summary (ap-cyber)

* **Web-Native Interactives (Svelte/Astro — 10 components, heavily reused):** PhishingTriage (1.1), RiskMatrix (2.2), FloorplanMonitor (2.3–2.5), PacketRouterSim (3.1–3.2; shared with AP CSP 4.2, adding a Defender View and attack scenarios), NetworkSegmenter (3.4), FirewallACLSim (reused in 3.5 & 4.4), HashSaltExplorer (4.2), LogHunter (reused in 3.6, 4.5, & 5.7), InputSanitizerLab (5.1 & 5.6), and CipherKeyLab (5.4).
* **Phosphor Bash Environment:** Uses existing coreutils (ls, chmod, grep, sort, uniq, sha256sum) and openssl in Phosphor's bash/Python images with pre-seeded workspace templates for 4.5, 5.3, 5.4, 5.5, and 5.7.

