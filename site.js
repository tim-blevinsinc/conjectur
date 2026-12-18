/* Conjectur shared script: chrome, motion setting, code blocks, helpers. */
{
const PAGES = [
  { id: 'index', href: 'index.html', title: 'Home', group: 'Start' },
  { id: 'layout', href: 'layout.html', title: 'Layout and spacing', group: 'Foundations', ref: '§3' },
  { id: 'type', href: 'type.html', title: 'Typography', group: 'Foundations', ref: '§4' },
  { id: 'color', href: 'color.html', title: 'Color', group: 'Foundations', ref: '§5' },
  { id: 'surfaces', href: 'surfaces.html', title: 'Shape and depth', group: 'Foundations', ref: '§6' },
  { id: 'icons', href: 'icons.html', title: 'Iconography', group: 'Foundations', ref: '§6.1' },
  { id: 'timing', href: 'timing.html', title: 'Timing, easing and springs', group: 'Motion', ref: '§7.1–7.4' },
  { id: 'choreography', href: 'choreography.html', title: 'Choreography', group: 'Motion', ref: '§7.5' },
  { id: 'micro', href: 'micro.html', title: 'Micro-interactions', group: 'Motion', ref: '§7.6' },
  { id: 'overlays', href: 'overlays.html', title: 'Overlays, enter and exit', group: 'Motion', ref: '§7.7, §8.4' },
  { id: 'transitions', href: 'transitions.html', title: 'View and layout transitions', group: 'Motion', ref: '§7.8, §7.11' },
  { id: 'scroll', href: 'scroll.html', title: 'Scroll-driven motion', group: 'Motion', ref: '§7.9' },
  { id: 'motion-system', href: 'motion-system.html', title: 'Tools, performance, reduced motion', group: 'Motion', ref: '§7.12–7.16' },
  { id: 'text-fields', href: 'text-fields.html', title: 'Text fields and forms', group: 'Interaction', ref: '§8.3' },
  { id: 'patterns', href: 'patterns.html', title: 'States, feedback and copy', group: 'Interaction', ref: '§8' },
  { id: 'accessibility', href: 'accessibility.html', title: 'Accessibility floor', group: 'Interaction', ref: '§9' },
  { id: 'ai', href: 'ai.html', title: 'AI and agent features', group: 'Interaction', ref: '§16' },
  { id: 'sound', href: 'sound.html', title: 'Sound and haptics', group: 'Senses and style', ref: '§13' },
  { id: 'texture', href: 'texture.html', title: 'Texture and material', group: 'Senses and style', ref: '§11' },
  { id: 'languages', href: 'languages.html', title: 'Design languages', group: 'Senses and style', ref: '§14' },
  { id: 'inputs', href: 'inputs.html', title: 'Keyboard, pointer, touch, gamepad', group: 'Beyond the browser', ref: '§10, §8.5' },
  { id: 'games', href: 'games.html', title: 'Games and TV screens', group: 'Beyond the browser', ref: '§10' },
  { id: 'game-menus', href: 'game-menus.html', title: 'Game menus and complex systems', group: 'Beyond the browser', ref: '§10.1' },
  { id: 'game-maps', href: 'game-maps.html', title: 'Maps, HUD and motion in play', group: 'Beyond the browser', ref: '§10.2–10.3' },
  { id: 'screens', href: 'screens.html', title: 'TV, tablet and phone', group: 'Beyond the browser', ref: '§3.1' },
  { id: 'print', href: 'print.html', title: 'Print, packaging and signage', group: 'Beyond the browser', ref: '§11' },
  { id: 'film', href: 'film.html', title: 'Film, titles and subtitles', group: 'Beyond the browser', ref: '§12' },
  { id: 't-dashboard', href: 't-dashboard.html', title: 'Template: analytics dashboard', group: 'Templates' },
  { id: 't-shop', href: 't-shop.html', title: 'Template: online shop', group: 'Templates' },
  { id: 't-portfolio', href: 't-portfolio.html', title: "Template: artist's portfolio", group: 'Templates' },
  { id: 't-game', href: 't-game.html', title: 'Template: phone game', group: 'Templates' },
  { id: 't-stream', href: 't-stream.html', title: 'Template: streaming player', group: 'Templates' },
  { id: 'platform', href: 'platform.html', title: 'Platform status, live', group: 'Reference', ref: '§15' },
  { id: 'anti-patterns', href: 'anti-patterns.html', title: 'Anti-patterns', group: 'Reference', ref: '§17' },
  { id: 'choices', href: 'choices.html', title: 'Choices: when to use which', group: 'Reference' },
  { id: 'checklist', href: 'checklist.html', title: 'Review checklist', group: 'Reference', ref: '§18' },
  { id: 'skill', href: 'skill.html', title: 'Get the skill', group: 'The skill' }
];
const root = document.documentElement;
const pageId = document.body.dataset.page || 'index';
const idx = Math.max(0, PAGES.findIndex(p => p.id === pageId));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
};
const mq = matchMedia('(prefers-reduced-motion: reduce)');
const applyMotion = () => {
  const m = store.get('motion');
  root.dataset.motion = m || (mq.matches ? 'reduced' : 'full');
  root.dataset.speed = store.get('speed') === 'slow' ? 'slow' : 'normal';
};
applyMotion();
mq.addEventListener('change', applyMotion);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- helpers other pages use ---------- */
const C = window.C = {
  PAGES,
  store,
  reduced: () => root.dataset.motion === 'reduced',
  t: () => (root.dataset.speed === 'slow' ? 4 : 1),
  esc,
  /* Web Animations wrapper: durations follow the slow-motion setting; under reduced motion
     spatial animations become a short crossfade (skill §7.14) */
  animate(el, keyframes, opts = {}) {
    const o = { fill: 'both', easing: 'cubic-bezier(.23,1,.32,1)', ...opts };
    if (C.reduced() && opts.spatial !== false) {
      const op = keyframes.map ? keyframes.map(k => ({ opacity: k.opacity ?? 1 })) : { opacity: keyframes.opacity || [0, 1] };
      return el.animate(op, { ...o, duration: 130 * C.t(), delay: 0, easing: 'ease' });
    }
    return el.animate(keyframes, { ...o, duration: (o.duration || 220) * C.t(), delay: (o.delay || 0) * C.t() });
  },
  /* Spring from perceived duration + bounce (skill §7.4): stiffness=(2π/d)², damping=(1−bounce)·4π/d, mass 1 */
  spring(visualDuration = 0.4, bounce = 0.15, points = 40) {
    const k = (2 * Math.PI / visualDuration) ** 2, c = (1 - bounce) * 4 * Math.PI / visualDuration;
    let x = 0, v = 0, t = 0; const dt = 1 / 1000, raw = [];
    let settle = 0, still = 0;
    for (let i = 0; i < 4000; i++) {
      const a = -k * (x - 1) - c * v; v += a * dt; x += v * dt; t += dt;
      raw.push(x);
      if (Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.01) { if (!still) still = t; if (t - still > 0.05) { settle = still; break; } } else still = 0;
    }
    if (!settle) settle = t;
    const n = Math.round(settle * 1000), out = [];
    for (let i = 0; i <= points; i++) { const p = i / points; out.push([raw[Math.min(raw.length - 1, Math.round(p * n))], p]); }
    out[0][0] = 0; out[out.length - 1][0] = 1;
    const linear = 'linear(' + out.map(([y, p], i) => (i === 0 || i === out.length - 1) ? +y.toFixed(3) : `${+y.toFixed(3)} ${+(p * 100).toFixed(1)}%`).join(', ') + ')';
    return { linear, settle: Math.round(settle * 1000), samples: out, stiffness: k, damping: c, overshoot: Math.max(...raw.slice(0, n)) - 1 };
  },
  say(msg) {
    const el = document.getElementById('announce');
    if (!el) return; el.textContent = msg; el.classList.add('on');
    clearTimeout(C._sayT); C._sayT = setTimeout(() => el.classList.remove('on'), 1800);
  },
  /* restart a CSS-driven demo: remove the class, force style, add it back */
  replay(el, cls = 'play') { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); },
  /* one icon family for the whole site: 24-unit grid, 2-unit stroke, round joins.
     Closed shapes carry class "f" so .filled (or --fill) can fill them for selected states. */
  ICONS: {
    home: [['M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z', 1]],
    search: [['M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14z', 1], ['M20.5 20.5 16 16']],
    bell: [['M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z', 1], ['M10 21h4']],
    heart: [['M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z', 1]],
    star: [['M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z', 1]],
    trash: [['M4 7h16'], ['M9.5 7V4.5h5V7'], ['M6 7l1 13.5h10L18 7', 1]],
    sliders: [['M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1'], ['M15 4v4M9 10v4M17 16v4']],
    user: [['M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z', 1], ['M4.5 21a7.5 7.5 0 0 1 15 0']],
    cart: [['M3 4h2.2l2.3 11h10.7l2-7.5H6.4'], ['M9.5 18.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM17 18.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z', 1]],
    bag: [['M5 8h14l-1 13H6z', 1], ['M9 8V6.5a3 3 0 0 1 6 0V8']],
    play: [['M7.5 4.5v15l12-7.5z', 1]],
    pause: [['M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z', 1]],
    check: [['M5 12.5l4.5 4.5L19 7.5']],
    x: [['M6 6l12 12M18 6 6 18']],
    menu: [['M4 7h16M4 12h16M4 17h16']],
    clock: [['M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', 1], ['M12 7.5V12l3 2']],
    share: [['M12 3.5v11'], ['M7.5 8 12 3.5 16.5 8'], ['M5 13v7h14v-7']],
    download: [['M12 3.5v11'], ['M7.5 10l4.5 4.5 4.5-4.5'], ['M5 20.5h14']],
    filter: [['M3.5 5h17l-6.5 7.5V19l-4 2v-8.5z', 1]],
    pin: [['M12 21s-6.5-6-6.5-11.5a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z', 1], ['M12 7.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z']],
    shield: [['M12 3.5l7.5 3v5.5c0 4.6-3.2 7.6-7.5 8.5-4.3-.9-7.5-3.9-7.5-8.5V6.5z', 1]],
    chart: [['M4 4v16h16'], ['M8.5 16v-4.5M12.5 16V8M16.5 16v-6.5']],
    grid: [['M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z', 1]],
    volume: [['M4 9.5h3.5L12 5.5v13l-4.5-4H4z', 1], ['M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11']],
    mute: [['M4 9.5h3.5L12 5.5v13l-4.5-4H4z', 1], ['M16 9.5l5 5M21 9.5l-5 5']],
    plus: [['M12 5v14M5 12h14']],
    minus: [['M5 12h14']],
    back: [['M19 12H5.5M11 6l-6 6 6 6']],
    next: [['M5 12h13.5M13 6l6 6-6 6']],
    chevron: [['M9.5 5.5 16 12l-6.5 6.5']],
    info: [['M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', 1], ['M12 11v5.5M12 7.6v.2']],
    eye: [['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 1], ['M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z']],
    sword: [['M20 4l-9.5 9.5M15.5 4H20v4.5'], ['M6 14l4 4M4 20l3.5-3.5']],
    shieldp: [['M12 3.5l7.5 3v5.5c0 4.6-3.2 7.6-7.5 8.5-4.3-.9-7.5-3.9-7.5-8.5V6.5z', 1], ['M12 8v8M8.5 12h7']],
    gem: [['M7 4h10l3.5 5L12 20.5 3.5 9z', 1], ['M3.5 9h17M9.5 4 12 9l2.5-5M12 9v11.5']],
    coin: [['M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z', 1], ['M12 7.5v9M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4']],
    potion: [['M9.5 3.5h5M10.5 3.5v5L5.8 16a3 3 0 0 0 2.6 4.5h7.2a3 3 0 0 0 2.6-4.5L13.5 8.5v-5', 1], ['M7.5 14h9']],
    cc: [['M3 5.5h18v13H3z', 1], ['M10 10.2a2 2 0 1 0 0 3.6M16.5 10.2a2 2 0 1 0 0 3.6']],
    full: [['M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5']],
    rewind: [['M11 6.5v11L3.5 12zM20 6.5v11L12.5 12z', 1]],
    forward: [['M13 6.5v11l7.5-5.5zM4 6.5v11l7.5-5.5z', 1]],
    compass: [['M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', 1], ['M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z']],
    map: [['M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20z', 1], ['M9 4v13.5M15 6.5V20']],
    flag: [['M5 21V4M5 4h12l-2.5 4L17 12H5', 1]],
    bolt: [['M13 3 5 13.5h6L10 21l8-10.5h-6z', 1]],
    sparkle: [['M12 3.5c.6 4.4 2.1 5.9 6.5 6.5-4.4.6-5.9 2.1-6.5 6.5-.6-4.4-2.1-5.9-6.5-6.5 4.4-.6 5.9-2.1 6.5-6.5z', 1], ['M19 16v4M17 18h4']],
    music: [['M9 17.5V5.5l10-2v12'], ['M6.5 15a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM16.5 13a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z', 1]],
    image: [['M3.5 5h17v14h-17z', 1], ['M3.5 16l5-5 4 4 2.5-2.5 5.5 5.5M15.5 8.5v.1']]
  },
  icon(name, o = {}) {
    const parts = C.ICONS[name] || C.ICONS.info;
    return `<svg class="i${o.filled ? ' filled' : ''}${o.cls ? ' ' + o.cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${parts.map(([d, f]) => `<path${f ? ' class="f"' : ''} d="${d}"/>`).join('')}</svg>`;
  },
  /* UI sounds made live with Web Audio. Off unless the person turns them on (skill: sound is never
     the only signal, obeys a mute, and stays short and soft). */
  sound: {
    on: () => store.get('sound') === 'on',
    ctx: null,
    play(kind = 'tap', o = {}) {
      if (!C.sound.on() && !o.force) return;
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = C.sound.ctx || (C.sound.ctx = new AC()); if (ac.state === 'suspended') ac.resume();
      const vol = (o.vol ?? 1) * (+store.get('soundvol') || 0.6);
      const out = ac.createGain(); out.gain.value = vol; out.connect(ac.destination);
      const now = ac.currentTime + 0.005;
      const note = (f, t, d, type = 'sine', g = 0.25, f2) => {
        const os = ac.createOscillator(), en = ac.createGain();
        os.type = type; os.frequency.setValueAtTime(f, now + t); if (f2) os.frequency.exponentialRampToValueAtTime(f2, now + t + d);
        en.gain.setValueAtTime(0, now + t); en.gain.linearRampToValueAtTime(g, now + t + 0.004); en.gain.exponentialRampToValueAtTime(0.0001, now + t + d);
        os.connect(en).connect(out); os.start(now + t); os.stop(now + t + d + 0.02);
      };
      const noise = (t, d, from, to, g = 0.2) => {
        const len = Math.ceil(ac.sampleRate * d), buf = ac.createBuffer(1, len, ac.sampleRate), ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
        const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), en = ac.createGain();
        src.buffer = buf; bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(from, now + t); bp.frequency.exponentialRampToValueAtTime(to, now + t + d);
        en.gain.setValueAtTime(0, now + t); en.gain.linearRampToValueAtTime(g, now + t + d * 0.3); en.gain.exponentialRampToValueAtTime(0.0001, now + t + d);
        src.connect(bp).connect(en).connect(out); src.start(now + t); src.stop(now + t + d + 0.02);
      };
      const P = o.palette || 'neutral', k = { neutral: 1, scifi: 1.5, hiphop: 0.5, minimal: 1, playful: 1.26 }[P] || 1;
      const wave = { scifi: 'square', hiphop: 'triangle', playful: 'triangle' }[P] || 'sine';
      ({
        tick: () => note(1800 * k, 0, 0.025, 'sine', 0.12),
        tap: () => note(880 * k, 0, 0.06, wave, 0.18),
        select: () => { note(660 * k, 0, 0.05, wave, 0.16); note(990 * k, 0.05, 0.08, wave, 0.14); },
        confirm: () => { note(523 * k, 0, 0.07, wave, 0.2); note(784 * k, 0.07, 0.16, wave, 0.18); },
        back: () => { note(784 * k, 0, 0.05, wave, 0.14); note(523 * k, 0.05, 0.09, wave, 0.12); },
        error: () => { note(330 * k, 0, 0.09, 'square', 0.08); note(247 * k, 0.11, 0.16, 'square', 0.08); },
        notify: () => { note(988 * k, 0, 0.09, 'sine', 0.16); note(1319 * k, 0.1, 0.09, 'sine', 0.14); note(1568 * k, 0.2, 0.22, 'sine', 0.12); },
        reward: () => { [523, 659, 784, 1047].forEach((f, i) => note(f * k, i * 0.07, 0.18, wave, 0.15)); },
        whoosh: () => noise(0, 0.28, 600, 3200, 0.22),
        thud: () => { note(110 * k, 0, 0.18, 'sine', 0.35, 55 * k); noise(0, 0.08, 400, 200, 0.12); },
        open: () => noise(0, 0.18, 900, 2400, 0.12),
        close: () => noise(0, 0.14, 2400, 900, 0.1)
      }[kind] || (() => {}))();
    }
  },
  /* vibration: Android browsers only; a no-op elsewhere, so it is always paired with sight and sound */
  haptic(pattern = 12) {
    if (store.get('haptics') !== 'on' || !navigator.vibrate) return false;
    try { return navigator.vibrate(pattern); } catch (e) { return false; }
  },
  store
};

