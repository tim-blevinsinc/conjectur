# Iconography: deeper rules and code

Purpose: the fuller icon rules behind SKILL.md §6.1 (UI icons, pictograms for signage and packaging, game icons), with runnable examples. Knowledge as of 2026-12-13. Tags in [brackets] resolve under Sources. "Vendor" = the source sells or promotes what it describes. Motion values use SKILL.md §7.2 tokens; each example declares fallbacks so it runs alone.

## Rules

**Meaning**
1. Pair icons with visible text labels, even standard ones; keep labels visible, not on hover. [NNG-ICON]
2. Near-universal: home, print, magnifier for search. Ambiguous: heart and star (favourite, bookmark, rate), hamburger. [NNG-ICON]
3. Five-second rule: if you can't think of an icon for a concept in ~5s, it won't communicate; use a word. [NNG-ICON]
4. Test recognisability ("what do you expect this to do?") and memorability (same people, a couple of weeks later). The NN/g studies are from 2014–2016; no newer large study was found, so test with your own users. [NNG-ICON]
5. Don't hide desktop navigation behind a hamburger: 17% navigation use vs ~43% for visible nav (n=179, 6 sites). [NNG-HAMB]

**Accessibility**
6. Every icon-only control needs an accessible name. Prefer visually hidden text inside the button > hidden span + `aria-labelledby` > `aria-label` on the button; avoid labelling the SVG itself (fails in some AT combinations). [SOUEIDAN; LUCIDE-A11Y]
7. Name the button, not the icon; the SVG gets `aria-hidden="true"` (and `focusable="false"` for legacy engines). [SOUEIDAN]
8. `aria-describedby` gives a description, not a name: a tooltip that is the only label is wired with `aria-labelledby`. [ARCHIBALD-2026]
9. `aria-label` is a second string translators can miss and must contain any visible label (WCAG 2.5.3).
10. Icons needed to identify a control or state need 3:1 against adjacent colours (WCAG 1.4.11, AA). Exempt: decorative, disabled, icons duplicated by visible text, logos. 2.999:1 fails. Thin strokes anti-alias fainter: exceed the minimum. Hover states must not drop below it; focus indicators on icon buttons need 3:1 too. [WCAG-1411]
11. Touch target ≠ icon size: a 16–24px glyph inside a ≥44×44px hit area (Apple 44pt; WCAG 2.5.8 AA minimum 24×24). [LUCIDE-A11Y; WCAG-258]

**Drawing**
12. One family per product: same grid, stroke, corner radius, caps, perspective; design side by side to check they belong. [GD-ICONRULES; IBM-UI]
13. Shape first, colour second: each icon distinguishable by silhouette alone. [GD-ICONRULES]
14. Same function = same icon everywhere; reuse established metaphors. [GD-ICONRULES]
15. Published grids: IBM draws at 32×32 with 2px padding, 2px stroke, 2px corner radius, square arrow tips, 45° or 15° angle steps, no perspective, points snapped to whole pixels. Tabler: 24×24, ≥1px padding, 2px centred stroke, round caps and joins, 2px radius, ≥2px gaps, four keyshapes (circle, square, wide and tall rectangles). [IBM-UI; TABLER-GUIDE]
16. Keyshapes equalise optical size (a circle is drawn larger than a square to look the same); break them when the object's real proportions demand. [TABLER-GUIDE]
17. Material Symbols axes: FILL 0–1 (state), wght 100–700 (match adjacent text weight), GRAD −50–200 (≈ −25 on dark backgrounds to cut glare), opsz 20–48 (match rendered size). Apache 2.0. Its optical size bottoms out at 20: at 16px you get a scaled-down 20 drawing, so check weight or use a 16px-native set. [MSYM; inference]
18. SF Symbols: 9 weights matched to SF, 3 scales relative to cap height, 4 rendering modes (monochrome, hierarchical, palette, multicolor), variable colour for changing values. Licence: no use in app icons, logos or trademarks; treat use outside Apple-platform apps as not permitted. [HIG-SFS]
19. A 24-grid icon scaled to 16px gets a 1.33px stroke (blurry). `vector-effect="non-scaling-stroke"` keeps the weight but not pixel snapping; for crisp 16px draw a 16px master.

