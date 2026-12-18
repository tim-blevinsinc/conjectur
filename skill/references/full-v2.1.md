---
name: modern-ux-ui
description: Use when designing, building, styling, animating or reviewing anything people see, hear, feel, read, watch, handle or play with, in any stack or medium, including web pages, app screens, dashboards, design systems, brand and design languages, AI or agent features; game menus, HUDs, inventories and maps; gamepad, keyboard and mouse, touch, TV (10-foot), remote, pen and XR input; layouts across phones, tablets, foldables, desktops, handheld PCs, TVs and large screens; icons, pictograms and controller glyphs; print, editorial, packaging, labels, finishes and texture; T-shirt and apparel graphics; signage, wayfinding and out-of-home; film titles and subtitles; slides; motion graphics; UI sound, sonic branding and haptics. Also use when picking typefaces, color, backgrounds, overlays or motion; when styling for a genre or mood (sci-fi, hip hop, minimalist, elegant, playful, horror); when reviewing accessibility, contrast, legibility or motion safety; or when something looks generic, dated, cluttered or "AI-made".
---

# Modern UX/UI

Knowledge as of 2026-12-13 (v2.1). Numbers trace to `sources.md` and the dated `research/` notes beside this file, when present. Deeper rules and code examples, when present: `references/<area>.md` (iconography, game-ui, viewports, sound-haptics-texture, design-language).

**Core principle:** decide on purpose. Every value (color, size, radius, duration, curve) comes from a token or a stated reason; generic work is what you get when nothing was decided. Motion is a first-class material, used a lot and done well. Anything people read, hear, handle, watch or play is a user experience: type, background, contrast, overlays, motion, sound, touch and clarity matter on a pack, T-shirt, billboard, subtitle or HUD as much as on a web page.

**How to read this:** rules are defaults; "must" marks a floor. Where good sources disagree, a **Fits:** line names the options and the context that favours each. Pick by context, record the pick in `DESIGN.md`, and test it.

## 1. Workflow (every time)

1. **Read the context.** `DESIGN.md`, tokens, theme or component library beat this skill's defaults; look at 2–3 existing screens or pieces first. Feed agents (and yourself) synthesized research findings, not raw feedback: designs from synthesized findings met 77.9% of criteria vs 69.5% from ~100 raw comments (NN/g, 2026-11-20).
2. **Answer the context questions (§2).** They pick the numbers.
3. **Name the mode.** *Operate* (apps, tools: calm, dense, fast). *Persuade* (landing: one big idea, one authored motion moment). *Read* (docs, editorial: type first, little motion). *Play* (games, playful brands: expressive, controls legible). *Glance* (shelf, OOH, signage: one message). *Watch* (film, video, slides: the edit sets the pace).
4. **Write a direction first** (5–8 lines): three adjectives (§14), palette (4–6 named OKLCH colors with jobs), type roles, density, radius, motion personality (§7.16), sound and haptic stance (§13), one signature element from the product's own content, and what you will *not* do.
5. **Build from tokens,** every state designed (§8.1).
6. **Look at it.** 375, 768, 1280px, light and dark, reduced motion, sound and haptics off, each animation full speed and slowed (§7.15); TV at real distance; physical and broadcast work at real size, distance and light (tape the proof up; watch video muted on a phone). Can't render? Say so; still check contrast math, syntax, token agreement, reduced-motion coverage.
7. **Run the checklist (§18)** and fix failures.
8. **Record decisions** in `DESIGN.md`: tokens as data; rules labelled *must / must not / should / should not* (agents follow labelled, specific rules far better than prose; Smashing, 2026-12-08); keys and focus target per interaction; forbidden combinations; a `motion` section. One-file job: a top comment.

## 2. Context first, any medium

Ask before choosing any size, color or motion:
1. **Who:** age, vision, color vision, hearing, motor, language, literacy, tactile need?
2. **How far:** nearest and farthest viewer; size for the far end.
3. **How long:** glance (<2s), pass, wait, read?
4. **Light and surface:** daylight, night, backlit, projector, glare, curved pack?
5. **Input:** mouse, keyboard, touch, gamepad, remote, pen, eyes, voice, none?
6. **Motion:** is the viewer moving; may the piece move; is there a reduced-motion setting?
7. **Rules:** WCAG, ADA §703, EU 1169/2011, FDA, roadside codes, broadcast limits, platform certification?
8. **Task and production:** what they do next; color profile, ink, bleed, resolution, frame rate, loudness; where you'll test at real size.
9. **Senses:** what is heard or felt (sound, haptics, texture, weight); does it all work with each off?
10. **Aesthetic:** genre or mood in three adjectives (sci-fi, hip hop, elegant…); what the style may change and what stays fixed (§14).

| Medium | Distance | Time | Type unit and floor | Motion | Rules |
|---|---|---|---|---|---|
| Web/app | 30–70cm | self-paced | px/rem; 16px body | yes, with reduced-motion path | WCAG 2.2 AA target |
| TV/console | ~3m | lean-back | 26px @1080p console; 29pt tvOS | fast focus moves | XAG, platform cert |
| Print | 30–40cm | self-paced | 10–12pt; accessible ≥12pt (14 recommended) | none | clear-print guidance |
| Packaging | shelf 1–2m, hand 30cm | ~6s at shelf | EU x-height ≥1.2mm; FDA pt | none | EU 1169/2011, FDA |
| Roadside OOH | 50–600+ft | ~7s; glances <2s | inches per foot (§11) | static frames only | FHWA/state, UK code |
| Wayfinding | 1–25m | seconds at a decision point | mm cap height per m | static | ADA §703, BS 8300 |
| Film/broadcast | screen | edit-paced | % of frame height | frames; flash limits | BT.1702, Ofcom, FCC |
| Vertical social | phone | often muted | ~4.2% of frame height | platform UI covers edges | platform safe zones |
| Slides | back row | ~3s glance | ≥18pt; ≥30pt projected | few builds | |
| XR | reading ≥1m | self-paced | visionOS 17pt; targets 60pt | no peripheral motion | platform HIG |
| Apparel | 1–5m, worn and moving | glance | by placement; fine lines fill in | none | care labels (ISO 3758) |

**Holds everywhere:** one focal point, 2–3 levels of hierarchy; contrast by lightness, not hue (greyscale check); mixed case; ragged-left text for instructional copy; 45–75 characters a line. **Changes:** units, color space, distance, time, light, motion rules, law.

## 3. Layout, spacing and viewports

- **Spacing (4px base, non-linear):** 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128; groups get 2–3× more space between than within; identical gaps everywhere read as a template.
- **Width:** reading column ~640–720px; app shells 1200–1440px. Grid for 2D, flex for 1D, `subgrid`, container queries; `100dvh` shells, `svh` heroes, `env(safe-area-inset-*)`.
- **Hierarchy:** one primary action per view; size, weight, contrast before color. **Density** is a token (controls 32 / 36 / 44px).
- **RTL:** logical properties; mirror slide direction, switch travel, arrows and progress origin with `:dir(rtl)`; not logos, play icons or clocks.
- **i18n:** room for +30–40% text in buttons, tabs, nav; pseudo-localize; CJK, Arabic, Indic fallbacks; looser line-height for tall scripts; never letter-space Arabic; `Intl` formatting.
- **Images:** dimensions or `aspect-ratio` always; `srcset`; `fetchpriority="high"` on the LCP image only; lazy below the fold.

### 3.1 Viewports

- **Lay out by available space** (container, size class), not device; check height too (landscape phones are wide but short). Same features at every size, more or fewer shown. Android width classes (dp): <600, 600–839, 840–1199, 1200–1599, ≥1600; height <480, 480–899, ≥900; two panes need ≥840 wide *and* ≥480 tall. iPad apps survive any window size.
- **Reflow vs redesign:** reflow while input stays pointer or touch (phone ↔ tablet ↔ desktop); redesign when input or distance changes: pad or remote at ~3m gets a focus layout (shelves, side rail, paged lists, fixed detail panel); eyes + pinch a spatial one; share tokens and content, not layout.
- **Size by visual angle** across screens: px per degree = ppi × distance (in) × tan 1° ÷ CSS scale. Assumed distances: phone 17pt ≈32′, laptop 16px ≈20′, 1080p 55in TV at 2.5m 26px ≈23′, Deck 12px ≈12′ (why Deck text feels small); ~20′ feels like desktop.

| Viewport | Distance, input | Type, targets | Navigation | Use for |
|---|---|---|---|---|
| TV, large format | ~3m; remote, pad | from 24px, 5–6 sizes (§4); 66pt | shelves, rail, hero; focus grows into reserved gaps, 100–150ms | streaming, game libraries, stores, menus |
| Desktop | 50–70cm; mouse, keys | 16px; ≥24px | multi-pane, hover as extra, ⌘K | dense tools, strategy, map planning |
| Tablet, foldable | 30–45cm; touch, pen, pad | 16–17px; 44pt | two panes when tall and wide enough | reading, maps, card and strategy games |
| Phone portrait | ~30cm; one thumb | 44pt; 15mm in action; edge rows ≥9–10mm | content and actions mid-band, nav at edges, sheets | short sessions, one-thumb games, maps on the go |
| Phone landscape | two thumbs | 15mm action buttons | move left, camera and actions right, inside insets | action games, video |
| Handheld PC | ~40cm (assumed); pad, trackpads, touch | ≥12px (9 floor) | desktop layout, focus nav, bigger type | PC games, launchers |
| XR | ≥1m; eyes + pinch | 17pt; 60pt, centres 60pt apart | resizable windows; no peripheral motion | spatial apps |

- **Fits (phone actions):** centre-weighted (Hoober 2017: centre taps most accurate, ≈7mm vs ≈12mm in corners; grips shift) → primary actions mid-band, edge rows ≥9–10mm, irreversible ones away from edges; thumb-zone charts → a bottom bar for global nav. Mock both for virtual sticks.
- **Safe areas:** `viewport-fit=cover` + `max(16px, env(safe-area-inset-left))`; landscape games move HUD anchors by each device's insets, clear of edge gestures; TV has no `env()`: keep 5% (tvOS 60/80pt).
- **TV rows:** the next tile peeks equally at each edge; Back returns to the row's last tile, then the rail. **Fits (TV focus):** scale + border on image tiles, inversion on text lists. Deeper: `references/viewports.md`.

## 4. Typography

- **Web body** ≥16px (17 iOS-like, 19 GOV.UK); line-height 1.5 body, 1.1–1.25 headings; inputs ≥16px on mobile (stops iOS zoom).
- **Scale:** ~1.2–1.25 product UI, 1.333–1.5 marketing and editorial; 5–7 sizes.
- **Fluid type:** `clamp()` with rem bounds, max ≤ 2.5× min so zoom works (WCAG 1.4.4).
  ```css
  h1 { font-size: clamp(2rem, 1.2rem + 3.5vw, 4.5rem); line-height: 1.05; text-wrap: balance; letter-spacing: -0.02em; }
  p  { text-wrap: pretty; max-width: 68ch; }
  ```
- **Families:** at most two (display + quiet text face, or one variable family with real weight contrast), plus a mono only for code or data; editorial print may run three. No thin body weights.
- **"Unchosen" fonts:** Inter or Roboto with no display face; Space Grotesk, Geist, Instrument Serif, Fraunces by reflex. **No web fonts:** a system stack with character (`ui-serif, Charter, Georgia, serif`; `ui-rounded, system-ui`; `ui-monospace`).
- **Font loading without layout shift:** preload only the critical WOFF2; `font-display: swap` with a metric-matched fallback (or `optional`); subset.
  ```css
  @font-face { font-family: "Brand Fallback"; src: local("Arial");
    size-adjust: 104%; ascent-override: 92%; descent-override: 24%; line-gap-override: 0%; } /* measure, don't guess */
  body { font-family: "Brand", "Brand Fallback", system-ui, sans-serif; }
  ```
