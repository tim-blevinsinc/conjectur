# Game UI: menus, input, motion and maps

Purpose: the fuller rules and runnable patterns behind SKILL.md §10 (complex menus, gamepad and keyboard-and-mouse navigation, motion in game UI, maps). Knowledge as of 2026-12-13. Tags in [brackets] resolve under Sources. Values marked "tune" are starting points nobody has published tests for; test them with players.

Shared timing (agrees with SKILL.md §7.3 and §10.2): focus move 100–150ms; panels and screen swaps ≤250ms; input buffer ~150ms; held-direction repeat 400ms then ~100ms (tune 90–120); hold-to-confirm linear fill 1.5s, release drain 200ms; map fly-to 300–500ms (tune), a cut under reduced motion.

## Rules

**Input model**
1. Bind actions, not buttons: "confirm", "back", "tab-next", "zoom-in". Each context (menu, map, gameplay) owns a set, and only the top screen receives input. Draw the glyph bound to the action on the device last used. [STEAM-INPUT; COMMONUI]
2. Gamepad API standard mapping: buttons 0 bottom, 1 right, 2 left, 3 top, 4/5 bumpers, 6/7 triggers (analog), 8 view/select, 9 menu/start, 12–15 d-pad up/down/left/right; axes 0/1 left stick, 2/3 right stick. Poll `navigator.getGamepads()` every frame (there are no button events); only `mapping === "standard"` pads are reliable. [MDN-GAMEPAD]
3. Stick to direction: radial deadzone (~0.35 for menus, larger than gameplay), dominant axis wins, hysteresis so diagonals don't flicker. [inference]
4. Held direction: one move on press, repeat after ~400ms, then every ~100ms; never queue repeats behind animation. Keyboard OS repeat is the reference (≈500ms then ≈30ms is too fast for a pad on a grid). [tune]
5. Mouse never fights the pad: the device that last produced a *meaningful* input owns focus visuals; mouse movement under a few pixels or while a pad is held is ignored; pad input hides the cursor, a click or real move restores it. [STEAM-INPUT; practice]

**Menus**
6. Console-first layout carries to PC. One layout, two interaction modes: pad = focus + prompt bar ("A Select  B Back  Y Details"), mouse = hover + visible buttons. The prompt bar lists the same actions as the buttons. [SINCLAIR; COMMONUI; LARIAN-PSB]
7. Spatial navigation: move to the nearest item whose centre lies in the pressed direction, scoring distance along the axis plus a penalty for off-axis distance; explicit neighbours override where geometry lies (wrapped rows, irregular layouts). [inference; practice]
8. Focus memory per tab and per screen; Back returns focus to the item that opened the screen. Forgive near-misses invisibly. [CELESTE]
9. Tabs on bumpers (Q/E on keyboard) wrap; the tab row shows the bumper glyphs at its ends.
10. Inventories: grid for loot, list for comparing and sorting, a fixed compare panel (equipped vs focused); sort and filter on face buttons; "new" markers clear on focus, not on open.
11. Radial wheels: 3–12 slots, 4 or 8 for speed; select by stick angle once magnitude exceeds ~0.5; keep the last slot when the stick recentres; release (or a press) commits; centre = cancel. Time slows in single-player. Offer toggle-open and reorderable slots. [LARIAN-PSB; tune]
12. Dense spatial screens: snapping focus by default; an assisted cursor as an option: speed ∝ stick² (fine control near centre), slowdown and magnetism near targets, a frozen position while a button is held. [COMMONUI; inference]
13. Settings: categories on bumpers, a description panel for the focused row, live preview, left/right to change values, Y to reset one, a "Changed" filter, presets first. Accessibility settings reachable from the first screen.
14. Text entry on a pad is slow (~4–6 wpm in the 2004 study): suggestions, recent entries, presets and platform keyboards before a custom on-screen keyboard. [WOBBROCK-2004; DECK-2017]

