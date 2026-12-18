# Design language and style

Purpose: the fuller rules, parameter tables and runnable theme code behind SKILL.md §14 (a cohesive design language across every channel; elegant vs playful; how sci-fi, hip hop, minimalist and other styles change type, colour, shape, motion, sound, haptics, texture and copy). Knowledge as of 2026-12-13. Tags in [brackets] resolve under Sources; [S] = practitioner convention with no primary source found; [calc] = computed contrast.

Timing stays SKILL.md §7.3 in every style: press, toggle and hover 100–150ms, tooltips and menus 150–200ms, dialogs 200–300ms, drawers 300–500ms, hero ≤800ms. A style changes curves, travel and the occasional and rare tiers, never the speed of frequent controls.

## Rules

**Cohesion**
1. Start from users and key journeys; pick expressive tactics after, never at the cost of core function. [M3X]
2. A shared language exists to stop one-off solutions and drift between teams and platforms. Write 3–5 principles that settle disputes (Airbnb: unified, universal, iconic, conversational; "no isolated features or outliers"). [AIRBNB]
3. Principles reach every channel: Airbnb's "conversational" principle is expressed through motion, not visuals. [AIRBNB]
4. Three adjectives → one value per channel (type, colour, shape, icons, texture, motion, sound, haptics, voice), checked so no two fight (template below). [S, method]
5. Semantic tokens (`--fg-muted`, `--ease-enter`, `cue.success`, `haptic.confirm`) carry the language, so a genre is a theme pack over the same components and components never branch on theme. [S]
6. Two motion registers: productive (fast, subtle, task work) and expressive (vivid, for occasional, important moments: page open, primary action, alerts). Duration grows with distance and size. [CARBON]
7. Carbon's own scale (70/110/150/240/400/700ms; productive `cubic-bezier(.2,0,.38,.9)`, expressive `cubic-bezier(.4,.14,.3,1)`) belongs to Carbon products; elsewhere use SKILL.md §7.2 tokens. Never ship two scales. [CARBON; SKILL]
8. Every message carried by motion must also exist statically; every transition has a reduced alternative. [CARBON]
9. Frequency scales expression on every channel: the more often an interaction happens, the quieter its motion, sound and haptic; silence is the whitespace of sound. [GSOUND, vendor]
10. Derive UI sounds from one brand sound: same key, tonal centre and palette (Google's sonic logo: under 1.5s, two piano notes an octave apart). No melodies on frequent interactions. [GSOUND]
11. Haptic weight matches visual weight: a low, pitch-shifting signal reads heavy, a sharp buzz light; meaning comes through rhythm and amplitude (Guided Frame: 1–4 taps as you near the target). [GSOUND]
12. Voice and tone are token axes: formal/casual, serious/funny, respectful/irreverent, matter-of-fact/enthusiastic. Tone shifts perception only 0.5–1 point on a 5-point scale (n=50): it tunes a language, it doesn't carry it. [NNG-TONE]
13. Expressive variants beat baseline by ~100% on preference and up to 170% on aesthetics in Google's studies (18–24s liked them most; no n reported; vendor), and a "strong minority" preferred calm: ship a calm mode beside any expressive language; personalisation is expected. [M3X]
14. One signature move, the rest quiet (identity practice; no primary source). Test it at its worst case: Liquid Glass betas measured ~1.5:1 text contrast (Infinum, beta builds). [S; INFINUM]
15. Language-wide materials (Liquid Glass) sit on the controls and navigation layer, sparingly, never in content; the clear variant only over rich media, with ~35% dimming over bright content; the regular variant where there's a lot of text. Pick materials by semantic role. [HIG-MAT, vendor]
16. OS settings (Reduce Transparency, Increase Contrast, Reduce Motion) are a baseline; build your own high-contrast variant too. [INFINUM]

**Film UI vs usable UI**
17. Film UI "is not an interface"; it gives one fast read for the story. Real UI goes the other way: less detail, simpler, task-focused. When borrowing FUI, roll back the aesthetics and make every overlay carry real data. [COLERAN]
18. Game UI is driven by function; FUI studios start from mood boards and music before wireframes and prototype motion early. [TERRITORY]

**Genres and texture**
19. Neobrutalism: thick borders, solid offset shadows, 2–3 bold colours, quirky display type with a neutral body font and 24–32px padding. Traps: yellow/cyan pairs that fail contrast, decorative body type, missing hover cues. [NNG-NEOB]
20. Hip hop's graphic roots (1974–1989): hand lettering, Letraset, photocopiers, screenprint and offset, graffiti mixed with disco glamour. Run DMC's *Raising Hell* (1986): clunky sans set in bars, vertical title, flat colour over B/W photos in four colourways. [COOPER; AIGA-RH]
21. Tonal print (ink a shade or two off the garment) reads as understated elegance; puff ink is raised and tactile, suits bold marks, not fine detail, and costs more. [RT-TONAL; RT-PUFF, vendor]
22. Children under ~8: targets ≥2×2cm, tap over drag, avoid precise drag and scrolling under 9. [NNG-KIDS]
23. Horror keeps its scares and stays accessible: scare intensity as a setting (Alan Wake 2 jump-scare option, SOMA safe mode). [PCG-AW2]

**Floors in every style**
24. Flashes: ≤3 per second, or under the small-area threshold; saturated red has its own rule. [WCAG-231]
25. Text contrast 4.5:1 (3:1 large) between glyph and background; glow never counts. [WCAG-143]
26. Contrast checks [calc]: #8a8478 on #f4f1ea 3.29:1 fails; #6b665e on #f4f1ea 5.05:1 passes; #7fe7ff on #05080f 14.1:1; #3fb6d9 on #05080f 8.5:1; white on #e4002b 4.85:1; #ffd400 on white 1.43:1 fails; #111 on #f5e663 14.7:1. Sci-fi failures are low-alpha ghost text and text over scanlines, not the hue.
27. Web haptics are Android Chromium only (SKILL.md §13); every haptic token has a visual or sound twin. (The research note's "Chrome and Firefox" is out of date: Firefox desktop removed vibration in 129.)

## Fits

- **Consistency vs variety:** strict consistency for multi-team, multi-platform products where drift costs comprehension; registered variety (named productive and expressive tokens) where routine tasks meet emotional peaks. [AIRBNB; CARBON]
- **Calm or expressive default:** sources don't settle it. Google's data favours expressive for 18–24s; B2B and data-heavy tools lean productive. Ship both and test with your audience. [M3X; CARBON]
- **Puff ink:** a vendor calls it premium, convention calls it playful. Tonal (white on white) and small reads premium; bright and large reads playful. Colour and scale decide the register, not the texture. [RT-PUFF; S]
- **Kinetic styles kept accessible:** contrast without glow; at most one expressive move per screen at a time; loops ≤5s or pausable; reduced motion swaps movement for a state change, not for nothing (glitch → frozen RGB split; type-on → full line with a caret that stops; beat pulse → colour or a beat dot; bounce → fade). [CARBON; WCAG-231; S]
- **Display type:** graffiti or decorative faces only for titles ≥32px with an accessible text name; body text in a neutral face. [NNG-NEOB; S]

## Adjectives → parameters (template) [S]

| Adjective | Type | Colour | Shape | Motion | Sound | Haptic | Texture | Copy |
|---|---|---|---|---|---|---|---|---|
| Calm | open sans or text serif, generous leading | low chroma, one accent | soft radius 8–12 | ease-out, §7.3 base values, no overshoot | sine, slow attack, mostly silent | one light tick or none | paper grain ≤3% | formal-ish, serious, matter-of-fact |
| Playful | rounded heavy sans | 3+ saturated hues | pill, blob | overshoot spring on occasional moments, squash | pluck, rising two-note | double tap | stickers, halftone | casual, funny, enthusiastic |
| Precise | grotesk or mono, tabular figures | neutral + one signal colour | 0–2px radius | linear or stepped, short | short click | crisp single | grid, hairlines | matter-of-fact |
| Raw | system or mono, huge display | black/white + one clash | hard rectangles, thick borders | instant, hard cuts | none or harsh | none | photocopy noise | irreverent |

## Elegant vs playful, every channel

| Channel | Elegant | Playful |
|---|---|---|
| Web | one serif display + one sans, 60–75ch measure, muted palette with one accent, large margins | rounded heavy sans, saturated palette, blobs and stickers, tilted cards |
| Motion | ease-out, no overshoot; reveals `--dur-slow` (400ms), hero ≤700ms | springs with overshoot and staggers on occasional moments; frequent controls still 100–150ms, no bounce |
| Sound | soft sine, slow attack, low level, mostly silent | bright pluck, upward blip; a short melody only on rare wins |
| Haptic | one light tick or none | short double or triple taps |
| Copy | formal, serious, respectful, matter-of-fact | casual, funny, enthusiastic |
| Packaging | uncoated or soft-touch, blind emboss or foil on one mark, 1–2 inks | gloss, spot UV, die-cut windows, full-bleed pattern, mascot |
| T-shirt | tonal or one-colour water-based or discharge ink, small chest or nape placement, thin sans or refined serif, embroidery, heavier blank, empty fabric | oversized front/back print, 3+ spot colours, rounded bouncy type, characters, puff or plastisol, glow or metallic add-ons |

## Style parameter tables [S unless tagged]

**Sci-fi / FUI**
| Param | Value |
|---|---|
| Type | condensed grotesk or mono, uppercase labels with tracking, tabular numbers; body in a readable sans ≥16px |
| Colour | near-black ground #05080f, one signal hue (#7fe7ff 14.1:1), one alert hue (#ff3b6b 5.81:1) [calc] |
| Shape, layout | 0–2px radius, chamfers, brackets, hairlines, reticles; dense grids, corner-anchored data, centred focus area |
| Motion | frequent controls 100–150ms linear; occasional stepped wipes and type-on (`steps()`) ≤250ms; glitch once, on real events only |
| Sound, haptic | short square/saw blips, filtered noise sweeps; crisp single ticks, a rising buzz for "charging" |
| Texture, copy | scanlines, glow, grid, chromatic offset; terse system voice with plain words beside codes |
| Traps | ghost text, text over scanlines, glow as contrast, glitch past 3/s, decorative data with no meaning, film-screen density [COLERAN] |

**Hip hop / street**
| Param | Value |
|---|---|
| Type | heavy condensed sans in bars and stacks [AIGA-RH]; graffiti or hand lettering for display only; soft serif (Cooper Black-style) as an accent |
| Colour | black and white plus 1–2 loud flats; yellow as a ground under black (14.7:1), never yellow text on white (1.43:1) [calc] |
| Shape, layout | tilted stickers, torn edges, tape, cut-outs; collage, overlap, vertical type, poster scale |
| Motion | cuts and pulses on the beat (tempo often 80–100 BPM, practice); scratch "rewind" scrubs on rare moments; press stays 100–150ms |
| Sound, haptic | sampled kick, snare, vinyl scratch, sparse; kick-drum thump on the downbeat (Android only) or strong-motor rumble on pads |
| Texture, copy | photocopy, halftone, Letraset, spray grain, screenprint misregistration [COOPER]; casual, confident, irreverent where the brand allows |
| Traps | lettering as UI text (give it a plain accessible name), beat flashes past 3/s, loops with no pause |

**Elegant minimalist / luxury / Swiss**
| Param | Value |
|---|---|
| Type | high-contrast serif or refined grotesk, 1–2 weights, tracked caps |
| Colour | off-white #f4f1ea with ink #1c1b19 (15.3:1); secondary text no lighter than #6b665e (5.05:1) [calc] |
| Shape, layout | 0 radius or one small consistent radius, hairlines; strong grid, large margins, asymmetric balance, few elements |
| Motion | ease-out fades and short slides, no overshoot; reveals 400ms, hero ≤700ms; frequent controls 100–150ms |
| Sound, haptic | near-silent; a soft sine tick on commit at most; one light tick or none |
| Texture, copy | paper, linen, blind emboss, tonal print [RT-TONAL]; formal, serious, respectful |
| Traps | low-contrast greys, tiny type, hidden affordances, hairline focus rings |

**Other styles (short)**
- **Brutalist / neobrutalist** [NNG-NEOB]: 2–4px black borders, solid offset shadow (4px 4px 0 #000), 2–3 bold colours, quirky display + neutral body, blocky layout, mono touches. Motion: instant, or the button moves by its shadow offset on press (100ms). Sound none or a raw click. Copy blunt.
- **Y2K / retro-futurism**: chrome and iridescent gradients, bubbles and blobs, techno or pixel display type, glossy buttons, sparkles. Floaty hovers; glassy FM chimes. Traps: text on gradients (check the lightest stop), endless loops (pause needed past 5s, WCAG 2.2.2), sparkle density.
- **Cozy / handmade**: rounded humanist or hand-drawn type, warm low-chroma palette, wobbly strokes, paper and watercolour grain. Soft springs with slight overshoot on occasional moments, gentle idle bob (off under reduced motion); wooden clicks, soft marimba, ambient loops with a mute. Traps: beige contrast, hand fonts in body text.
- **Corporate SaaS** [CARBON]: neutral grotesk, tabular numbers, greys plus one brand accent, 4–8px radius, 8pt grid, productive motion at §7.3 values, no sound, plain copy. Trap: blandness; pick one bold move instead of adding noise.
- **Retro pixel / arcade**: bitmap fonts at integer scales (`image-rendering: pixelated`), ~16-colour palettes, hard 1px shapes; sprite animation `steps()` at 8–12fps; chiptune blips; a short buzz per hit. Traps: pixel fonts below 2×, flashing hit effects, colour-only state.
- **Horror** [PCG-AW2]: distressed or scratchy display type, desaturated palette with one blood accent, grain and vignette; slow drift then sudden cuts; drones, silence, stingers; heartbeat haptic. Traps: jump scares with no setting, red flashes, very dark UI with no brightness calibration.
- **Children's / edutainment** [NNG-KIDS]: big rounded type, primary colours, targets ≥2×2cm under 8, tap over drag; bouncy, obvious cause → effect; rewards that taper over time; voice-over instead of reading; simple, encouraging copy. Traps: precise drag, tiny close buttons.

## Examples

### 1. Theme packs: one component tree, three languages
```html
<html data-theme="minimal" lang="en">
<body>
  <nav class="themes" aria-label="Style">
    <button data-set="scifi" aria-pressed="false">Sci-fi</button>
    <button data-set="hiphop" aria-pressed="false">Hip hop</button>
    <button data-set="minimal" aria-pressed="true">Minimal</button>
  </nav>
  <article class="card"><h2>Now playing</h2><p>Track 04, 92 BPM</p><button class="cta">Play</button></article>
</body></html>
```
```css
:root {
  /* shared timing (SKILL §7.2): every theme uses these for frequent controls */
  --dur-micro: 100ms; --dur-fast: 150ms; --dur-base: 200ms; --dur-moderate: 250ms; --dur-slow: 400ms;
  --ease-out: cubic-bezier(.23, 1, .32, 1);
  --motion: 1;                                   /* 0 under reduced motion: scales travel, not colour */
}
@media (prefers-reduced-motion: reduce) { :root { --motion: 0; } }
:root, [data-theme="minimal"] {
  --font-display: "Fraunces", Georgia, serif; --font-body: "Inter", system-ui, sans-serif;
  --case: none; --track: .01em; --weight-display: 400;
  --bg: #f4f1ea; --fg: #1c1b19; --fg-muted: #6b665e;        /* 15.3:1, 5.05:1 */
  --accent: #1c1b19; --on-accent: #f4f1ea;
  --radius: 0px; --border: 1px solid #1c1b19; --shadow: none; --press-shift: 0px;
  --theme-dur: var(--dur-slow); --theme-ease: var(--ease-out);   /* occasional tier: slow, calm */
  --press-ease: var(--ease-out);
  --texture: none; --glow: none;
}
[data-theme="scifi"] {
  --font-display: "Rajdhani", "Arial Narrow", sans-serif; --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --case: uppercase; --track: .12em; --weight-display: 600;
  --bg: #05080f; --fg: #7fe7ff; --fg-muted: #9aa7b8;        /* 14.1:1, 8.2:1 */
  --accent: #7fe7ff; --on-accent: #05080f;
  --radius: 2px; --border: 1px solid color-mix(in srgb, #7fe7ff 60%, transparent); --shadow: none; --press-shift: 0px;
  --theme-dur: var(--dur-moderate); --theme-ease: steps(4, end);  /* stepped, machine feel, occasional tier only */
  --press-ease: linear;
  --texture: repeating-linear-gradient(0deg, rgb(127 231 255 / .05) 0 1px, transparent 1px 3px);
  --glow: 0 0 6px rgb(127 231 255 / .55);
}
[data-theme="hiphop"] {
  --font-display: "Anton", Impact, "Arial Black", sans-serif; --font-body: "Inter", system-ui, sans-serif;
  --case: uppercase; --track: 0; --weight-display: 400;
  --bg: #f5e663; --fg: #111; --fg-muted: #111;               /* 14.7:1; yellow is ground only */
  --accent: #e4002b; --on-accent: #fff;                      /* 4.85:1 */
  --radius: 0px; --border: 3px solid #111; --shadow: 6px 6px 0 #111; --press-shift: 3px;
  --theme-dur: var(--dur-moderate); --theme-ease: cubic-bezier(.3, 1.6, .5, 1);  /* overshoot "hit", occasional only */
  --press-ease: var(--ease-out);
  --texture: radial-gradient(#111 1px, transparent 1.2px) 0 0 / 6px 6px;
  --glow: none;
}
body { background: var(--bg); color: var(--fg); font: 1rem/1.55 var(--font-body); margin: 0; padding: 24px;
  background-image: var(--texture); transition: background-color var(--theme-dur) var(--theme-ease), color var(--theme-dur) var(--theme-ease); }
h2 { font: var(--weight-display) clamp(2rem, 5vw, 4rem)/1 var(--font-display);
  text-transform: var(--case); letter-spacing: var(--track); text-shadow: var(--glow); }
.card { border: var(--border); border-radius: var(--radius); box-shadow: var(--shadow); padding: 24px; background: var(--bg); }
.card p { color: var(--fg-muted); }
.cta { background: var(--accent); color: var(--on-accent); border: var(--border); border-radius: var(--radius);
  box-shadow: var(--shadow); padding: .75em 1.5em; min-height: 44px; font: inherit;
  /* frequent control: --dur-micro in every theme; only the curve changes */
  transition: translate var(--dur-micro) var(--press-ease), box-shadow var(--dur-micro) var(--press-ease); }
.cta:active { translate: calc(var(--press-shift) * var(--motion)) calc(var(--press-shift) * var(--motion));
  box-shadow: 3px 3px 0 #111; }
[data-theme="minimal"] .cta:active, [data-theme="scifi"] .cta:active { box-shadow: var(--shadow); }
:focus-visible { outline: 3px solid var(--fg); outline-offset: 3px; }
@media (prefers-contrast: more) { :root { --texture: none !important; --glow: none !important; } }
```
```js
document.querySelector('.themes').addEventListener('click', e => {
  const b = e.target.closest('button[data-set]'); if (!b) return;
  const apply = () => {
    document.documentElement.dataset.theme = b.dataset.set;
    document.querySelectorAll('[data-set]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.startViewTransition && !reduce ? document.startViewTransition(apply) : apply();
});
```
Every `--fg`/`--bg` pair passes 4.5:1 [calc]. Reduced motion keeps the colour changes and drops the press travel (`--motion: 0`).

### 2. Theme sound and haptic tokens: off by default, mute, feature-detected
```html
<button id="sound-toggle" aria-pressed="false">Sound: off</button>
<button id="haptics-toggle" aria-pressed="true" hidden>Vibration: on</button>
```
```js
const SOUND = {   // one cue per theme, played on commits only (play, buy, success), never hover
  minimal: { type: 'sine',     f0: 880,  f1: 880,  attack: .02,  dur: .18, gain: .05 },
  scifi:   { type: 'square',   f0: 1400, f1: 1800, attack: .002, dur: .06, gain: .03 },
  hiphop:  { type: 'triangle', f0: 110,  f1: 55,   attack: .001, dur: .14, gain: .12 },   // low thump
};
const HAPTIC = { minimal: 10, scifi: [8, 30, 8], hiphop: 18 };   // short; crisp or nothing
let soundOn = localStorage.getItem('ui-sound') === 'on';          // off by default
let hapticsOn = localStorage.getItem('ui-haptics') !== 'off';
const canVibrate = typeof navigator.vibrate === 'function';
let ctx = null;                                                    // created in a click, never at load
function cue(theme = document.documentElement.dataset.theme) {
  if (soundOn) {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const s = SOUND[theme], t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = s.type; o.frequency.setValueAtTime(s.f0, t); o.frequency.exponentialRampToValueAtTime(s.f1, t + s.dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(s.gain, t + s.attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + s.dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + s.dur + .02);
  }
  if (hapticsOn && canVibrate) navigator.vibrate(HAPTIC[theme]);   // Android Chromium; ignored elsewhere
}
function bindToggle(id, get, set, label) {
  const b = document.getElementById(id);
  const render = () => { b.setAttribute('aria-pressed', String(get())); b.textContent = `${label}: ${get() ? 'on' : 'off'}`; };
  b.addEventListener('click', () => { set(!get()); render(); }); render();
}
bindToggle('sound-toggle', () => soundOn, v => { soundOn = v; localStorage.setItem('ui-sound', v ? 'on' : 'off'); if (v) cue(); }, 'Sound');
const hb = document.getElementById('haptics-toggle'); hb.hidden = !canVibrate;    // no dead toggle
if (canVibrate) bindToggle('haptics-toggle', () => hapticsOn, v => { hapticsOn = v; localStorage.setItem('ui-haptics', v ? 'on' : 'off'); }, 'Vibration');
document.querySelector('.cta').addEventListener('click', () => cue());
```
The visual press state is the twin for both channels.

### 3. Glitch once, on a real event, with a static reduced-motion look
```html
<h1 class="glitch"><span class="glitch__text">SIGNAL LOST</span>
  <span class="glitch__slice a" aria-hidden="true">SIGNAL LOST</span>
  <span class="glitch__slice b" aria-hidden="true">SIGNAL LOST</span></h1>
```
```css
.glitch { position: relative; color: #7fe7ff; background: #05080f; }
.glitch__slice { position: absolute; inset: 0; pointer-events: none; }
.glitch__slice.a { color: #ff3b6b; clip-path: inset(0 0 55% 0); }
.glitch__slice.b { color: #3fb6d9; clip-path: inset(60% 0 0 0); }
@media (prefers-reduced-motion: no-preference) {
  /* colour-shifted slices, small offsets, ≤3 changes in 600ms, runs once (not a full-field flash) */
  .glitch.is-active .a { animation: g1 600ms steps(3, end) 1; }
  .glitch.is-active .b { animation: g2 600ms steps(3, end) 1; }
}
@keyframes g1 { 0% { translate: -3px 0 } 50% { translate: 2px -1px } 100% { translate: 0 } }
@keyframes g2 { 0% { translate: 3px 1px } 50% { translate: -2px 0 } 100% { translate: 0 } }
@media (prefers-reduced-motion: reduce) {      /* keep the character: a frozen RGB split */
  .glitch__slice.a { translate: -2px 0; } .glitch__slice.b { translate: 2px 0; }
}
```
```js
function glitch(el) { el.classList.remove('is-active'); void el.offsetWidth; el.classList.add('is-active'); }
// call glitch() on a real disconnect or error event, never on a timer
```
Slices are `aria-hidden` spans so screen readers read the text once.

### 4. Beat-synced pulse locked to the track, with controls and a reduced path
```html
<audio id="track" src="loop-92bpm.mp3" controls></audio>   <!-- user starts it; controls = pause -->
<div class="beat-tile"><span class="dot" aria-hidden="true"></span> 92 BPM</div>
```
```css
.beat-tile { --pulse: 0; display: inline-flex; gap: 8px; align-items: center; padding: 12px 16px;
  background: #f5e663; color: #111; border: 3px solid #111;
  scale: calc(1 + var(--pulse) * .06); box-shadow: calc(var(--pulse) * 8px) calc(var(--pulse) * 8px) 0 #111; }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #111; opacity: calc(.3 + var(--pulse) * .7); }
@media (prefers-reduced-motion: reduce) {
  .beat-tile { scale: none; box-shadow: 6px 6px 0 #111; }      /* no scale, no shove; the dot still marks the beat */
}
```
```js
const audio = document.getElementById('track'), tile = document.querySelector('.beat-tile');
const BPM = 92, beat = 60 / BPM, every = BPM > 180 ? 2 : 1;   // pulse every other beat past 180 BPM (≤3/s)
let raf = 0;
function frame() {
  const phase = (audio.currentTime % (beat * every)) / (beat * every);   // media clock keeps it locked
  tile.style.setProperty('--pulse', ((1 - phase) ** 3).toFixed(3));      // sharp hit, quick decay
  raf = requestAnimationFrame(frame);
}
audio.addEventListener('play', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); });
audio.addEventListener('pause', () => { cancelAnimationFrame(raf); tile.style.setProperty('--pulse', 0); });
```
At 92 BPM the pulse peaks ~1.5 times a second, under the 3/s limit; it is scale, shadow and a small dot, not a large luminance flash.

### 5. Glow that keeps text contrast ≥4.5:1
```css
.hud-label { color: #7fe7ff; background: #05080f;            /* solid glyph passes alone: 14.1:1 */
  text-shadow: 0 0 1px #05080f, 0 0 2px #05080f,               /* dark inner halo keeps edges crisp */
               0 0 8px rgb(127 231 255 / .45); }               /* decorative outer glow */
.hud-over-media { background: rgb(0 0 0 / .55); }               /* a scrim over imagery, not trust in glow */
@media (prefers-contrast: more) { .hud-label { text-shadow: none; } }
@media (forced-colors: active) { .hud-label { text-shadow: none; color: CanvasText; background: Canvas; } }
```
```js
// Build-time token test (WCAG relative luminance); glow is ignored by design.
const lum = hex => hex.match(/\w\w/g).map(h => parseInt(h, 16) / 255)
  .map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
  .reduce((a, c, i) => a + c * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
for (const [fg, bg] of [['#7fe7ff', '#05080f'], ['#6b665e', '#f4f1ea'], ['#111111', '#f5e663'], ['#ffffff', '#e4002b']])
  console.assert(ratio(fg, bg) >= 4.5, fg, bg, ratio(fg, bg).toFixed(2));
```

### 6. Elegant vs playful reveal on the same element
```css
:root { --dur-slow: 400ms; --ease-out: cubic-bezier(.23, 1, .32, 1);
  --spring-snappy: cubic-bezier(.2, .9, .3, 1); --dur-spring-snappy: 600ms; }
@supports (transition-timing-function: linear(0, 1)) {
  :root { --spring-snappy: linear(0, .028 2%, .11 4.5%, .43 14.6%, .63 20.5%, .79 26.8%, .89 33.6%, .96 40.6%, .99 48%, 1.003 55.6%, 1.006 63.4%, 1.004 77%, 1); }
}
.reveal { opacity: 0; translate: 0 calc(12px * var(--motion, 1)); }
.reveal.in { opacity: 1; translate: 0 0; }
.elegant .reveal.in { transition: opacity var(--dur-slow) var(--ease-out), translate var(--dur-slow) var(--ease-out); }
.playful .reveal { translate: 0 calc(24px * var(--motion, 1)); scale: calc(1 - .08 * var(--motion, 1)); }
.playful .reveal.in { scale: 1; transition: opacity var(--dur-base, 200ms) var(--ease-out),
  translate var(--dur-spring-snappy) var(--spring-snappy), scale var(--dur-spring-snappy) var(--spring-snappy); }
@media (prefers-reduced-motion: reduce) {
  .reveal, .playful .reveal { translate: none; scale: none; }
  .reveal.in, .elegant .reveal.in, .playful .reveal.in { transition: opacity var(--dur-fast, 150ms) linear; }
}
```
The `linear()` curve here is an abbreviated version of SKILL.md's `--spring-snappy`; paste the full token from §7.2 in production. Reveals are occasional moments; buttons inside stay at 100–150ms with no bounce.

### 7. Texture tokens: grain, scanlines, halftone (CSS and SVG only)
```css
:root { --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.06'/%3E%3C/svg%3E"); }
.paper    { background-image: var(--grain); }                                                    /* cozy, elegant */
.scan     { background-image: repeating-linear-gradient(0deg, rgb(255 255 255 / .04) 0 1px, transparent 1px 3px); } /* sci-fi */
.halftone { background-image: radial-gradient(#111 1px, transparent 1.2px); background-size: 6px 6px; } /* hip hop, comic */
.on-texture { background: var(--bg, #fff); padding: .25em .5em; }     /* text sits on a solid plate */
@media (prefers-contrast: more), (forced-colors: active) { .paper, .scan, .halftone { background-image: none; } }
@media (prefers-reduced-transparency: reduce) { .paper, .scan, .halftone { background-image: none; } }  /* progressive */
```
Static textures need no reduced-motion path; animated grain is in `sound-haptics-texture.md` (example 5).

### 8. Gamepad rumble as a theme token: optional, scaled, feature-detected
```js
const RUMBLE = {
  minimal: { duration: 40,  strongMagnitude: 0,  weakMagnitude: .25 },
  scifi:   { duration: 60,  strongMagnitude: .1, weakMagnitude: .6 },
  hiphop:  { duration: 120, strongMagnitude: .8, weakMagnitude: .2 },   // low thump on the strong motor
};
function themeRumble(theme = document.documentElement.dataset.theme) {
  const k = Number(localStorage.getItem('rumble-scale') ?? 1);          // settings slider 0–1; 0 = off
  if (k === 0) return;
  const r = RUMBLE[theme];
  for (const gp of navigator.getGamepads()) {
    gp?.vibrationActuator?.playEffect?.('dual-rumble',
      { duration: r.duration, strongMagnitude: r.strongMagnitude * k, weakMagnitude: r.weakMagnitude * k })
      .catch(() => {});                                                  // hidden page or unsupported
  }
}
```
Pair it with the on-screen press state as its twin. Nothing in this file needs WebGL or WASM.

## Sources
- [CARBON] IBM Carbon Design System, Motion overview (vendor).
- [M3X] Android Developers, "Benefits of expressive design" (M3 Expressive research summary; vendor; no n per study).
- [GSOUND] Google Design, "Good Vibrations" (Zafrin and O'Sullivan on Material sound and haptics) (vendor).
- [HIG-MAT] Apple HIG Materials (Liquid Glass), guidance added 2025-06-09 (vendor).
- [INFINUM] Naumoski, "Apple's iOS 26 Liquid Glass… questionably accessible", Infinum, 2025 (beta builds).
- [AIRBNB] Saarinen, "Building a Visual Language", Airbnb Design, 2016 (vendor, classic).
- [COLERAN] Pushing Pixels interview with Mark Coleran, 2021-12-21. [TERRITORY] Interface In Game interview with David Sheldon-Hicks.
- [NNG-TONE] Moran, "The Four Dimensions of Tone of Voice", NN/g, 2016 (reviewed 2023). [NNG-NEOB] Sheikh, "Neobrutalism", NN/g, 2025-04-11. [NNG-KIDS] Liu, "Children's UX: Physical Development", NN/g, 2018.
- [COOPER] Cooper Hewitt, New York hip-hop flyers 1974–1989 label graphics. [AIGA-RH] AIGA Eye on Design, "Under the Covers: Run DMC's Raising Hell".
- [RT-TONAL], [RT-PUFF] Real Thread on tonal and puff printing, 2025 (vendor).
- [PCG-AW2] PC Gamer on Alan Wake 2's jump-scare option.
- [WCAG-231], [WCAG-143] W3C Understanding SC 2.3.1 and 1.4.3 (WCAG 2.2).
- Open: "one bold move" has no primary source; genre tables are practice, not research; Cooper Black's hip hop history was a search lead not read; the Vibration API support line in the research note was superseded by the sound note and SKILL.md §13.
