# Sound, haptics and texture

Purpose: the fuller rules and runnable code behind SKILL.md §13 (sound and haptics in every medium) and the texture, finishes and apparel block of §11, plus grain for screens (§5). Knowledge as of 2026-12-13. Tags in [brackets] resolve under Sources. Every sound sample here is off by default with a remembered toggle; every haptic is feature-detected and optional; every animation has a reduced-motion path.

## Rules: sound

1. Pick the cue type by meaning. Auditory icons (real-world sounds: shutter, trash, typing) are understood at once; earcons (abstract motifs) must be learned and suit abstract states and brand. [BREWSTER-1993; MARCHUK-2]
2. Earcons in one set must differ a lot: different timbres and different note counts; register alone needs ≥3 octaves apart. Never let pitch alone carry meaning. [BREWSTER-1993]
3. Keep tonal cues within ~150Hz–5kHz; 1–5kHz is where the ear is most sensitive and attention cues sit; a 98–130Hz register was hard to tell apart. Product feedback sits around 600Hz–2kHz. [BREWSTER-1993; MARCHUK-1; GOOGLE-SOUND]
4. Shape encodes outcome: rising or consonant = success, opening; falling or inharmonic = failure, closing; "locking in" = reward; "breaking" = punishment, never harsh. [MARCHUK-2]
5. Failure removes layers from the success sound and keeps the press layer; it isn't a new loud sound. [MARCHUK-2]
6. Separate press, release and cancel sounds; hold-to-confirm builds toward completion and answers an early release. [MARCHUK-2]
7. One base sound per family of actions; a variant adds a layer or processing. [MARCHUK-2]
8. Match complexity to importance: settings changes get a simple quiet sound; constant rewards are quieter or shorter than rare ones. [MARCHUK-1; MARCHUK-2]
9. Random pitch or sample variation only on frequent, information-free sounds (footsteps, hover ticks in games); meaningful cues stay identical. Test over long sessions. [MARCHUK-2]
10. Leave frequent, low-importance events silent; silence is the negative space of sound. Audition every sound with its visuals. [MARCHUK-1; GOOGLE-SOUND, vendor]
11. To cut through a busy mix: transient material, a short level rise, brief ducking of other buses. [MARCHUK-1]
12. Games: volume and mute per bus (master, music, voice, active effects, ambient, UI, narration, voice chat); mono option; directional cues; pausable cinematics (except <3s and live multiplayer); duck while a screen reader speaks. [XAG-105]
13. Web: nothing plays by itself; audio over 3s needs pause or its own volume (WCAG 1.4.2). Create or resume the `AudioContext` inside a click; one created earlier starts suspended. No CSS media feature exists for sound: keep an in-app toggle, default off for web UI, persisted. [WCAG-142; CHROME-AUTOPLAY]
14. Sonic logos survive "click and play": Netflix's ta-dum ~3s, layered ("sweetened"); a brand system has melody, short logo and very short functional cue. [MARKETPLACE-2022]
15. Accessibility audio: pitch for height in spatial cues; traversal, combat and menu cues and text-to-speech for blind and low-vision players. [ND-2020]
16. Loudness: −23 LUFS broadcast (EBU R128), −14 LUFS streaming music, true peak ≤ −1 dBTP (SKILL.md §13).

## Rules: haptics

