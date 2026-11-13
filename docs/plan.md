# Skynest v4: Project Plan

Skynest v4 rebuilds skynest.nexus from scratch for the **2027–28 school year**. It starts from an empty repository. Nothing from the old site carries over automatically; the instructor moves content across by hand, as they decide it fits.

The current site (`skynest-nexus`) keeps serving the 2026–27 school year and is never touched by this work.

## Why now

- **AP Computer Science Principles is changing.** It becomes a course about building software with AI. The College Board will limit which programming languages it allows in 2028, and will name them in summer 2027.
- **AP Cybersecurity is new.** There are almost no published textbooks or test prep for it, so this site may end up being its textbook.
- **Keeping Google Workspace files in step with the site has been a constant headache.**
- **Fixed activity templates have become limiting.**
- **Students like the cyber theme** and want to keep choosing their own color.

## Principles

1. **Teaching content lives on the site. Assessments live in Google Drive.** Nothing is kept in both places. Google Classroom posts link to site pages instead of copying them.
2. **Every fact is written once.** Titles, ordering, time estimates and links are each written in one place, and every page that shows them reads them from there.
3. **Activities aren't forced into one shape.** Every activity fills in the same few required fields; its body can be laid out however suits the activity.
4. **Interactive where it helps understanding.** Animated and interactive content shares one design framework, so every interactive looks and behaves alike.
5. **The instructor owns the code.** Use few dependencies. Bootstrap, not Tailwind or shadcn. Before hand-building anything, check whether Astro already does it.
6. **Calm pages for reading, bold pages for navigation.** The more reading a page asks for, the calmer it looks. See [design-system.md](design-system.md).
7. **Conventions are enforced by the build, not by memory.** A rule that can be checked automatically fails the build, and the error names the file.
8. **Written for any programming language.** AP CSP's concepts are written so the language-specific code can be swapped in after the College Board names the languages in summer 2027.

## Phases

| Phase | What it produces | Done when |
|---|---|---|
| **0. Foundations** | An empty Astro project with MDX, the content collections config, Bootstrap 6, and a deploy pipeline. | `npm run build` produces a deployable site with one placeholder page. |
| **1. Design system** | Color, font and shape variables (design tokens); the core components; a gallery page showing every component; the theme settings. | The gallery page shows every component in every accent color and every background, and has been checked on a classroom projector and a Chromebook. |
| **2. Content model** | Schemas for courses, units, activities, decks and glossary terms; one route file per content type; generated index and navigation pages. | Adding an activity is one MDX file, and the course index, unit page and previous/next links update themselves. |
| **3. Pilot unit** | One complete unit: its activities, a slide deck, a check-yourself question, and one interactive. | A student could work through the unit from the site alone. |
| **4. Slides** | Reveal.js integration, slide components, and the projector theme for slides. | The pilot unit's deck can be presented: morphs and click-to-reveal steps work, and its interactives respond correctly while the slide is scaled. |
| **5. Courses** | The rest of each course, plus whatever the instructor brings over from the old site. | Ongoing. |
| **6. Launch** | The domain switched to the new site, redirects from old URLs, and the old site retired. | Students on the first day of 2027–28 land on v4. |

### Status (2026-11-09)

- **Phase 0 is done.** The project builds with Astro 7, MDX, Bootstrap 6 alpha, Reveal.js and Svelte, and `npm run check` type-checks it.
- **First passes of phases 1 to 4:**
  - **Design system:** tokens, the Bootstrap mapping, the settings page and the gallery.
  - **Content model:** five collections and the route files.
  - **Sample course:** Python Fundamentals, Unit 1. Five activities, one per format (tutorial, investigation, build, debug, review), plus a deck and a glossary.
  - **Slides:** Reveal integration with morphs, click-to-reveal steps and speaker notes.
  - **Build checks:** links, placeholders, spelling, code fences, spacing and token contrast run after every build and fail it (see [architecture.md](architecture.md#build-checks)).
- **Not done yet:**
  - interactive components;
  - testing on a projector and a Chromebook;

Phases 1 and 2 can overlap. Phase 3 is the real test of both: run it early, and expect it to change both.

### Timing anchors

- **Summer 2027:** the College Board names the AP CSP languages. AP CSP's language-specific examples wait for this. Everything else about the course doesn't.
- **Before the 2027–28 school year starts:** launch.

## Decisions so far

| Decision | Notes |
|---|---|
| Keep the name **Skynest** and the domain **skynest.nexus** | Students recognize it, and it fits the cyber theme. Tech Club becomes one section of the site; courses come first. |
| New repository, fresh history | The old repo's `.git` carries about 37.5 MB of republished workspace ZIPs. Don't repeat that: generate large downloads at deploy time instead of committing them. |
| Astro, with MDX for content and `.astro` for layouts and components | See [architecture.md](architecture.md). |
| Bootstrap 6 (currently `6.0.0-alpha.1`) | Pin the exact version. The site's own styling sits in its own layer on top. |
| Bootstrap is used as compiled CSS, themed only through CSS variables | No Sass build. See [architecture.md](architecture.md#theme). |
| Reveal.js for slides | Confirmed 2026-11-09. Its morphs and click-to-reveal steps are central to how the decks teach. |
| Svelte for interactive islands | Confirmed 2026-11-09. |
| A sample course, Python Fundamentals, to build and test against | Not taught. Shows in dev only, never in a production build. |
| Interactive components and Mieru are deferred | Design the shared animation framework when that work starts. |
| Activities can show one task at a time | Decided 2026-11-09. An Intro step (title, deck, objectives), then each `##` section alone. On by default since 2026-11-13; `tasks: false` turns it off. |
| The deck plays inside the activity page | Decided 2026-11-09, at the top of the page (the Intro step with tasks on), with a full-screen button. |
| No sidebar on activity pages | Decided 2026-11-09. The path bar is the way back. |
| No unit pages; no previous/next activity links | Decided 2026-11-11. Unit pages added a confusing extra level; the course page lists everything. Students choose activities there, and an activity ends without a "next activity" button. |
| Instructor material (`course-docs`) is out of scope for now | |
| Hosting: Firebase Hosting | Decided 2026-11-13, project `skynestv4`. Deploy with `npm run deploy`. See [architecture.md](architecture.md#hosting). |
| Course pages stay one list of units | Decided 2026-11-13: no quarter headings for now. |

## Open questions

- **Which courses run in 2027–28?** AP CSP and AP Cybersecurity are certain. AP CSA, FoCE, Engineering, Game Design and the Lua course are still to be confirmed.
- **Audience:** is the site only for St. Edward students, or could other teachers use it? This affects licensing, how much the site assumes about the school, and whether AP Cybersecurity material is written for outside readers.
- **The AP Cybersecurity course framework:** read the College Board's course and exam description before designing that course's units.
- **Bootstrap 6 alpha:** track each alpha release and re-check the design-system layer against it.
- **The pilot unit:** which one? An AP Cybersecurity unit tests the most new ground. A FoCE unit can reuse ideas proven on the old site.