/* ---------- header ---------- */
const markSvg = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><path class="mark-path" d="M5 25 C 11 25, 12 6, 17 6 S 22 10, 27 9" fill="none" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="9" r="2.6" fill="currentColor"/></svg>`;
const groups = [...new Set(PAGES.map(p => p.group))];
const header = document.getElementById('site');
if (header) {
  header.className = 'site';
  header.innerHTML = `
  <a class="brand" href="index.html" aria-label="Conjectur home">${markSvg}<span>Conjectur</span></a>
  <button class="btn quiet" id="motion-btn" popovertarget="motion-pop" style="anchor-name:--motion-btn" aria-haspopup="dialog">Settings<span class="vh"> for motion and sound</span></button>
  <button class="btn" id="pages-btn" popovertarget="pages-pop" style="anchor-name:--pages-btn" aria-haspopup="true">Pages</button>
  <nav popover id="pages-pop" class="menu-pop" style="position-anchor:--pages-btn" aria-label="All pages">
    <div class="menu-groups">${groups.map(g => `<div><h3>${esc(g)}</h3><ul>${PAGES.filter(p => p.group === g).map(p => `<li><a href="${p.href}"${p.id === pageId ? ' aria-current="page"' : ''}>${esc(p.title)}</a></li>`).join('')}</ul></div>`).join('')}</div>
  </nav>
  <div popover id="motion-pop" class="menu-pop motion-pop" style="position-anchor:--motion-btn" role="dialog" aria-labelledby="motion-h">
    <h3 id="motion-h" style="margin-bottom:6px">Motion on this site</h3>
    <p>The skill says a motion-heavy product should offer its own setting that overrides the system one (§7.14). This is that setting.</p>
    <div class="field"><span>Motion</span>
      <div class="seg" role="radiogroup" aria-label="Motion">
        <label><input type="radio" name="motion" value=""><span>System</span></label>
        <label><input type="radio" name="motion" value="full"><span>Full</span></label>
        <label><input type="radio" name="motion" value="reduced"><span>Reduced</span></label>
      </div></div>
    <div class="field"><label class="check"><input type="checkbox" id="slowmo"> Slow motion (4× longer)</label>
      <span class="out" style="font-weight:400">The skill asks you to watch every animation once at full speed and once slowed down.</span></div>
    <h3 style="margin:14px 0 6px">Sound and touch</h3>
    <div class="field"><label class="check"><input type="checkbox" id="snd"> Interface sounds in demos</label>
      <span class="out" style="font-weight:400">Off by default. Sounds never carry meaning on their own here.</span></div>
    <div class="field"><label class="check"><input type="checkbox" id="hap"> Vibration (Android browsers)</label></div>
  </div>`;
  const saved = store.get('motion') || '';
  header.querySelectorAll('input[name=motion]').forEach(r => {
    r.checked = r.value === saved;
    r.addEventListener('change', () => { store.set('motion', r.value || null); applyMotion(); C.say(r.value === 'reduced' ? 'Reduced motion on' : r.value === 'full' ? 'Full motion on' : 'Following your system setting'); document.dispatchEvent(new Event('motionchange')); });
  });
  const slow = header.querySelector('#slowmo');
  slow.checked = store.get('speed') === 'slow';
  slow.addEventListener('change', () => { store.set('speed', slow.checked ? 'slow' : null); applyMotion(); C.say(slow.checked ? 'Slow motion on' : 'Normal speed'); document.dispatchEvent(new Event('motionchange')); });
  const snd = header.querySelector('#snd'), hap = header.querySelector('#hap');
  snd.checked = store.get('sound') === 'on'; hap.checked = store.get('haptics') === 'on';
  if (!navigator.vibrate) { hap.disabled = true; hap.parentElement.append(' (not available on this device)'); }
  snd.addEventListener('change', () => { store.set('sound', snd.checked ? 'on' : null); if (snd.checked) C.sound.play('confirm'); C.say(snd.checked ? 'Sounds on' : 'Sounds off'); document.dispatchEvent(new Event('soundchange')); });
  hap.addEventListener('change', () => { store.set('haptics', hap.checked ? 'on' : null); if (hap.checked) C.haptic(15); C.say(hap.checked ? 'Vibration on' : 'Vibration off'); document.dispatchEvent(new Event('soundchange')); });
}

/* ---------- table of contents from sections ---------- */
const toc = document.getElementById('toc');
if (toc) {
  const secs = [...document.querySelectorAll('main section.tech[id]')];
  toc.innerHTML = secs.map(s => `<a href="#${s.id}">${esc(s.dataset.short || s.querySelector('h2')?.textContent || s.id)}</a>`).join('');
}

/* ---------- footer pager ---------- */
const foot = document.getElementById('foot');
if (foot) {
  const prev = PAGES[idx - 1], next = PAGES[idx + 1];
  foot.className = 'site-foot';
  foot.innerHTML = `<div class="wrap"><nav class="pager" aria-label="Previous and next page">
    ${prev ? `<a href="${prev.href}" rel="prev"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}
    ${next ? `<a class="next" href="${next.href}" rel="next"><small>Next</small><b>${esc(next.title)}</b></a>` : ''}
  </nav><p class="foot-note">Conjectur shows every technique in the <b>modern-ux-ui</b> skill working, with the reason for it and code to copy. Section numbers (§) point to the skill itself. The site follows the skill's own rules, so it is also a test of them.</p></div>`;
}