**State, direction, motion**
20. Outline for idle and inline-with-text, fill for selected (iOS tab bars, Material); slash = off or unavailable; enclosed variants read better small. [HIG-SFS]
21. Outline-to-fill alone can look like two different icons and is subtle for low vision: add a second cue (indicator bar, label weight, 3:1 colour). On TV and console, focus needs scale + ring. [WCAG-1411; inference]
22. RTL: mirror icons with horizontal direction (back/next arrows, list bullets, indent, text flow, progress). Never mirror clocks and calendars, check marks, media controls (play, pause, rewind), video timelines, edit pencils, right-hand objects, icons without direction, numerals, logos. [CODEX-BIDI]
23. The help "?" may need the LTR glyph in some RTL languages (Hebrew vs Arabic differ); SF Symbols ships script-specific variants. [CODEX-BIDI; HIG-SFS]
24. Animate with meaning only: bounce = action happened, pulse = ongoing, rotate = working, variable colour = progress or strength, replace = state change, wiggle = overlooked call to action, draw on/off = progress or direction. Too many overwhelm. [HIG-SFS]
25. Rive outperformed Lottie in one 2023 Android test (~60 vs ~17fps, less CPU memory) but used more GPU memory: one-device evidence. [CALLSTACK]

**Libraries and delivery**
26. Licences: Lucide ISC (Feather fork); Heroicons MIT; Tabler MIT (5,900+); Phosphor MIT (6 weights: thin, light, regular, bold, fill, duotone); Iconoir MIT; Material Symbols Apache 2.0; Font Awesome Free icons CC BY 4.0 (attribution); Remix Icon moved to its own "Remix Icon License v1.0" in January 2026 (read it before shipping). [LIC-DEV; PHOSPHOR; ICONOIR; REMIX]
27. Delivery: optimised inline SVG and `<img>` are about equally fast (~75ms per 1,000 icons); unoptimised inline SVG is slowest (~192ms); data-URI `<img>` is the most consistent. Optimise SVG whatever you pick. [CLOUDFOUR]
28. Icon fonts are fast but less accessible and less reliable (private-use glyphs read as gibberish or vanish when fonts are blocked or overridden). [CLOUDFOUR]

**Pictograms**
29. ISO 7010 safety signs (colours from ISO 3864): prohibition = red circle + diagonal; mandatory = blue circle; warning = yellow triangle; safe condition = green square; fire equipment = red square. ~329 registered signs; 7010:2019 + amendments. [ISO7010-WIKI]
30. GHS/HazCom: black symbol on white in a red-bordered diamond; 9 pictograms (environment non-mandatory under OSHA); each once per label. [OSHA-QC]
31. AIGA/DOT symbol signs: 50 copyright-free passenger symbols (Cook & Shanosky, 1974/1979). [AIGA-SS]
32. Resin identification codes (ASTM D7611, number in a solid triangle) identify the plastic; they are not recycling claims. Never use chasing arrows to imply recyclability. [ANSI-RIC]
33. Textile care symbols: ISO 3758:2023 replaced 3758:2012; GINETEX holds them as trademarks in many countries: check local licensing. [GINETEX]
34. Use the standard's own artwork; a redraw changes a regulated sign.

**Games**
35. Readability starts with silhouette; attention scales with importance (damage, hard crowd control, dodgeability); skins at least as clear as the base. [RIOT-CLARITY]
36. Avoid similar shapes for different icons and text inside icons; simplify so the icon survives scaling down; "useful first, beautiful second". [GD-ICONRULES]
37. Rarity tiers are genre convention, not a standard (games disagree on blue vs purple for "rare"): pair colour with a second channel (frame shape, pips, border ornament); lower background saturation behind icons. [GGRECON; Diablo IV 2020]
38. Controller glyphs: Xbox and Nintendo put A/B/X/Y in mirrored positions; PlayStation uses shapes in Nintendo's positions; PS5 made Cross confirm in Japan too. Draw glyphs per detected device; never show "A" to someone holding a DualSense. [NL-XBUTTON]

**AI**
39. AI-generated icons (2024 test of 7 tools): none production-ready; style drift across a set, inconsistent stroke, excess detail, off-grid vectors, messy paths; hand-made sets were faster than cleaning AI output. [ICONS8, vendor]
40. Stock Lucide + a sparkle for AI + icons in tinted rounded squares read as an AI-template tell (project audit, 2026-12-12).

## Fits

