# Design System

The look of Skynest v4 is one cyberpunk theme that runs at **two volumes**: bold on navigation pages, calm on reading pages. Students choose an accent color and a background; everything else stays the same across the whole site.

This document comes from the mockup canvas "Skynest Cyberpunk Theme Mockups" (the **Unified** page; the **Explorations** page holds the four earlier directions). The mockups are a starting point, not a specification. When this doc and a mockup disagree, this doc wins.

## Volume by page type

| Page type | Volume | What's allowed |
|---|---|---|
| Home, course pages | **Loud** | Grid background, the ASCII logo (home page only) or the large display heading, cut-corner cards. Course pages list units as collapsible square-edged sections with one line per activity, not cards, so long courses stay short. Cards remain on the home page's course list. There are no unit pages. |
| Activities, readings, deck companion pages | **Calm** | Labels, the path bar, `##` heading markers, bracket frames. No background effects. One centered column with no sidebar. With tasks on, one task fills the view: just a label line, the progress bar, the task, and back / next. |
| Interactives inside a page | **Instrument** | Bracket frame, step readout, progress bar, dot-grid stage. Sits inside a calm page; never replaces it. |
| Settings | **Calm** | Where students change the theme: a dialog opened from the top bar's `/settings` on any page, so they never leave what they're reading. The light, unblurred backdrop lets them see each change on the page behind. `/settings` also exists as a page. |
| Slides | **Projected** | See [Slides](#slides) |

## Fonts

There are three font families and no others.

| Role | Font | Used for |
|---|---|---|
| Display | Chakra Petch 600/700 | Page titles, section headings, and the logo in the top bar |
| Mono | JetBrains Mono 500/700 | Labels, paths, code, buttons, readouts, step numbers |
| Body | IBM Plex Sans 400/500/600 | Everything students read |

Students can switch reading text to mono in settings. Body text is never mono by default. Code elements disable font ligatures so operators like `==` and `!=` render as literal characters rather than stylized glyphs.

**Label style** is the thread that ties every page together: mono, 13px, all capitals, letter spacing 0.16em, muted color. For example: `OBJECTIVES`, `STEP 2 / 4`, `RESUME`, `CHECK YOURSELF`.

## Shapes carry meaning

| Shape | Means | Used on |
|---|---|---|
| **Cut corner** (one corner clipped at 45°) | "This goes somewhere" | Cards, buttons, the back / next task buttons, the accent swatches on /settings |
| **Bracket corners** (four L-shaped corner marks) | "Look here" | Objectives, interactive frames, key figures, the settings preview |
| **Square edges** | Everything else | Code blocks, tables, the embedded deck |
| **Left edge only** (a 3px colored bar) | An aside | Callouts (tip: accent; warning: amber) |
| **No box** | Lists | Numbered steps: accent numbers, no border, so a code block in a step is never a box inside a box |

No rounded corners.

## Color

### Backgrounds

| Name | Page | Surface | Line | Text | Heading | Muted |
|---|---|---|---|---|---|---|
| Midnight (default) | `#08070D` | `#0F0D17` | `#2A2639` | `#DAD7E4` | `#FFFFFF` | `#9A96AB` |
| Nebula (close to the old site) | `#1B1728` | `#0F0C1A` | `#2A2639` | `#DCD8EA` | `#FFFFFF` | `#A49FBA` |
| Projector (light) | `#F4F5F8` | `#E3E5EC` | `#C9CCD6` | `#22202B` | `#0A0910` | `#5D5A6B` |

The top bar is always `#000000` on the dark backgrounds. Its wordmark is `$ skynest_`: a shell-prompt `$` in the muted gray (the character the home banner is drawn with), `skynest` in the accent, and the blinking cursor. Chosen 2026-11-23 from a mock-up (https://claude.ai/artifact/57RGA3sViot97JsYiNVj7u); a longer prompt like `skynest:~$` wrapped the bar to two lines on phones.

### Accents

A student picks one accent. Each accent comes with a fixed **partner** color, and a darker version used on Projector.

| Accent | Dark backgrounds | Projector | Partner |
|---|---|---|---|
| Cyan (default) | `#2EE6E6` | `#007175` | Magenta |
| Magenta | `#FF4FA3` | `#B8155A` | Cyan |
| Lime | `#8CFF4F` | `#2A740D` | Violet |
| Blue | `#5C9BFF` | `#1E5BCC` | Yellow |
| Violet | `#B98CFF` | `#6A3DC2` | Lime |
| Orange | `#FF9348` | `#A84500` | Blue |
| Yellow | `#FFE14D` | `#7D6200` | Magenta |

On Projector, the partner uses the Projector version of its color (Magenta's partner is `#007175`, and so on).

**Contrast, checked 2026-11-09:**
- **Dark backgrounds:** every accent is at least 5.75:1 against Midnight, Nebula and their surface colors.
- **Projector:** every accent is at least 5.32:1 against the Projector background and 4.61:1 against its surface (`#E3E5EC`), where inline code and callouts sit.
- **Text on an accent fill:** `#08070D` on the dark-background accents, and `#FFFFFF` on the Projector accents. Both are at least 5.80:1.

The Projector cyan, lime and yellow were darkened on 2026-11-09 (from `#007A7E`, `#2C7A0E` and `#806500`), because they fell below 4.5:1 on the Projector surface.

The build re-checks every pair whenever `tokens.css` changes, and fails below 4.5:1 (`build-checks/contrast.mjs`).

### Color roles

- **Accent:** the nav line, links, the active state, the current item, highlights, the main button, step numbers, the progress bar. **Not** inline code (bright text on a faint background) or the `##` heading markers (gray): decoration in every paragraph would drown out what students act on. (Decided 2026-11-11 after a student walkthrough found activities cluttered.)
- **Partner:** "new" and "needs attention" only. Examples: a new course, the Resume strip.
- **Status colors** never change with the accent, and always come with a text label (and an icon where there's room). Color alone must never carry the meaning, because a student who picks orange would otherwise mistake decoration for a warning.

| Status | Dark | Projector | Label |
|---|---|---|---|
| Warning | `#FFB547` on `#1C1608` | `#8A5300` on `#FFF2DC` | `WARNING` |
| Error / wrong | `#FF6B6B` | `#B3261E` | `NOT QUITE` |
| Success / right | `#5BE38C` | `#146530` | `CORRECT` |

### Code

Every code element has the same background: the Midnight surface, `#0f0d17`, with tab and title bars in `#15131f` and borders in the line color. That covers code blocks, output windows, `<Code />` snippets and code on slides. It stays dark on every background, Projector included, because the syntax colors (`tokyo-night`) are designed for dark. Output is told apart by its OUTPUT title bar, not by a different color. Font ligatures are disabled on all code elements (`font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0;`) so operators like `==`, `!=`, and `<=` display as literal characters. (Decided 2026-11-11: the theme's own gray, `#22272e`, didn't match the site.)

## Effects

Effects are rationed:

- **Glow:** the line under the top bar, the focused interactive, the main button of a region, and the heads of the course pages' light trails. Nothing else.
- **Grid background:** on loud pages only.
- **Light trails:** on the course page header grids only (`GridTrails.astro`, added 2026-11-09 on the home page; moved to course pages 2026-11-20, because the home page's animated ASCII banner is enough motion there). They glow only on dark backgrounds. Two to four accent-colored lines race along the grid lines and turn at random corners, fading out behind them. They sit behind the hero text, never above it, and draw nothing when Animations is off.
- **ASCII logo:** once, on the home page, in place of a Skynest.Nexus title (added 2026-11-18; the title is still there for screen readers). "SKYNEST" in text art, in the mono font. The letter faces are white and the depth around them blends from the accent into its partner color, left to right. Motion, in the style of Omarchy's screensaver (chosen from a mock-up, https://claude.ai/artifact/UhPCd5EjsFFaQGVn2tX56f, 2026-11-20): on load the characters start scrambled and lock in over about 1.5 seconds, once; then a bright band sweeps across every 12 seconds. With Animations off it simply appears. It scales down to fit its column, so on a phone it's small but whole. On Nebula the hero uses Nebula's own colors. On Projector it stays a Midnight band, because the glow and white sweep need a dark background (`.sn-dark-on-projector` in `tokens.css`). Chosen 2026-11-21 from a mock-up (https://claude.ai/artifact/6cSRFGWNZsz6jwDUsjoMKq); before that the band was Midnight on every background, which left a darker strip on Nebula. The art is plain keyboard characters only, because the mono font has no block characters. (Replaced the title shadow, one offset copy of the title in the accent.)
- **The blinking cursor** after the logo.
- **No scanlines, flicker or noise.**

Every effect respects the settings: **Glow off** removes all glow, and **Animations off** stops every animation. `prefers-reduced-motion` turns animations off by default.

## Theme settings

| Setting | Options | Default |
|---|---|---|
| Accent | The seven above | Cyan |
| Background | Midnight, Nebula, Projector | Midnight |
| Reading text | Sans, Mono | Sans |
| Glow | On, Off | On |
| Animations | On, Off | On, or Off when `prefers-reduced-motion` is set |

Settings are saved in the browser's `localStorage` only. There are no accounts and no student data. Saved settings are applied before the page first draws, so it never flashes the wrong theme. Every read and write is wrapped so the site still works when storage is blocked.

## Accessibility rules

- Text contrast is at least 4.5:1, labels included.
- Use real `<button>` and `<a href>` elements, never clickable `<div>`s.
- Click targets are at least 44px.
- A visible focus outline: 2px white, offset 2–3px.
- Meaning is never carried by color alone.
- Every interactive has a text fallback.

## Slides

Decks use the same tokens, adjusted for projection:

- **Projector is the default background for decks.** A key switches to Midnight. A deck embedded in an activity page uses the student's own background instead, so it matches the page around it.
- **No glow.** It doesn't show on a projector.
- **Fonts and type sizes are bigger** (to be decided after testing on the classroom projector).
- **Bootstrap layout is not used inside slides.** Reveal scales each slide as one fixed-size canvas, so slides get their own small set of layout styles.

## How it's built

- Every value above is a CSS custom property in `src/styles/tokens.css`.
- The theme layer maps those properties onto Bootstrap 6's own variables, so Bootstrap's components pick up the theme.
- Page content uses the site's own small set of classes and components, not Bootstrap utility classes, so a Bootstrap alpha upgrade touches the theme layer, not the content.
- The gallery page (phase 1) shows every component under every accent and background. It is the reference for checking the design.
