---
name: modern-ux-ui
description: Use when designing, building, styling, animating or reviewing anything people see, hear, feel, read, watch, handle or play with, in any stack or medium, including web pages, app screens, dashboards, design systems, brand and design languages, AI or agent features; game menus, HUDs, inventories and maps; gamepad, keyboard and mouse, touch, TV (10-foot), remote, pen and XR input; layouts across phones, tablets, foldables, desktops, handheld PCs, TVs and large screens; icons, pictograms and controller glyphs; print, editorial, packaging, labels, finishes and texture; T-shirt and apparel graphics; signage, wayfinding and out-of-home; film titles and subtitles; slides; motion graphics; UI sound, sonic branding and haptics. Also use when picking typefaces, color, backgrounds, overlays or motion; when styling for a genre or mood (sci-fi, hip hop, minimalist, elegant, playful, horror); when reviewing accessibility, contrast, legibility or motion safety; or when something looks generic, dated, cluttered or "AI-made".
---

# Modern UX/UI

Knowledge as of 2026-12-13 (v2.1 compact). Fuller rules and runnable code, when present beside this file: references/ (full-v2.1.md and per-area files).

**Core:** decide on purpose: every value comes from a token or a stated reason; generic = nothing decided. Motion is first-class, used a lot and done well. Anything read, heard, handled, watched or played is UX. Rules are defaults; "must" marks a floor. Where sources disagree, a **Fits:** line names the options and the context for each: pick by context, record in `DESIGN.md`, test.

## 1. Workflow (every time)

1. Read `DESIGN.md`, tokens, library (they beat these defaults) and 2–3 existing screens; give agents synthesized findings, not raw feedback (77.9% vs 69.5% of criteria met). 2. Answer §2. 3. Name the mode: *Operate* (calm, dense, fast), *Persuade* (one idea, one authored motion moment), *Read* (type first), *Play* (expressive, legible controls), *Glance* (one message), *Watch* (edit sets pace).
4. Write a direction (5–8 lines): 3 adjectives, 4–6 named OKLCH colors with jobs, type roles, density, radius, motion preset (§7.16), sound/haptic stance, one signature element from the product's own content, what you won't do. 5. Build from tokens, every state (§8.1).
6. Look: 375/768/1280px, light/dark, reduced motion, sound and haptics off, animations slowed; TV at real distance; physical work at real size and light; video muted on a phone. Can't render: say so; still check contrast math, syntax, tokens, reduced-motion coverage. 7. Run §18. 8. Record in `DESIGN.md`: tokens as data, rules labelled *must/should (not)*, keys and focus per interaction, a `motion` section.

## 2. Context first, any medium

Ask: who (age, vision, color vision, hearing, motor, language, tactile); how far (size for the farthest); how long (glance <2s, pass, wait, read); light (night, backlit, projector, glare, curved pack); input (mouse, keys, touch, pad, remote, pen, eyes, voice); may it move, reduced-motion setting; rules (WCAG, ADA §703, EU 1169/2011, FDA, roadside, broadcast, platform cert); production (profile, ink, bleed, frame rate, loudness); works with sound and haptics off; 3 adjectives (§14).
- Web/app 30–70cm: 16px body; motion + reduced path; WCAG 2.2 AA
- TV/console ~3m, lean-back: 26px @1080p console, 29pt tvOS; fast focus moves; XAG, cert
- Print 30–40cm: 10–12pt, accessible ≥12pt (14 recommended)
- Packaging shelf 1–2m (~6s), hand 30cm: EU x-height ≥1.2mm, FDA pt
- Roadside OOH 50–600+ft, ~7s, glances <2s: inches per foot (§11); static frames only
- Wayfinding 1–25m: mm cap height per m; ADA §703, BS 8300
- Film/broadcast: % of frame height; flash limits (BT.1702, Ofcom, FCC). Vertical social, often muted: ~4.2% of frame height; platform UI covers edges
- Slides, ~3s glance: ≥18pt, ≥30pt projected. XR, reading ≥1m: visionOS 17pt, targets 60pt, no peripheral motion. Apparel 1–5m, moving: fine lines fill in; care labels ISO 3758

Everywhere: one focal point, 2–3 hierarchy levels, contrast by lightness not hue (greyscale check), mixed case, 45–75 characters a line.

## 3. Layout, spacing and viewports

- Spacing 4px base: 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128; 2–3× more between groups than within. Reading ~640–720px; app shells 1200–1440px; grid, `subgrid`, container queries, `100dvh`, `svh`. One primary action per view; density a token (controls 32/36/44px).
- RTL: logical properties; mirror slides, switch travel, arrows, progress, not logos, play icons, clocks. i18n: +30–40% text room; pseudo-localize; never letter-space Arabic. Images: `aspect-ratio`, `srcset`, `fetchpriority="high"` on the LCP image only.