17. System haptics by documented meaning first: iOS notification (success, warning, error), impact (light, medium, heavy, rigid, soft), selection while a value changes; Android `HapticFeedbackConstants` (CONFIRM, REJECT…) before custom effects. One pattern = one meaning. [HIG-HAPTICS; ANDROID-HAPTICS]
18. Sharpness and intensity match the animation; sync with sound. Short transients for discrete events; long continuous haptics for gameplay. [HIG-HAPTICS]
19. Crisp or nothing: if the device can only buzz, use no haptic for touch feedback (buzzy is acceptable for calls and alerts). A key-click haptic lasts 10–20ms; actuators ring 20–50ms after a 20ms input, so long one-shots smear. [ANDROID-HAPTICS]
20. Strength = frequency × importance: scroll ticks very subtle; submit stronger; ramp amplitude as a drag nears its snap point. [ANDROID-HAPTICS]
21. Always optional; the product works fully without them; intensity slider; a visual or audio twin; none while the camera, gyroscope or mic is in use. [HIG-HAPTICS; XAG-110]
22. Web: `navigator.vibrate` needs sticky user activation, may be silenced by Silent/Do Not Disturb, works in Android Chromium (Chrome, Samsung Internet), not in Safari (macOS, iOS), and was removed from Firefox desktop in 129. Feature-detect and hide the setting where absent. [MDN-VIBRATE; CANIUSE-VIBRATE]
23. Gamepads on the web: `vibrationActuator.playEffect('dual-rumble', {duration, strongMagnitude, weakMagnitude})` (0–1; strong = low-frequency motor, weak = high); `trigger-rumble` adds `leftTrigger`/`rightTrigger` in Chrome/Edge 126+. A new call pre-empts the last; the promise rejects when hidden or unsupported: catch it. Adaptive triggers are native only. [MDN-PLAYEFFECT; CANIUSE-TRIGGER]
24. Directional haptics for direction, trigger resistance for state the hand should feel first (a jammed gun, ABS braking), haptic texture for surfaces. [VGC-2020; NINTENDO-2025, vendor]
25. Don't build on the iOS `<input type="checkbox" switch>` haptic side effect: it is undocumented behaviour, not an API. [WEBKIT-SWITCH, vendor]

## Rules: timing across senses

26. After touch-down: tactile 5–50ms, audio 20–70ms, visual 30–85ms. In pairs: visual+tactile → tactile ≤55, visual ≤100; tactile+audio → tactile ≤25, audio ≤100; visual+audio → audio ≤70, visual ≤95. One lab setup. [KAARESOJA-2016]
27. People notice audio–haptic offsets beyond roughly 90–120ms, sooner when audio leads (audio-first ~88–92ms vs haptic-first ~110–123ms). Fire channels together and keep them within ~±20ms (our inference, not a measured threshold); if one must lag, let it be audio. [SHARMA-2023]
28. Bluetooth audio can add a lot of output latency (commonly quoted 100–200ms+, not verified here): read `AudioContext.outputLatency` where available.

## Rules: texture, packaging and apparel

29. Screen grain: SVG `feTurbulence` (`fractalNoise`, `numOctaves` ≤3–4) at ~0.10–0.15 opacity on a `pointer-events:none` layer behind content; don't animate it over large areas; a small PNG/WebP tile is the predictable alternative. [SOUEIDAN-2019; LOKE]
30. Texture never sits between text and its contrast: measure against the worst grain pixel; drop grain for `prefers-contrast: more` and `forced-colors`. [inference from WCAG 1.4.3]
31. Finishes: soft-touch = muted, premium (scuffs on full-bleed dark, high-handling panels; water-based soft-touch recycles more easily than film); uncoated + blind emboss = natural, quietly premium, no added material (keep dies off small type, scores and trims); hot foil crispest on uncoated board, cold foil cheaper for large areas, fine type fills in; gloss and spot UV = shelf impact; raised or reticulated UV = texture felt more than seen. [ARKAY-2026]
32. Weight and opening carry meaning: +50g on a chocolate box raised flavour-intensity ratings (5.46 vs 4.74) and, indirectly, willingness to pay; unboxing is staged friction (Apple lets customers open the box themselves). [KAMPFER-2017; RETAILBREW-2023]
33. Braille on EU medicine packs (ISO 17351): name and strength; nominal dot height 0.20mm (≤5% of readings below 0.12mm when embossed); Marburg Medium spacing; clear of printed text. [ISO-17351]
34. Apparel hand feel: water-based and discharge soak in (softest; discharge needs natural fibres and varies with the dye; water-based looks dull on dark fabric without an underbase); plastisol sits on top (rubbery, durable, best on dark blends); DTG softest digital, best for photographic art on cotton; DTF a thin flexible film, noticeable on big solids. [FESPA-2024; GELATO, vendor]
35. Print method by run: screen print for volume and exact Pantone (economic from ~24 pieces, best ~48–144; one screen per colour per location, vendor-quoted ~$30–40 each); DTF for one to a few hundred mixed fabrics; DTG for photo art on cotton. [GELATO, vendor]
36. Blank weight sets silhouette: ~155gsm drapes, ~180gsm everyday, ~240gsm structured and boxy; weight isn't a quality guarantee. [STANLEYSTELLA-2026, vendor]

## Rules: cross-modal correspondences

