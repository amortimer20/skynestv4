# Skynest v4: 2027-28 Curriculum Blueprints

**Status:** Blueprints locked in for 4 of 5 courses; Game Design is being rewritten from scratch and will be the first course built. `course.yaml` / `unit.yaml` skeletons exist for every course. | **Target Launch:** 2027-28 School Year

# 1. Cross-Course Standards & Constraints

* **Audience & Scope:** Student-first delivery for sole classroom delivery (St. Edward High School). External teacher-support documentation is deferred until after all student curriculum is complete.
* **Course Roster & Schedule:**
  * **One-Semester Electives:** Computer Engineering, Game Design, Engineering Design & Fabrication. Each runs 2 quarters (\~8 weeks/quarter, \~27 one-hour sessions per quarter; \~54-55 usable minutes per session). Plan 23–26 core sessions per quarter, leaving 1–4 buffer sessions. Each elective quiz uses half a buffer session, so 0.5–3 catch-up sessions remain per unit after quizzes; each unit's Quizzes line shows what its quizzes use.
  * **Full-Year Courses:** AP Computer Science Principles (AP CSP), AP Cybersecurity.
* **In-Class vs. Chromebook Workflow:** Coding/hardware/Unity/makerspace labs happen in class on lab workstations and physical kits. Out-of-class work runs on student Chromebooks via Phosphor (the browser coding platform, which runs every course language), browser-based LibreSprite, and reading/debugging packets.
* **House Style & Platform Conventions (Skynest v4):**
  * **Voice:** Clean Lab Manual + Task-First Minimalist.
  * Optional activities attach directly beneath the core lesson they support using sub-letter numbering (e.g., 1.7a, 2.10a) with kinds: Foundation, Challenge, or Enrichment. A Review that sits after a lesson (an elective quiz study guide or an AP unit Review Set) also takes the next free sub-letter.
  * **Pattern A Challenge Sets:** Single-page TaskPager packets (Intro -> Debug Check -> tiered "Pick N" code briefs with 1-star "Where to Start" scaffolding -> optional Enrichment). In Q1, weekly packets start in Week 2 so freshmen get an easy first week; in Q2, cadence adapts by course (weekly starting Q2 Week 1 in Game Design; targeted/occasional in Computer Engineering Unit 2). Packets pause during Group Projects.
  * **DLC Enrichment Pattern:** Optional "DLC" add-ons ("juice" and bonus features) attached to projects so fast finishers can go deeper without overloading core pacing.
  * **Elective Quizzes:** About 20 minutes in Blackbaud, mostly multiple choice plus one read-the-code (or read-the-drawing) question, given at the start of a session; the rest of the session continues that day's activity. Each quiz uses half a buffer session. The night before, students work through a `kind: review` activity on their Chromebook (a study guide with practice questions), so the review takes no class time. Each unit lists its quizzes under its table.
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

**Status:** Being rewritten from scratch; this blueprint will be revisited before the course is built (first course to build).

* **Audience:** Ground-level one-semester elective (predominantly 9th–10th grade with some upperclassmen; treated as true beginner coding level; 2 quarters × \~27 sessions). Group summatives capped at 8 sessions each.
* **Tech Stack & Workflow:**
  * **2D All Semester:** Core curriculum is 100% 2D; optional Unit 3 houses bonus games and an Intro to 3D sandbox strictly as enrichment.
  * **Engine:** Unity 6.7 LTS for 2027–28 (supported through December 2028). Revisit Unity 7 for 2028–29 once it has an LTS release.
  * **Input System:** Modern UnityEngine.InputSystem using direct polling (`Keyboard.current`, `Mouse.current`) — skipping Input Action Maps and custom event handlers for beginners.
  * **C# Progression:** Learn C# through Unity scripts first, reinforced with aligned weekly Pattern A out-of-class packets in Phosphor (C# on Chromebooks). Physics Launcher aiming stays strictly vector-based (no trigonometry in Week 2).
  * **Pixel Art & Starter Packs:** Introduced in class via a dedicated 1-session lab (1.6 Pixel Art & Sprite Pipeline) between Build 1 and Build 2 so students learn browser-based LibreSprite ("mod before you make": 4 core tools, 16x16/32x32, locked 4–8 color palettes, Export as PNG) and Unity pixel-art import settings (PPU 16/32, Filter Mode: Point, Compression: None) before any at-home art tasks. Offer 3–4 rich custom theme starter packs per build (rebuilt fresh with scripts in Phase 4/5 using Antigravity and PixelLab.ai MCP / NanoBanana 3).
  * **Chromebook Packet Cadence:** Weekly Pattern A packets (\~30–40 min total, paused during both Group Projects). Q1 Week 1: none (easy first week). Q1 Week 2 (1.4a): Phosphor C# only (no cold-start LibreSprite at home). Q1 Weeks 3–5 and Q2 Weeks 1–4: Phosphor C# + 15-minute browser LibreSprite progression (tile import covered inside 2.1; 2-frame horizontal strip slicing covered inside 2.3).
  * **Game Design Foundation:** Explicitly pair engine/C# skills with design principles (Core Loop, Affordance, Risk vs. Reward, Silhouette/Contrast/Readability, Game Feel/"Juice", Difficulty Curves, 4-Step Level Design, Blind Playtesting & Iteration). Use v4 grouped glossaries (Design terms vs. Unity terms) and playable `<PlayableGame>` examples.
  * **3-Lane DLC Enrichment System:** Optional add-on enrichment activities attached to the final core lesson of each build (a: Juice, b: Mechanic, c: Art/Content) so fast finishers go deeper without bloating core pacing.

