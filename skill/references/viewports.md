# Viewports: TV and large format, desktop, tablet, phone, handheld, XR

Purpose: the fuller rules, use cases and runnable patterns behind SKILL.md §3.1 (layout by available space, reflow vs redesign, visual-angle sizing, safe areas, TV focus grids). Knowledge as of 2026-12-13. Tags in [brackets] resolve under Sources. Distances are assumed typical values, not measurements; plug in your own.

## Rules

**Space, not device**
1. Lay out by available space (container queries, window size classes), never by device name or user agent. Width decides most layouts; check height too, because a landscape phone or an open flip phone is medium-wide but too short for two panes. [ANDROID-WSC]
2. Android width classes (dp): compact <600, medium 600–839, expanded 840–1199, large 1200–1599, extra-large ≥1600. Height: compact <480, medium 480–899, expanded ≥900. Two panes need ≥840 wide and ≥480 tall. [ANDROID-WSC]
3. Keep the same features at every size and change how much shows (Apple); decide layout per class, designing the expanded width early (Android). iPad apps must survive any window size, including Stage Manager and split view. [APPLE-LAYOUT; APPLE-MULTI]

**Reflow vs redesign**
4. Reflow while the input stays pointer or touch: phone ↔ tablet ↔ desktop share one responsive layout.
5. Redesign when the input or distance changes: a pad or remote at ~3m gets a focus layout (shelves of tiles, side rail, paged lists, a fixed detail panel); eyes + pinch gets a spatial one. Share tokens, content and components, not the layout. [inference from APPLE-LAYOUT, ANDROID-WSC]
6. Hybrids (Steam Deck, iPad with a pad, a laptop on a TV): reuse the desktop or tablet layout, switch to focus navigation and device glyphs, and raise type. [BLENDO; inference]

**Sizing across distances**
7. Size by visual angle when one UI ships to several distances: CSS px per degree = ppi × distance(in) × tan 1° ÷ CSS scale. ~20 arcminutes of font size feels like desktop body text. [ASHRAF-2024; math]
8. 60 px/degree (20/20 acuity) is fine for legibility budgets; measured foveal limits are higher (~94 ppd black/white, ~89 red-green, ~53 yellow-violet), so thin lines and small glyphs can still look rough above 60. [ASHRAF-2024]
9. TV body text from 24px; keep 5–6 type sizes; then the platform floors (Xbox 26px, subtitles ≥46px at 1080p; SKILL.md §4, §10). [SMASHING-TV]
10. Handheld PCs: measure text in a real screenshot (≈12px tall at 1280×800 on Deck is the floor, and it reads small); decide font sizes early. [BLENDO; GOL-2026]

**Touch and phones**
11. People tap the centre most and most accurately (≈7mm error in the centre vs ≈12mm in corners); grip changes constantly (2013 field data: 49% one-handed, 36% cradled, 15% two-handed). Put key actions in the middle half to two-thirds; navigation at edges; edge rows ≥9–10mm tall; irreversible actions away from frequent ones and from edges, with undo. [HOOBER-2013; HOOBER-2017]
12. Pad edge controls so they survive cases, curved glass and system edge gestures. [HOOBER-2017; UNITY-MOBILE]
13. Mobile games: portrait for one-hand short sessions; landscape for two-thumb action; re-layout for landscape instead of rotating the portrait UI; don't build tablet-first. [POCKETGAMER-2016; UNITY-MOBILE]

**Safe areas**
14. Web: opt in with `viewport-fit=cover` and pad with `env(safe-area-inset-*)` inside `max()` so your own minimum survives. Landscape HUDs anchor inside the insets plus a gap from edge gestures. [WEBKIT-X; MDN-ENV]
15. `safe-area-max-inset-*` and `keyboard-inset-*` are newer than `safe-area-inset-*`: check support and give a fallback. [MDN-ENV]
16. TV has no `env()` insets: keep text and focus inside 90% (5% each side; tvOS 60pt top/bottom, 80pt sides); backgrounds bleed. Overscan is mostly legacy, but the margin is cheap insurance. [APPLE-LAYOUT; SMASHING-TV]