- **Details:** `tabular-nums` for data and timers; tighten big display tracking; real ’ “ ” … –.

| Medium | Body or minimum |
|---|---|
| Print | 10–12pt, leading 120–145%; accessible ≥12pt, 14pt recommended; large print ≥16pt (§11) |
| TV/console/PC game | 26px @1080p console, 18px PC, 28px Fire TV, tvOS 29pt (23 min), Steam Deck 12px (9px floor); scalable to 200% |
| Slides | ≥18pt floor; ≥30pt projected |
| Subtitles | 7–8% of frame height per line (16:9), ~4.2% (9:16); games ≥46px @1080p |
| Signs, OOH | from distance (§11) |

- **Caps** for short labels only: +5–12% tracking in print, +15% letter height on signs; tactile signs uppercase, visual signs mixed case.
- **Distance, small sizes, low vision:** large x-height (UKAAF ~2mm at 12pt), open counters, regular to bold; no hairlines, light, condensed, italic or script. **Reversed text** goes up a weight (print: and a size).
- **Fits (justification):** justified + hyphenated for long-form editorial in narrow columns; ragged right, no auto-hyphenation, for accessible, instructional, packaging and signage text.
- **Fits (measure):** 60–75ch screen; 45–75 characters print (66 ideal); 40–50 per column; 39–43 for large print (APH). Shorter at larger sizes and for low vision.

## 5. Color, backgrounds and overlays

- **Build in OKLCH**; derive states with relative color and `color-mix()`.
  ```css
  :root {
    color-scheme: light dark;
    --brand: oklch(64% 0.17 28);                       /* a real brand hue, not default indigo */
    --bg: light-dark(oklch(99% 0.004 90), oklch(17% 0.01 260));
    --surface: light-dark(oklch(100% 0 0), oklch(21% 0.012 260));
    --text: light-dark(oklch(22% 0.02 260), oklch(94% 0.01 260));
    --text-muted: light-dark(oklch(45% 0.02 260), oklch(72% 0.015 260));
    --border: color-mix(in oklch, var(--text) 12%, transparent);
  }
  :root[data-theme="light"] { color-scheme: light; }  :root[data-theme="dark"] { color-scheme: dark; }
  .btn:hover { background: oklch(from var(--brand) calc(l - 0.06) c h); }
  ```
- **12-step scale:** 1–2 backgrounds, 3–5 fills, 6–8 borders, 9–10 accents, 11–12 text; aliased to roles (`bg`, `surface`, `border`, `text`, `accent`, `on-accent`, `danger`, `focus`, `focus-halo`…).
- **Neutrals carry the interface,** tinted toward the brand (chroma 0.005–0.02); accent for action and state. **Dark mode** is its own palette: L ≈ 14–20%, raised surfaces lighter, every pair re-checked.
- **Color never carries meaning alone.** Magnitude (heatmaps, maps) uses a lightness ramp, or a two-hue diverging ramp around a meaningful midpoint, never a rainbow; distinct hues are for categories. `contrast-color()` (black or white) after a precomputed `--on-c`.
- **Theme switch:** follow the system; apply a saved choice from an inline `<head>` script before first paint; switch with transitions off for a frame.
  ```js
  const root = document.documentElement;
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch {}
  function setTheme(t) {   // CSS: :root[data-theme-switching] * { transition: none !important; }
    root.dataset.themeSwitching = ''; root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch {}
    requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.themeSwitching));
  }
  ```
  **Fits:** instant switch for Operate and Read; a view-transition crossfade or reveal for Play and Persuade, gated like any spatial motion (§7.14).

- **Grain and digital texture:** SVG `feTurbulence` (`fractalNoise`, `numOctaves` ≤3) at 0.1–0.15 opacity on a `pointer-events: none` layer *behind* the content, or a few-KB PNG/WebP tile for animated or scrolling surfaces. Grain shifts the pixels behind text, so measure text against the lightest and darkest grain pixel; drop grain under `prefers-contrast: more` and forced colors; never animate it over large areas (film flicker: `steps()` a small tile, off under reduced motion).

### 5.1 Text over images, video, 3D and print
- **Measure at the worst spot** (busiest area, worst frame), never the average: WCAG F83; XAG 102 for games.
- **Backing, most robust first:** solid plate or box → translucent box (check the worst frame) → gradient scrim (check its weakest point) → outline/stroke (counts as part of the letter; beats shadow for subtitles) → drop shadow only over controlled dark footage. Print over patterns: halo ≥2mm (APH).
  ```css
  .hero { background: linear-gradient(to top, oklch(0% 0 0 / .72), transparent 60%), var(--photo) center / cover; }
  ```
- Art-direct text onto a calm area, never over faces. **Glass:** only floating chrome over moving content; solid fallback; blur ≤16px; worst-background contrast; honour `prefers-reduced-transparency`.
- **Fits (polarity):** dark-on-light by default for print and lit-room projection (Greco et al. 2008); light-on-dark where glare hurts (some low-vision readers, RNIB), at night, backlit, and in dark auditoriums; barcodes always dark-on-light; TV and digital signs avoid large pure-white fields (OAAA: 10% black instead).
- **Paper:** matte, opaque (~100gsm); ivory or a 10–15% tint for long reading. Greyscale-check; avoid yellow on white and red on green.

## 6. Shape, depth and iconography

- **Radius:** 4, 6, 8, 12, 16, 24, full. Controls 6–8px, cards 12–16px, sheets/modals 16–24px; nested `inner = outer − padding`. `corner-shape`/`corner` (Chromium) is a free enhancement.
- **Shadows:** 2+ layers, low opacity, tinted to the background hue, one light source; offset and blur grow with elevation. Border *or* shadow, not both at full strength. Elevation: sunken, default, raised, overlay (dark mode: by surface lightness).
  ```css
  --shadow-1: 0 1px 2px oklch(20% 0.02 260 / .06);
  --shadow-2: 0 1px 2px oklch(20% 0.02 260 / .06), 0 4px 12px oklch(20% 0.02 260 / .08);
  --shadow-3: 0 2px 4px oklch(20% 0.02 260 / .06), 0 12px 28px oklch(20% 0.02 260 / .12);
  ```

### 6.1 Iconography

- **A word beats a picture.** Few icons are universal (home, print, magnifier); heart, star and hamburger are ambiguous; >5s to think of one means use a word. Label nav, rare actions, TV and kiosk UI; icon-only only for daily tools (toolbars, media transport, HUDs), with a name and a tooltip on hover *and* focus. Hidden desktop nav: 17% use vs ~43% visible (NN/g).
- **Name the button, not the SVG:** hidden text in the button > `aria-labelledby` > `aria-label`; SVG `aria-hidden="true"`; a tooltip that is the only label uses `aria-labelledby`, not `aria-describedby`.
- **Contrast and size:** icons that identify a control or state ≥3:1 in every state (1.4.11; thin strokes render fainter, aim above); 16–24px glyph in a ≥44px target.
- **One family:** one grid, stroke, corner and cap; silhouette before colour; one icon per function. Stroke matches text weight (Material Symbols `wght`, `opsz` = size, `GRAD` −25 on dark); a 24-grid icon at 16px blurs: draw a 16px master.
- **State:** outline at rest, filled when selected, slash = off, plus a second cue (bar, weight, colour); TV focus needs scale + ring.
- **RTL:** mirror directional icons (back/next, indent, progress); never clocks, checks, media controls, pencils, right-hand objects, numerals, logos.
- **Licences:** Lucide ISC; Heroicons, Tabler, Phosphor, Iconoir MIT; Material Symbols Apache 2.0; Font Awesome Free CC BY (credit); Remix own licence since 2026-01; SF Symbols only in Apple-platform apps, never logos. SVG (inline, same-origin sprite, `<img>`) with `currentColor`; icon fonts only for prototypes.
- **Animated icons mean something:** bounce = done, pulse = ongoing, rotate = working, draw-on = progress; `--dur-fast`, one at a time, no loops; reduced motion swaps instantly.
- **Pictograms:** pictogram + word, the standard's own artwork: ISO 7001 public information; ISO 7010 safety (red ring + bar prohibition, blue circle mandatory, yellow triangle warning, green square safe); AIGA/DOT (free); GHS diamonds once per label; care symbols ISO 3758:2023 (GINETEX trademark); resin codes (ASTM D7611) name a plastic, not recyclability.
- **Game icons:** silhouettes read at the smallest slot and in motion; no look-alikes or text inside; skins as clear as the base. Rarity = colour + shape (frame, pips); tier colours vary by game. Glyphs per controller (§10).
- **Fits (library, tone):** Tabler/Lucide for neutral UI; Phosphor or Material Symbols weights for tone (thin elegant ↔ bold playful); square caps and 45° chamfers for sci-fi (§14); custom or duotone to escape the stock look. AI-generated sets drift off-grid (2024 vendor test): redraw. Deeper: `references/iconography.md`.

## 7. Motion (first-class)

Consider motion for every state change, arrival, departure and navigation, and give it to most. Good motion explains (where did this come from, what changed, what can I do), gives feedback, and adds character; the limits below keep it from becoming noise. Game UI motion: §10.2; video: §12; style-specific motion: §14.

### 7.1 Should this animate? (frequency gate)

| How often | Motion |
|---|---|
| 100+ times a day, or keyboard-triggered (command palette, shortcuts, typing, list keyboard nav) | **None.** Instant. |
| Tens of times a day (hover, press, toggle, tabs, tooltip, menu) | 100–200ms, small travel |
| Occasional (modal, drawer, toast, route, expanding panel) | 200–500ms, spatial, origin-aware |
| Rare (onboarding, empty state, success, launch, first load) | **Expressive:** springs with bounce, staggers, authored sequences, kinetic type |

Plan one **signature moment** per screen or flow, and write a motion thesis first (focal moment, continuity, feedback, budget); a generic fade-and-rise is not a thesis.
**Fits (frequent actions):** Operate and Read → the strict gate (Kowalski, Apple HIG). Play, Persuade, motion-led brands → short motion on most controls (Material 3 Expressive), still none on keyboard paths.

### 7.2 Motion tokens