/* ---------- announcer ---------- */
if (!document.getElementById('announce')) {
  const a = document.createElement('div'); a.id = 'announce'; a.className = 'announce'; a.setAttribute('role', 'status'); a.setAttribute('aria-live', 'polite');
  document.body.append(a);
}

/* ---------- code blocks: <script type="text/plain" data-lang="css"> ---------- */
const hl = src => {
  const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|<!--[\s\S]*?-->)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`)|(@[\w-]+|\b(?:const|let|function|return|if|else|await|async|new|for|of|import|from|export)\b)|(--[\w-]+)|(\b\d*\.?\d+(?:ms|s|px|rem|em|%|deg|ch|vw|vh|dvh|fr)?\b)/g;
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'v' : 'a';
    out += `<span class="${cls}">${esc(m[0])}</span>`; last = re.lastIndex;
  }
  return out + esc(src.slice(last));
};
const copyIcons = `<span class="ic" aria-hidden="true"><svg class="idle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg><svg class="done" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>`;
document.querySelectorAll('script[type="text/plain"][data-lang]').forEach(s => {
  const text = s.textContent.replace(/^\n+|\s+$/g, '');
  const lines = text.split('\n'); const pad = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
  const clean = lines.map(l => l.slice(pad)).join('\n');
  const fig = document.createElement('figure'); fig.className = 'code';
  fig.innerHTML = `<div class="code-bar"><span>${esc(s.dataset.title || s.dataset.lang.toUpperCase())}</span><button class="btn quiet sm copy" type="button">${copyIcons}<span class="lbl-c">Copy</span></button></div><pre tabindex="0"><code>${hl(clean)}</code></pre>`;
  fig.querySelector('.copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(clean); b.classList.add('ok'); b.querySelector('.lbl-c').textContent = 'Copied'; C.say('Copied to clipboard'); }
    catch (err) { const r = document.createRange(); r.selectNodeContents(fig.querySelector('code')); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); C.say('Selected. Press Ctrl or Cmd + C to copy'); }
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('ok'); b.querySelector('.lbl-c').textContent = 'Copy'; }, 1800);
  });
  s.replaceWith(fig);
});