**TV layout**
17. tvOS grids run 2–9 columns with 40pt gaps and ≥100pt between rows; reserve room for the focused tile to grow without covering neighbours. [APPLE-LAYOUT]
18. Partial tiles at each edge are equal width; the last tile in a shelf peeks to show there's more. [APPLE-LAYOUT; SMASHING-TV]
19. One axis moves between groups (rows), the other within; Back returns to the row's last tile, then the rail. Focus moves animate 100–150ms; reduced motion snaps. [SMASHING-TV; SKILL §7.3]

## Use cases by viewport

| Viewport | Distance, input | Typical jobs | Layout pattern | Watch for |
|---|---|---|---|---|
| TV, console, large format | ~3m; remote, pad; lean back | streaming, game libraries, stores, game menus, photo slideshows | shelves of tiles, side rail, spotlight hero, focus scale, 5–6 type sizes from 24px, inner 90% safe | text entry (autocomplete, paging), long reading, hover-only UI |
| Kiosk, touch signage | 0.5–1m standing; touch | wayfinding, ordering, venue maps | big targets, map with a floor picker, nothing critical at the bottom edge, attract loop that stops on touch | wheelchair reach heights, glare, timeouts that wipe a half-done order |
| Desktop | 50–70cm; mouse, keyboard | dense tools, dashboards, strategy games, map planning | multi-pane, hover as an extra, command palette, minimap + world map side by side | hover-only actions, tiny 12px UI on 4K at 100% |
| Tablet, foldable | 30–45cm; touch, pen, sometimes pad | reading, map browsing, card and strategy games, split screen with another app | two panes when ≥840dp wide *and* ≥480dp tall; list-detail; survive any window size | folds and hinges through content, rotation losing state |
| Phone portrait | ~30cm; one thumb | short sessions, messaging, card games, one-thumb strategy, maps on the go | content in the centre, actions mid-band, navigation at edges, bottom sheets for place cards | keyboard covering fields, notch and home indicator |
| Phone landscape | ~30cm; two thumbs | action games, video | move left, camera and actions right, menus to the sides, inside side insets | thumbs covering HUD, edge-swipe conflicts |
| Handheld PC (Deck class) | ~40cm (assumed); pad, trackpads, touch | PC games, launchers | desktop layout with focus nav, device glyphs, ≥12px text, on-screen keyboard | 1280×800 text too small, mouse-only menus |
| XR | ≥1m virtual; eyes + pinch | spatial apps, media, collaboration | resizable windows, content centred at large sizes, 60pt between control centres | peripheral motion, depth on text, reading closer than 1m |

## Fits