### 3.1 Viewports
- Lay out by available space (container, size class), not device; check height; same features at every size. Android width (dp) <600, 600–839, 840–1199, 1200–1599, ≥1600; height <480, 480–899, ≥900; two panes need ≥840 wide and ≥480 tall.
- Reflow while input stays pointer/touch; redesign when input or distance changes (pad/remote at ~3m: shelves, side rail, paged lists, fixed detail panel). Share tokens, not layout.
- Visual angle: px/degree = ppi × distance(in) × tan 1° ÷ CSS scale. Phone 17pt ≈32′, laptop 16px ≈20′, 55in TV at 2.5m 26px ≈23′, Deck 12px ≈12′.
- TV (~3m): from 24px, 5–6 sizes, 66pt targets; focus grows into reserved gaps in 100–150ms; streaming, game libraries. Desktop (50–70cm): 16px, ≥24px targets, multi-pane, ⌘K; dense tools, strategy. Tablet (30–45cm): 16–17px, 44pt, two panes when big enough; reading, maps. Phone portrait (one thumb): 44pt, 15mm in action, edge rows ≥9–10mm, nav at edges, sheets; landscape (two thumbs): move left, camera/actions right, inside insets. Handheld PC (~40cm): ≥12px (9 floor), desktop layout + focus nav. XR (≥1m): 17pt, 60pt targets, centres 60pt apart.
- **Fits (phone actions):** centre-weighted (centre ≈7mm vs ≈12mm corners) → primary actions mid-band, irreversible ones away from edges; thumb-zone charts → bottom bar for global nav. Mock both for virtual sticks.
- Safe areas: `max(16px, env(safe-area-inset-left))`; game HUD anchors per device insets; TV: keep 5% (tvOS 60/80pt).
- TV rows: next tile peeks at each edge; Back → row's last tile, then rail. **Fits (TV focus):** scale + border on image tiles, inversion on text lists.

## 4. Typography

- Web body ≥16px (17 iOS-like, 19 GOV.UK); line-height 1.5 body, 1.1–1.25 headings; mobile inputs ≥16px. Scale ~1.2–1.25 product, 1.333–1.5 editorial; 5–7 sizes; `clamp()` in rem, max ≤2.5× min (1.4.4); `balance` headings, `pretty` body.
- ≤2 families (display + quiet text) + mono for code/data; no thin body weights. Unchosen: Inter/Roboto with no display face; Space Grotesk, Geist, Instrument Serif, Fraunces by reflex. Load: preload critical WOFF2, metric-matched fallback, subset. `tabular-nums` for data.
- Minimums: print 10–12pt, leading 120–145%, accessible ≥12pt (14 recommended), large ≥16pt; console 26px @1080p, PC 18px, Fire TV 28px, tvOS 29pt (23 min), Steam Deck 12px (9px floor), scalable to 200%; slides ≥18pt, ≥30pt projected; subtitles 7–8% of frame height (16:9), ~4.2% (9:16), games ≥46px @1080p.
- Caps for short labels (+5–12% tracking print, +15% height signs). Low vision/distance: large x-height (~2mm at 12pt), open counters, regular–bold; no hairline, condensed, italic, script; reversed text up a weight.
- **Fits (justification):** justified + hyphenated for long-form editorial in narrow columns; ragged right, no auto-hyphenation for accessible, instructional, packaging, signage.
- **Fits (measure):** 60–75ch screen; 45–75 print (66 ideal); 40–50 per column; 39–43 large print; shorter for low vision.

## 5. Color, backgrounds and overlays

- OKLCH tokens, `light-dark()`, states by relative color and `color-mix()`; a real brand hue, not default indigo. 12 steps: 1–2 backgrounds, 3–5 fills, 6–8 borders, 9–10 accents, 11–12 text, aliased to roles. Neutrals tinted (chroma 0.005–0.02). Dark mode its own palette: L ≈14–20%, raised surfaces lighter.
- Color never carries meaning alone; magnitude by lightness or diverging ramp, never rainbow.
- Theme: follow the system; saved choice applied before first paint; transitions off for the switch. **Fits:** instant for Operate and Read; view-transition crossfade or reveal for Play and Persuade, gated like spatial motion.
- Grain: `feTurbulence` at 0.1–0.15 opacity behind content; measure text against its lightest and darkest pixel; off under `prefers-contrast: more`; never animated over large areas.

### 5.1 Text over images, video, 3D and print
- Measure at the worst spot or frame, never the average (F83). Backing, most robust first: solid plate → translucent box → gradient scrim → outline/stroke (beats shadow for subtitles) → shadow only over controlled dark footage; print over pattern: halo ≥2mm. Never over faces. Glass only for floating chrome; blur ≤16px; honour `prefers-reduced-transparency`.
- **Fits (polarity):** dark-on-light for print and lit-room projection; light-on-dark where glare hurts (some low-vision readers), night, backlit, dark auditoriums; barcodes always dark-on-light; TV and digital signs avoid large pure white (10% black).
- Paper: matte, opaque (~100gsm); ivory or 10–15% tint for long reading.

## 6. Shape, depth and iconography

- Radius 4, 6, 8, 12, 16, 24, full: controls 6–8px, cards 12–16px, modals 16–24px; nested inner = outer − padding. Shadows: 2+ layers, low opacity (.06–.12), tinted, one light source, growing with elevation; border *or* shadow.

### 6.1 Iconography
- A word beats a picture: few icons are universal (home, print, magnifier); >5s to think of one → a word. Label nav, rare actions, TV and kiosk UI; icon-only for daily tools with a name and tooltip on hover *and* focus (hidden nav: 17% use vs ~43% visible).
- Name the button (hidden text > `aria-labelledby` > `aria-label`), SVG `aria-hidden`. Identifying icons ≥3:1 in every state; 16–24px glyph in a ≥44px target. One family (grid, stroke, cap); stroke matches text weight; draw a 16px master. State: outline at rest, filled selected, plus a second cue.
- RTL: mirror back/next, indent, progress; never clocks, checks, media controls, numerals, logos. Licences: Lucide ISC; Heroicons, Tabler, Phosphor MIT; Material Symbols Apache 2.0; Font Awesome Free CC BY; SF Symbols Apple-only. Inline SVG with `currentColor`.
- Animated icons mean something (bounce done, pulse ongoing, rotate working); `--dur-fast`, no loops. Pictograms + word in the standard's artwork: ISO 7001; ISO 7010 safety (red prohibition, blue mandatory, yellow warning, green safe); GHS; care symbols ISO 3758:2023; resin codes name a plastic, not recyclability. Game icons: silhouettes at the smallest slot; rarity = colour + shape.
- **Fits (library, tone):** Tabler/Lucide for neutral UI; Phosphor or Material Symbols weights for tone (thin elegant ↔ bold playful); square caps, 45° chamfers for sci-fi; custom or duotone to escape stock; redraw AI-generated sets.