- **Icon + label vs icon-only:** labels for primary nav, rare actions, anything off rule 2's list, TV and 10-foot UI, kiosks. Icon-only for dense, daily tool surfaces (editor toolbars, media transport, HUDs) with an accessible name and a tooltip on hover and focus. Middle path: labels at first, collapse to icons once learned or at narrow widths.
- **Naming method:** hidden text (simplest, translates with the page, works without JS); `aria-label` for one string; tooltip + `aria-labelledby` for a visible hint plus shortcut ("Bold ⌘B"; `popover="hint"` lacked Safari as of July 2026).
- **Delivery:** inline SVG for few icons, `currentColor`, per-path animation; `<use href="sprite.svg#id">` for many repeated icons (same-origin only; external sprites vary in Chromium); `<img>` or data URI for multi-colour or CMS icons (needs alt, no `currentColor`); icon fonts for prototypes or animated variable axes; framework components for design systems (tree-shake).
- **Library by tone:** neutral 2px line → Tabler or Lucide; weights to match brand (thin elegant ↔ bold playful) → Phosphor or Material Symbols `wght`; Apple-native → SF Symbols; Android/variable axes → Material Symbols; Tailwind marketing → Heroicons; escaping the stock look → Iconoir, Phosphor duotone or a custom set on a published grid.
- **Animated icon tech:** CSS/SVG (dash-offset draw, transform, FILL axis) for state feedback; Lottie for an After Effects pipeline; Rive for interactive state machines and mascots; SF Symbols effects natively on Apple.
- **Style (inference):** elegant/minimal = thin weights (wght 200–300, Phosphor light), generous padding, outline, slow draw-on, soft single tick; playful/hip hop = bold or fill, round caps, chunky duotone, a punchy percussive sound; sci-fi = geometric, square caps, 45° chamfers, monoline with glow, segmented fills, scan or draw animations. The one-family rule holds inside each style.
- **Sizes by medium (inference):** web 16/20/24px; phone tab bars 24–28pt glyph in a 44pt+ target; TV much larger with a label; HUD readable at the smallest slot in motion; regulated print symbols follow their standard's minimums; signage pictograms sized for viewing distance (SKILL.md §11).

## Examples

### 1. Sprite, `currentColor`, accessible icon button
```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>
  </symbol>
</svg>
<button class="icon-btn">
  <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-search"/></svg>
  <span class="visually-hidden">Search</span>
</button>
<style>
.icon { width: 24px; height: 24px; }                       /* glyph */
.icon-btn { min-width: 44px; min-height: 44px;              /* target */
  display: inline-grid; place-items: center; color: CanvasText; background: none; border: 0; }
.icon-btn:focus-visible { outline: 3px solid Highlight; outline-offset: 2px; }
.visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
@media (forced-colors: active) { .icon { color: ButtonText; } }
</style>
```

### 2. Toggle icon: Material Symbols FILL axis, toggle timing, reduced motion, optional haptic
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">
<button class="fav" aria-pressed="false">
  <span class="material-symbols-outlined" aria-hidden="true">favorite</span>
  <span class="visually-hidden">Favourite</span>
</button>
<style>
.fav { --fill: 0; --wght: 400; --grad: 0; --motion: 0; }
@media (prefers-reduced-motion: no-preference) { .fav { --motion: 1; } }
@media (prefers-color-scheme: dark) { .fav { --grad: -25; } }
.fav[aria-pressed="true"] { --fill: 1; --wght: 500; }
.fav .material-symbols-outlined {
  font-size: 24px;
  font-variation-settings: 'FILL' var(--fill), 'wght' var(--wght), 'GRAD' var(--grad), 'opsz' 24;
  /* toggle: --dur-fast (150ms), ease-out, no bounce on a frequent control (SKILL §7.4) */
  transition: font-variation-settings var(--dur-fast, 150ms) var(--ease-out, cubic-bezier(.23,1,.32,1)),
              scale var(--dur-micro, 100ms) var(--ease-out, cubic-bezier(.23,1,.32,1));
}
.fav:active .material-symbols-outlined { scale: calc(1 - .03 * var(--motion)); }   /* press .97; 1 when reduced */
</style>
<script>
const canBuzz = typeof navigator.vibrate === 'function';
document.querySelector('.fav').addEventListener('click', e => {
  const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(on));
  // optional haptic: feature-detected, respects the user's setting (sound-haptics-texture.md)
  if (on && canBuzz && localStorage.getItem('ui-haptics') !== 'off') navigator.vibrate(15);
});
</script>
```
Reduced motion keeps the colour/fill change (state feedback) and drops the scale.

### 3. Draw-on check (matches SKILL §7.6 tick timing)
```html
<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" aria-hidden="true">
  <path class="draw" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/>
</svg>
<style>
.draw { stroke-dasharray: 1; stroke-dashoffset: 1;
  animation: draw var(--dur-fast, 150ms) var(--ease-out, cubic-bezier(.23,1,.32,1)) 40ms forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .draw { animation: none; stroke-dashoffset: 0; } }
</style>
```

### 4. RTL: mirror only directional icons
```html
<svg class="icon dir" aria-hidden="true"><use href="#i-arrow-next"/></svg>  <!-- flips -->
<svg class="icon" aria-hidden="true"><use href="#i-play"/></svg>           <!-- never flips -->
<style>
.icon.dir:dir(rtl) { scale: -1 1; }
[dir="rtl"] .icon.dir { scale: -1 1; }   /* fallback; :dir() is Baseline but keep it simple */
</style>
```

### 5. Contrast check for icon colours (strict, no rounding up)
```js
const lum = hex => hex.match(/\w\w/g).map(h => parseInt(h, 16) / 255)
  .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  .reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
