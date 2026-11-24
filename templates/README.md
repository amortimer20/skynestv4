# Activity templates

One starter file per activity kind. Copy one into `src/content/<course>/unit-<n>/`, rename it (`1-3-input-and-f-strings.mdx`), and replace everything in brackets. The `{/* … */}` comments are notes for you; they don't show on the page, but delete them once the activity is written.

The conventions behind them are in [docs/conventions.md](../docs/conventions.md). Start from a template, not from another activity.

| File | Kind |
|---|---|
| `lesson.mdx` | Lesson: new ideas in small pieces inside guided tasks |
| `lab.mdx` | Lab: apply what was taught, less hand-holding |
| `project.mdx` | Project: a multi-day build with milestones |
| `review.mdx` | Review: unit review and test prep |
| `foundation.mdx` | Foundation: optional extra practice |
| `challenge.mdx` | Challenge: a brief to turn into a program |
| `enrichment.mdx` | Enrichment: optional, beyond the required path |

**Not built yet:** these use the new kind names (`lesson`, `lab`, …), which the site doesn't accept until `content.config.ts` is updated. Until then, change `kind:` to one of today's kinds (`tutorial`, `build`, `project`, `review`, `challenge`) and the build will pass. This folder is outside `src/`, so nothing here is ever built or deployed.