## 7. Motion (first-class)

Consider motion for every state change, arrival, departure and navigation; give it to most. It explains, gives feedback, adds character; these limits keep it from noise.

### 7.1 Should this animate? (frequency gate)
- 100+ times a day, or keyboard-triggered (palette, shortcuts, typing, list nav): **none**.
- Tens of times a day (hover, press, toggle, tabs, tooltip, menu): 100–200ms, small travel.
- Occasional (modal, drawer, toast, route, panel): 200–500ms, spatial, origin-aware.
- Rare (onboarding, empty state, success, first load): **expressive**: bouncy springs, staggers, authored sequences.

One signature moment per flow; write a motion thesis first. **Fits (frequent actions):** Operate and Read → strict gate (Kowalski, Apple HIG); Play, Persuade, motion-led brands → short motion on most controls (Material 3 Expressive), still none on keyboard paths.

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
A `linear()` spring's CSS duration is its **settle** time (snappy runs 600ms, feels ~400ms); for sheets, drawers, drag ends, never small controls. Regenerate at 40–50 stops (~11 looks robotic), parameters in a comment; revisit tokens when >~20% of transitions need custom values.

### 7.3 Durations (the one source)
- Press, toggle, checkbox, hover color: 100–150ms (`--dur-micro`/`--dur-fast`)
- Tooltip, popover, dropdown, menu: 150–200ms (`--dur-fast`/`--dur-base`)
- Modal, dialog, expanding panel: 200–300ms (`--dur-moderate`)
- Sheet, drawer, large surface: 300–500ms (`--dur-slow`; edge sheets to 500 with `--ease-drawer`)
- Page or route: 200–350ms (`--dur-moderate`)
- One authored hero or onboarding sequence: ≤800ms total (`--dur-hero`)

- **Exits ~0.7× the enter** (`--exit`), not staggered. **Fits (ratio):** 30–50% after a long staged entrance (Material dialog 500 in, 150 out); 65–80% when the exit must read as the reverse (container transform, drawer).
- Bigger travel → longer, not proportionally: one token step per ~2× travel. Routine UI under ~300ms in every preset. First-load reveals total ≤500ms; a hero may run to 800ms only if primary text and action work from frame one.
- **Fits (modal length):** 200–300ms for Operate and repeat use; 400–500ms only for an occasional staged modal on Persuade/Play. Menus over ~250ms fight the gate.

### 7.4 Easing and springs
- **Decision rule:** dragged, flicked or retargeted mid-flight → JS spring (keeps velocity); one-shot change on a large surface → `linear()` spring token; small controls, color, opacity, hover → `--ease-out` at micro/fast. Enter and react ease-out; move on screen ease-in-out; never ease-in on a response.
- **Fits (exit easing):** `--ease-exit` for committed exits ≤200ms (closed dialog, deleted item); `--ease-out` for reversible or catchable exits (menu, hover-out, grabbable drawer) and exits over ~200ms. Material now uses `(0.3, 0, 1, 1)`.
- Springs = perceived duration + bounce: 0 default; 0.1–0.2 spatial UI; ~0.3 gesture ends, playful moments; avoid >0.4; never overshoot opacity or color. Presets (perceived/bounce): press 0.15s/0; tooltip, menu 0.2s/0 (0.1 playful); modal 0.3s/0.1; sheet, drag end 0.4s/0.15–0.25; route 0.3s/0; celebration 0.5s/0.3–0.4.
- Physics (Apple, mass 1): `stiffness = (2π/d)²`, `damping = (1 − bounce) × 4π/d`; 0.5s/0.3 → 158/17.6. Motion's `visualDuration` may differ (unverified): match by eye.
- **Fits (curves vs springs):** curves for CSS-only components, dense tools, anything never interrupted; springs where there is velocity or retargeting (fling, dismiss, sheet caught mid-motion), native spatial motion, Play products. A button-opened modal has no velocity; reorder drops snap unless thrown.
- **Fits (bounce on small controls):** 0 for Operate and anything pressed tens of times a day; ≈0.4 for Play surfaces and one hero control.
- **Fits (browser `ease`):** harmless on ≤150ms color fades; tokens anyway.

### 7.5 Choreography
- Lead moves first and farthest, support less, decoration fades; two leads = a hierarchy problem. One entrance per container; shell → content → primary action → data.
- Stagger 20–50ms per item, ≤300ms total, first ~10 items, never blocking input, on keyboard paths or filtering. **Fits:** rows for product lists; 60–150ms between blocks for a once-per-visit hero (≤500ms total); ~30ms for rare menus of ≤8 items.
- **Fits (reverse stagger):** exits simultaneous; reverse only inside a very short total (150ms).
- Leaving elements free their space at once; secondary motion lands in the lead's last ~20%. Origin-aware: scale from the trigger; never `scale(0)`, start 0.9–0.97 + opacity 0.
- **Fits (modal geometry):** centered scale 0.96→1 when not tied to a trigger; short slide for top-anchored dialogs; grow from the source when it is that card expanded.
- Direction follows navigation (back reverses, RTL mirrors). Becomes a screen → container transform; siblings → shared-axis slide; unrelated → fade-through. Interruptible: retarget from the current state; `blur(2–4px)` hides awkward swaps.
- **Fits (morphing chrome):** shape-shifting bars for reading and media surfaces; stable chrome for task surfaces (muscle memory).