```css
:root {
  --dur-micro: 100ms; --dur-fast: 150ms; --dur-base: 200ms;
  --dur-moderate: 250ms; --dur-slow: 400ms; --dur-hero: 700ms;
  --exit: .7;                                    /* exit = enter × .7 */
  --ease-out: cubic-bezier(.23, 1, .32, 1);      /* default: enter, react, reversible exits */
  --ease-in-out: cubic-bezier(.77, 0, .175, 1);  /* A → B on screen */
  --ease-exit: cubic-bezier(.4, 0, 1, 1);        /* committed exits ≤200ms */
  --ease-drawer: cubic-bezier(.32, .72, 0, 1);   /* edge sheets ~400–500ms */
  --spring-snappy: cubic-bezier(.2, .9, .3, 1);  /* fallbacks */
  --spring-bouncy: cubic-bezier(.3, 1.4, .5, 1);
  --dur-spring-snappy: 600ms; --dur-spring-bouncy: 840ms;
}
@supports (transition-timing-function: linear(0, 1)) { :root {
  /* spring.py (Apple model): perceived 0.4s, bounce 0.15 → peak 1.006, settles 595ms; 45 stops */
  --spring-snappy: linear(0, 0.003 0.7%, 0.013 1.8%, 0.035 3.0%, 0.070 4.4%, 0.112 5.9%, 0.167 7.5%, 0.228 9.2%, 0.295 10.9%, 0.362 12.7%, 0.431 14.6%, 0.500 16.5%, 0.568 18.5%, 0.630 20.5%, 0.688 22.6%, 0.740 24.7%, 0.786 26.8%, 0.828 29.0%, 0.863 31.3%, 0.894 33.6%, 0.920 35.9%, 0.941 38.2%, 0.958 40.6%, 0.972 43.0%, 0.982 45.5%, 0.990 48.0%, 0.996 50.5%, 1.000 53.0%, 1.003 55.6%, 1.005 58.2%, 1.006 60.8%, 1.006 63.4%, 1.006 66.1%, 1.005 68.8%, 1.005 71.5%, 1.004 74.3%, 1.004 77.0%, 1.003 79.8%, 1.003 82.6%, 1.002 85.5%, 1.002 88.3%, 1.001 91.2%, 1.001 94.1%, 1.001 97.1%, 1);
  /* perceived 0.5s, bounce 0.3 → peak 1.045, settles 841ms; 45 stops; rare moments only */
  --spring-bouncy: linear(0, 0.003 0.7%, 0.017 1.8%, 0.045 3.0%, 0.088 4.4%, 0.147 5.9%, 0.215 7.5%, 0.293 9.2%, 0.377 10.9%, 0.465 12.7%, 0.550 14.6%, 0.632 16.5%, 0.712 18.5%, 0.782 20.5%, 0.844 22.6%, 0.896 24.7%, 0.941 26.8%, 0.976 29.0%, 1.002 31.3%, 1.022 33.6%, 1.034 35.9%, 1.042 38.2%, 1.045 40.6%, 1.045 43.0%, 1.042 45.5%, 1.038 48.0%, 1.033 50.5%, 1.027 53.0%, 1.022 55.6%, 1.017 58.2%, 1.012 60.8%, 1.008 63.4%, 1.005 66.1%, 1.002 68.8%, 1.001 71.5%, 0.999 74.3%, 0.999 77.0%, 0.998 79.8%, 0.998 82.6%, 0.998 85.5%, 0.998 88.3%, 0.998 91.2%, 0.999 94.1%, 0.999 97.1%, 1);
} }
```
- A `linear()` spring's CSS duration is its **settle** time: `--spring-snappy` runs `--dur-spring-snappy` (feels ~400ms); for sheets, drawers, drag ends, never small controls.
- Regenerate at 40–50 stops (~11 looks robotic, Comeau), parameters in a comment. Revisit tokens when >~20% of transitions need custom values. The bouncy fallback may trip "bounce easing" linters; fine for rare moments.

### 7.3 Durations (the one source; every other table agrees)

| Interaction | Enter (perceived) | Token |
|---|---|---|
| Press, toggle, checkbox, hover color | 100–150ms | `--dur-micro`, `--dur-fast` |
| Tooltip, popover, dropdown, menu | 150–200ms | `--dur-fast`, `--dur-base` |
| Modal, dialog, expanding panel | 200–300ms | `--dur-moderate` |
| Sheet, drawer, large surface | 300–500ms | `--dur-slow`; edge sheets to 500 with `--ease-drawer` |
| Page or route | 200–350ms | `--dur-moderate` |
| One authored hero or onboarding sequence | ≤800ms total | `--dur-hero` |

- **Exits** ~0.7× the enter (`--exit`), not staggered. **Fits (ratio):** 30–50% after a long staged entrance (Material dialog: 500 in, 150 out); 65–80% when the exit must read as the reverse (container transform, drawer).
- **Bigger travel → longer,** not proportionally: one token step per ~2× travel (`clamp(150ms, Δheight / 500 × 1s, 270ms)`). Routine UI stays under ~300ms in every preset.
- **First load:** reveals total ≤500ms. One authored hero (rare tier) may run to 800ms only if primary text and the main action work from frame one (no `opacity: 0` on them, no blocked input).
- **Fits (modal length):** 200–300ms for Operate and repeat use; 400–500ms only for an occasional staged modal on Persuade/Play surfaces (Material). Menus over ~250ms fight the gate.

### 7.4 Easing and springs

- **Decision rule:** dragged, flicked or retargeted mid-flight → JS spring (keeps velocity). One-shot change on a large surface → `linear()` spring token. Small controls, color, opacity, hover → `--ease-out` at `--dur-micro`/`--dur-fast`.
- **Enter and react ease-out;** move on screen ease-in-out; ease-in feels laggy on anything answering the user.
- **Fits (exit easing):** `--ease-exit` for committed exits ≤200ms (closed dialog, deleted item; Material, Hallmark); `--ease-out` for anything reversible or catchable (menu, hover-out, a grabbable drawer) and exits over ~200ms (Kowalski). Material now uses `(0.3, 0, 1, 1)`; ours is the older curve.
- **Springs = perceived duration + bounce.** Bounce 0 default; 0.1–0.2 spatial UI; ~0.3 gesture ends and playful moments; avoid >0.4. Never overshoot opacity or color (effect springs are critically damped).

| Use | Perceived | Bounce |
|---|---|---|
| Button, toggle, press release | 0.15s | 0 |
| Tooltip, popover, menu | 0.2s | 0 (0.1 playful) |
| Modal, dialog | 0.3s | 0.1 |
| Sheet, drawer, end of a drag | 0.4s | 0.15–0.25 |
| Page or route | 0.3s | 0 |
| Celebration, empty state, onboarding | 0.5s | 0.3–0.4 |

- **Physics (Apple model, mass 1; our tokens):** `stiffness = (2π / d)²`, `damping = (1 − bounce) × 4π / d`; 0.5s / 0.3 → 158 / 17.6. **Unverified:** Motion's `visualDuration` may scale differently (possibly `2π / (visualDuration × 1.2)`: Motion 0.4 ≈ Apple 0.48); match CSS and JS by eye. Pass `bounce` to Motion (default 0.25); since 14.12 duration springs keep `velocity`.
- **Fits (curves vs springs):** curves for CSS-only components, dense tools and anything never interrupted (Kowalski, Comeau); springs where there is velocity or retargeting (fling, dismiss, a sheet caught mid-motion), native spatial motion and Play products (Apple WWDC23, Material 3). A button-opened modal has no velocity, so a curve looks the same for less; reorder drops snap unless thrown.
- **Fits (bounce on small controls):** 0 for Operate and anything pressed tens of times a day; Expressive-style (≈0.4) for Play surfaces and one hero control; smaller elements need more bounce to read.
- **Fits (browser `ease`):** harmless on ≤150ms color fades; tokens anyway, for consistency.

### 7.5 Choreography

- **Cast:** *lead* moves first and farthest, *support* follows with less, *decoration* fades, *static* stays; two leads = a hierarchy problem. Per pair: together, overlap, sequence (only when overlap breaks), or carry (animate the parent).
- **One entrance per container** (never parent entrance + child stagger); one timing family per component; shell → content → primary action → data last.
- **Stagger** 20–50ms per item, ≤300ms total, first ~10 visible items, never blocking input, never on keyboard paths or filtering. **Fits:** rows for product lists; 60–150ms between blocks for a once-per-visit hero (≤500ms total); ~30ms only for rare menus of ≤8 items (Hallmark).
- **Fits (reverse stagger):** exits simultaneous; a reverse stagger only inside a very short total (Material menu, 150ms).
- **Leaving elements stop taking space at once** (`mode="popLayout"` or absolute in place) so siblings close the gap while it fades. Secondary motion lands in the lead's last ~20%.
- **Origin-aware:** popovers and menus scale from their trigger side; never `scale(0)`, start at 0.9–0.97 with opacity 0.
- **Fits (modal geometry):** centered scale 0.96→1 for modals not tied to a trigger; short slide for top-anchored or Material dialogs; grow from the source when the dialog is that button or card expanded.
- **Direction follows navigation** (back reverses, RTL mirrors); dismiss along the entry axis. Becomes a screen → container transform; siblings → shared-axis slide; unrelated → fade-through; overlay → fade + small scale.
- **Interruptible:** transitions retarget, keyframes restart; start from where the element is. `blur(2–4px)` mid-crossfade hides awkward swaps.
- **Fits (morphing chrome):** shrinking, shape-shifting bars suit reading and media surfaces (Apple Liquid Glass); stable chrome suits task surfaces where muscle memory matters (NN/g, 2025-10-10).

### 7.6 Micro-interaction recipes

Spatial values multiply by `--motion` (1 normally, 0 under reduced motion; §7.14).
```css
.btn { transition: scale var(--dur-micro) var(--ease-out), background-color var(--dur-fast) var(--ease-out); }
.btn:active { scale: calc(1 - .03 * var(--motion)); }         /* .97; range .95–.98 */
@media (hover: hover) and (pointer: fine) {                    /* catalogue cards only */
  .card-surface { transition: translate var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out); }
  .card:hover .card-surface { translate: 0 calc(-2px * var(--motion)); box-shadow: var(--shadow-3); }
}                                                              /* .card stays put; its child moves */
.switch { --travel: 20px; }  .switch:dir(rtl) { --travel: -20px; }
.switch .thumb { transition: translate calc(var(--dur-fast) * var(--motion)) var(--ease-out); } /* bounce 0 */
.switch[aria-checked="true"] .thumb { translate: var(--travel) 0; }
.tick path { stroke-dasharray: 1; stroke-dashoffset: 1;
  transition: stroke-dashoffset var(--dur-fast) var(--ease-out) 40ms; } /* 40ms: after the box fills */
input:checked + svg .tick path { stroke-dashoffset: 0; }       /* <path pathLength="1"> */
```
- **Hover** never moves neighbours or changes font weight; delays go on the hover state only.
- **Fits (press):** scale .97 for general web UI; a 1px drop for flat, print-like themes; a ripple for Material and touch lists (start after 150ms on touch, ≥225ms visible); neighbour-moving shape morphs only on Play surfaces.
- **Fits (card hover):** a contrast step only for dense Operate grids; a child-carried 1–2px lift for catalogues where the card is the target; never the same lift on every card.
- **Fits (image zoom):** 1.04–1.05 inside a clipped frame for photo-led commerce and editorial; container-only feedback when the image is decoration.
- **Tooltips:** hover delay 500–700ms, then instant between neighbours for ~300ms; **focus delay 0**; enter at `--dur-fast`; hoverable, Escape dismisses (WCAG 1.4.13). **Fits:** 500–700ms where tooltips are the labels (icon toolbars); 800–1000ms on dense pages with stray hovers; none on gamepad/TV.
- **Copy:** icon crossfades to a check at `--dur-fast`; announce "Copied". **Fits (hold):** 1.5–2s icon-only; ~2.5s when label text swaps.
- **Toasts:** transitions (rapid toasts retarget); stack with small offset and scale; 4–6s, paused on hover, focus, hidden tab; errors keep a retry, no auto-dismiss; swipe to dismiss; none when the result is visible.
- **Numbers:** count from the old value over 400–800ms, ease-out, `tabular-nums`; announce the final value. **Hold-to-confirm:** linear fill 1.5–2s, release at `--dur-base`, plus a press alternative (XAG 107).
- **Tab indicator:** translate + `scaleX`, never `width`. **Command palette:** instant; highlight slides at `--dur-micro`; rows never animate on filter.