**Motion**
15. Cheap properties: transform, opacity, colour. Put transitions on the base state so focus-out animates too. [UNITY-USS; GAMEFACE]
16. Frame-rate independence: followers use `a + (b − a)·(1 − e^(−k·dt))`, k 5–50/s; tweens run on elapsed time; clamp dt (e.g. ≤ 1/20s) after stalls. [LISYARUS]
17. Button-to-pixel latency ≤4 frames at 60fps (≈67ms). Old measurement (PS3/360 era, 60Hz TVs); treat as a ceiling. [WEST-2008]
18. React on the press frame; buffer presses that land during a transition (~150ms) and replay them when it ends. [tune]
19. Reduced motion: snap followers, cut screen swaps to a ≤100ms fade or none, map flights become cuts, damage numbers fade in place, camera shake and hit-stop off by default. Honour the OS flag and ship an in-game setting (consoles often don't pass the flag through).

**Maps**
20. World map plans, minimap reacts, compass holds a heading. Pick one per moment. Diegetic guidance (Ghost of Tsushima's wind) or earned reveal (scouts in AC Shadows) suit slow exploration, with a marker setting. [GOT; UBI-SHADOWS; STAMEN-ER]
21. Orientation: north-up for large, revisited worlds and strategy; heading-up for racing and GPS-style guidance; a toggle; always a north marker on a rotating map. Minimap placement varies (survey of 66 games); test it per platform. [KONCEWICZ; SLIWINSKI]
22. Clustering: same-kind points merge into a count that splits as you zoom; never cluster quest or objective markers (priority-hide lower layers instead). [MAPLIBRE-CLUSTER]
23. Detail by zoom (BotW: 4 zoom levels [BOTW-CEDEC]). Base map desaturated when markers carry meaning; markers differ by colour and shape; legend that toggles layers; off-map markers clamp to the minimap rim with an arrow.
24. Zoom exponentially (×1.2 per step) toward the cursor or pinch midpoint; drag 1:1; pad (Unreal exposes acceleration, max speed, hover slowdown and dead zones but publishes no defaults [UE-CURSOR]): left stick moves a cursor, right stick or triggers zoom at the cursor, the map button closes the map. Pause single-player games on the full map.

## Fits

- **Spatial focus vs free cursor:** spatial focus for lists, grids, settings, inventories; free (assisted) cursor for maps, skill trees and paper dolls where position is the content. Offer the other as a setting.
- **Wrap:** short linear menus wrap; grids and long lists stop at edges; a toggle for both.
- **Hold vs confirm dialog:** hold for frequent, low-stakes actions inside play; a `<dialog>` for rare, irreversible ones; always a "press instead of hold" setting.
- **Radial vs hotbar:** radial for 4–8 verbs reached mid-action on a pad; hotbar for more verbs with keyboard and mouse (BG3 ships both). [LARIAN-PSB]
- **Damage numbers:** on for build-crafting RPGs and looters; off by default for story-led games; a setting either way.
- **Minimap shape:** circular reads heading and suits rotating maps; square uses corners for more information and suits north-up.

## Examples

All examples are plain JS/CSS/HTML and need no WebGL or WASM unless labelled. Each declares its own constants so it runs alone.

### 1. Shared input loop: gamepad + keyboard, deadzone, repeat, buffer
```js
const DEADZONE = 0.35, REPEAT_DELAY = 400, REPEAT_RATE = 100, BUFFER_MS = 150;
const handlers = new Set();                     // fn(action) => void
const emit = a => handlers.forEach(h => h(a));
let busyUntil = 0, buffered = null;             // set busyUntil while a screen transition runs
function fire(action) {
  const now = performance.now();
  if (now < busyUntil) { buffered = { action, at: now }; return; }
  emit(action);
}
function flushBuffer() {                        // call when a transition ends
  if (buffered && performance.now() - buffered.at <= BUFFER_MS) emit(buffered.action);
  buffered = null;
}
// keyboard (also suppress OS auto-repeat: we only want the first keydown)
const KEYS = { ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right',
  Enter:'confirm', ' ':'confirm', Escape:'back', Backspace:'back', q:'tab-prev', e:'tab-next' };
addEventListener('keydown', ev => {
  const a = KEYS[ev.key]; if (!a) return;
  ev.preventDefault();
  if (!ev.repeat || /up|down|left|right/.test(a)) fire(a);   // let arrows auto-repeat
  document.documentElement.dataset.input = 'kbm';
});
// gamepad
const BTN = { 0:'confirm', 1:'back', 3:'details', 4:'tab-prev', 5:'tab-next', 9:'menu',
  12:'up', 13:'down', 14:'left', 15:'right' };
const prev = new Map(); let dirHeld = null, dirSince = 0, lastRepeat = 0;
function stickDir(x, y) {
  if (Math.hypot(x, y) < DEADZONE) return null;
  return Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : (y > 0 ? 'down' : 'up');
}
function poll(now) {
  for (const gp of navigator.getGamepads()) {
    if (!gp || gp.mapping !== 'standard') continue;
    const was = prev.get(gp.index) ?? [];
    let dir = stickDir(gp.axes[0], gp.axes[1]);
    gp.buttons.forEach((b, i) => {
      const name = BTN[i];
      if (!name) return;
      if (/up|down|left|right/.test(name)) { if (b.pressed) dir = name; return; }
      if (b.pressed && !was[i]) { fire(name); document.documentElement.dataset.input = 'pad'; }
    });
    // held-direction repeat that never queues: compare against wall time
    if (dir !== dirHeld) { dirHeld = dir; dirSince = lastRepeat = now; if (dir) fire(dir); }
    else if (dir && now - dirSince >= REPEAT_DELAY && now - lastRepeat >= REPEAT_RATE) { lastRepeat = now; fire(dir); }
    prev.set(gp.index, gp.buttons.map(b => b.pressed));
  }
  requestAnimationFrame(poll);
}
requestAnimationFrame(poll);   // a polling loop: nothing animates here, so no reduced-motion path is needed
```

### 2. Spatial focus with a visible two-cue ring (reduced motion respected)
```html
<div class="grid" role="grid" aria-label="Inventory">
  <!-- items: <button class="slot" data-focusable>…</button> -->
</div>
<style>
:root { --dur-fast: 120ms; --ease-out: cubic-bezier(.23,1,.32,1); }
.slot { transition: transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out); }
.slot:focus-visible, .slot.is-focus {
  transform: scale(1.06); outline: 3px solid #fff; outline-offset: 3px;
  box-shadow: 0 0 0 6px rgb(0 0 0 / .6);     /* second cue: dark halo keeps the ring visible on light art */
}
@media (prefers-reduced-motion: reduce) { .slot { transition: none; } .slot:focus-visible { transform: none; } }
</style>
<script>
function moveFocus(dir, scope = document) {
  const items = [...scope.querySelectorAll('[data-focusable]')].filter(el => el.offsetParent);
  const cur = document.activeElement, r = cur.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const v = { up:[0,-1], down:[0,1], left:[-1,0], right:[1,0] }[dir];
  let best = null, bestScore = Infinity;
  for (const el of items) {
    if (el === cur) continue;
    if (el.dataset[dir]) continue;                  // explicit neighbour handled below
    const b = el.getBoundingClientRect(), dx = b.left + b.width / 2 - cx, dy = b.top + b.height / 2 - cy;
    const along = dx * v[0] + dy * v[1]; if (along <= 0) continue;
    const off = Math.abs(dx * v[1]) + Math.abs(dy * v[0]);
    const score = along + off * 2;                  // off-axis penalty
    if (score < bestScore) { bestScore = score; best = el; }
  }
  const explicit = cur.dataset[dir] && document.getElementById(cur.dataset[dir]);
  (explicit || best)?.focus({ preventScroll: false });
}
handlers.add(a => { if (/^(up|down|left|right)$/.test(a)) moveFocus(a); });  // from example 1
</script>
```

### 3. Bumper tabs with focus memory and wrap
```js
const tabs = [...document.querySelectorAll('[role="tab"]')];
const memory = new Map();                         // tab id -> last focused element id
let current = 0;
function selectTab(i) {
  memory.set(tabs[current].id, document.activeElement?.id);
  tabs[current].setAttribute('aria-selected', 'false');
  document.getElementById(tabs[current].getAttribute('aria-controls')).hidden = true;
  current = (i + tabs.length) % tabs.length;       // wrap
  tabs[current].setAttribute('aria-selected', 'true');
  const panel = document.getElementById(tabs[current].getAttribute('aria-controls'));
  panel.hidden = false;
  const back = document.getElementById(memory.get(tabs[current].id));
  (back ?? panel.querySelector('[data-focusable]'))?.focus();
}
handlers.add(a => { if (a === 'tab-next') selectTab(current + 1); if (a === 'tab-prev') selectTab(current - 1); });
```

### 4. Radial wheel: angle select with hysteresis; sound tick off by default
```js
const SLOTS = 8, SELECT_MAG = 0.5, HYST_DEG = 6;
let chosen = -1, uiSound = localStorage.getItem('ui-sound') === 'on';   // off by default; settings toggle writes it
let ctx = null;
function tick() {                                // created lazily after a user gesture
  if (!uiSound) return;
  ctx ??= new AudioContext();
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.frequency.value = 1200; g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.04);
}
function updateWheel(x, y) {                       // right stick or left stick while wheel open
  if (Math.hypot(x, y) < SELECT_MAG) return chosen; // recentred: keep last slot
  const deg = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;   // 0 = up, clockwise
  const width = 360 / SLOTS, idx = Math.round(deg / width) % SLOTS;
  if (chosen >= 0 && idx !== chosen) {
    const centre = chosen * width, d = Math.abs(((deg - centre + 540) % 360) - 180);
    if (d < width / 2 + HYST_DEG) return chosen;   // stay until clearly past the border
  }
  if (idx !== chosen) { chosen = idx; tick(); renderWheel(chosen); }
  return chosen;
}
function renderWheel(i) {
  document.querySelectorAll('.wheel [data-slot]').forEach(el => el.classList.toggle('is-focus', +el.dataset.slot === i));
  document.querySelector('.wheel [role="status"]').textContent = document.querySelector(`.wheel [data-slot="${i}"]`)?.ariaLabel ?? '';
}
```
Slot highlight uses the same two-cue focus style as example 2 (no extra motion).

### 5. Frame-rate-independent follower and tween
```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const userReduce = () => reduce.matches || localStorage.getItem('reduce-motion') === 'on';
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));     // k per second
let ring = { x: 0, y: 0 }, target = { x: 0, y: 0 }, last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, 1 / 20); last = now;           // clamp after stalls
  if (userReduce()) ring = { ...target };
  else { ring.x = damp(ring.x, target.x, 20, dt); ring.y = damp(ring.y, target.y, 20, dt); }
  document.querySelector('.focus-ring').style.translate = `${ring.x}px ${ring.y}px`;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// fixed-duration tween on elapsed time (screen swaps ≤250ms)
function tween(ms, onUpdate, ease = t => 1 - (1 - t) ** 3) {
  if (userReduce()) { onUpdate(1); return Promise.resolve(); }
  return new Promise(done => {
    const t0 = performance.now();
    requestAnimationFrame(function step(now) {
      const t = Math.min((now - t0) / ms, 1); onUpdate(ease(t));
      t < 1 ? requestAnimationFrame(step) : done();
    });
  });
}
```

### 6. Hold-to-confirm: 1.5s linear fill, 200ms drain, press-instead setting, optional rumble
```html
<button class="hold" data-action="skip">Hold to skip <span class="fill" aria-hidden="true"></span></button>
<dialog id="confirm-skip"><p>Skip this scene?</p>
  <form method="dialog"><button value="yes">Skip</button> <button value="no" autofocus>Keep watching</button></form></dialog>
<style>
.hold { position: relative; overflow: hidden; }
.hold .fill { position: absolute; inset: auto 0 0 0; height: 4px; background: currentColor;
  transform-origin: left; scale: var(--p, 0) 1; }
</style>
<script>
const HOLD_MS = 1500, DRAIN_MS = 200;
const pressInstead = () => localStorage.getItem('press-instead-of-hold') === 'on';
const rumbleOn = () => localStorage.getItem('rumble') !== 'off';
function holdButton(btn, onDone) {
  let p = 0, holding = false, last = 0, raf = 0;
  const set = v => btn.style.setProperty('--p', v);
  function step(now) {
    const dt = now - last; last = now;
    p = Math.max(0, Math.min(1, p + (holding ? dt / HOLD_MS : -dt / DRAIN_MS)));
    set(p);                                       // the fill is progress, not decoration: kept under reduced motion
    if (p >= 1) { holding = false; p = 0; set(0); buzz(); onDone(); return; }
    if (holding || p > 0) raf = requestAnimationFrame(step);
  }
  const start = () => {
    if (pressInstead()) { document.getElementById('confirm-skip').showModal(); return; }
    holding = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
  };
  const stop = () => { holding = false; };
  btn.addEventListener('pointerdown', start); btn.addEventListener('pointerup', stop); btn.addEventListener('pointerleave', stop);
  btn.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); start(); } });
  btn.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') stop(); });
  document.getElementById('confirm-skip').addEventListener('close', e => { if (e.target.returnValue === 'yes') onDone(); });
}
function buzz() {                                 // optional and feature-detected (Chrome/Edge)
  if (!rumbleOn()) return;
  const gp = [...navigator.getGamepads()].find(g => g?.vibrationActuator);
  const scale = Number(localStorage.getItem('rumble-scale') ?? 1);     // 0–1 slider
  gp?.vibrationActuator.playEffect?.('dual-rumble', { duration: 60, strongMagnitude: 0.3 * scale, weakMagnitude: 0.5 * scale })
    .catch(() => {});
}
holdButton(document.querySelector('.hold'), () => console.log('skipped'));
</script>
```

### 7. Assisted cursor for dense screens and maps
```js
const CURSOR = { x: innerWidth / 2, y: innerHeight / 2 };
const MAX_SPEED = 900, SLOW_RADIUS = 48, SLOW_FACTOR = 0.4, MAGNET = 6;  // px/s, px; tune
function cursorStep(gp, dt, targets) {           // targets: [{x,y}] centres of pins or nodes
  const [ax, ay] = [gp.axes[0], gp.axes[1]], mag = Math.hypot(ax, ay);
  if (gp.buttons[0].pressed) return CURSOR;       // frozen while confirm is held
  if (mag > 0.15) {
    const curve = ((mag - 0.15) / 0.85) ** 2;    // speed ∝ stick²
    let speed = MAX_SPEED * curve;
    const near = targets.reduce((m, t) => Math.min(m, Math.hypot(t.x - CURSOR.x, t.y - CURSOR.y)), Infinity);
    if (near < SLOW_RADIUS) speed *= SLOW_FACTOR;
    CURSOR.x += (ax / mag) * speed * dt; CURSOR.y += (ay / mag) * speed * dt;
  } else {                                        // idle: gentle pull onto the nearest target
    const t = targets.find(t => Math.hypot(t.x - CURSOR.x, t.y - CURSOR.y) < SLOW_RADIUS);
    if (t) { CURSOR.x += (t.x - CURSOR.x) * (1 - Math.exp(-MAGNET * dt)); CURSOR.y += (t.y - CURSOR.y) * (1 - Math.exp(-MAGNET * dt)); }
  }
  CURSOR.x = Math.max(0, Math.min(innerWidth, CURSOR.x)); CURSOR.y = Math.max(0, Math.min(innerHeight, CURSOR.y));
  return CURSOR;
}
```
The magnet pull is assistance, not decoration; keep it under reduced motion, but make it a setting.

### 8. Damage numbers with a fade-only reduced-motion path and an off setting
```css
.dmg { position: absolute; font: 700 20px/1 system-ui; color: #fff; paint-order: stroke; -webkit-text-stroke: 3px #000;
  pointer-events: none; animation: dmg 650ms cubic-bezier(.23,1,.32,1) forwards; }
.dmg.crit { font-size: 28px; color: #ffd23f; animation-duration: 900ms; }
@keyframes dmg { 0% { scale: .6; opacity: 0 } 15% { scale: 1.15; opacity: 1 } 30% { scale: 1 }
  100% { translate: 0 -40px; opacity: 0 } }
@keyframes dmg-fade { 0%, 60% { opacity: 1 } 100% { opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .dmg, .dmg.crit { animation-name: dmg-fade; } }
:root[data-damage-numbers="off"] .dmg { display: none; }
```

### 9. World map: Canvas pan, zoom toward cursor, pad cursor, fly-to (cut under reduced motion)
```html
<canvas id="map" width="1280" height="720" aria-label="World map" tabindex="0"></canvas>
<script>
const cv = document.getElementById('map'), g = cv.getContext('2d');
const view = { x: 0, y: 0, z: 1 };               // world origin at screen (x,y), scale z
const ZMIN = 0.25, ZMAX = 8, STEP = 1.2;
const reduceMap = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function zoomAt(sx, sy, factor) {                 // keep the world point under (sx,sy) fixed
  const z = Math.min(ZMAX, Math.max(ZMIN, view.z * factor)), k = z / view.z;
  view.x = sx - (sx - view.x) * k; view.y = sy - (sy - view.y) * k; view.z = z; draw();
}
cv.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.offsetX, e.offsetY, e.deltaY < 0 ? STEP : 1 / STEP); }, { passive: false });
let drag = null;
cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => { if (!drag) return; view.x += e.clientX - drag.x; view.y += e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; draw(); });
cv.addEventListener('pointerup', () => drag = null);
cv.addEventListener('keydown', e => {             // keyboard: arrows pan, +/- zoom at centre
  const P = 40, c = [cv.width / 2, cv.height / 2];
  ({ ArrowLeft: () => view.x += P, ArrowRight: () => view.x -= P, ArrowUp: () => view.y += P, ArrowDown: () => view.y -= P,
     '+': () => zoomAt(...c, STEP), '=': () => zoomAt(...c, STEP), '-': () => zoomAt(...c, 1 / STEP) }[e.key] ?? (() => {}))();
  draw();
});
function flyTo(wx, wy, z = view.z, ms = 400) {    // 300–500ms (tune)
  const to = { z, x: cv.width / 2 - wx * z, y: cv.height / 2 - wy * z };
  if (reduceMap()) { Object.assign(view, to); draw(); return; }
  const from = { ...view }, t0 = performance.now();
  requestAnimationFrame(function step(now) {
    const t = Math.min((now - t0) / ms, 1), e = 1 - (1 - t) ** 3;
    view.z = from.z * (to.z / from.z) ** e;                   // exponential zoom feels even
    view.x = from.x + (to.x - from.x) * e; view.y = from.y + (to.y - from.y) * e;
    draw(); if (t < 1) requestAnimationFrame(step);
  });
}
function draw() {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
  g.setTransform(view.z, 0, 0, view.z, view.x, view.y);
  g.fillStyle = '#3a4a3f'; g.fillRect(0, 0, 2000, 1400);      // placeholder terrain
}
draw();
// pad: feed cursorStep() from example 7 for the cursor; triggers zoom at the cursor:
// zoomAt(CURSOR.x, CURSOR.y, 1 + (gp.buttons[7].value - gp.buttons[6].value) * 0.04);
</script>
```

### 10. Minimap: grid clustering, rim-clamped markers, north marker
```js
function cluster(points, cellPx, view) {          // points [{x,y,kind,priority}], screen-space grid
  const cells = new Map(), keep = [];
  for (const p of points) {
    if (p.priority === 'objective') { keep.push(p); continue; }   // never cluster objectives
    const sx = p.x * view.z + view.x, sy = p.y * view.z + view.y;
    const key = `${p.kind}:${Math.floor(sx / cellPx)}:${Math.floor(sy / cellPx)}`;
    const c = cells.get(key) ?? { x: 0, y: 0, n: 0, kind: p.kind };
    c.x += sx; c.y += sy; c.n++; cells.set(key, c);
  }
  return { clusters: [...cells.values()].map(c => ({ ...c, x: c.x / c.n, y: c.y / c.n })), keep };
}
function clampToRim(cx, cy, r, x, y) {            // circular minimap: off-map markers sit on the rim
  const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
  return d <= r ? { x, y, off: false } : { x: cx + dx / d * r, y: cy + dy / d * r, off: true, angle: Math.atan2(dy, dx) };
}
function drawNorth(g, cx, cy, r, headingRad) {     // heading-up minimaps rotate; north marker always drawn
  const a = -headingRad - Math.PI / 2;
  g.save(); g.fillStyle = '#fff'; g.font = '700 12px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('N', cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10)); g.restore();
}
```

### 11. Real-world map clustering: MapLibre GL JS (WebGL)
**WebGL:** MapLibre renders with WebGL; check `WebGL2RenderingContext` and keep a list view fallback for devices without it.
```js
// <script src="https://unpkg.com/maplibre-gl/dist/maplibre-gl.js"></script> + its CSS
const map = new maplibregl.Map({ container: 'map', style: 'https://demotiles.maplibre.org/style.json', center: [0, 20], zoom: 2 });
map.on('load', () => {
  map.addSource('pois', { type: 'geojson', data: '/pois.geojson', cluster: true, clusterRadius: 50, clusterMaxZoom: 14 });
  map.addLayer({ id: 'clusters', type: 'circle', source: 'pois', filter: ['has', 'point_count'],
    paint: { 'circle-color': '#3d8bfd', 'circle-radius': ['step', ['get', 'point_count'], 16, 20, 22, 100, 30] } });
  map.addLayer({ id: 'count', type: 'symbol', source: 'pois', filter: ['has', 'point_count'],
    layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-size': 13 } });
  map.on('click', 'clusters', async e => {
    const f = e.features[0], z = await map.getSource('pois').getClusterExpansionZoom(f.properties.cluster_id);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduce ? map.jumpTo({ center: f.geometry.coordinates, zoom: z })
           : map.easeTo({ center: f.geometry.coordinates, zoom: z, duration: 400 });
  });
});
```

## Sources
- [MDN-GAMEPAD] MDN, Gamepad API and standard mapping (reference).
- [STEAM-INPUT] Steamworks, Steam Input concepts; action set layers (platform, read 2026-12-13).
- [COMMONUI] Epic, CommonUI input technical guide (engine vendor, read 2026-12-13). [UE-CURSOR] FCommonAnalogCursorSettings API (fields only).
- [SINCLAIR] Sinclair, "Secretly console first", Game Developer, 2018-10-18.
- [LARIAN-PSB] Gera (Larian), Baldur's Gate 3 on DualSense, PlayStation Blog, 2023-09-05 (platform blog).
- [UNITY-USS] Unity USS transitions (6000.7). [GAMEFACE] Coherent Labs Gameface animation guide, 2026-07-02 (vendor).
- [LISYARUS] lisyarus, "Exponential smoothing", 2023-02-21.
- [WEST-2008] West, "Measuring Responsiveness in Video Games", Game Developer, 2008-07-16.
- [CELESTE] Thorson, "Celeste & Forgiveness" (undated, ~2020).
- [WOBBROCK-2004] Wobbrock, Myers, Aung, joystick text entry, CHI 2004. [DECK-2017] "Towards better gamepad text input", Game Developer, 2017-07-21.
- Accessibility: Insomniac Spider-Man 2 (PlayStation Blog, 2023-09-28); Santa Monica God of War Ragnarök (2022-05-19); Turn 10 Forza blind driving assists (Xbox Wire, 2023-04-27).
- Style cost: Hashino on Persona/Metaphor menus (GamesRadar, 2024-10-07). Juice: Jonasson & Purho, GDC Europe 2012.
- Maps: [STAMEN-ER] Stamen on Elden Ring's map, 2022 (addendum 2024); [BOTW-CEDEC] translated CEDEC 2017 summaries (secondhand); [GOT] Ghost of Tsushima interview, 2020-05-21; [UBI-SHADOWS] AC Shadows scouts (press quoting developer), 2025-01-17; [SLIWINSKI] minimap placement survey, 2013; [KONCEWICZ] minimap rotation, 2012; [MAPLIBRE-CLUSTER] MapLibre cluster example.
- Open: no published numbers for menu repeat delay/rate, radial threshold, buffer window, hold length or fly-to duration (the research note's 900ms hold is replaced here by SKILL.md's 1.5s); latency data is from 2008; Destiny cursor statistics cited second-hand were not verified and are left out; Bluetooth pad latency in browsers not measured.