### 7.6 Micro-interactions
Spatial values × `--motion`. Press: scale .97 (.95–.98) at micro. Card hover (fine pointers only): the card stays, an inner surface lifts 2px. Switch thumb at fast, bounce 0, mirrored in RTL. Hover never moves neighbours or changes weight.
- **Fits (press):** scale .97 for general web UI; 1px drop for flat themes; ripple for Material and touch lists (after 150ms on touch, ≥225ms visible); neighbour-moving morphs only on Play.
- **Fits (card hover):** contrast step for dense Operate grids; child-carried 1–2px lift for catalogues; never the same lift on every card.
- **Fits (image zoom):** 1.04–1.05 in a clipped frame for photo-led commerce; container-only feedback when the image is decoration.
- Tooltips: hover delay 500–700ms, then instant between neighbours for ~300ms; focus delay 0; hoverable, Escape dismisses (1.4.13). **Fits:** 500–700ms where tooltips are the labels; 800–1000ms on dense pages; none on gamepad/TV.
- Copy: icon → check, announce "Copied". **Fits (hold):** 1.5–2s icon-only; ~2.5s when label text swaps.
- Toasts 4–6s, paused on hover, focus, hidden tab; errors never auto-dismiss. Numbers count in 400–800ms, announce the final value. Hold-to-confirm 1.5–2s fill plus a press alternative. Tab indicator: transform, never `width`. Command palette instant.

### 7.7 Popovers and dialogs
Closed state opacity 0, scale 1 − .04×`--motion`; transition `opacity, scale, display, overlay` with `transition-behavior: allow-discrete` as its own declaration; open state (`:popover-open` alone in its selector, `[open]`) adds `@starting-style`. Open-state timing = enter, closed = exit: menus fast/~105ms ease-out; dialogs moderate in, 175ms out with `--ease-exit`; backdrop fades too. Firefox/Safari don't transition `overlay`: accept instant exits or close via JS after `getAnimations()` finish (never `transitionend` alone). Closing elements go `inert`.

### 7.8 View transitions
`@view-transition { navigation: auto; }` (Baseline 2026-12-08); moderate, ease-out; direction via transition types (±24px × `--motion`, flipped for back and RTL); `animation-name: none` under reduced motion. Fetch before starting; focus the new heading. **Fits (page transitions):** native view transitions for navigation and swaps; `animateView` or FLIP when springs or interruption matter; crossfade or none for Read mode and slow MPAs.

### 7.9 Scroll
Scrubbed (`scroll()`/`view()`, in `@supports`) only for progress and decoration, ranges every element can reach; once-only reveals hidden only when JS runs, travel 8–24px; never hide primary content or scroll-jack.
- **Fits (reveals):** scrubbed `view()` for progress and decoration that track position; once-only for content entrances; none for docs; reduced motion → fade or end state.
- **Fits (parallax):** none on Operate and Read or reading text; slow, decorative, reduced-motion-gated on Persuade and Play (2.3.3).

### 7.10 Gestures
Track 1:1, release into a velocity-seeded spring; rubber-band at edges (≈0.2); dismiss past 40–50% of travel or on velocity. **Fits (velocity):** ~110px/s for small toasts; ~500px/s for large sheets. Reduced motion keeps tracking, drops momentum. Every drag has a non-drag alternative (2.5.7, AA).

### 7.11 Layout
FLIP for reorder, filter, expand, list → detail (Motion `layout`, GSAP Flip, AutoAnimate); `scrollbar-gutter: stable`.

### 7.12 Which tool
CSS for controls, popovers, dialogs; View Transitions for routes; Motion (≈5kb + 24–38kb) for gestures, springs, shared layout; GSAP for long timelines, pinned scroll, split text; Rive/dotLottie for illustration. CSS > WAAPI > JS. **Fits (vendor benchmark, method not reviewed):** busy main thread: CSS 68fps vs JS 32, so motion during navigation or hydration goes in CSS/WAAPI; paint properties on a low-end device: JS won (60 vs 21; 47 vs 12): remove the paint property first, then test both.

### 7.13 Performance
Animate `transform`, `opacity`, `clip-path`; no per-frame layout properties on large layers. Budget 16.7ms at 60Hz, **8ms at 120Hz** (design to 8); rarely >~11 elements at once. Shadow → fade a pseudo-element; radius → `clip-path`; `will-change`, not `translate3d()` (58fps vs 15). Test at 4–6× CPU throttle on a warmed-up mid-range phone (cold ~40% slower). INP ≤200ms.
**Fits:** `transition: all` never in new code, a lint warning in old; width or height only on an isolated bar or small accordion tested on a slow phone; small-card `box-shadow` fine, big or many use the pseudo-element; `will-change` static on one persistent element, toggled for many; blur 2–5px masks a crossfade, ≤10px animated on large layers, <20px anywhere.