37. Map consistently: higher pitch ↔ higher position, smaller size, brighter colour, more angular shape; louder ↔ brighter (about half of one 1974 sample mapped the reverse). Pitch ↔ hue showed no reliable effect. Rounded shapes ↔ lower, softer sounds (bouba/kiki). [SPENCE-2011]
38. Sound changes perceived quality: louder, brighter crunch made crisps rated ~15% fresher. [ZAMPINI-SPENCE-2004 via secondary]

## Fits

- **Earcon vs auditory icon:** auditory icons when a real-world analogue exists and first-hearing matters; earcons for abstract states and brand, in a small learned set.
- **Earcon length:** product feedback tens to a few hundred ms (one fact); Brewster's 1–1.5s structured earcons for audio-only interfaces that encode hierarchy.
- **Default on vs off:** web and productivity off, opt-in; native mobile follows the silent switch; games, XR, kiosks and brand moments on, with per-bus sliders; streaming plays the sonic logo by default.
- **Variation vs consistency:** vary frequent information-free sounds; keep meaningful cues identical.
- **Punishing vs neutral failure:** competitive skill games may sound clearly negative; random outcomes (loot, crafting) downplay success instead of punishing failure; productivity errors are a quieter, falling variant of the confirm family.
- **System vs custom haptics:** system constants in apps; custom (Core Haptics, Android composition primitives, DualSense, HD Rumble) for games and signature moments, with a fallback.
- **Dual-rumble vs trigger-rumble vs HD haptics:** dual-rumble for impacts, engines, weight; trigger-rumble for per-finger events (firing, braking); HD haptics and adaptive triggers native only.
- **Grain: SVG vs bitmap tile:** SVG for static surfaces (zero bytes, resolution-free, paint cost); a small tile for scrolling or animated surfaces (predictable cost). Neither has published benchmarks.
- **Packaging finish:** soft-touch for luxury, cosmetics, tech and low handling; uncoated + emboss or foil for craft, natural, sustainable, quiet premium; gloss and spot UV for shelf impact, playful, mass market.
- **T-shirt elegant vs playful:** elegant = tonal ink, water-based or discharge, small placement, mid or heavy blank, restrained palette; playful = high-build plastisol or puff, saturated colour, large or off-kilter placement, lighter blank, bold type (SKILL.md §14 table).

## Mood palettes for sound, haptic and texture (inference from correspondences; test with users)

| Mood | Sound | Haptic | Texture, finish |
|---|---|---|---|
| Sci-fi | synthesised sine/FM, high register, short crisp transients, gentle reverb, rising sweeps | transient, sharp, low–medium intensity; low hum for power | cool hues, glow, fine noise or scanline, thin geometric type, metallic foil |
| Hip hop | low-end weight (808-style), swung rhythm, vinyl and sampled textures, punchy kicks | strong low-frequency rumble on the beat | heavy grain or halftone, bold type, puff or plastisol, saturated accents |
| Elegant minimal | few sounds, soft attack, consonant intervals, mid register, much silence | rare, soft, low sharpness | uncoated stock, blind deboss, tonal print, generous space, very fine grain or none |
| Playful | rounded timbres (marimba, pluck), bouncy rising intervals | soft impacts, small bursts | rounded shapes, bright colour, puff print, spot gloss |

## Examples