console.log(ratio('#6e747b', '#ffffff').toFixed(2), ratio('#6e747b', '#ffffff') >= 3 ? 'pass' : 'fail');
```

### 6. Controller glyph set from the Gamepad API (heuristic; let players override)
```js
// USB vendor IDs appear in gamepad.id in Chromium and Firefox: 045e Microsoft, 054c Sony, 057e Nintendo.
function glyphSet(id = '') {
  const s = id.toLowerCase();
  if (s.includes('054c') || /dualsense|dualshock|playstation/.test(s)) return 'ps';
  if (s.includes('057e') || /nintendo|pro controller|joy-con/.test(s)) return 'switch';
  if (s.includes('045e') || /xbox|xinput/.test(s)) return 'xbox';
  return 'generic';   // positional diamond glyphs (bottom/right/left/top), not letters
}
addEventListener('gamepadconnected', e => {
  document.documentElement.dataset.glyphs = localStorage.getItem('glyphs') ?? glyphSet(e.gamepad.id);
});
```
Standard mapping: index 0 = bottom face button, 1 = right. Map the *action* (confirm), then draw that device's glyph for the button bound to it.

### 7. Rarity = colour + shape (colour-blind safe), static
```css
.item { --tier: #9aa0a6; border: 2px solid var(--tier); border-radius: 6px; background: oklch(25% 0.01 260); }
.item[data-tier="rare"] { --tier: #3d8bfd;
  clip-path: polygon(8% 0, 92% 0, 100% 8%, 100% 92%, 92% 100%, 8% 100%, 0 92%, 0 8%); }   /* chamfered */
.item[data-tier="epic"] { --tier: #a259ff; outline: 2px solid var(--tier); outline-offset: 2px; }  /* double frame */
.item[data-tier="legendary"] { --tier: #ff9f1c; box-shadow: 0 0 0 2px var(--tier), 0 0 12px var(--tier); }
.item::after { content: attr(data-pips); }   /* "◆◆◆" pips: a non-colour channel; also put the tier in the accessible name */
```

No icon work needs WebGL or WASM. A WebGL scene is only worth it to test HUD icons over a moving 3D background; label any such demo "WebGL".

## Sources
- [NNG-ICON] Harley, "Icon Usability", NN/g, 2014-07-27.
- [NNG-HAMB] "Find Navigation on Desktop: Not Hidden, Not Hamburger", NN/g, 2016-07-24.
- [SOUEIDAN] Sara Soueidan, "Accessible Icon Buttons", 2019-05-22.
- [ARCHIBALD-2026] Jake Archibald, "Fixing my tooltip accessibility mistake", 2026-07-28.
- [LUCIDE-A11Y] Lucide accessibility guide (read 2026-12-13).
- [WCAG-1411], [WCAG-258] W3C Understanding 1.4.11, 2.5.8 (WCAG 2.2).
- [MSYM] Google Material Symbols guide, 2024-09-26 (vendor). [HIG-SFS] Apple HIG SF Symbols, to 2025-07-28 (vendor).
- [IBM-UI] IBM Design Language UI icons, 2026-12-03 (vendor). [TABLER-GUIDE] Tabler icon design guide.
- [CLOUDFOUR] Sticka, "SVG Icon Stress Test", Cloud Four, 2021 (mod. 2023).
- [LIC-DEV], [PHOSPHOR], [ICONOIR], [REMIX] library READMEs and licence notes (Remix licence changed January 2026; full text not read).
- [CODEX-BIDI] Wikimedia Codex bidirectionality guide. [CALLSTACK] "Lottie vs Rive", Callstack, 2023-01-11.
- [RIOT-CLARITY] Riot Games, "Clarity in League", 2021-03-12. [GD-ICONRULES] "Icon design rules you should know", Game Developer, 2020-03-10. [GGRECON] rarity opinion piece. [NL-XBUTTON] Nintendo Life, 2021-03-19.
- [ISO7010-WIKI] Wikipedia ISO 7010 (secondary). [OSHA-QC] OSHA HazCom pictogram QuickCard, 2024. [AIGA-SS] AIGA Symbol Signs. [ANSI-RIC] ANSI blog on resin codes, 2025-05-30. [GINETEX] labelling page.
- [ICONS8] Icons8 AI icon generator test, 2024-03-19 (vendor).
- Open: Material 3 icon grid numbers not read; Remix licence text not read; no primary developer source on buff/debuff icon systems.