### 7.14 Reduced motion: reduce, don't remove
Slide, scale, morph → crossfade 100–150ms; parallax, zoom → static; spinner, shimmer → slow pulse, static skeleton; shake → color + icon + message; autoplay loop → paused poster; drag tracking stays, momentum goes.
```css
:root { --motion: 0; }
@media (prefers-reduced-motion: no-preference) { :root { --motion: 1; } }
:root[data-motion="reduced"] { --motion: 0; }   /* site setting beats the OS */
:root[data-motion="full"] { --motion: 1; }
```
Multiply travel, scale and spatial durations by `--motion`; keep opacity, color, state feedback; gate what can't scale. JS reads the same flag; native: SwiftUI `accessibilityReduceMotion`, Android `areAnimatorsEnabled()`; games ship their own setting.
- **Fits (implementation):** per-component reduction for authored systems; a global `.01ms` override only as a legacy safety net, with an opt-out for loaders and short fades.
- Ambient loops: one functional (≤4s) or one declared ambient (≥8s) loop; stops off-screen, hidden tabs, reduced motion; pause past 5s. **Fits:** none on Operate and Read; slow atmosphere on Persuade and Play.
- WCAG: 2.2.2 (A) auto-motion over 5s must be pausable; 2.3.1 (A) three flashes; 2.3.2 (AAA; house rule ≤3 flashes/s at any size); 2.3.3 (AAA; `--motion` covers it).

### 7.15 Verify
Interrupt at ~30% and ~70%; toggle 5× in a second; Escape halfway; grab a moving drawer. Filmstrip enter and exit, full and reduced (`playbackRate = 0.1`). No renderer: grep tokens, cheap properties, `--motion` gates, exits < enters; then say you couldn't watch it.

### 7.16 Personality presets
Occasional/rare base; bounce; travel:
- Still: 0; 0; 0 (color and opacity only)
- Calm: 250–300ms; 0; 4–8px
- Confident (default): 200–250ms; 0–0.1; 8–16px
- Playful: 300ms; 0.2–0.35; 16–24px; ~40ms staggers
- Bold/editorial: 350–700ms, rare tier only; ≤0.4; large, scroll-linked

Frequent stays 100–200ms, routine UI under ~300ms in every preset. Marketing page: one reveal, one hover signal, one loop.

## 8. Interaction and UX patterns

### 8.1 States
Default, hover (fine pointers), `:focus-visible`, pressed, disabled, loading, selected, error; containers empty, loading, error, partial. What hover shows, focus and tap show.

### 8.2 Feedback and waiting
Answer within 100ms; async: nothing for 150–300ms, then an indicator ≥300–500ms; 1–10s skeleton; >10s progress with Cancel. **Fits (waiting):** delay-then-minimum for button async; NN/g bands for page loads; immediate skeleton only where it is the reserved layout (streaming). Undo over "Are you sure?".

### 8.3 Forms
Single column, labels above, errors beside the field plus a summary, never block paste, cut fields (~11 → ~8). **Fits (validation timing):** on submit for public-sector, low-confidence users, short forms; "reward early, punish late" for signup and checkout; on blur as the middle ground.

### 8.4 Overlays, input, copy, data
`<dialog>` for blocking tasks, `popover` for menus; Escape closes; focus returns to the trigger; scroll locked. Targets ≥44×44px (48 Android; WCAG 2.5.8 minimum 24×24); nothing essential behind hover; every gesture has a button; every action keyboard-reachable. Sentence case; errors say how to fix. Data: position and length over angle; tabular numbers.

## 9. Accessibility floor (non-negotiable)

- **WCAG 2.2 AA**, superset of the **2.1 AA** laws cite: ADA Title II requires 2.1 AA by **April 26, 2027** for public entities serving ≥50,000 (a year later for smaller); the EU Accessibility Act points to EN 301 549 (2.1 AA).
- Contrast: text 4.5:1; large (24px, or 18.66px bold) 3:1; UI parts and focus 3:1. APCA extra, not a replacement.
- Focus: visible (2.4.7), not hidden by sticky headers (2.4.11); house rule 2.4.13 (AAA): ≥2px perimeter, 3:1 change (outline + contrasting halo); never animated. Custom carets 3:1; keep native blink.
- Real `<button>`, labels, landmarks, headings, `lang`, alt; reflow at 320px, 200% text, text spacing; one polite live region for async and AI output; forced colors, `prefers-contrast`, OS text size. Captions (§12), LRV signs (§11), visual twins for sound and haptics (§13). Overlays don't replace an accessible build. Check: axe, keyboard-only, 400% zoom, forced colors, reduced motion, screen reader.

## 10. Games and inputs