## Unit 1: Core Loops, Physics & Arcade Foundations (25 Core Sessions + 2 Buffer = 27 Sessions)

| # | Activity | Kind | Sessions | C# & Unity Focus | Design Concept & Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 1.1 | What Makes a Game? | Lesson | 1 | Playable `<PlayableGame>` dissection (zero code) | Core loop, rules, affordances, goals |
| 1.2 | Inside Unity & First Script | Lesson | 1 | Editor layout, GameObjects, Transform, Start()/Update(), Inspector variables | Feedback & tuning via exposed values |
| 1.3 | Physics Sandbox (Build 1: Physics Launcher) | Lab | 2 | Rigidbody2D, Collider2D, PhysicsMaterial2D, tags | Affordance, predictability, physical toys |
| 1.4 | Aim & Launch (Build 1) | Lab | 2 | Mouse.current, Vector2, AddForce(), if statements, clamping power (vector-based aiming, no trig) | Risk vs. reward, kinesthetic feedback. Opt: 1.4a Challenge Set 1 (Wk 2: Phosphor C# Basics/If only) |
| 1.5 | Goals, Reset & Tuning (Build 1) | Lab | 2 | OnCollisionEnter2D / OnTriggerEnter2D, score/win state, scene reset | Core loop & parameter tuning. DLCs: 1.5a Juice (Trajectory Dots & Trails), 1.5b Mechanic (Special Projectile), 1.5c Art (Custom Theme Swap & Bonus Target) |
| 1.6 | Pixel Art & Sprite Pipeline | Lab | 1 | Browser LibreSprite ("Mod Before You Make": 4 tools, locked 4–8 color palette, Export as PNG) + Unity import settings (PPU 16/32, Filter Mode: Point, Compression: None) | Silhouette, contrast & readability (modded sprite becomes player ship in 1.7) |
| 1.7 | Responsive Movement (Build 2: Arcade Shooter / Dodger) | Lab | 2 | Keyboard.current, Time.deltaTime, Vector2 movement, Mathf.Clamp bounds | Game feel & control responsiveness. Opt: 1.7a Challenge Set 2 (Wk 3: Phosphor C# Math/Bounds + 15-min LibreSprite 16x16 Collectible mod) |
| 1.8 | Prefabs, Shooting & Spawning (Build 2) | Lab | 2 | Prefabs, Instantiate(), Destroy(), cooldown & spawn timers | Action economy & pacing |
| 1.9 | Collisions, Score & Health (Build 2) | Lab | 2 | Trigger collisions, custom C# methods (TakeDamage(), AddScore()), UI text | Feedback loops & HUD clarity. Opt: 1.9a Challenge Set 3 (Wk 4: Phosphor C# Methods/Timers + 15-min LibreSprite 16x16 Hazard/Enemy) |
| 1.10 | Waves, Difficulty & Game Over (Build 2) | Lab | 2 | Scaling spawn/speed curves, bool isGameOver state, AudioSource.PlayOneShot | Difficulty curves & flow. DLCs: 1.10a Juice (Screen Shake, Hit Flash & Particles), 1.10b Mechanic (Power-Ups & Shield), 1.10c Art (Enemy Variety & High Score). Opt: 1.10d Challenge Set 4 (Wk 5: Phosphor C# State/Debug + 15-min LibreSprite 2-Frame Idle) |
| 1.11 | Group Project 1: Arcade Remix Jam | Project | 8 | Teams remix Build 1 or Build 2 with custom LibreSprite art + 2+ DLC-scale features | Scope discipline, Blind Playtest Day (Day 5), iteration & Showcase (Chromebook packets paused) |

**Quizzes:** Quiz 1 at the start of 1.6 (covers 1.1–1.5). Quiz 2 at the start of 1.11 (covers 1.6–1.10). Together they use 1 buffer session.

## Unit 2: Level Design, Game Feel & Original Games (24 Core Sessions + 3 Buffer = 27 Sessions)

| # | Activity | Kind | Sessions | C# & Unity Focus | Design Concept & Optional Pairings |
| :---- | :---- | :---- | :---- | :---- | :---- |
| 2.1 | Tilemaps & World Building (Build 3: 2D Platformer) | Lab | 2 | 2D Tilemap, Tile Palette (including 16x16 LibreSprite tile import), TilemapCollider2D, sorting layers | Visual hierarchy, figure-ground contrast |
| 2.2 | Jumping & Ground Checks (Build 3) | Lab | 2 | Physics2D.OverlapCircle / ground-check booleans, gravity scale | Precision platforming & spatial clarity. Opt: 2.2a Challenge Set 5 (Q2 Wk 1: Phosphor C# Booleans/Methods + 15-min LibreSprite 16x16 Ground/Wall Tile Mod) |
| 2.3 | Game Feel & 2-Frame Animation (Build 3) | Lab | 2 | Coyote time, jump buffering / variable jump height, camera follow, sprite flip & slicing a 2-frame horizontal strip from LibreSprite | "Juice" & invisible player forgiveness |
| 2.4 | Collectibles, Checkpoints & Hazards (Build 3) | Lab | 2 | Respawn position tracking, trigger hazards, persistent/resetting state | Risk-reward placement & checkpoint pacing. Opt: 2.4a Challenge Set 6 (Q2 Wk 2: Phosphor C# State/Timers + 15-min LibreSprite 2-Frame Hero) |
| 2.5 | Patrolling Enemies & Lists (Build 3) | Lab | 2 | `List<Transform>` waypoints, for/foreach loops, Vector2.MoveTowards | Telegraphing & enemy readability. Opt: 2.5a Challenge Set 7 (Q2 Wk 3: Phosphor C# Lists/Loops + 15-min LibreSprite 2-Frame Enemy) |
| 2.6 | Level Design Lab & Blind Playtest (Build 3) | Lab | 2 | Day 1: Build original platformer stage; Day 2: Blind peer playtest, observation notes & revision | 4-Step Level Design (Introduce, Develop, Twist, Climax). DLCs: 2.6a Juice (Parallax & Camera Polish), 2.6b Mechanic (Double Jump/Dash & Moving Platforms), 2.6c Art (Custom Tileset & Secret Room) |
| 2.7 | Menus, Scene Flow & WebGL Export | Lab | 2 | Title/Win/Game Over scenes, SceneManager, UI buttons, audio polish, playable WebGL build | Onboarding, player flow & shipping a complete game. Opt: 2.7a Challenge Set 8 (Q2 Wk 4: Pre-Capstone Phosphor C# Debug + Capstone Palette & Hero Sprite Prep) |
| 2.8 | Pre-Capstone Design Sprint | Lesson | 2 | Project setup, asset inventory, greybox scene structure | One-Page GDD, Minimum Viable Game scoping, cut-list discipline |
| 2.9 | Group Project 2: Original 2D Game | Project | 8 | Original 2D game from pitch to playable WebGL build with custom LibreSprite art | Greybox first (Day 1), Blind Playtest Day (Day 5), polish & Arcade Showcase (Chromebook packets paused) |

**Quizzes:** Quiz 1 at the start of 2.5 (covers 2.1–2.4). Quiz 2 at the start of 2.8 (covers 2.5–2.7). Together they use 1 buffer session.

## Unit 3: Bonus Games & 3D Sandbox (100% Optional Enrichment)

| # | Activity | Kind | Focus |
| :---- | :---- | :---- | :---- |
| 3.1 | Sokoban: Grid-Based Puzzle |  | Tile/grid coordinates, turn-based push validation, win-condition loops, undo/reset, puzzle design |
| 3.2 | Intro to 3D in Unity |  | 3D viewport & lighting, Vector3, Rigidbody, simple 3D obstacle/collector sandbox |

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