- **Phone primary actions:** centre-weighted (Hoober's later data) for content actions and anything frequent in-app; thumb-zone bottom bar for global navigation. For virtual sticks, mock both and test on the target grip.
- **Reflow vs redesign:** reflow when input and distance stay; redesign the layout (not the brand) when either changes; a hybrid layout for Deck-class devices.
- **TV focus style:** scale + border on image tiles; inverted fill on text lists; the three can combine. [SMASHING-TV]
- **Retina threshold:** 60 ppd for legibility budgets; the measured ~94 ppd when judging thin lines and map glyphs.
- **Orientation lock:** let apps rotate (WCAG 1.3.4) unless essential (a piano app, a cheque scan); games may lock landscape or portrait as an essential layout.

## Examples

### 1. One layout that becomes a TV focus grid (container queries + spatial focus)
```html
<main class="shelf-wrap">
  <h2>Continue playing</h2>
  <ul class="tiles" role="list">
    <li><a class="tile" href="#">…</a></li> <!-- repeat -->
  </ul>
</main>
<style>
:root { --dur-fast: 150ms; --ease-out: cubic-bezier(.23,1,.32,1); }
.shelf-wrap { container-type: inline-size;
  padding-inline: max(1rem, env(safe-area-inset-left)) max(1rem, env(safe-area-inset-right)); }
.tiles { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); list-style: none; padding: 0; }
@container (width >= 840px) { .tiles { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); } }
/* 10-foot mode: one horizontal shelf per row, safe area, bigger type, two-cue focus */
:root.tv .shelf-wrap { padding: 5.5vh 4.2vw; }                 /* ≈ tvOS 60pt/80pt at 1920×1080 */
:root.tv { font-size: clamp(24px, 1.5vw, 48px); }
:root.tv .tiles { grid-auto-flow: column; grid-template-columns: none;
  grid-auto-columns: calc((100% - 5 * 40px) / 5.5); gap: 40px; overflow-x: auto; scroll-padding-inline: 4.2vw;
  padding-block: 24px; }                                      /* reserved room for the grown tile */
:root.tv .tile { display: block; aspect-ratio: 16 / 9; border-radius: 12px;
  transition: scale var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out); }
:root.tv .tile:focus-visible { scale: 1.08; outline: 4px solid #fff; outline-offset: 4px; box-shadow: 0 12px 40px #000a; }
@media (prefers-reduced-motion: reduce) { :root.tv .tile { transition: none; } }
</style>
<script>
const root = document.documentElement;
// Opt in explicitly (?tv, an app setting) or on gamepad use. Never infer TV from screen size alone.
if (new URLSearchParams(location.search).has('tv') || localStorage.getItem('layout') === 'tv') root.classList.add('tv');
addEventListener('gamepadconnected', () => root.classList.add('tv'));
const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
function move([dx, dy]) {
  const cur = document.activeElement.closest('.tile') ?? document.querySelector('.tile');
  if (!document.activeElement.closest('.tile')) return cur.focus();
  if (dx) {                                                     // within a row: siblings, no wrap
    const sib = dx > 0 ? cur.parentElement.nextElementSibling : cur.parentElement.previousElementSibling;
    sib?.querySelector('.tile')?.focus(); return;
  }
  const rows = [...document.querySelectorAll('.tiles')], i = rows.indexOf(cur.closest('.tiles'));
  const next = rows[i + dy]; if (!next) return;
  const remembered = next.dataset.last && next.querySelector(`[data-id="${next.dataset.last}"]`);
  (remembered ?? next.querySelector('.tile'))?.focus();          // between rows: last focused tile
}
addEventListener('focusin', e => { const t = e.target.closest('.tile'); if (t?.dataset.id) t.closest('.tiles').dataset.last = t.dataset.id; });
addEventListener('keydown', e => { if (root.classList.contains('tv') && DIRS[e.key]) { e.preventDefault(); move(DIRS[e.key]); } });
</script>
```
Pad input reuses the shared input loop in `game-ui.md` (example 1), mapping its up/down/left/right actions to `move()`.

### 2. Safe areas: phone notch and home indicator, landscape game controls, TV
```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
.app-bar { padding-top: max(12px, env(safe-area-inset-top)); }
.tab-bar { padding-bottom: max(8px, env(safe-area-inset-bottom)); }
.page    { padding-inline: max(16px, env(safe-area-inset-left)) max(16px, env(safe-area-inset-right)); }
/* Landscape game HUD: inside the insets plus a gap from system edge gestures */
.stick  { position: fixed; left:  calc(env(safe-area-inset-left, 0px) + 24px);  bottom: calc(env(safe-area-inset-bottom, 0px) + 24px); }
.action { position: fixed; right: calc(env(safe-area-inset-right, 0px) + 32px); bottom: calc(env(safe-area-inset-bottom, 0px) + 32px);
  width: 15mm; height: 15mm; }               /* CSS mm is nominal; verify on the device */
/* Bottom sheet: the largest inset the browser chrome can reach, if supported */
.sheet { padding-bottom: env(safe-area-max-inset-bottom, env(safe-area-inset-bottom, 0px)); }
/* TV: no env() insets; platform margins instead */
.tv-safe  { padding: 5vh 5vw; }              /* Google TV / Fire TV 5%; tvOS 60pt top/bottom, 80pt sides */
.tv-bleed { margin: -5vh -5vw; }             /* backgrounds bleed, text and focus never do */
</style>
```

### 3. Visual-angle calculator
```js
// CSS px per degree: ppi × distance(in) × tan(1°) ÷ CSS scale (small-angle form)
function ppd({ widthPx, heightPx, diagIn, distanceCm, cssScale = 1 }) {
  const ppi = Math.hypot(widthPx, heightPx) / diagIn;
  return ppi * (distanceCm / 2.54) * Math.tan(Math.PI / 180) / cssScale;
}
const arcmin  = (sizePx, pxPerDeg) => sizePx / pxPerDeg * 60;
const sizeFor = (targetArcmin, pxPerDeg) => Math.ceil(targetArcmin / 60 * pxPerDeg);
const setups = {           // example devices and assumed distances: plug in real ones
  phone:  { widthPx: 1179, heightPx: 2556, diagIn: 6.1,  distanceCm: 30,  cssScale: 3 },
  laptop: { widthPx: 3024, heightPx: 1964, diagIn: 14.2, distanceCm: 55,  cssScale: 2 },
  deck:   { widthPx: 1280, heightPx: 800,  diagIn: 7,    distanceCm: 40 },
  tv1080: { widthPx: 1920, heightPx: 1080, diagIn: 55,   distanceCm: 250 },
};
for (const [k, s] of Object.entries(setups)) {
  const p = ppd(s); console.log(k, p.toFixed(1), 'px/°', 'desktop-feel body:', sizeFor(20, p), 'px');
}
```
Worked results (font size; cap height ≈0.7 of it):

| Setup | CSS px/° | Text | Angle |
|---|---|---|---|
| Phone 6.1in at 30cm, 3× | ≈32 | 17pt body | ≈32′ |
| Laptop 14.2in at 55cm, 2× | ≈48 | 16px body | ≈20′ |
| Steam Deck 7in at 40cm (assumed) | ≈59 | 12px floor | ≈12′ |
| 55in 1080p TV at 2.5m | ≈69 | 26px (Xbox floor) | ≈23′ |
| same TV | ≈69 | 46px subtitles | ≈40′ |

Xbox's 26px at TV distance lands near a laptop's 16px; Deck's 12px floor is about half that angle, which matches complaints that Deck text is small. Phones sit larger than 20′ because they are read on the move.

### 4. Size classes in CSS and JS (no device sniffing)
```css
/* Android-style width classes as container queries on the app shell */
.shell { container-type: inline-size; }
@container (width < 600px)                       { .layout { grid-template-columns: 1fr; } }          /* compact */
@container (600px <= width < 840px)              { .layout { grid-template-columns: 1fr; } .rail { display: flex; } } /* medium */
@container (width >= 840px)                      { .layout { grid-template-columns: 360px 1fr; } }    /* expanded: list-detail */
@media (max-height: 479px)                       { .layout { grid-template-columns: 1fr; } }          /* short: one pane */
```
```js
const widthClass  = w => w < 600 ? 'compact' : w < 840 ? 'medium' : w < 1200 ? 'expanded' : w < 1600 ? 'large' : 'xlarge';
const heightClass = h => h < 480 ? 'compact' : h < 900 ? 'medium' : 'expanded';
new ResizeObserver(([e]) => {
  const { inlineSize: w, blockSize: h } = e.contentBoxSize[0];
  Object.assign(document.documentElement.dataset, { wclass: widthClass(w), hclass: heightClass(h),
    panes: w >= 840 && h >= 480 ? '2' : '1' });
}).observe(document.querySelector('.shell'));
```
CSS px approximate dp on the web; the thresholds carry over.

No viewport example needs WebGL or WASM.

## Sources
- [ANDROID-WSC] Android Developers, Use window size classes, updated 2026-12-09 (vendor).
- [APPLE-LAYOUT] Apple HIG Layout (tvOS grids, size classes, safe areas), change log 2026-09-09 (vendor). [APPLE-MULTI] Apple HIG Multitasking, 2025-06-09 (vendor).
- [SMASHING-TV] Balać, "Designing for TV" part 2, Smashing Magazine, 2025-09-04.
- [HOOBER-2013] Hoober, "How do users really hold mobile devices?", UXmatters, 2013-02-18 (1,333 observations). [HOOBER-2017] Hoober, "Design for Fingers, Touch and People, Part 3", 2017-07-10.
- [UNITY-MOBILE] Unity blog, mobile UI best practices part 1, 2023-01-31 (vendor, no numbers).
- [POCKETGAMER-2016] Jordan, "How portrait mode trumped tablet-first gaming", 2016-03-15 (opinion).
- [BLENDO] Blendo Games, "Planning for Steam Deck Verification", 2026-02-19. [GOL-2026] GamingOnLinux on Steam Machine text sizing, 2026-01-15 (Valve quote second-hand).
- [ASHRAF-2024] Ashraf, Chapiro, Mantiuk, "Resolution limit of the eye", arXiv preprint v1, 2024-10-08.
- [MDN-ENV] MDN `env()`, modified 2026-11-10. [WEBKIT-X] WebKit, "Designing Websites for iPhone X", 2017-09-22 (seen in search only).
- Open: viewing distances are assumptions; CSS mm is nominal on most screens; the Smashing 2016 "thumb zone" article was a lead not read.
