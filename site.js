/* Conjectur shared script: chrome, motion setting, code blocks, helpers. */
{
const PAGES = [
  { id: 'index', href: 'index.html', title: 'Home', group: 'Start' },
  { id: 'layout', href: 'layout.html', title: 'Layout and spacing', group: 'Foundations', ref: '§2' },
  { id: 'type', href: 'type.html', title: 'Typography', group: 'Foundations', ref: '§3' },
  { id: 'color', href: 'color.html', title: 'Color', group: 'Foundations', ref: '§4' },
  { id: 'surfaces', href: 'surfaces.html', title: 'Shape and depth', group: 'Foundations', ref: '§5' },
  { id: 'timing', href: 'timing.html', title: 'Timing, easing and springs', group: 'Motion', ref: '§6.1–6.4' },
  { id: 'choreography', href: 'choreography.html', title: 'Choreography', group: 'Motion', ref: '§6.5' },
  { id: 'micro', href: 'micro.html', title: 'Micro-interactions', group: 'Motion', ref: '§6.6' },
  { id: 'overlays', href: 'overlays.html', title: 'Overlays, enter and exit', group: 'Motion', ref: '§6.7, §7.4' },
  { id: 'transitions', href: 'transitions.html', title: 'View and layout transitions', group: 'Motion', ref: '§6.8, §6.10' },
  { id: 'scroll', href: 'scroll.html', title: 'Scroll-driven motion', group: 'Motion', ref: '§6.9' },
  { id: 'motion-system', href: 'motion-system.html', title: 'Tools, performance, reduced motion', group: 'Motion', ref: '§6.11–6.14' },
  { id: 'text-fields', href: 'text-fields.html', title: 'Text fields and forms', group: 'Interaction', ref: '§7.3' },
  { id: 'patterns', href: 'patterns.html', title: 'States, feedback and copy', group: 'Interaction', ref: '§7' },
  { id: 'accessibility', href: 'accessibility.html', title: 'Accessibility floor', group: 'Interaction', ref: '§8' },
  { id: 'ai', href: 'ai.html', title: 'AI and agent features', group: 'Interaction', ref: '§10' },
  { id: 'inputs', href: 'inputs.html', title: 'Keyboard, pointer, touch, gamepad', group: 'Beyond the browser' },
  { id: 'games', href: 'games.html', title: 'Games and TV screens', group: 'Beyond the browser' },
  { id: 'print', href: 'print.html', title: 'Print, packaging and signage', group: 'Beyond the browser' },
  { id: 'film', href: 'film.html', title: 'Film, titles and subtitles', group: 'Beyond the browser' },
  { id: 'platform', href: 'platform.html', title: 'Platform status, live', group: 'Reference', ref: '§9' },
  { id: 'anti-patterns', href: 'anti-patterns.html', title: 'Anti-patterns', group: 'Reference', ref: '§11' },
  { id: 'choices', href: 'choices.html', title: 'Choices: when to use which', group: 'Reference' },
  { id: 'checklist', href: 'checklist.html', title: 'Review checklist', group: 'Reference', ref: '§12' }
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
  reduced: () => root.dataset.motion === 'reduced',
  t: () => (root.dataset.speed === 'slow' ? 4 : 1),
  esc,
  /* Web Animations wrapper: durations follow the slow-motion setting; under reduced motion
     spatial animations become a short crossfade (skill §6.13) */
  animate(el, keyframes, opts = {}) {
    const o = { fill: 'both', easing: 'cubic-bezier(.23,1,.32,1)', ...opts };
    if (C.reduced() && opts.spatial !== false) {
      const op = keyframes.map ? keyframes.map(k => ({ opacity: k.opacity ?? 1 })) : { opacity: keyframes.opacity || [0, 1] };
      return el.animate(op, { ...o, duration: 130 * C.t(), delay: 0, easing: 'ease' });
    }
    return el.animate(keyframes, { ...o, duration: (o.duration || 220) * C.t(), delay: (o.delay || 0) * C.t() });
  },
  /* Spring from perceived duration + bounce (skill §6.4): stiffness=(2π/d)², damping=(1−bounce)·4π/d, mass 1 */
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
  replay(el, cls = 'play') { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
};

/* ---------- header ---------- */
const markSvg = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><path class="mark-path" d="M5 25 C 11 25, 12 6, 17 6 S 22 10, 27 9" fill="none" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="9" r="2.6" fill="currentColor"/></svg>`;
const groups = [...new Set(PAGES.map(p => p.group))];
const header = document.getElementById('site');
if (header) {
  header.className = 'site';
  header.innerHTML = `
  <a class="brand" href="index.html" aria-label="Conjectur home">${markSvg}<span>Conjectur</span></a>
  <button class="btn quiet" id="motion-btn" popovertarget="motion-pop" style="anchor-name:--motion-btn" aria-haspopup="dialog">Motion<span class="vh"> settings</span></button>
  <button class="btn" id="pages-btn" popovertarget="pages-pop" style="anchor-name:--pages-btn" aria-haspopup="true">Pages</button>
  <nav popover id="pages-pop" class="menu-pop" style="position-anchor:--pages-btn" aria-label="All pages">
    <div class="menu-groups">${groups.map(g => `<div><h3>${esc(g)}</h3><ul>${PAGES.filter(p => p.group === g).map(p => `<li><a href="${p.href}"${p.id === pageId ? ' aria-current="page"' : ''}>${esc(p.title)}</a></li>`).join('')}</ul></div>`).join('')}</div>
  </nav>
  <div popover id="motion-pop" class="menu-pop motion-pop" style="position-anchor:--motion-btn" role="dialog" aria-labelledby="motion-h">
    <h3 id="motion-h" style="margin-bottom:6px">Motion on this site</h3>
    <p>The skill says a motion-heavy product should offer its own setting that overrides the system one (§6.13). This is that setting.</p>
    <div class="field"><span>Motion</span>
      <div class="seg" role="radiogroup" aria-label="Motion">
        <label><input type="radio" name="motion" value=""><span>System</span></label>
        <label><input type="radio" name="motion" value="full"><span>Full</span></label>
        <label><input type="radio" name="motion" value="reduced"><span>Reduced</span></label>
      </div></div>
    <div class="field"><label class="check"><input type="checkbox" id="slowmo"> Slow motion (4× longer)</label>
      <span class="out" style="font-weight:400">The skill asks you to watch every animation once at full speed and once slowed down.</span></div>
  </div>`;
  const saved = store.get('motion') || '';
  header.querySelectorAll('input[name=motion]').forEach(r => {
    r.checked = r.value === saved;
    r.addEventListener('change', () => { store.set('motion', r.value || null); applyMotion(); C.say(r.value === 'reduced' ? 'Reduced motion on' : r.value === 'full' ? 'Full motion on' : 'Following your system setting'); document.dispatchEvent(new Event('motionchange')); });
  });
  const slow = header.querySelector('#slowmo');
  slow.checked = store.get('speed') === 'slow';
  slow.addEventListener('change', () => { store.set('speed', slow.checked ? 'slow' : null); applyMotion(); C.say(slow.checked ? 'Slow motion on' : 'Normal speed'); document.dispatchEvent(new Event('motionchange')); });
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

/* ---------- cross-document view transitions: direction follows navigation (§6.5, §6.8) ---------- */
const order = href => PAGES.findIndex(p => href && new URL(href, location.href).pathname.endsWith('/' + p.href));
addEventListener('pageswap', e => {
  if (!e.viewTransition || !e.activation?.entry) return;
  const to = order(e.activation.entry.url);
  const dir = to >= 0 && to < idx ? 'backwards' : 'forwards';
  e.viewTransition.types.add(dir); store.set('vt-dir', dir);
});
addEventListener('pagereveal', e => {
  if (!e.viewTransition) return;
  e.viewTransition.types.add(store.get('vt-dir') || 'forwards');
});
}