### 1. `sound-kit.js`: Web Audio UI sounds, off by default, toggle, buses, throttle
```html
<button id="sound-toggle" aria-pressed="false">Sound: off</button>
<script type="module" src="./sound-kit.js"></script>
```
```js
// sound-kit.js — synthesised UI sounds; no files to load. Off by default; the choice is remembered.
const PREF_KEY = 'ui-sound';
let enabled = localStorage.getItem(PREF_KEY) === 'on';
let ctx, master, uiBus;                          // created lazily in a click (autoplay policy)
const lastPlay = new Map();

export function ensureContext() {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' });
    master = new GainNode(ctx, { gain: 1 });
    uiBus  = new GainNode(ctx, { gain: 0.25 });  // the UI slider in settings writes this
    uiBus.connect(master).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, start, dur, { type = 'sine', peak = 0.6, attack = 0.004 } = {}) {
  const osc = new OscillatorNode(ctx, { type, frequency: freq });
  const env = new GainNode(ctx, { gain: 0.0001 });            // exponential ramps can't reach 0
  osc.connect(env).connect(uiBus);
  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(peak, start + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.start(start); osc.stop(start + dur + 0.02);
}
const SOUNDS = {
  click:   t => tone(1500, t, 0.04, { type: 'triangle', peak: 0.4, attack: 0.002 }),   // ~1.5kHz, 40ms
  success: t => { tone(784, t, 0.12); tone(1175, t + 0.09, 0.18); },                    // rising fifth
  error:   t => { tone(587, t, 0.12, { type: 'triangle', peak: 0.45 });                 // falling, same family, softer
                  tone(415, t + 0.1, 0.2, { type: 'triangle', peak: 0.45 }); },
};
export function play(name, { minGapMs = 60 } = {}) {
  if (!enabled || document.hidden) return;
  const now = performance.now();
  if (now - (lastPlay.get(name) ?? -Infinity) < minGapMs) return;   // no machine-gun repeats
  lastPlay.set(name, now);
  ensureContext();
  SOUNDS[name]?.(ctx.currentTime + 0.005);
}
export const soundEnabled = () => enabled;
export function setUiVolume(v01) { if (uiBus) uiBus.gain.setTargetAtTime(v01, ctx.currentTime, 0.02); }
export const outputLatencyMs = () => (ctx?.outputLatency ?? 0) * 1000;
// The toggle click is the gesture that unlocks audio.
const btn = document.getElementById('sound-toggle');
if (btn) {
  const render = () => { btn.setAttribute('aria-pressed', String(enabled)); btn.textContent = `Sound: ${enabled ? 'on' : 'off'}`; };
  btn.addEventListener('click', () => {
    enabled = !enabled; localStorage.setItem(PREF_KEY, enabled ? 'on' : 'off'); render();
    if (enabled) { ensureContext(); play('click'); }
  });
  render();
}
```
Reduced motion is not a sound preference; never use it to silence functional sound. Every sound has a visual twin.

### 2. `haptics.js`: feature-detected, optional, short patterns
```js
// haptics.js — Vibration API: Android Chromium only (no Safari; removed from Firefox desktop in 129).
const HAPTICS_KEY = 'ui-haptics';
export const canVibrate = typeof navigator.vibrate === 'function';
let hapticsOn = canVibrate && localStorage.getItem(HAPTICS_KEY) !== 'off';
const PATTERNS = {
  tick:    10,             // click class 10–20ms
  success: [12, 30, 12],   // two short taps
  error:   18,             // one firmer tap; meaning also carried by text, icon and sound
};
export function haptic(name) {
  if (!hapticsOn || document.hidden) return false;
  return navigator.vibrate(PATTERNS[name] ?? 0);   // needs user activation; false = rejected
}
export function setHaptics(on) {
  hapticsOn = canVibrate && on;
  localStorage.setItem(HAPTICS_KEY, on ? 'on' : 'off');
  if (!on && canVibrate) navigator.vibrate(0);
}
document.querySelector('#haptics-row')?.toggleAttribute('hidden', !canVibrate);   // no dead toggle
```
Test on target phones: cheap motors make even 10–20ms buzzy, in which case ship no touch haptic (rule 19).

### 3. Synchronised feedback: visual + sound + haptic together
```js
import { play } from './sound-kit.js';
import { haptic } from './haptics.js';
export function confirmFeedback(el) {
  haptic('success');                 // tactile
  play('success');                   // audio, scheduled ~5ms ahead on the audio clock
  el.classList.add('is-confirmed');  // visual: next paint
}
```
```css
.is-confirmed { background: var(--success-bg, #e6f4ea); }
@media (prefers-reduced-motion: no-preference) {
  .is-confirmed { animation: confirm var(--dur-fast, 150ms) var(--ease-out, cubic-bezier(.23,1,.32,1)); }
}
@keyframes confirm { from { scale: .97 } to { scale: 1 } }
```
All three fire in the same task. Under reduced motion the colour change remains; only the scale goes.