/* ---------- replay buttons: <button data-replay="#id"> ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-replay]'); if (!b) return;
  const el = document.querySelector(b.dataset.replay); if (el) C.replay(el, b.dataset.cls || 'play');
});

/* ---------- per-medium variants: <div class="variants"><div data-variant="Web">…</div>… ---------- */
document.querySelectorAll('.variants').forEach((v, vi) => {
  const panels = [...v.children].filter(c => c.dataset.variant);
  const list = document.createElement('div'); list.className = 'v-tabs'; list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', v.dataset.label || 'Medium');
  panels.forEach((p, i) => {
    const id = `v${vi}-${i}`; p.id = id + '-p'; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', id); p.tabIndex = 0; p.hidden = i > 0;
    const b = document.createElement('button'); b.type = 'button'; b.id = id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', p.id);
    b.setAttribute('aria-selected', i === 0); b.tabIndex = i === 0 ? 0 : -1; b.textContent = p.dataset.variant; list.append(b);
  });
  const select = i => {
    const tabs = [...list.children];
    const go = () => { tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; panels[j].hidden = j !== i; }); v.dispatchEvent(new CustomEvent('variant', { detail: panels[i].dataset.variant })); };
    document.startViewTransition && !C.reduced() ? document.startViewTransition(go) : go();
  };
  list.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) select([...list.children].indexOf(t)); });
  list.addEventListener('keydown', e => {
    const tabs = [...list.children], i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
    if (n < 0) return; e.preventDefault(); tabs[n].focus(); select(n);
  });
  v.prepend(list);
});

/* ---------- small-screen table labels ---------- */
for (const c of document.querySelectorAll('.stack td')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; }

/* ---------- cross-document view transitions: direction follows navigation (§7.5, §7.8) ---------- */
const order = href => PAGES.findIndex(p => href && new URL(href, location.href).pathname.endsWith('/' + p.href));
addEventListener('pageswap', e => {
  if (!e.viewTransition || !e.activation?.entry) return;
  const to = order(e.activation.entry.url);
  const dir = to >= 0 && to < idx ? 'backwards' : 'forwards';
  e.viewTransition.types.add(dir);
  try { sessionStorage.setItem('vt-dir', dir); } catch {}
});
addEventListener('pagereveal', e => {
  if (!e.viewTransition) return;
  let dir = null; try { dir = sessionStorage.getItem('vt-dir'); sessionStorage.removeItem('vt-dir'); } catch {}
  e.viewTransition.types.add(dir || 'forwards');
});
}