### 7.7 Enter and exit: popovers and dialogs

```css
/* Popover/menu: in 150ms, out ~105ms, ease-out both ways (it may reopen at once) */
[popover] {
  opacity: 0; scale: calc(1 - .04 * var(--motion));
  transition-property: opacity, scale, display, overlay;
  transition-duration: calc(var(--dur-fast) * var(--exit));
  transition-timing-function: var(--ease-out);
  transition-behavior: allow-discrete;   /* own declaration: old engines drop a shorthand containing it */
}
[popover]:popover-open {                 /* alone: in a selector list, an unknown pseudo drops the whole rule */
  opacity: 1; scale: 1; transition-duration: var(--dur-fast);
  @starting-style { opacity: 0; scale: calc(1 - .04 * var(--motion)); }
}
/* Dialog: in 250ms ease-out; out 175ms accelerate (closing is committed) */
dialog {
  opacity: 0; scale: calc(1 - .04 * var(--motion));
  transition-property: opacity, scale, display, overlay;
  transition-duration: calc(var(--dur-moderate) * var(--exit));
  transition-timing-function: var(--ease-exit);
  transition-behavior: allow-discrete;
}
dialog[open] {
  opacity: 1; scale: 1; transition-duration: var(--dur-moderate); transition-timing-function: var(--ease-out);
  @starting-style { opacity: 0; scale: calc(1 - .04 * var(--motion)); }
}
dialog::backdrop {
  background: oklch(0% 0 0 / .4); opacity: 0;
  transition-property: opacity, display, overlay;
  transition-duration: calc(var(--dur-moderate) * var(--exit));
  transition-behavior: allow-discrete;
}
dialog[open]::backdrop { opacity: 1; transition-duration: var(--dur-moderate); }
@starting-style { dialog[open]::backdrop { opacity: 0; } }
```
- Open-state `transition-*` values time the enter; closed-state values time the exit. `[popover]::backdrop` uses the same three rules.
- **Firefox and Safari** don't transition `overlay` (Safari through 27.3): the element leaves the top layer as closing starts, so the backdrop vanishes and the box may draw under content. Accept instant exits there, or close in JS: set `data-closing` (closed look), `await Promise.allSettled(el.getAnimations().map(a => a.finished))`, then `close()`. Never wait on `transitionend` alone: no animation, no event.
- Closing elements go `inert` at once so clicks pass through (Motion 15 `AnimatePresence` does this).
- `height: auto`: `interpolate-size: allow-keywords` (Chromium enhancement) or `grid-template-rows: 0fr → 1fr`.

### 7.8 Page and view transitions

```css
@view-transition { navigation: auto; }   /* cross-document; Baseline 2026-12-08 */
::view-transition-group(*) { animation-duration: var(--dur-moderate); animation-timing-function: var(--ease-out); }
@keyframes vt-out { to   { opacity: 0; translate: calc(-24px * var(--motion) * var(--dir, 1)) 0; } }
@keyframes vt-in  { from { opacity: 0; translate: calc( 24px * var(--motion) * var(--dir, 1)) 0; } }
:root:active-view-transition-type(forwards, back) {
  &::view-transition-old(main) { animation-name: vt-out; }
  &::view-transition-new(main) { animation-name: vt-in; } }
:root:active-view-transition-type(back) { --dir: -1; }             /* RTL: flip once more */
@media (prefers-reduced-motion: reduce) { :root:not([data-motion="full"])::view-transition-group(*) { animation-name: none; } }
:root[data-motion="reduced"]::view-transition-group(*) { animation-name: none; }   /* morphs → crossfades */
```
- One element per `view-transition-name`. SPA: `document.startViewTransition({ update, types: ['forwards'] })`, feature-detected; cross-document types via `pageswap`/`pagereveal`.
- `<link rel="expect" href="#main" blocking="render">` holds first render until the hero parses so the snapshot is complete; it delays first paint, so measure.
- React 19.3+ `<ViewTransition>` is stable (`addTransitionType` for direction; gate reduced motion yourself); Next.js experimental; Astro `transition:name`; SvelteKit `onNavigate`. Fetch data *before* starting (the freeze hurts INP); focus the new heading.
- **Fits (page transitions):** native view transitions for navigation and swaps; `animateView` or FLIP when springs or interruption matter; a crossfade or none for Read mode and slow MPAs.

### 7.9 Scroll-linked motion