Choose by primary input, not screen.
- Pointers target directly; pad, remote, arrows step a focus that is always visible, with predictable neighbours. Focus is hover: help in a fixed panel; no tooltip delays.
- Two-cue focus (outline + fill, or scale + glow), checked on every background and for color-blind players; TV focus scales ~1.025–1.1×.
- Never lose focus: never on hidden items; dialogs hold it; nearest neighbour when its item goes; Back restores the last item. Lists wrap, grids don't (with a setting).
- South (A/Cross) confirms, East (B/Circle) backs, bumpers switch tabs, Menu pauses; map by *position*, display by *label* (Nintendo's A sits East); swappable.
- Glyphs follow the device last used: up at once, down after ~5s, to keyboard/mouse only on click or key; remapping updates every hint.
- Motor: remap all; press alternative for every hold; no chords, mashing or QTEs without alternatives; sensitivity ±50%; per-axis invert.
- Targets: tvOS 66pt (56 min); visionOS 60pt, centres ≥60pt apart; Meta hands 60dp (48 all); macOS 28pt; iOS menus 44pt; phone in action 15mm, tablet 24mm. Title-safe 90% (Xbox action-safe 95%; Fire TV clears the outer 5%; tvOS 60pt top/bottom, 80pt sides).
- Subtitles on by default; ≥46px @1080p; ≤40 characters, 2 lines; player-set background (~50%); speaker names; scalable to 200%.
- Over 3D: 4.5:1 (3:1 large) at the worst spot; adjustable plate; a 7:1 mode. Color-blind: shapes first, player recolor; never only a full-screen filter.
- Shake: trauma 0–1, offset = trauma², hard caps (e.g. 10°, 20px), never on UI text; hit-stop ~100–500ms; 0–100% sliders for shake, blur, head bob, FOV.
- Flashes <~3/s and <~20% of screen, less for saturated red (R/(R+G+B) ≥ 0.8); Harding-test.
- TV: paging (245 presses for 500 titles vs 49 paged), autocomplete; free cursor only for maps, aiming, dense spatial screens. Accessibility settings at first launch.
- Inputs: touch: no hover, feedback around the finger, buttons for gestures; pen: hover never acts; XR: system hover, 60pt; voice: supplementary only.

**Fits:**
- *Hold vs dialog:* holds for frequent, low-stakes actions with a "press instead" setting; dialog for rare, irreversible ones.
- *Weight on focus:* fixed-width menus or a grade axis; reflowing text uses fill, outline or scale.
- *Wrap:* short menus (≤~10) wrap; long lists and grids stop; a toggle.
- *HUD:* diegetic for slow, story-led play; non-diegetic for fast, competitive; fade on idle.
- *Shake:* design with juice, ship the slider below max.
- *Glyph trigger:* PC and Deck switch on click or key; touch-first devices switch to touch at once.

### 10.1 Complex menus
- One layout, swapped interaction: size for the farthest viewer; pad selects and commits with a prompt bar, mouse hovers and clicks; separate layouts only where activity differs. Input reaches only the top screen.
- Inventories: grid for loot, list for stats; compare in a fixed panel; LB/RB (Q/E) tabs remember focus. Radials: 3–12 slots (4 or 8 best), stick angle past ~0.5 with hysteresis. Dense screens: focus snapping, optional assisted cursor. Settings: presets, search, live preview, "Changed" filter; pad text ~4–6 wpm.

### 10.2 Motion in game UI
- Followers lerp by `1 − exp(−k·dt)`, k 5–50/s, never per-frame `lerp(a, b, 0.1)`; reduced motion snaps.
- Button to pixel ≤4 frames (~67ms) at 60fps, ~100ms at 30. Never eat input: buffer presses (~150ms) during transitions; held repeat ~400ms then ~90–120ms never queues behind animation.
- Focus 100–150ms; panels ≤250ms; map fly-to 300–500ms (a cut when reduced); damage numbers ~650ms (crits ~900ms), with an off setting.

### 10.3 Maps
- World map plans, minimap reacts, compass holds a heading. Cluster into counts that split on zoom; colour *and* shape per category; legend, search; off-map markers on the rim. Zoom exponentially toward the cursor; pad cursor with magnetism over pins; pause single-player on the full map.
- **Fits (orientation):** north-up for large, revisited worlds and strategy; heading-up for racing, GPS guidance, corridor shooters; a toggle; never rotate without a north marker.
- **Fits (density):** earned reveal (fog, scouts), player marks, completed markers removed, for exploration; full disclosure with filters for strategy and real-world maps.

### 10.4 From shipped games
Game-speed steps (70/50/30%), tap-to-hold, QTE autocomplete, separate text and icon scale, menu narration, sound cue per prompt.

## 11. Print, packaging, apparel and signage

**Print:** accessible ≥12pt, 14pt recommended; large print ≥16pt (18 preferred), 39–43 characters, leading 1.25; left-aligned, no italics or caps blocks. Press: FOGRA51 coated / FOGRA52 uncoated; total ink ≤300% coated or the printer's limit; body 100K; rich black (60/40/40/100) large areas only; small or reversed type one ink; bleed 3mm (0.125in), live area ≥5mm inside trim; ≥300ppi (~150 banners, ~100 large outdoor).

**Packaging:** shelf glance (~6s: brand → product → variant → claim), then hand read; flash-test. Legal minimums are floors: EU 1169/2011 x-height ≥1.2mm (0.9mm if the largest surface <80cm²); name, net quantity, ABV in one field of vision; allergens emphasized. FDA Nutrition Facts ≥8pt, "Calories" ≥16pt bold, its number ≥22pt bold, serving size ≥10pt bold; net quantity in the bottom 30% of the main panel, 1/16in (≤5in²) to 1/2in (>400in²). Barcodes dark on light, never red bars, flat, quiet zones. EU sorting labels from August 2028.

**Texture, apparel:** soft-touch = muted premium; uncoated + blind emboss or foil = quiet premium; gloss, spot UV = shelf impact, playful. +50g raised chocolate ratings (5.46 vs 4.74). EU medicine Braille (ISO 17351): dot height 0.20mm. Water-based/discharge inks soak in (softest); plastisol sits on top (best on darks); DTG for photo art; screen print from ~24 pieces. Blanks: ~155gsm drapes, ~180 everyday, ~240 boxy.

**Billboards:** ≤7 words, 2–3 elements, bold sans. Letter height (in) = reaction distance (ft) ÷ 30 (÷25 moderate clutter, ÷20 heavy); distance = mph × 1.47 × seconds; +15% for caps; lit signs read 40–60% farther. OAAA: 50–100ft → 2–4in; 100–200 → 4–8; 200–350 → 8–15; 350–500 → 15–20; 500–600 → 20–24; 600+ → 24–40.
**Roadside digital:** static frames only (no animation, fades, scrolling, video); dwell ≥8s (FHWA; UK ≥5s, 8–12 usual; local law first); change in ≤1s; auto-dimmed (UK night ≤300 cd/m² over 10m²); nothing like a road sign. Glances over 2s at least double crash risk. Indoor screens: passing (1–30s) ≤3 lines × 5 words; waiting (30–120s) two blocks; lounging (2–30min) three.

**Wayfinding:** at each decision point only what's needed; mixed case sans; pictogram + word; ~200 lux. Cap height 40mm at 5m, 68mm at 10m, 75mm at 15m, 100mm at 20m; headroom ≥2.3m. **ADA §703:** visual text ≥40in above floor, 5/8in minimum under 6ft (+1/8in per extra foot), stroke 10–30%, line spacing 135–170%, non-glare; tactile uppercase 5/8–2in, raised ≥1/32in, Grade 2 Braille, baseline 48–60in; pictogram field ≥6in. LRV ≥70% for sign text (ICC A117.1 moving to 65%, likely 2027); ≥30 points between walls, doors, floors (BS 8300).

**Fits:**
- *Letter height:* ~1in per 10ft for older or low-vision readers, clutter, regulated interior signs; ~1in per 25–30ft normal roadside; 40ft/in is an ideal-conditions threshold.
- *Clear print:* 12pt floor; 14pt older or low-vision readers; 18pt+ large print. *Billboard words:* 7 fast traffic; up to 9 slow streets.
- *Digital dwell:* local law first, else ≥8s with an instant cut. *Ink limit:* printer's spec first; lower on uncoated.
- *Caps:* tactile layer and very short labels only. *Sign typefaces:* open counters help at night; no font fixes poor lighting.

## 12. Film, video and slides

**Subtitles:** ≤2 lines (3 in 9:16), 37–42 characters; adult streaming ≤20 characters/s, children ≤17; broadcast 160–180 wpm; education 130–160 wpm. Cues ≥5/6s (20 frames at 24fps), ≤6–7s; gaps 2 frames or ≥0.5s; snap to shot changes within 0.5s. Line height 7–8% of frame (16:9), ~4.2% (9:16). White sans on a dark box, off faces, above platform UI; SDH labels sounds; closed captions restylable (FCC 50–200%). 69% watch muted in public; 80% of caption users aren't deaf or hard of hearing.
**Safe:** action-safe 93%, title-safe 90% (1728×972 at 1080p); 9:16 master keeps text in x 120–900, y 288–1248 of 1080×1920 (top ~15%, bottom ~35% covered). Text held to read twice at ~200 wpm, +~1s in and out. Overshoot belongs in watched-once motion graphics, not routine UI.
**Flashes:** ≤3 in any 1s when large (>25% of screen broadcast and web; ~20% games; less in VR); broadcast flash ≥20 cd/m² swing with the darker state below 160 cd/m²; saturated red counts at any brightness; ≤5 light/dark stripe pairs (>40% of screen still, >25% moving); flashes ≥360ms (50Hz) or ≥334ms (60Hz) apart pass; Harding-test commercial releases.
**Slides:** one idea per slide, 3-second glance; ≥18pt, ≥30pt projected (or oldest viewer's age ÷ 2); ≤2–3 transition types; a slidedoc when read without you.

**Fits:**
- *Reading speed:* 20 cps adult streaming; 160–180 wpm broadcast; 130–160 wpm education, children, learners.
- *Backing:* solid box over any footage; translucent where the picture matters; outline over controlled footage. *Open vs closed:* burned-in for social and muted autoplay; closed for styling, translation, compliance; both where possible.
- *Line vs word-by-word:* line captions by default; word-pop only for short hooks and music, never strobing.
- *Speaker ID:* color fastest but fails color-blind viewers; labels explicit; placement breaks in 9:16. *Position:* bottom-centre predictable; near the speaker aids identification.
- *Text timing:* read-twice for information; kinetic type (5–7 frames a word) only when rhythm is the point.
- *Easing:* restraint (bounce 0, <300ms) for repeated UI; expressive for watched-once. *Flash area:* 25% broadcast and web; 20% games.
- *Slide type:* 18pt screens and small rooms; 30pt+ projected; AVIXA DISCAS when specifying screens. *Polarity:* dark-on-light lit rooms, light-on-dark dark auditoriums; prepare both.
- *Safe zones:* per-platform exports, or the union box for one master.

## 13. Sound and haptics

The motion gate applies: the more frequent, the quieter, down to silence.
- Sound when eyes are elsewhere (games, kiosks, XR), for unseen results, warnings, rare wins; silence for keystrokes, hovers, and by default in web productivity UI. Rising = success, falling = failure; earcons differ in timbre *and* rhythm.
- **Fits (length, band):** UI feedback a few hundred ms (<1s), 600Hz–2kHz; 1–1.5s earcons across ~150Hz–5kHz for audio-only interfaces.
- Web: nothing plays by itself; UI sound off behind a remembered toggle; `AudioContext` resumed in a click, tap or key (gamepad buttons aren't activation); audio over 3s needs pause or volume (1.4.2). Games: per-bus volume, mono, directional cues.
- Loudness −23 LUFS broadcast, −14 streaming music, true peak ≤ −1 dBTP. Every cue has a visual twin.
- Haptics: system patterns by documented meaning; crisp or none; clicks 10–20ms; optional, with intensity and a twin; none while camera or mic runs. Native mobile follows the silent switch; games, kiosks, XR start sound on, with sliders. Web `navigator.vibrate` only in Android Chromium: feature-detect; gamepad `dual-rumble`.
- Sync: touch 5–50ms, sound 20–70ms, visual 30–85ms after touch-down; fire together within ~±20ms; if one lags, let it be audio.
- **Fits:** restrained sound for productivity, sound-forward for games, XR, brand moments; system haptics in apps, custom with a fallback for games and signature moments.

## 14. Design language and style

One set of decisions as tokens on every channel (type, colour, shape, icons, texture, motion, sound, haptics, voice). 3 adjectives → one value per channel; semantic tokens make a genre a theme pack. Productive vs expressive motion (one expressive per screen). **Fits:** Carbon's own scale (70–700ms) only in Carbon products; elsewhere §7.3, never two scales. Voice axes move perception only 0.5–1 point of 5. Offer a calm setting; test the signature move at its worst case (Liquid Glass betas ~1.5:1); reduced motion keeps character (glitch → frozen split).
**Fits (consistency):** strict for multi-team products; registered variety where routine tasks meet emotional peaks.
**Elegant:** refined serif, low chroma, greys ≥4.5:1 (#6b665e on #f4f1ea: 5.05), ease-out no overshoot, near-silent, soft-touch, blind emboss, tonal small chest print, heavy blank. **Playful:** rounded heavy sans, 3+ saturated hues, overshoot springs, bright plucks, gloss, oversized print, puff or plastisol.
**Fits (puff ink):** tonal and small reads premium, bright and large playful.
- Sci-fi: mono tracked caps; near-black + one signal (#7fe7ff on #05080f 14.1:1); chamfers; `steps()`, type-on; glitch only on real events, never >3/s.
- Hip hop: heavy condensed stacks; loud flats, yellow only as ground (14.7:1; text on white 1.43:1); cuts on the beat; never beat flashes >3/s.
- Elegant minimal: ink on off-white (15.3:1); slow ease-out; trap: pale greys. Brutalist: thick borders, instant. Pixel: integer scale, `steps()` 8–12fps. Horror: no red flashes. Children's: targets ≥2×2cm under 8.

Floors hold in every style.

## 15. Modern platform status (2026-12-13)

Use freely: `:has()`, `@layer`, container queries, OKLCH, `light-dark()`, `linear()`, `inert`, popover, `<dialog>`, `@starting-style`. Fallback: anchor positioning, cross-document view transitions, scroll-driven animations. Enhancement only: `overlay` transitions, `text-wrap: pretty`, `interpolate-size`, `navigator.vibrate`. Never let a non-universal feature carry core function.

## 16. AI and agent features

AI inside the workflow before a chat box; structured output with Edit, Retry, Undo; plan before consequential actions; Stop always visible; approval for anything irreversible.

## 17. Anti-patterns: generic, dated, "AI-made" or wrong for the medium

Fail review unless a reason is stated: 1. indigo/violet or purple→blue gradients (#6366F1); 2. centered hero + pill badge + two CTAs + three icon cards; 3. same radius and card everywhere; 4. Inter with no display face; 5. glass, glows, orbs as decoration; 6. emoji or sparkle icons; 7. colored left-border cards, decorative 01/02/03; 8. uniform spacing, equal bento tiles; 9. muted text below 4.5:1, missing states; 10. **motion:** same fade-up everywhere, hover-lift on every card, bounce on routine controls, no reduced path or only a global 0.01ms switch, unpausable loops, first-load reveals over 500ms, a `linear()` spring squeezed short; 11. weightless copy, invented numbers; 12. cream + terracotta, acid-accent reflexes; 13. text over imagery with no plate; 14. hover-only info, free cursor or tooltip delays on pad/TV, single-cue focus, required holds; 15. 16px body on TV, RGB to press, legal minimums as targets; 16. subtitles over two lines or too fast; 17. sentences on billboards, animated roadside digital; 18. unlabeled nav icons, rarity by colour alone; 19. web sound on by default, cue as only signal; 20. every map marker at once, rotating minimap without north; 21. style as costume, no calm setting.
**Dated:** white + gray-50 + indigo, heavy black shadows, neumorphism, pure-black dark mode with pure-white text, thin body text. **Antidote:** derive palette, type and signature from the product's most characteristic artifact; spend boldness in one place.

## 18. Review checklist

**Floor:** §2 answered; text ≥4.5:1 (3:1 large), UI and focus ≥3:1, light and dark, worst spot; visible focus, full keyboard path; 320px, 200% zoom; targets ≥24px (44 touch); labels, alt, headings; empty, loading, error states; `--motion` reduced path; ≤3 flashes/s; auto-motion over 5s pausable.
**Craft:** values from tokens; one primary action; ≤2 type families + mono; concentric radii; RTL and +30–40% text room; no §17 item without a reason.
**Motion:** gate applied; durations per §7.3; exits ~0.7×; no `scale(0)`; interruption protocol passed; no `transition: all`; watched slowed and reduced; smooth at 4× throttle.
**By medium:** games/TV two-cue focus, title-safe, subtitles on; print ≥300ppi, ink limit; packaging legal floors; OOH ≤7 words, static digital; film subtitles ≤2 lines, title-safe 90%; sound off by default on web, never the only signal; maps clustered with north; input never eaten; signature passes worst case; Braille where required.

*Maintenance: edit full-v2.1.md first, then re-compact under 45,000 bytes; keep each Fits line until the owner picks a default.*
