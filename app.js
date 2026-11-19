/* ==========================================================================
   app.js: behavior only. All text and data live in content.js.
   1 Helpers · 2 Render · 3 Router · 4 Sheet and toast · 5 Appearance
   6 Event handlers · 7 Scroll effects · 8 Start
   ========================================================================== */

/* 1. Helpers ------------------------------------------------------------ */
const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const dock = $('dock');
const detail = $('s-detail');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TABS = ['home', 'projects', 'profile'];
const { person, links, featured, skills, projects: P } = CONTENT;

const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
const ease = () => getComputedStyle(root).getPropertyValue('--sp').trim() || 'ease-out';
const get = (obj, path) => path.split('.').reduce((a, k) => a && a[k], obj);
// '#' links show a placeholder notice; real URLs open in a new tab.
const linkAttrs = (h) => (!h || h === '#' ? ' href="#" data-ph' : ` href="${h}" target="_blank" rel="noreferrer"`);

/* Continuous-corner (superellipse) mask for app icons */
(() => {
  const n = 5;
  const pts = [];
  for (let k = 0; k < 72; k++) {
    const t = (k / 72) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
    pts.push(
      (50 + 50 * Math.sign(c) * Math.abs(c) ** (2 / n)).toFixed(2) + ' ' +
      (50 + 50 * Math.sign(s) * Math.abs(s) ** (2 / n)).toFixed(2)
    );
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M${pts.join('L')}Z'/></svg>`;
  root.style.setProperty('--sq', `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
})();

/* 2. Render -------------------------------------------------------------- */
const icon = (p, x = '') => `<i class="pi" style="--c1:${p.c[0]};--c2:${p.c[1]}${x}">${ic(p.ic)}</i>`;
const prow = (k, p) =>
  `<button class="row pr" data-open="${k}">${icon(p)}<span class="t"><b>${p.t}</b><span>${p.s}</span></span><span class="get">Open</span></button>`;
const tile = (i, l, attrs) => `<a class="tile"${attrs}>${ic(i)}<span>${l}</span></a>`;
const ACTS = [
  tile('mail', 'Email', ` href="mailto:${person.email}"`),
  tile('gh', 'GitHub', linkAttrs(links.github)),
  tile('in', 'LinkedIn', linkAttrs(links.linkedin)),
  tile('doc', 'Resume', linkAttrs(links.resume)),
].join('');

const widget = (w) => {
  const tag = w.open ? 'button' : 'div';
  return `<${tag} class="wg"${w.open ? ` data-open="${w.open}"` : ''}><span class="wl" style="color:${w.color}">${ic(w.icon)}${w.label}</span><span><b${w.big ? ' class="big"' : ''}>${w.title}</b><small>${w.sub}</small></span></${tag}>`;
};
const skillRow = (s) =>
  `<div class="row ri"><i class="sq" style="background:${s.color}">${ic(s.icon)}</i>${s.label}<span class="v">${s.value}</span></div>`;

function renderStatic() {
  document.title = 'Mitansh’s Portfolio';
  document.querySelectorAll('[data-c]').forEach((el) => { el.textContent = get(CONTENT, el.dataset.c); });
  document.querySelector('.chip').append(person.status);
  document.querySelector('.feat').dataset.open = featured.project;
  document.querySelectorAll('a[data-vcf]').forEach((a) => { a.href = person.vcf; });
  document.querySelectorAll('.acts').forEach((e) => { e.innerHTML = ACTS; });
  $('skills').innerHTML = skills.map(skillRow).join('');
  $('plist').innerHTML = Object.entries(P).map(([k, p]) => prow(k, p)).join('');
}

function renderDetail(id) {
  const p = P[id];
  detail.innerHTML = `<div class="navbar"><button class="gbtn round glass ix" data-back id="bkb">${ic('back').replace('class="i"', 'class="i b"')}</button><span class="nt">${p.t}</span><button class="gbtn round glass ix" data-share aria-label="Share">${ic('share')}</button></div>
<div class="scroll"><div class="col"><div class="dh">${icon(p)}<div><h1 tabindex="-1" id="dt">${p.t}</h1><p>${p.s}</p></div></div>
<div class="btns"><a class="cta"${linkAttrs(p.live)}>View live</a><a class="cta g"${linkAttrs(p.repo)}>Source</a></div>
<div class="strip">${p.i.map(([a, b, c]) => `<div class="cx"><small>${a}</small><b>${b}</b><small>${c}</small></div>`).join('')}</div>
<h2 class="sh">Preview</h2><div class="shots">${[1, 2, 3].map(() => `<div class="shot">Screenshot</div>`).join('')}</div>
<h2 class="sh">What I built</h2><p class="clamp sel" id="wb">${p.w}</p><button class="more" id="more">more</button>
<h2 class="sh">What’s New<button data-vh>Version History</button></h2><div class="vh"><div class="l"><b>Version ${p.v[0][0]}</b><span>${p.v[0][1]}</span></div><p class="sel">${p.v[0][3]}</p></div>
<h2 class="sh">Results</h2><div class="res">${p.r.map(([a, b]) => `<div class="rc"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<h2 class="sh">Information</h2><div class="group"><div class="row">Stack<span class="v">${p.stack}</span></div><div class="row">Live<a class="v"${linkAttrs(p.live)} style="color:var(--blue)">Open site</a></div><div class="row">Source<a class="v"${linkAttrs(p.repo)} style="color:var(--blue)">Repository</a></div></div>
<h2 class="sh">More by ${person.name}<button data-nav="projects">See All</button></h2><div class="group">${Object.entries(P).filter(([k]) => k !== id).map(([k, q]) => prow(k, q)).join('')}</div>
</div></div>`;
}

/* 3. Router: tabs swap, project pages push ------------------------------ */
let activeTab = null, detailOpen = false, prevTab = 'projects', deep = false, origin = null, curId = null;

function showTab(t) {
  activeTab = t;
  TABS.forEach((n) => $('s-' + n).classList.toggle('active', n === t));
  document.querySelectorAll('[data-go]').forEach((b) => {
    b.dataset.go === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  });
  dock.classList.remove('min');
}

// Morph an element from a source rectangle (card to page, button to sheet)
function flip(el, a, r) {
  const b = el.getBoundingClientRect(), o = '0 0';
  el.animate(
    [
      { transformOrigin: o, transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, opacity: 0.3, borderRadius: r },
      { transformOrigin: o, transform: 'none', opacity: 1 },
    ],
    { duration: 520, easing: ease() }
  );
}

function openDetail(id) {
  if (!detailOpen) {
    prevTab = activeTab || 'projects';
    if (!activeTab) showTab('projects');
  }
  const cur = $('s-' + activeTab);
  curId = id;
  renderDetail(id);
  $('bkb').setAttribute('aria-label', 'Back to ' + (prevTab === 'home' ? 'Home' : 'Projects'));
  detail.classList.remove('hidenav', 'titled');
  if (origin && !reduce && !detailOpen) {
    const a = origin.getBoundingClientRect();
    detail.style.transition = 'none';
    detail.classList.add('open');
    flip(detail, a, '30px');
    requestAnimationFrame(() => (detail.style.transition = ''));
  } else {
    detail.classList.add('open');
    if (!reduce) cur.classList.add('under');
  }
  cur.inert = true;
  detailOpen = true;
  origin = null;
}

function closeDetail() {
  detail.classList.remove('open');
  $('s-' + activeTab).classList.remove('under');
  $('s-' + activeTab).inert = false;
  detailOpen = false;
}

function route() {
  const h = (location.hash || '#home').slice(1);
  if (P[h]) {
    if (!activeTab) deep = true;
    openDetail(h);
  } else {
    deep = false;
    if (detailOpen) closeDetail();
    showTab(TABS.includes(h) ? h : 'home');
  }
}

function go(n) {
  if (!detailOpen && n === activeTab) {
    $('s-' + n).querySelector('.scroll').scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  } else {
    location.hash = '#' + n;
  }
}

/* 4. Sheet and toast ----------------------------------------------------- */
const sheet = $('sheet');
const scrim = $('scrim');
const inertSet = [$('stage'), dock, document.querySelector('.side')];
let from = null;

function openSheet(btn, title, html) {
  from = btn;
  $('sh-t').textContent = title;
  $('sh-b').innerHTML = html;
  sheet.scrollTop = 0;
  scrim.hidden = sheet.hidden = false;
  inertSet.forEach((e) => (e.inert = true));
  if (!reduce) {
    flip(sheet, btn.getBoundingClientRect(), '36px');
    scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  }
  $('close').focus();
}

function closeSheet() {
  const done = () => {
    scrim.hidden = sheet.hidden = true;
    inertSet.forEach((e) => (e.inert = false));
    from && from.focus();
  };
  reduce
    ? done()
    : (sheet.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(24px) scale(.97)' }], { duration: 220, easing: 'ease-in' }).onfinish = done);
}

let toastTimer;
function toast(m) {
  const t = $('toast');
  t.textContent = m;
  t.hidden = false;
  t.style.opacity = 1;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.style.opacity = 0;
    setTimeout(() => (t.hidden = true), 260);
  }, 1600);
}

const VH = (id) =>
  `<div class="group">${P[id].v.map(([n, , d, t]) => `<div class="row s vh"><div class="l"><b>Version ${n}</b><span>${d}</span></div><p class="sel">${t}</p></div>`).join('')}</div>`;

/* 5. Appearance ---------------------------------------------------------- */
const isDark = () => root.dataset.theme === 'dark' || (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);

function setMode(m) {
  root.dataset.theme = m;
  const d = isDark();
  $('pv-l').setAttribute('aria-checked', !d);
  $('pv-d').setAttribute('aria-checked', d);
}

/* 6. Event handlers ------------------------------------------------------ */
// Touch-point illumination origin for interactive glass
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.ix');
  if (!b) return;
  const r = b.getBoundingClientRect();
  b.style.setProperty('--mx', e.clientX - r.left + 'px');
  b.style.setProperty('--my', e.clientY - r.top + 'px');
}, { passive: true });

document.addEventListener('click', (e) => {
  const q = (s) => e.target.closest(s);
  if (q('[data-ph]')) { e.preventDefault(); toast('Placeholder link'); return; }
  // Add to Contacts is a real .vcf link on your own site; inside the claude.ai preview frame downloads are blocked
  if (q('[data-vcf]')) { if (self !== top) { e.preventDefault(); toast('Works on your own site'); } return; }
  if (q('[data-share]')) {
    const d = { title: P[curId].t + ' – ' + person.name, url: location.href };
    (navigator.share ? navigator.share(d) : Promise.reject()).catch((err) => {
      if (err && err.name === 'AbortError') return;
      navigator.clipboard?.writeText(location.href).then(() => toast('Link copied'), () => toast('Sharing isn’t available here'));
    });
    return;
  }
  if (q('[data-vh]')) return openSheet(q('[data-vh]'), 'Version History', VH(curId));
  if (q('[data-nav]')) return go(q('[data-nav]').dataset.nav);
  let b;
  if ((b = q('[data-go]'))) return go(b.dataset.go);
  if ((b = q('[data-open]'))) { origin = b.classList.contains('feat') ? b : null; location.hash = '#' + b.dataset.open; return; }
  if (q('[data-back]')) { deep ? (location.hash = '#' + prevTab) : history.back(); return; }
  if (q('#close') || e.target === scrim) return closeSheet();
  if (q('#copy')) {
    navigator.clipboard?.writeText(person.email).then(() => toast('Copied'), () => toast('Copy isn’t available here'));
    return;
  }
  if (q('#more')) {
    const w = $('wb');
    w.classList.toggle('x');
    $('more').textContent = w.classList.contains('x') ? 'less' : 'more';
    return;
  }
  if ((b = q('[data-mode]'))) return setMode(b.dataset.mode);
});

$('glass').addEventListener('input', (e) => {
  root.style.setProperty('--ga', (0.25 + e.target.value * 0.0067).toFixed(2));
  e.target.style.setProperty('--p', e.target.value + '%');
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });

/* 7. Scroll effects: large title collapse, dock minimize, detail nav slide-away */
const lastScroll = new WeakMap();
document.addEventListener('scroll', (e) => {
  const s = e.target;
  if (!s.classList || !s.classList.contains('scroll')) return;
  const sc = s.parentElement, y = s.scrollTop, d = y - (lastScroll.get(s) || 0), isDetail = sc.id === 's-detail';
  sc.classList.toggle('titled', y > (isDetail ? 120 : 44));
  if (Math.abs(d) > 6) {
    const down = d > 0 && y > 80;
    dock.classList.toggle('min', down);
    if (isDetail) sc.classList.toggle('hidenav', down && y > 160);
    lastScroll.set(s, y);
  }
}, true);

// Swipe from the left edge to go back
let swipe = null;
addEventListener('touchstart', (e) => {
  const t = e.touches[0];
  swipe = t.clientX < 24 && detailOpen ? [t.clientX, t.clientY] : null;
}, { passive: true });
addEventListener('touchend', (e) => {
  if (!swipe) return;
  const t = e.changedTouches[0];
  if (t.clientX - swipe[0] > 70 && Math.abs(t.clientY - swipe[1]) < 60) history.back();
  swipe = null;
}, { passive: true });

/* 8. Start --------------------------------------------------------------- */
renderStatic();
setMode('dark');
root.style.setProperty('--ga', '0.32');
$('glass').style.setProperty('--p', '10%');
addEventListener('hashchange', route);
route();