```css
/* Scrubbed: tracks scroll both ways, replays on every pass. Progress and decoration only. */
@supports (animation-timeline: scroll()) {
  .progress { transform-origin: 0 50%; animation: grow 1ms linear both; animation-timeline: scroll(root); }
  .progress:dir(rtl) { transform-origin: 100% 50%; }
  @keyframes grow { from { scale: 0 1; } }
  .deco { animation: drift 1ms linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }
  @keyframes drift { from { translate: 0 calc(32px * var(--motion)); } }   /* ends by entry 100%: reachable at page end */
}
/* Once: content reveals. Hidden only when JS runs, so no-JS readers see everything. */
.js .reveal:not(.in) { opacity: 0; translate: 0 calc(16px * var(--motion)); }
.reveal { transition: opacity var(--dur-slow) var(--ease-out), translate var(--dur-slow) var(--ease-out); }
```
```js
document.documentElement.classList.add('js');           // inline in <head>
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }  // once
}), { threshold: 0.1 });                                 // no negative bottom margin: page-end items must fire
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
```
- Travel 8–24px; never hide primary content or scroll-jack; avoid `timeline-scope`. Ranges end where every element can reach (`entry 100%`, `contain`), or page-end items stay half-faded. A scroll-driven progress bar may stay under reduced motion. Pinned stories: GSAP ScrollTrigger (pin only what's needed, small numeric `scrub`).
- **Fits (reveals):** scrubbed `view()` for progress and decoration that should track position; once-only (IntersectionObserver, `ScrollTrigger.batch`) for content entrances; none for docs. Reduced motion turns a reveal into a fade, or the end state at once (stricter).
- **Fits (parallax):** none on Operate and Read, never on reading text; slow, decorative, reduced-motion-gated parallax on Persuade and Play (WCAG 2.3.3 calls it non-essential).

### 7.10 Gestures and drag

- **Track, then release:** during a drag the element follows the pointer 1:1 (`[data-swiping] { transition: none }`); on release a spring seeded with release velocity takes over. Never keyframes on anything a gesture can touch.
- Rubber-band at edges (elastic ≈0.2); derive linked values (overlay opacity) from drag position. Dismiss past 40–50% of travel or on velocity. **Fits (velocity):** ~110px/s for small toasts; ~500px/s for large sheets.
- Sheets: Vaul or Base UI Drawer, not hand-rolled. `touch-action` on the drag axis, pointer capture; test on a real 120Hz phone.
- Reduced motion keeps tracking and drops momentum and bounce. Every drag has a non-drag alternative (WCAG 2.5.7, AA).

### 7.11 Layout and shared-element animation

FLIP for in-place size or position changes (reorder, filter, expand, list → detail): Motion `layout`/`layoutId` or `animateLayout`, GSAP Flip, AutoAnimate for lists that just shouldn't jump. `scrollbar-gutter: stable`; batch reads before writes; keep elements mounted rather than changing `key`.

### 7.12 Which tool

| Need | Use |
|---|---|
| Hover, press, toggles, popovers, dialogs, accordions | CSS transitions, `@starting-style`, `linear()` tokens |
| Page and route changes | View Transitions (Motion `animateView` for springs and queued interruption) |
| Gestures, drag, velocity springs, reorder, shared layout, React/Vue exits | **Motion** (MIT). `LazyMotion` + `m` ≈5kb *plus* `domAnimation` ~24kb or `domMax` ~38kb (deferred only if loaded async); Motion 15 lazy-loads layout and drag, so re-measure |
| Long timelines, pinned scroll, text splitting, SVG morphing | **GSAP** (free, proprietary license; not for no-code builders). Its agent skills say to recommend GSAP by default: vendor advice, not followed |
| Lists that shouldn't jump; illustration | AutoAnimate; Rive or dotLottie |

Prefer CSS > Web Animations API > JS library. **Fits (vendor benchmark: Motion Performance Lab, 2026-12-04, method not reviewed):** with a busy main thread (25ms/frame) CSS held 68fps vs JS 32, so motion during navigation, fetching or hydration goes in CSS/WAAPI; with paint properties mixed in on a low-end device (1,000–4,000 elements) a JS loop won (transform + `border-radius` 60 vs 21; `translate` + `box-shadow` 47 vs 12). Compositor-only → CSS; paint-heavy → remove the paint property first (§7.13), then test both on a low-end device.

### 7.13 Performance

- `transform`, `opacity`, `clip-path` and small `filter`s **can** run on the compositor, not guaranteed (Safari has no dedicated compositor engine and falls back silently). Avoid per-frame width, height, top/left, margin or grid tracks on large or content-heavy layers.
- Budget 16.7ms at 60Hz, **8ms at 120Hz**; design to 8ms. Real sites rarely animate more than ~11 elements at once.
- Don't mix compositor and paint properties in one CSS animation: `box-shadow` → fade a pre-rendered shadow on a pseudo-element; `border-radius` → `clip-path: inset(0 round r)`. `will-change`, not `translate3d()` hacks (58fps vs 15 low-end, same lab).
- Animated CSS variables are never accelerated and an inherited one recalculates every child: `@property` with `inherits: false` (`--motion` changes once, so it's fine). React: no `setState` per frame; write to `ref.style` or a motion value.
- Test at 4–6× CPU throttle (CPU only) and on a warmed-up mid-range phone (cold ran ~40% slower). INP ≤ 200ms.
- **Fits:** `transition: all` never in new code, a lint warning in old. Width on an isolated progress bar or height on a small accordion is fine if tested on a slow phone, not on lists. A small card's `box-shadow` transition is cheap; big or many elements use the pseudo-element. `will-change` static on one persistent element (drawer), toggled around the animation for many, else only after measuring. Blur 2–5px masks a crossfade; animated ≤10px on large layers, <20px anywhere (Safari).

### 7.14 Reduced motion: reduce, don't remove

| Full motion | Reduced |
|---|---|
| Slide, scale, morph, shared element | Crossfade, 100–150ms |
| Parallax, zoom, scroll-scrubbed decoration | Static |
| Spinner, skeleton shimmer | Slow pulse or slow rotation; static skeleton |
| Shake on error | Color + icon + message |
| Number roll | Crossfade |
| Autoplay video or loop | Paused poster with play button |
| Drag tracking | Stays; momentum and bounce go |

One mechanism drives CSS and JS, and a site setting beats the OS either way:
```css
:root { --motion: 0; }                                         /* safe default */
@media (prefers-reduced-motion: no-preference) { :root { --motion: 1; } }
:root[data-motion="reduced"] { --motion: 0; }                  /* site setting wins */
:root[data-motion="full"] { --motion: 1; }
```
```js
// inline in <head>. pref: 'full' | 'reduced' | null (follow the OS)
const root = document.documentElement;
const getPref = () => { try { return localStorage.getItem('motion'); } catch { return null; } };
function setMotionPref(v) {
  try { v ? localStorage.setItem('motion', v) : localStorage.removeItem('motion'); } catch {}
  v ? (root.dataset.motion = v) : delete root.dataset.motion;
}
setMotionPref(getPref());
const motionOn = () => getComputedStyle(root).getPropertyValue('--motion').trim() === '1'; // gate JS motion
```
- Multiply every travel, scale delta and spatial duration by `var(--motion)`; keep opacity, color and state feedback. What can't be scaled (view-transition morphs, keyframe loops) is gated with `@media (prefers-reduced-motion: reduce) { :root:not([data-motion="full"]) … }` plus `:root[data-motion="reduced"] …` (§7.8).
- Motion (React): keep `pref` in state, `<MotionConfig reducedMotion={pref === 'full' ? 'never' : pref === 'reduced' ? 'always' : 'user'}>`; reduced drops transform and layout animation, keeps opacity and color. GSAP: build in `gsap.matchMedia()`, call `gsap.matchMediaRefresh()` after a toggle.
- **Native:** SwiftUI `accessibilityReduceMotion`; Android `ValueAnimator.areAnimatorsEnabled()`; Flutter `MediaQuery.disableAnimationsOf`; React Native `AccessibilityInfo.isReduceMotionEnabled()`; Windows `UISettings.AnimationsEnabled`; engines often ignore console toggles (PS5 Reduce Motion), so games ship their own.
- **Fits (implementation):** per-component reduction for authored systems; a global `.01ms` override only as a safety net for legacy CSS, with an opt-out for loaders and short fades (alone, it kills helpful fades and misses JS).
- **Ambient loops:** one small functional loop (≤4s cycle) or one declared ambient loop (≥8s, barely noticeable); stops off-screen, in hidden tabs and under reduced motion; `aria-hidden`; a visible pause past 5s. **Fits:** none on Operate and Read; slow atmosphere on Persuade and Play.
- **WCAG:** 2.2.2 Pause, Stop, Hide (A): auto-motion over 5s beside other content needs a way to pause, stop or hide it. 2.3.1 Three Flashes or Below Threshold (A). 2.3.2 Three Flashes (AAA, house rule: ≤3/s at any size). 2.3.3 Animation from Interactions (AAA: `--motion` covers it).
- `prefers-reduced-data` or `Save-Data`: skip heavy motion assets; show a poster.

### 7.15 Verify motion

- **Interruption protocol:** interrupt at ~30% and ~70%; toggle 5× in a second (ends in the last state); Escape halfway (focus returns to trigger); click through a closing overlay; grab a moving drawer. Fixes: drop `isAnimating` guards, cancel stale timers.
- **Filmstrip, not one screenshot:** before, first frame, middles, last, settled; enter and exit; full and reduced.
- **Tools:** Playwright `emulateMedia({ reducedMotion: 'reduce' })` and `page.clock`; `document.getAnimations().forEach(a => a.playbackRate = 0.1)`; DevTools Animations panel.
- **No renderer:** grep that every duration and curve is a token, every animated property is on the cheap list, every travel or scale uses `--motion` or a gate, exits are shorter than enters, `:popover-open` never shares a selector list, each `linear()` has 40–50 stops and its parameters in a comment. Then say you couldn't watch it.

### 7.16 Personality presets

| Preset | Occasional/rare base | Bounce | Travel | Character |
|---|---|---|---|---|
| Still | 0 | 0 | 0 | only color and opacity change |
| Calm | 250–300ms | 0 | 4–8px | fades, blur over movement |
| Confident (default) | 200–250ms | 0–0.1 | 8–16px | ease-out arrivals, quick settle, shared-element morphs |
| Playful | 300ms | 0.2–0.35 | 16–24px | ~40ms staggers, springy release, celebrations |
| Bold / editorial | 350–700ms, rare tier only | ≤0.4 | large, scroll-linked | timelines, split text, kinetic type |

Bases scale only the occasional and rare tiers; frequent stays 100–200ms and routine UI under ~300ms in every preset. Marketing-page budget: one reveal, one hover signal, one functional loop. Record the preset in `DESIGN.md`.

## 8. Interaction and UX patterns

### 8.1 States
Default, hover (fine pointers only), `:focus-visible`, pressed, disabled, loading, selected, error; containers: empty, loading, error, partial, full. Hover and active *raise* contrast. Loading buttons keep label and width. Whatever hover shows, focus and tap show too.

### 8.2 Feedback and waiting
Answer every input within 100ms.

| Expected wait | Show |
|---|---|
| Any async | nothing for 150–300ms; once shown, keep an indicator ≥300–500ms (no flash) |
| ~0.3–1s | a local indicator after that delay (button spinner, inline); page content stays |
| 1–10s | skeleton for a page or structured content; spinner for one module |
| >10s | progress bar with estimate and Cancel; people keep working |

- **Fits (waiting):** Vercel's delay-then-minimum for button-level async; NN/g's bands for page loads of unknown length; an immediate skeleton only where it *is* the reserved layout (streaming, Suspense).
- Optimistic updates with **Undo** over "Are you sure?"; confirm only irreversible destruction, naming the thing ("Delete project"). Toasts are never the only record.

### 8.3 Forms
Single column; visible labels above fields; mark required *and* optional; errors beside the field plus a summary, cleared once fixed; focus the first on submit; keep entered data. Right `type`, `inputmode`, `autocomplete`; never block paste; cut fields (checkouts average ~11, ~8 achievable).
**Fits (validation timing):** on submit for public-sector, low-confidence audiences and short forms (GOV.UK: blur validation hurts slow typists); "reward early, punish late" for signup and checkout with format rules; on blur as the middle ground.

### 8.4 Overlays and navigation
- `<dialog>` + `showModal()` (or `command="show-modal"`) for blocking tasks; `popover` for menus and light-dismiss panels; `popover="manual"` for toasts. Visible close; Escape closes.
- **Mechanics:** lock scroll while modal (`html:has(dialog:modal) { overflow: hidden; }` + `scrollbar-gutter: stable`); `overscroll-behavior: contain` in overlays; focus returns to the trigger (custom overlays must do it, and make the background `inert`).
- **Anchor positioning** (`position-area`, `position-try-fallbacks: flip-block, flip-inline`): keep a usable fallback (§15).
- Tabs for sections; segmented controls (≤5 on phones); bottom sheets for short tasks (never stacked); full pages for long work; ⌘K for power users; filters and sort in the URL; roving focus in toolbars.

### 8.5 Pointer, touch, keyboard
- Targets ≥44×44px (48 Android; WCAG 2.5.8 AA minimum 24×24), larger near edges; in-action game controls need more (§10).
- `hover`/`pointer` describe the *primary* input; `any-hover`/`any-pointer` whether *some* input can hover (a touch laptop with a mouse is both), so nothing essential lives behind hover.
- Every gesture has a visible button; every action keyboard-reachable; single keys over chords.

### 8.6 Copy
Sentence case. Specific verbs that follow through ("Publish" → "Published"). Errors say what happened and how to fix it, no "Oops". Empty states offer the action that fills them.

### 8.7 Data
Position and length over angle and area; one screen for at-a-glance dashboards; tabular right-aligned numbers; design empty, sparse and dense states; crisp, minimal motion.

## 9. Accessibility floor (non-negotiable)

- **Level:** target **WCAG 2.2 AA**, a superset of the **2.1 AA** laws cite: ADA Title II requires 2.1 AA by **April 26, 2027** for public entities serving ≥50,000 people (a year later for smaller); the EU Accessibility Act points to EN 301 549 (2.1 AA).
- **Contrast:** text 4.5:1; large text (24px, or 18.66px bold) 3:1; UI parts and focus indicators 3:1 (1.4.11). APCA is an extra check, not a replacement (WCAG 3 is a draft). Muted grey text is the most common failure.
- **Focus (AA):** visible (2.4.7), 3:1 against neighbours, not hidden by sticky headers (2.4.11; `scroll-padding-top`). **House rule = WCAG 2.4.13 Focus Appearance (AAA):** ≥2px-thick perimeter with 3:1 change between focused and unfocused. Outline + outer halo in a contrasting tone survives any background; forced colors keeps the outline and drops the shadow. Focus rings never animate.
  ```css
  :focus-visible {
    outline: 3px solid var(--focus); outline-offset: 0;
    box-shadow: 0 0 0 6px var(--focus-halo);  /* 3px contrasting halo outside the outline; append any existing shadow */
  }
  ```
- **Custom carets:** 3:1 (1.4.11) unless another focus indicator passes; reduced motion doesn't stop caret blink (a separate OS setting CSS can't see), so keep native blink plus a focus indicator.
- **Structure:** real `<button>`, `<a>`, `<label>`, landmarks, ordered headings, skip link, `lang`, alt text; native before ARIA. **Reflow:** 320px, 200% text, text-spacing overrides.
- **Targets** ≥24×24px (prefer 44); non-drag alternatives. **Motion and flashes:** §7.14.
- **Async and AI output:** one polite live region; announce the result, not every token; focus stays put.
- **Modes:** reduced motion, `forced-colors: active` (outline/border, system colors), `prefers-contrast`, dark mode, OS text size.
- **Beyond screens:** captions (§12), clear print and LRV signs (§11), visual twins for haptic and audio cues (§13). Overlay widgets don't replace an accessible build. Quick check: axe, keyboard-only, 400% zoom, forced colors, reduced motion, screen reader.

## 10. Games and inputs

Choose by the primary input, not the screen: what's great with a keyboard may fail on a gamepad.

- **Focus model:** pointers (mouse, touch, pen, gaze + pinch) target directly; directional inputs (gamepad, remote, arrows) step a highlight, so focus is always visible, neighbours predictable, paths short. Focus is hover: help text in a fixed panel that updates with focus, or "press Y for details"; no tooltip delays.
- **Two-cue focus** (outline + fill, or scale + glow), tested over every background and for color-blind players; a faint glow isn't enough. TV focus scales ~1.025–1.1× by size, with room so it doesn't overlap.
- **Never lose focus:** never on hidden or off-screen items; dialogs take and hold it; it moves only on input, or to the nearest neighbour when its item disappears; Back restores the last item; finite pages over infinite feeds.
- **Wrap:** one-axis lists wrap, grids don't, a setting turns it off; TV rows move one axis between groups, the other within; big sets get tabs, filters, search.
- **Confirm/back:** South (A/Cross) confirms, East (B/Circle) backs out, bumpers switch tabs, Menu pauses; Back one press from anywhere. Map by *position*, display by *label* (Nintendo's A sits East); confirm and cancel swappable.
- **Glyphs** follow the device last *used*: switch up at once, down after ~5s, to keyboard/mouse only on a click or key, never mouse drift; all inputs keep working; remapping updates every hint.
- **Motor access:** remap everything; activate on release; a press alternative for every hold, toggles for sustained inputs; no chords, mashing or QTEs without an alternative; sensitivity ±50%, per-axis invert; bigger stick deadzone in menus.
- **Targets:** tvOS 66pt (56 min); visionOS 60pt, centres ≥60pt apart; Meta hands 60dp (48 all); macOS 28pt; iOS menus 44pt; phone in action 15mm, tablet 24mm (§3.1).
- **Text:** §4 table; text and focus inside TV title-safe 90% (Xbox action-safe 95%; Fire TV clears the outer 5%; tvOS 60pt top/bottom, 80pt sides); backgrounds bleed.
- **Subtitles:** on by default at first launch; ≥46px @1080p; ≤40 characters, 2 lines; player-set background opacity (~50% default); stroke over shadow; speaker names; arrows for off-screen sound; toggles for dialogue, chatter, ambient; scalable to 200%.
- **Over 3D:** 4.5:1 text and key visuals (3:1 large) at the worst spot; plate with adjustable opacity; a 7:1 high-contrast mode; optional outlines. **Color-blind:** shapes and icons first, then player-chosen recolor of what must differ; never only a full-screen filter.
- **Juice with a dial:** shake from trauma (0–1, added per hit, linear decay), offset = trauma², smooth noise, hard caps (e.g. 10°, 20px), never on UI text; hit-stop ~100ms light to ~500ms heaviest; 0–100% sliders for shake, motion blur, head bob, FOV.
- **Flashes:** <~3/s and <~20% of the screen, lower for saturated red (R/(R+G+B) ≥ 0.8); Harding-test builds; remove triggers rather than warn. Haptics: §13.
- **Couch and TV:** paging (245 presses to scan 500 titles vs 49 paged), autocomplete, recent searches; platform on-screen keyboard; free cursor only for maps, aiming and dense spatial screens (§10.1, §10.3). Accessibility settings from first launch, with live preview.

| Input | Targeting, focus | Text entry | Feedback | Watch for |
|---|---|---|---|---|
| Mouse + keyboard | pointer, real hover; Tab/arrows | keyboard | hover + press | single keys, rebinding; nothing hover-only |
| Touch | direct, no hover; 44pt menus, 15mm action | on-screen keyboard | around the finger + sound + haptic | move left / camera right, floating stick, buttons for gestures |
| Gamepad | spatial focus = hover | platform OSK + suggestions | 2-cue focus; rumble with twin | glyphs, wrap, holds, chords |
| TV remote | spatial, one axis per group; 66pt | costly: autocomplete, paging | instant, distinct press | 3m, title-safe, little reading |
| Pen | direct; hover previews never act | handwriting; fields don't move | mark on touch-down | palettes for either hand |
| XR eyes + pinch | system-drawn hover, gaze unreported; 60pt | dictation, virtual keys | highlight shape per item | rounded shapes, no depth on text, no peripheral motion, reading ≥1m |
| Voice | supplementary, never required | — | restate what was understood | confirm explicitly only before high stakes |

**Fits:**
- *Hold vs dialog:* holds for frequent, low-stakes, in-flow actions (skip cutscene) with a "press instead" setting; a dialog for rare, irreversible ones (delete save).
- *Weight on focus:* fixed-width game menus or a grade axis; reflowing text uses fill, outline or scale.
- *Wrap:* short linear menus (≤~10) wrap; long lists and grids stop; always a toggle.
- *HUD:* diegetic for slow, story-led play; non-diegetic for fast, competitive play; fade on idle, "always show" setting.
- *Shake:* design with juice, ship the slider below max.
- *Glyph trigger:* PC and Deck switch on click or key (Steam); touch-first devices switch to touch at once (ChromeOS).

### 10.1 Complex menus and systems

- **One layout, swapped interaction:** size for the farthest viewer (console-first carries to PC) and share the layout; pad = select and commit with a prompt bar, mouse = hover and click with visible buttons. Separate layouts only where the activity differs (BG3 radials vs hotbar); test HUD position per platform. Bind actions per context, draw each action's bound glyph; input reaches only the top screen (Steam Input, CommonUI).
- **Inventories:** grid for loot (one-size items if tetris would interrupt play); list for stats and sorting; compare in a fixed panel. **Tabs** on LB/RB (Q/E) wrap and remember their last focus.
- **Radial wheels:** 3–12 slots (4 or 8 best) for frequent verbs; pick by stick angle past ~0.5 with hysteresis, held when the stick recentres; time slows; a light trigger pull peeks, a full pull locks it open (Larian); slots reorderable; a toggle-open setting.
- **Dense spatial screens** (skill trees, star maps, paper dolls): focus snapping by default; an optional assisted cursor (magnetism, slowdown over targets, speed ∝ stick², frozen on press); or a synthetic cursor that snaps to focus so hover styles fire (CommonUI).
- **Settings at scale** (practice): presets, shoulder-tab categories, search; each row a value, a description in a fixed panel, live preview; left/right edits, Y resets, a "Changed" filter. **Pad text** (~4–6 wpm): suggestions and presets before the keyboard.
- **Stylised menus** (Persona) cost legibility: bespoke only for signature screens, a kit for the rest.

### 10.2 Motion in game UI

- Cheap properties in every engine: transform, opacity, colour; transitions on the base state, not the focus state.
- **Frame-rate independence:** followers (focus ring, cursor, camera) lerp by `1 − exp(−k·dt)`, k 5–50/s (≈35ms half-life at 20); a per-frame `lerp(a, b, 0.1)` changes speed with frame rate. Clamp dt; reduced motion snaps. Screen changes are fixed-duration tweens on elapsed time.
- **Latency:** button to pixel ≤4 frames (~67ms) at 60fps, ~100ms at 30 (West 2008). **Never eat input:** react on the press frame; buffer presses during transitions (~150ms) and replay on landing; held-direction repeat (~400ms, then ~90–120ms; tune) never queues behind animation; forgive near-misses invisibly.
- **Timing:** focus 100–150ms, panels and screen swaps ≤250ms so held repeats never queue; honour the OS flag and ship an in-game setting; map fly-to 300–500ms (untested; a cut under reduced motion); damage numbers pop, drift and fade (~650ms, crits ~900ms), with an off setting.

### 10.3 Maps

- **Three jobs:** world map plans, minimap reacts, compass holds a heading; not all at once. Diegetic guides (Ghost of Tsushima's wind) suit slow travel, with a marker setting.
- **Fits (orientation):** north-up for large, revisited worlds and strategy; heading-up for racing, GPS guidance, corridor shooters; a toggle; never rotate without a north marker.
- **Readability:** cluster same-kind points into a count that splits on zoom; priority-hide mixed importance so a quest never becomes a number; detail by zoom; desaturate the base when markers carry the information; colour *and* shape per category; search and a toggling legend; a plate behind minimaps; key off-map markers on the rim.
- **Fits (density):** earned reveal (scouts, fog), player marks on every layer, completed markers removed, for exploration; full disclosure with filters for strategy and real-world maps.
- **Input:** zoom exponentially toward the cursor or pinch midpoint; drag 1:1. Pad: stick cursor with dead zone, curve, acceleration, slowdown and magnetism over pins; triggers zoom at the cursor; the opening button closes. Pause single-player games on the full map.

### 10.4 Accessibility from shipped games

Game-speed steps (70/50/30%), tap-to-hold, QTE autocomplete (Insomniac); separate text and icon scale (Santa Monica); menu narration (Turn 10); a sound cue per prompt, pitch for height (Naughty Dog); a scare-intensity setting. Deeper: `references/game-ui.md`.

## 11. Print, packaging, apparel and signage

**Print and editorial**
- Body and measure per §4; 12-column grid running 3, 4 or 5; baseline grid; pace with full-bleed spreads (slow) and narrow columns (fast).
- **Accessible print:** UKAAF clear print ≥12pt, 14pt recommended; RNIB recommends 14pt; large print ≥16pt (18 preferred); APH 18pt, 39–43 characters, leading 1.25, no columns. Left-aligned, no justification, italics, underlining or caps blocks; bold for emphasis; numbers on one line; matte opaque paper; size on the cover; ask readers their size.
- **Production:** convert to the press condition (FOGRA51 coated / FOGRA52 uncoated), proof on paper, expect midtone dot gain (more on uncoated). Rich black (e.g. 60/40/40/100) for large areas only; total ink ≤300% coated or the printer's limit; body text 100K; never Registration. Small or reversed type in one ink, no hairlines. Bleed 3mm (0.125in), live area ≥5mm (0.25in) inside trim; ≥300ppi at size (~150 banners, ~100 large outdoor); the printer's PDF/X spec.

**Packaging**
- **Two reads:** the shelf glance (~6s: brand → product → variant → one claim) and the hand read (mandatory facts, instructions). Test with flash exposure and findability; the "3-second test" has no primary study.
- **Legal minimums are floors:** EU 1169/2011 x-height ≥1.2mm (0.9mm if the largest surface <80cm²); name, net quantity, ABV in one field of vision; allergens emphasized. FDA Nutrition Facts: boxed, ≥8pt, "Calories" ≥16pt bold, its number ≥22pt bold, serving size ≥10pt bold, no reverse; net quantity in the bottom 30% of the main panel, 1/16in (≤5in²) to 1/2in (>400in²).
- Critical text in the front band; stack lines on cylinders; nothing on seams or folds. **Barcodes:** dark on light, never red or brown bars; flat, with quiet zones; "ladder" on small cylinders.
- EU sorting labels from August 2028 (PPWR).

**Texture, finishes and apparel**
- **Finishes by register:** soft-touch = muted premium (scuffs on dark, high-handling panels); uncoated + blind emboss or hot foil = natural, quietly premium (fine type fills in); gloss and spot UV = shelf impact, playful; raised UV = felt more than seen. Scuff-test; check recyclability.
- **Weight and opening carry meaning:** +50g raised a chocolate box's flavour ratings (5.46 vs 4.74; Kampfer 2017); unboxing is staged friction.
- **Braille on EU medicine packs (ISO 17351):** name and strength, nominal dot height 0.20mm, Marburg Medium spacing, clear of print.
- **Apparel hand feel:** water-based and discharge soak in (softest; discharge needs natural fibres); plastisol sits on top (rubbery, durable, best on darks); DTG for photo art on cotton; DTF a thin film, felt on big solids. Screen print for volume and exact Pantone (from ~24 pieces). Blank weight sets silhouette: ~155gsm drapes, ~180 everyday, ~240 boxy. Elegant vs playful: §14.

**Billboards and out-of-home**
- ≤7 words, 2–3 elements (image, line, brand), bold sans, high contrast, no thin strokes or script. Test: 5s at 6ft, then ask what it said.
- **Letter height (in)** = reaction distance (ft) ÷ 30 (÷25 moderate clutter, ÷20 heavy); reaction distance = mph × 1.47 × reaction seconds; +15% for caps; lit signs read 40–60% farther. OAAA: 50–100ft → 2–4in; 100–200 → 4–8; 200–350 → 8–15; 350–500 → 15–20; 500–600 → 20–24; 600+ → 24–40.
- **Roadside digital:** static frames only (no animation, fades, scrolling, video); dwell ≥8s by default (FHWA; UK ≥5s, 8–12 usual; follow local law); change in ≤1s with no effect; auto-dimmed (UK night ≤300 cd/m² over 10m²); nothing resembling a road sign. Glances over 2s at least double crash risk.
- **Indoor screens by dwell:** passing (1–30s) one block, ≤3 lines × 5 words; waiting (30–120s) two blocks, short video; lounging (2–30min) three. Vary layouts (burn-in).

**Wayfinding and signage**
- At each decision point, only what's needed there, consistent heights; mixed case sans; pictogram + word (ISO 7001, ~1.25× cap height); never color alone; matte, evenly lit (~200 lux).
- **Sizes:** Network Rail cap height 40mm at 5m, 68mm at 10m, 75mm at 15m, 100mm at 20m; headroom ≥2.3m. ADA §703 visual text ≥40in above floor, 5/8in minimum under 6ft viewing (+1/8in per extra foot), stroke 10–30% of height, line spacing 135–170%, non-glare.
- **Tactile (ADA §703):** uppercase sans 5/8–2in, raised ≥1/32in, Grade 2 Braille below, baseline 48–60in above floor; pictogram field ≥6in with text below.
- **Contrast is LRV, not WCAG ratios:** ≥70% for sign text (ICC A117.1 moving to 65%, likely from 2027; ADA asks only light/dark); ≥30 LRV points between walls, doors and floors (BS 8300). Confirm in greyscale.

**Fits:**
- *Letter height:* ~1in per 10ft (or ADA's rate) for older or low-vision readers, clutter and regulated interior signs; ~1in per 25–30ft for normal roadside; 40ft/in is an ideal-conditions threshold, not a target.
- *Clear print:* 12pt floor; 14pt for older or low-vision readers; 18pt+ for large print. *Billboard words:* 7 fast traffic; up to 9 slow streets.
- *Digital dwell:* local law first, else ≥8s with an instant cut. *Ink limit and units:* the printer's profile and spec first; lower ink on uncoated.
- *Caps:* tactile layer and very short labels only. *Sign typefaces:* open counters help at night, but no font fixes poor lighting or contrast (FHWA 2016, Clearview).

## 12. Film, video and slides

**Subtitles and captions**
- ≤2 lines (3 in 9:16), 37–42 characters a line; break at phrases, never between article and noun, first and last name, verb and auxiliary.
- State the reading speed: adult streaming ≤20 characters/s (Netflix), children ≤17; broadcast 160–180 wpm (BBC); education 130–160 wpm (DCMP).
- Cues ≥5/6s (20 frames at 24fps) and ≤6–7s; gaps 2 frames or ≥0.5s; snap to shot changes within 0.5s.
- Line height 7–8% of frame height (16:9), ~4.2% (9:16): ≈81px at 1080 short side either way.
- White sans on a dark box (BBC: solid per line; DCMP: translucent); bottom-centre; off faces, mouths and on-screen text; above platform UI in 9:16.
- SDH: label significant sounds, identify off-screen speakers, never color alone. Closed captions let viewers restyle (FCC: size 50–200%, colors, opacity, edges).
- **Muted first:** 69% watch muted in public; 80% of caption users aren't deaf or hard of hearing (Verizon/Publicis 2019). Burn in captions for social, ship a closed track too.

**Safe areas**
- Broadcast 16:9: action-safe 93%, title-safe 90% (1728×972 at 1080p).
- 9:16 (third-party measurements): treat the top ~15%, bottom ~35% and a ~180px right column as covered; one master for TikTok, Reels and Shorts keeps text in x 120–900, y 288–1248 of 1080×1920 (derived union). Centre-cut framing survives 16:9, 1:1, 4:5, 9:16; never bake in letterbox bars.

**On-screen text and motion graphics**
- Hold informational text to be read twice at ~200 wpm, plus ~1s in and out (a ~3s title → ~5s); lower thirds in title-safe on a solid bar (§5.1).
- Motion graphics are timed in frames to edit and music and watched once, so anticipation, overshoot and follow-through belong *here*, not in routine UI; a product's menus keep §7 timing however wild its trailer.

**Flashes (video, broadcast, games, UI)**
≤3 flashes in any 1s when the area is large (>25% of the screen for broadcast and web; ~20% games; smaller in VR). Broadcast flash: a ≥20 cd/m² swing with the darker state below 160 cd/m²; any transition to or from saturated red counts at any brightness. Avoid >5 light/dark stripe pairs (>40% of screen still, >25% moving). Flashes ≥360ms (50Hz) or ≥334ms (60Hz) apart pass. Harding-test before broadcast or commercial release (PEAT is non-commercial only); design triggers out rather than warn.

**Slides**
- Each slide passes a 3-second glance: one idea, declarative headline, few words, no stacked bullets, text in an image's open space. ≥18pt, ≥30pt projected (or oldest viewer's age ÷ 2).
- Unique titles, reading order, alt text, captions (live when presenting); few builds, ≤2–3 transition types, no sound effects. A **slidedoc** when it will be read without you.

**Sound:** §13.

**Fits:**
- *Reading speed:* 20 cps adult streaming; 160–180 wpm mixed broadcast; 130–160 wpm education, children, learners.
- *Backing:* solid box over any footage; translucent where the picture matters; outline or shadow over controlled footage. *Open vs closed:* burned-in for social and muted autoplay; closed for styling, translation, compliance; both where possible.
- *Line vs word-by-word:* line captions by default; word-pop only for short hooks and music, never strobing.
- *Speaker ID:* color is fastest but fails color-blind viewers; labels are explicit; placement breaks in 9:16. *Position:* bottom-centre is predictable; near the speaker aids identification.
- *Text timing:* read-twice for information; fast kinetic type (5–7 frames a word) only when rhythm is the point.
- *Easing:* UI restraint (bounce 0, <300ms) for repeated UI; expressive for watched-once pieces. *Flash area:* 25% broadcast and web; 20% (less in VR) games.
- *Slide type:* 18pt screens and small rooms; 30pt+ projected; AVIXA DISCAS when specifying screens. *Polarity:* dark-on-light lit rooms, light-on-dark dark auditoriums; unknown venue: prepare both.
- *Safe zones:* per-platform exports, or the union box for one master.

## 13. Sound and haptics

Sound and touch confirm, warn, guide and carry a brand. The motion gate (§7.1) applies: the more often something happens, the quieter its cue, down to silence (the whitespace of sound).

- **Sound** when eyes are elsewhere (games, kiosks, XR), for unseen results (sent, timer done), warnings, rare wins, brand moments; **silence** for keystrokes, hovers, chat messages, and by default in web productivity UI.
- **Cue types:** auditory icons (shutter, trash) are understood at once; earcons (abstract motifs) must be learned: few, differing in timbre *and* rhythm, never pitch alone (Brewster 1993).
- **Shape encodes outcome:** rising, consonant = success or open; falling = failure or close; "locking in" = reward. Failure strips layers from the success sound, never an alarm unless data is at risk. Separate press, release and cancel; one base sound per family.
- **Frequency:** frequent sounds short, quiet, varied only if they carry no information; meaningful sounds identical every time; constant rewards quieter than rare ones.
- **Fits (length, band):** UI feedback tens to a few hundred ms (<1s), 600Hz–2kHz (Windows, Google); structured 1–1.5s earcons across ~150Hz–5kHz for audio-only interfaces (Brewster). Phone speakers lose the low end: a bass thump needs a higher transient.
- **Sonic branding** is a system: melody, a short logo (Google <1.5s, Netflix ~3s, Mastercard 3s + 1.6s checkout), UI cues in the same key.
- **Defaults:** on the web nothing plays by itself; UI sound off behind a remembered toggle (no media query exists); `AudioContext` created or resumed in a click, tap or key press (gamepad buttons don't count as user activation, so a pad-only web game stays silent until one: show a "Press any key or tap for sound" prompt); audio over 3s needs pause or volume (1.4.2). Native mobile follows the silent switch; games, kiosks, XR start on, with sliders.
- **Games (XAG 105):** volume and mute per bus (master, music, voice, effects, ambient, UI, narration, chat); mono; directional cues; pausable cinematics; duck while a screen reader speaks.
- **Loudness:** −23 LUFS broadcast (EBU R128), −14 streaming music, true peak ≤ −1 dBTP. **Never the only signal:** captions name sounds (§12); every cue has a visual twin.
- **Haptics:** system haptics by documented meaning first (iOS success/warning/error, impact light → heavy, selection; Android `HapticFeedbackConstants` CONFIRM/REJECT); one pattern, one meaning. Crisp or none: no buzzy touch feedback. Clicks 10–20ms. Strength = frequency × importance; sharpness matches the animation; heavy = low (strong motor), light = high. Always optional, with intensity and a twin; none while the camera or mic runs.
- **Web (2026-12):** `navigator.vibrate` only in Android Chromium (Chrome, Samsung), not Safari, gone from Firefox desktop; needs user activation: feature-detect, hide the setting where absent. Gamepad `vibrationActuator.playEffect('dual-rumble', …)` (catch rejections); `trigger-rumble` Chrome/Edge 126+; adaptive triggers native only.
- **Timing across senses:** after touch-down, touch 5–50ms, sound 20–70ms, visual 30–85ms (Kaaresoja 2016); audio–haptic offsets show past ~90–120ms, sooner when audio leads: fire channels together, within ~±20ms (inference); if one must lag, let it be audio (`outputLatency`).
- **Fits:** restrained sound for productivity, sound-forward for games, XR and brand moments; system haptics in apps, custom (Core Haptics, DualSense) with a fallback for games and signature moments. Code: `references/sound-haptics-texture.md`.

## 14. Design language and style

A design language is a few principles turned into tokens on every channel (type, colour, shape, icons, texture, motion, sound, haptics, voice); it coheres when the same decisions show up in each.

1. Users and journeys first; expression never costs function. 3–5 principles that settle disputes, on every channel.
2. Three adjectives → one value per channel, none fighting. Semantic tokens (`--text-muted`, `--ease-enter`, `cue.success`, `haptic.confirm`) make a genre a theme pack over the same components.
3. Two motion registers: *productive* (fast, subtle) and *expressive* (vivid, rare, one per screen) (IBM Carbon); frequency scales expression on every channel. **Fits:** Carbon's own scale (70–700ms) only in Carbon products; elsewhere §7.3, never two scales.
4. Voice as axes (formal/casual, serious/funny, respectful/irreverent, matter-of-fact/enthusiastic); tone moves perception only 0.5–1 point of 5 (NN/g).
5. A calm setting beside any expressive language: expressive won in Google's tests (vendor, no n), but a "strong minority" preferred calm.
6. One signature move, the rest quiet (practice), tested at its worst case: a signature effect can break readability (Liquid Glass betas ~1.5:1, Infinum 2025).
7. Reduced motion keeps character (glitch → frozen RGB split; type-on → full line; beat pulse → colour; bounce → fade).
8. Senses agree (Spence 2011; hypotheses): higher pitch ↔ higher, smaller, brighter, angular; rounded ↔ lower, softer; sharp haptic ↔ sharp motion; heavy ↔ low thump. Not pitch ↔ hue.

**Fits (consistency):** strict for multi-team products; registered variety where routine tasks meet emotional peaks.

| Channel | Elegant | Playful |
|---|---|---|
| Type, colour | refined serif or grotesk; low chroma, one accent; greys ≥4.5:1 (#6b665e on #f4f1ea: 5.05) | rounded heavy sans; 3+ saturated hues |
| Shape, motion | hairlines, wide margins; ease-out, no overshoot (Calm, §7.16) | pills, blobs, stickers; overshoot springs, staggers (Playful) |
| Sound, haptic, copy | near-silent, one soft tick; formal | bright pluck, rising blip, double taps; casual, funny |
| Pack, T-shirt | soft-touch or uncoated, blind emboss, one foil mark; tonal water-based or discharge ink, small chest print, heavy blank, embroidery | gloss, spot UV, die-cuts; oversized print, 3+ spot colours, characters, puff or plastisol |

**Fits (puff ink):** a vendor says premium, convention playful: tonal and small reads premium, bright and large playful.

**Styles** (starting tokens, mostly practice; test). Frequent controls stay 100–150ms and routine UI <300ms (§7.3); styles change curves, travel and the rarer tiers.

| Style | Type | Colour | Shape, texture | Motion | Sound; haptic | Copy | Trap |
|---|---|---|---|---|---|---|---|
| Sci-fi | condensed grotesk or mono labels, tracked caps; plain body | near-black, one signal (#7fe7ff on #05080f 14.1:1), one alert | chamfers, brackets; scanlines, glow | `steps()`, type-on, scan wipes; glitch on real events only | synth blips; crisp ticks | terse, plain words beside codes | film-UI density with no real data (Coleran), ghost text, glow as contrast, glitch >3/s |
| Hip hop | heavy condensed bars and stacks; lettering for display | black, white, 1–2 loud flats; yellow only as ground (14.7:1; text on white 1.43:1) | stickers, tape, collage; halftone, photocopy | cuts and pulses on the beat; scratch scrubs | kick, snare, scratch; low thump | casual, confident | lettering as UI text, beat flashes >3/s |
| Elegant minimal | refined serif or grotesk | ink on off-white (15.3:1) | hairlines, grid; paper, emboss | slow ease-out | near-silent; one tick | formal | pale greys, hairline focus |
| Brutalist | quirky display, neutral body | 2–3 bold | thick borders, offset shadows | instant; press moves by the shadow | raw click | blunt | yellow/cyan pairs, no hover cue |
| Y2K | techno or pixel display | chrome, iridescent | bubbles, gloss, sparkles | floaty hovers | FM chimes | upbeat | text on gradients, endless loops |
| Cozy | rounded humanist | warm, low chroma | wobbly strokes, paper grain | soft springs, idle bob | wood, marimba | warm | beige contrast, unmutable ambience |
| Corporate SaaS | neutral grotesk | greys + one accent | 4–8px radius | productive | none | plain | blandness |
| Pixel | bitmap fonts at integer scale | ~16 colours | hard 1px | `steps()` 8–12fps | chiptune; short buzz | playful | text below 2×, flashing hits |
| Horror | distressed display | desaturated + blood accent | grain, vignette | slow, then sudden cuts | drones, stingers; heartbeat | ominous | jump scares with no setting, red flashes |
| Children's | big rounded | primary | targets ≥2×2cm under 8 (NN/g) | bouncy cause → effect | tapering rewards, voice-over | encouraging | precise drag, tiny close buttons |

Floors hold in every style (contrast without glow, ≤3 flashes/s, pausable loops). Code: `references/design-language.md`.

## 15. Modern platform status (2026-12-13)

| Use freely | Use with a fallback (Baseline 2025–2026) | Enhancement only (not in all engines) |
|---|---|---|
| `:has()`, nesting, `@layer`, container size queries, OKLCH, `color-mix()`, relative color, `light-dark()`, `text-wrap: balance`, subgrid, `linear()`, `inert`, `:user-valid`, `:dir()`, popover, `<dialog>`, `@starting-style`, `@property`, same-document view transitions, invoker commands | anchor positioning (core in all engines since 2026-01-13; full feature 2026-12-08), cross-document view transitions with types (2026-12-08: Chrome 126, Safari 18.2, Firefox 162), `blocking="render"`, `<link rel="expect">` (2026-12-08), scroll-driven animations (2026-10-27; avoid `timeline-scope`), container style queries, `@scope`, `field-sizing`, `:open`, `contrast-color()`, `shape()`, `sibling-index()`/`sibling-count()`, `text-box-trim`, media state pseudo-classes (`:playing`, `:paused`, `:buffering`, `:stalled`…; 2026-11-19), `background-clip: border-area` | `overlay` transitions (no Firefox or Safari), customizable `<select>` (no Firefox), `text-wrap: pretty` (no Firefox), `interpolate-size`, `corner-shape`/`corner`, interest invokers, `popover="hint"`, `closedby`, `if()`, `@function`, typed `attr()`, `reading-flow`, scroll-triggered animations, `@scroll-state`, element-scoped view transitions, `focusgroup`, `<meta name="text-scale">`, `overscroll-behavior` on non-scrolling containers, `caret-animation`/`caret-shape`, `:heading`, gap decorations, `text-fit`, `display: grid-lanes` (Safari only), spatial CSS (visionOS preview), `navigator.vibrate` and `trigger-rumble` (§13), `safe-area-max-inset-*` |

Newer value second (`display: grid; display: grid-lanes;`); `@supports` for blocks; never let a non-universal feature carry core function; be wary of polyfills for brand-new attributes. Check the web-features explorer and MDN release notes (blog feeds lag).

## 16. AI and agent features

- **AI second:** inside the existing workflow (inline actions, buttons on a selection, structured panels) before a chat box; chat only for open-ended requests. Label assistants in words, not just a sparkle, and say what they can do.
- **Input:** examples on the empty state, presets, context chips, clarifying questions as buttons with a skip. **Output:** structured (tables, cards, diffs), inline citations, Edit, Retry, Undo beside every result.
- **Agents:** the plan before consequential actions (Proceed / Edit plan / Do it myself) and dry runs for automations; a live step log that collapses into a summary; Stop always visible; Undo with a stated window; approval for anything irreversible; a task list or inbox for background work.
- **Waiting:** specific progress ("Reading 12 files…", not "Thinking…"); streamed text with reserved space; people keep working.
- **Trust:** say it's AI, state limits, user control over memory and data.

## 17. Anti-patterns: generic, dated, "AI-made" or wrong for the medium

Fail the review if any appear without a stated reason:
1. Indigo/violet accent or purple→blue gradient (Tailwind `indigo-500` #6366F1 is the tell); gradient headline text.
2. Centered hero + pill badge + two CTAs + three icon cards; the stock section order.
3. The same radius, padding and card everywhere; `rounded-2xl shadow-lg` on everything; border *and* heavy shadow.
4. Inter/system font with no display face, or a "tasteful AI" font by reflex.
5. Glass, glows, orbs and bokeh blobs as decoration.
6. Emoji or sparkle icons; icons in tinted rounded squares; five-star rows.
7. Colored left-border cards; tracked all-caps eyebrows on every section; decorative 01/02/03; badge overload; fake "live" dots.
8. Uniform section spacing; bento grids with equal tiles.
9. Muted text below 4.5:1; missing focus, empty, loading or error states.
10. **Motion:** the same fade-up everywhere; hover-lift on every card; bounce on routine controls; no reduced-motion path, or a global 0.01ms switch as the only one; no motion where a change needs explaining; loops with no pause or off-screen stop; first-load reveals over 500ms or hiding primary content (§7.3 hero exception); a `linear()` spring squeezed into a short duration.
11. Weightless copy ("Elevate your workflow", "Seamless"); invented numbers or logos.
12. Second-wave defaults by reflex: cream + terracotta, near-black + one acid accent, broadsheet hairlines, fake window dots.
13. **Overlays:** text over photos, video or 3D with no plate, scrim or stroke; contrast checked on the average.
14. **Inputs:** hover-only info, tooltip delays or a free cursor in gamepad, TV or touch UI; faint single-cue focus; focus lost off-screen; required holds or chords; only a full-screen color-blind filter; shake with no slider.
15. **Wrong units:** 16px body on a TV, screen RGB sent to press, small type reversed out of four-color, legal minimums treated as targets.
16. **Video and slides:** subtitles over two lines, too fast or under platform UI; strobing word-by-word captions; text too brief to read twice; motion-graphics overshoot in routine UI; stacked-bullet slides.
17. **Out-of-home:** sentences on billboards; animation or video on roadside digital; signs that rely on color.
18. **Icons:** unlabeled nav icons; names on the SVG; mixed families; wrong RTL mirroring; rarity by colour alone; redrawn safety symbols.
19. **Sound, haptics:** web sound on by default; cues on every hover; a cue as the only signal; buzzy feedback; no off switch.
20. **Maps, viewports:** every marker at once; north-less rotating minimaps; zoom toward the screen centre; device-sniffed layouts; desktop UI shrunk onto a TV.
21. **Style as costume:** glow over meaningless data, a signature effect that breaks contrast, no calm setting.

**Dated (2026):** white + gray-50 + indigo, uneven HSL palettes, heavy black shadows, neumorphism, pure-black dark mode with pure-white text, thin body text.

**Antidote:** start from the product's most characteristic artifact (data, object, photo, sound); derive palette, type and signature from it; spend boldness in one place. If you'd have made this exact piece for any similar product, change it; re-read the direction before each revision.

## 18. Review checklist

**Floor (must pass)**
- [ ] §2 answered (senses and aesthetic too); sizes and contrast set for the far viewer, real light and the law
- [ ] Text ≥4.5:1 (3:1 large), UI and focus ≥3:1, light *and* dark, worst spot over imagery
- [ ] Visible focus (outline + halo); full keyboard path; focus never lost
- [ ] 320px, 200% zoom, text spacing, no horizontal scroll; targets ≥24px (44 touch; more on TV and in action)
- [ ] Real labels, alt text, landmarks, headings, `lang`; empty, loading, error, success states
- [ ] Reduced motion via `--motion`; nothing flashes >3/s; auto-motion over 5s pausable
- [ ] No invented facts, numbers, testimonials or logos

**Craft**
- [ ] Values from tokens; one primary action; ≤2 type families plus an optional mono
- [ ] Concentric radii; layered, tinted shadows; tabular numbers; measure in range
- [ ] Logical properties, RTL, +30–40% text room; fonts load without layout shift
- [ ] No §17 anti-pattern without a written reason; non-universal features degrade cleanly; `:popover-open` never in a selector list

**Motion**
- [ ] Frequency gate: frequent and keyboard actions instant; overlays, state changes and navigation have considered motion; one signature moment per flow
- [ ] Durations match §7.3; curves from tokens; ease-out enters; exits ~0.7×; no `scale(0)`; origin-aware
- [ ] Passes the §7.15 interruption protocol; cheap properties; no `transition: all`; blur in budget
- [ ] Watched full speed and slowed (or filmstrip), full and reduced; smooth under 4× throttle

**By medium (add the rows that apply)**
- [ ] **Games/TV:** focus model fits the input; two-cue focus; wrap rules; confirm/back by position, swappable; glyphs follow last input; text floors and title-safe met; subtitles on by default; holds have press alternatives; sliders for shake, blur, FOV; Harding-tested; haptic twins
- [ ] **Print:** press profile and ink limit; bleed and safe zone; ≥300ppi; small and reversed type in one ink; accessible version ≥12pt (14 recommended)
- [ ] **Packaging:** shelf hierarchy flash-tested; legal minimums met as floors; barcode dark-on-light on a flat area; nothing critical on seams or out of view
- [ ] **OOH/signage:** ≤7 words; letter height from distance; static digital frames with legal dwell; signs at decision points, mixed case, pictogram + word, LRV checked in greyscale
- [ ] **Film/video:** subtitles ≤2 lines, speed stated, boxed, off faces; title-safe 90%; 9:16 text in the safe box; text held to read twice; works muted; flashes tested
- [ ] **Slides:** 3-second glance; ≥18pt (≥30 projected); unique titles and reading order; polarity tested in the room
- [ ] **Icons, viewports:** labelled or named controls, ≥3:1, ≥44px, one family, RTL checked, standard pictograms; layout by container or size class, redesigned for new input or distance, safe areas, type by visual angle
- [ ] **Game menus, maps:** shared layout; tab focus memory; input never eaten; frame-rate-independent followers; clustered maps with north
- [ ] **Sound, haptics:** web sound off by default, mute, buses; never the only signal; haptics detected, optional, scaled; channels in sync
- [ ] **Language, apparel:** tokens per channel; signature move passes the worst case; calm setting; style trap checked; print suits fabric; Braille where required

---
*Maintenance: keep numbers sourced, guidance in original words, each Fits line until the owner picks a default, and the knowledge date current.*