### 4. Gamepad rumble with intensity slider, optional triggers and a twin
```html
<label>Vibration <input id="rumble-scale" type="range" min="0" max="1" step="0.1" value="1"></label>
<div class="rumble-twin" aria-hidden="true"></div>
<style>
.rumble-twin { position: fixed; inset: 0; pointer-events: none; box-shadow: inset 0 0 0 0 #fff0; }
.rumble-twin.on { box-shadow: inset 0 0 0 6px #fff6; }              /* static twin (reduced motion) */
@media (prefers-reduced-motion: no-preference) {
  .rumble-twin.on { animation: twin var(--twin-ms, 240ms) ease-out forwards; }
}
@keyframes twin { from { box-shadow: inset 0 0 0 6px #fff6 } to { box-shadow: inset 0 0 0 0 #fff0 } }
</style>
<script>
const slider = document.getElementById('rumble-scale');
slider.value = localStorage.getItem('rumble-scale') ?? '1';
slider.addEventListener('input', () => localStorage.setItem('rumble-scale', slider.value));
const scale = () => Number(slider.value);                              // 0 = off
function showTwin(ms) {
  const el = document.querySelector('.rumble-twin');
  el.style.setProperty('--twin-ms', `${ms + 120}ms`);
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  setTimeout(() => el.classList.remove('on'), ms + 120);
}
async function rumble(gp, { strong = 0.6, weak = 0.3, ms = 120, triggers = null } = {}) {
  showTwin(ms);                                                        // twin always, even with rumble off
  const act = gp?.vibrationActuator, k = scale();
  if (!act?.playEffect || k === 0) return 'no-haptics';
  const s = Math.min(1, strong * k), w = Math.min(1, weak * k);
  try {
    if (triggers && act.effects?.includes('trigger-rumble'))
      return await act.playEffect('trigger-rumble', { duration: ms, strongMagnitude: s, weakMagnitude: w,
        leftTrigger: triggers.left * k, rightTrigger: triggers.right * k });
    return await act.playEffect('dual-rumble', { duration: ms, strongMagnitude: s, weakMagnitude: w });
  } catch { return 'failed'; }                                          // hidden page or unsupported type
}
function onHit(heavy) {                    // heavy = strong (low) motor; light = weak (high) motor
  const gp = [...navigator.getGamepads()].find(Boolean);
  rumble(gp, heavy ? { strong: 1, weak: 0.4, ms: 180 } : { strong: 0.2, weak: 0.6, ms: 60 });
}
</script>
```

### 5. Grain overlay with contrast guardrails
```css
.grain { position: relative; isolation: isolate; }
.grain::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .12;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}
@media (prefers-contrast: more), (forced-colors: active) { .grain::before { display: none; } }
/* Optional film flicker: a few steps per second, only when motion is welcome */
@media (prefers-reduced-motion: no-preference) {
  .grain--film::before { animation: grain-shift .5s steps(4) infinite; }
}
@keyframes grain-shift { to { background-position: 50px 30px; } }
```
Check text contrast against the lightest and darkest grain pixel, not the flat background.

### 6. Earcon family (Brewster rules), off by default via the kit
```js
import { ensureContext, soundEnabled } from './sound-kit.js';
// Families differ by timbre AND rhythm; items within a family differ by register.
const FAMILIES = { file: { type: 'triangle', rhythm: [0, 0.14] }, folder: { type: 'square', rhythm: [0, 0.14, 0.28] } };
export function earcon(family, baseHz, out) {
  if (!soundEnabled()) return;
  const ctx = ensureContext(), { type, rhythm } = FAMILIES[family], t0 = ctx.currentTime + 0.01;
  rhythm.forEach((dt, i) => {                        // notes ≥0.125s; stay ~150Hz–5kHz
    const o = new OscillatorNode(ctx, { type, frequency: baseHz * (i === rhythm.length - 1 ? 1.5 : 1) });
    const g = new GainNode(ctx, { gain: 0.0001 });
    o.connect(g).connect(out ?? ctx.destination);
    g.gain.setValueAtTime(0.0001, t0 + dt);
    g.gain.exponentialRampToValueAtTime(0.3, t0 + dt + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.125);
    o.start(t0 + dt); o.stop(t0 + dt + 0.15);
  });
}
```
Simple waveforms for brevity; Brewster found instrument timbres recognised better, so use samples in production.

### 7. Game volume buses (XAG 105)
```js
// Built on a context created in a user gesture; each bus is a GainNode into master.
const BUSES = ['music', 'voice', 'sfxActive', 'sfxAmbient', 'ui', 'narration', 'voiceChat'];
// Off by default in this sample; a game may pass startOn: true (players expect sound), with every slider and mute on the first screen.
export function makeBuses(ctx, { startOn = localStorage.getItem('game-sound') === 'on' } = {}) {
  const master = new GainNode(ctx, { gain: startOn ? 1 : 0 }); master.connect(ctx.destination);
  const nodes = { master }, gains = { master: 1 };
  for (const b of BUSES) { nodes[b] = new GainNode(ctx); nodes[b].connect(master); gains[b] = 1; }
  return {
    nodes,
    set(name, v01) { gains[name] = v01; nodes[name].gain.setTargetAtTime(v01, ctx.currentTime, 0.02); },
    mute(name, on) { nodes[name].gain.setTargetAtTime(on ? 0 : gains[name], ctx.currentTime, 0.02); },
    duckForScreenReader(active) {               // 0.3 is a placeholder; XAG gives no level
      for (const b of ['music', 'sfxAmbient', 'sfxActive'])
        nodes[b].gain.setTargetAtTime(active ? gains[b] * 0.3 : gains[b], ctx.currentTime, 0.05);
    },
    muteAll(on) { master.gain.setTargetAtTime(on ? 0 : gains.master, ctx.currentTime, 0.02); localStorage.setItem('game-sound', on ? 'off' : 'on'); },
    mono(on) { master.channelCount = on ? 1 : 2; master.channelCountMode = on ? 'explicit' : 'max'; },
  };
}
```

No example here needs WebGL or WASM.

## Sources
- [BREWSTER-1993] Brewster, Wright & Edwards, "An evaluation of earcons", CHI 1993 (peer-reviewed).
- [MARCHUK-1], [MARCHUK-2] Marchuk, "Approaching UI Audio from a UI Design Perspective" parts 1–2, Audiokinetic, 2019 (vendor).
- [GOOGLE-SOUND] O'Sullivan, "Designing Sound and Silence", Google Design, 2019-05-07 (vendor).
- [XAG-105] Xbox Accessibility Guideline 105 Audio, 2026-11-13 (platform). [XAG-110] haptics guideline (from the earlier games note).
- [WCAG-142] W3C Understanding 1.4.2 Audio Control. [CHROME-AUTOPLAY] Chrome autoplay policy, 2017/2018 (vendor).
- [MARKETPLACE-2022] Marketplace on sonic logos, 2022-01-03. [ND-2020] Naughty Dog, TLOU Part II accessibility, 2020-06-09.
- [HIG-HAPTICS] Apple HIG Playing haptics, change log to 2024-05-07 (vendor). [ANDROID-HAPTICS] Android haptics design principles, 2026-10-26 (vendor).
- [MDN-VIBRATE], [CANIUSE-VIBRATE], [MDN-PLAYEFFECT], [CANIUSE-TRIGGER] read 2026-12-13.
- [VGC-2020] VGC, PS5 developers on DualSense. [NINTENDO-2025] Ask the Developer Vol. 16 part 2 (HD Rumble 2), 2025-04-02 (vendor).
- [WEBKIT-SWITCH] WebKit, "An HTML Switch Control", 2024-02-28 (vendor).
- [KAARESOJA-2016] Kaaresoja, touchscreen feedback latency (PhD thesis, Glasgow), 2016. [SHARMA-2023] Sharma, Yasuda & Kuehner, audio–haptic asynchrony thresholds, arXiv 2023-07.
- [SPENCE-2011] Spence, "Crossmodal correspondences: a tutorial review", 2011. [ZAMPINI-SPENCE-2004] via Wikipedia (secondary). [KAMPFER-2017] Kampfer et al., touch-flavour transference, PLoS ONE 2017.
- [ISO-17351] ISO 17351:2013 sample. [ARKAY-2026] Packaging Digest / Arkay on carton finishes, 2026-10-13 (practice). [RETAILBREW-2023] on iPhone unboxing.
- [FESPA-2024] FESPA on screen-print inks, 2024-05-24 (trade). [GELATO] DTF vs DTG vs screen (vendor, undated). [STANLEYSTELLA-2026] on T-shirt weight, 2026-06-01 (vendor).
- [SOUEIDAN-2019] Codrops, SVG feTurbulence texture. [LOKE] loke.dev on grain performance (no benchmarks).
- Open: the ±20ms sync target is an inference; Kaaresoja's numbers come from one setup; Bluetooth latency figures are unverified; vendor print prices vary by market.
