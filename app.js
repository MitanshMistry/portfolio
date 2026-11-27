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
let featuredIndex = 0, featuredCards = [], featuredTransitioning = false, featuredWrapResetPosition = null;
const featuredTrackElement = document.querySelector('[data-featured-track]');
const featuredRotationElement = document.querySelector('[data-featured-rotation]');
const FEATURED_AUTOPLAY_INTERVAL = 5000;
const featuredMotionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let featuredAutoplayTimer = null;
let featuredAutoplayPaused = featuredMotionPreference.matches;
let featuredCarouselHovered = false, featuredCarouselFocused = false;

const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
const ease = () => getComputedStyle(root).getPropertyValue('--sp').trim() || 'ease-out';
const get = (obj, path) => path.split('.').reduce((a, k) => a && a[k], obj);
// '#' links show a placeholder notice; real URLs open in a new tab.
const linkAttrs = (h) => (!h || h === '#' ? ' href="#" data-ph' : ` href="${h}" target="_blank" rel="noreferrer"`);
const downloadAttrs = (h) => (!h || h === '#' ? ' href="#" data-ph' : ` href="${h}" download="Mitansh_Mistry_Resume.pdf"`);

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
const icon = (p, x = '') => `<i class="pi${p.img ? ' im' : ''}" style="--c1:${p.c[0]};--c2:${p.c[1]}${x}">${p.img ? `<img src="${p.img}" alt="" width="256" height="256">` : ic(p.ic)}</i>`;
const prow = (k, p) =>
  `<button class="row pr" data-open="${k}">${icon(p)}<span class="t"><b>${p.t}</b><span>${p.s}</span></span><span class="get">Open</span></button>`;
const tile = (i, l, attrs) => `<a class="tile"${attrs}>${ic(i)}<span>${l}</span></a>`;
const ACTS = [
  `<button class="tile" type="button" data-copy-email aria-label="Copy email address">${ic('mail')}<span>Email</span></button>`,
  tile('gh', 'GitHub', linkAttrs(links.github)),
  tile('in', 'LinkedIn', linkAttrs(links.linkedin)),
  tile('doc', 'Resume', downloadAttrs(links.resume)),
].join('');

const widget = (w) => {
  const tag = w.open ? 'button' : 'div';
  return `<${tag} class="wg"${w.open ? ` data-open="${w.open}"` : ''}><span class="wl" style="color:${w.color}">${ic(w.icon)}${w.label}</span><span><b${w.big ? ' class="big"' : ''}>${w.title}</b><small>${w.sub}</small></span></${tag}>`;
};
const skillRow = (s) =>
  `<div class="row ri"><i class="sq" style="background:${s.color}">${ic(s.icon)}</i>${s.label}<span class="v">${s.value}</span></div>`;

// iPhone frame for the featured card: bezel, status bar, Dynamic Island, then the phone screenshot
const PHONE = (src) =>
  `<span class="ph" aria-hidden="true"><span class="pf"><span class="sc"><span class="st"><time>9:41</time><i></i><svg viewBox="0 0 100 24"><rect x="0" y="14" width="5" height="7" rx="1.2"/><rect x="8" y="10" width="5" height="11" rx="1.2"/><rect x="16" y="6" width="5" height="15" rx="1.2"/><rect x="24" y="1.5" width="5" height="19.5" rx="1.2"/><path d="M45.5 5.2c4.2 0 8 1.7 10.9 4.5l-2.3 2.4a12.4 12.4 0 0 0-17.2 0l-2.3-2.4a15.7 15.7 0 0 1 10.9-4.5zm0 6.5c2.5 0 4.8 1 6.6 2.7l-2.4 2.4a6.4 6.4 0 0 0-8.4 0l-2.4-2.4a9.4 9.4 0 0 1 6.6-2.7zm0 6.3c1 0 1.9.4 2.600 1.100l-2.600 2.700-2.600-2.700c.7-.7 1.600-1.100 2.600-1.100z"/><rect x="66.5" y="3" width="26" height="15" rx="4.5" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="68.5" y="5" width="22" height="11" rx="3"/><rect x="94.5" y="8" width="2" height="5" rx="1" opacity=".45"/></svg></span><img src="${src}" alt="" width="362" height="780" decoding="async"></span></span></span>`;

function renderProjectCard(element, card) {
  const project = P[card.project];
  if (!project) throw new Error(`Unknown featured project: ${card.project}`);

  element.dataset.open = card.project;
  element.style.backgroundImage = card.bg ? `url("${card.bg}")` : '';
  element.querySelector('small').textContent = card.label;
  element.querySelector('b').textContent = project.t;
  element.querySelector('[data-project-description]').textContent = project.s;

  const phone = element.querySelector('.ph');
  if (phone) phone.remove();
  if (card.phone) element.insertAdjacentHTML('beforeend', PHONE(card.phone));
}

function createFeaturedCard(card, clone = false) {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = 'feat';
  element.innerHTML = '<small></small><b></b><span data-project-description></span>';
  renderProjectCard(element, card);
  if (clone) {
    element.removeAttribute('data-open');
    element.setAttribute('aria-hidden', 'true');
    element.tabIndex = -1;
    element.inert = true;
  }
  return element;
}

function renderFeaturedCards() {
  featuredCards = featured.map((card) => createFeaturedCard(card));
  const firstClone = createFeaturedCard(featured[0], true);
  const lastClone = createFeaturedCard(featured[featured.length - 1], true);
  featuredTrackElement.replaceChildren(lastClone, ...featuredCards, firstClone);
  featuredTrackElement.classList.add('no-transition');
  featuredTrackElement.style.transform = 'translateX(-100%)';
  featuredTrackElement.offsetWidth;
  featuredTrackElement.classList.remove('no-transition');
}

function renderFeaturedIndicators() {
  const indicators = document.querySelector('[data-featured-indicators]');
  indicators.replaceChildren(...featured.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'featured-dot';
    button.dataset.featuredIndex = index;
    button.setAttribute('aria-label', `Show ${P[card.project].t}`);
    return button;
  }));
}

function updateFeaturedProjectState(source = 'manual') {
  const project = P[featured[featuredIndex].project];
  featuredCards.forEach((card, index) => {
    const active = index === featuredIndex;
    card.inert = !active;
    card.tabIndex = active ? 0 : -1;
    if (active) card.removeAttribute('aria-hidden');
    else card.setAttribute('aria-hidden', 'true');
    card.setAttribute('aria-label', `Featured project ${index + 1} of ${featured.length}: ${P[featured[index].project].t}. ${P[featured[index].project].s}`);
  });
  document.querySelectorAll('[data-featured-index]').forEach((button, i) => {
    if (i === featuredIndex) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  const status = document.querySelector('[data-featured-status]');
  status.setAttribute('aria-live', source === 'automatic' ? 'off' : 'polite');
  status.textContent =
    `Featured project ${featuredIndex + 1} of ${featured.length}: ${project.t}`;
}

function updateFeaturedRotationControl() {
  featuredRotationElement.setAttribute(
    'aria-label',
    featuredAutoplayPaused ? 'Start automatic rotation' : 'Pause automatic rotation'
  );
  featuredRotationElement.innerHTML = ic(featuredAutoplayPaused ? 'play' : 'pause');
}

function canRunFeaturedAutoplay() {
  return !featuredAutoplayPaused && !featuredCarouselHovered && !featuredCarouselFocused &&
    !document.hidden && activeTab === 'home' && !detailOpen && sheet.hidden;
}

function scheduleFeaturedAutoplay() {
  clearTimeout(featuredAutoplayTimer);
  featuredAutoplayTimer = null;
  if (!canRunFeaturedAutoplay()) return;
  featuredAutoplayTimer = setTimeout(() => {
    featuredAutoplayTimer = null;
    if (!canRunFeaturedAutoplay()) return;
    selectFeaturedProject(featuredIndex + 1, 1, false, 'automatic');
  }, FEATURED_AUTOPLAY_INTERVAL);
}

function selectFeaturedProject(index, direction = 0, focusCard = false, source = 'manual') {
  if (featuredTransitioning || featured.length < 2) return false;
  if (source === 'automatic' && !canRunFeaturedAutoplay()) return false;
  if (source !== 'automatic') {
    clearTimeout(featuredAutoplayTimer);
    featuredAutoplayTimer = null;
  }
  const nextIndex = (index + featured.length) % featured.length;
  if (nextIndex === featuredIndex) {
    if (source !== 'automatic') scheduleFeaturedAutoplay();
    return false;
  }

  const previousIndex = featuredIndex;
  const forwardDistance = (nextIndex - previousIndex + featured.length) % featured.length;
  const movement = direction || (forwardDistance <= featured.length / 2 ? 1 : -1);
  const wrapsForward = movement > 0 && previousIndex === featured.length - 1 && nextIndex === 0;
  const wrapsBackward = movement < 0 && previousIndex === 0 && nextIndex === featured.length - 1;
  featuredIndex = nextIndex;
  updateFeaturedProjectState(source);
  if (focusCard) featuredCards[featuredIndex].focus({ preventScroll: true });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    featuredTrackElement.classList.add('no-transition');
    featuredTrackElement.style.transform = `translateX(-${(featuredIndex + 1) * 100}%)`;
    featuredTrackElement.offsetWidth;
    featuredTrackElement.classList.remove('no-transition');
    scheduleFeaturedAutoplay();
    return true;
  }

  featuredWrapResetPosition = wrapsForward ? 1 : wrapsBackward ? featured.length : null;
  const trackIndex = wrapsForward ? featured.length + 1 : wrapsBackward ? 0 : featuredIndex + 1;
  featuredTransitioning = true;
  document.querySelector('.featured-carousel').setAttribute('aria-busy', 'true');
  featuredTrackElement.style.transform = `translateX(-${trackIndex * 100}%)`;
  return true;
}

function renderStatic() {
  document.title = 'Mitansh’s Portfolio';
  document.querySelectorAll('[data-c]').forEach((el) => { el.textContent = get(CONTENT, el.dataset.c); });
  document.querySelector('.chip').append(person.status);
  renderFeaturedCards();
  renderFeaturedIndicators();
  updateFeaturedProjectState();
  updateFeaturedRotationControl();
  document.querySelectorAll('a[data-vcf]').forEach((a) => { a.href = person.vcf; });
  document.querySelectorAll('.acts').forEach((e) => { e.innerHTML = ACTS; });
  $('skills').innerHTML = skills.map(skillRow).join('');
  $('plist').innerHTML = Object.entries(P).map(([k, p]) => prow(k, p)).join('');
}

function renderDetail(id) {
  const p = P[id];
  detail.innerHTML = `<div class="navbar"><button class="gbtn round glass ix" data-back id="bkb">${ic('back').replace('class="i"', 'class="i b"')}</button><span class="nt">${p.t}</span><button class="gbtn round glass ix" data-share aria-label="Share">${ic('share')}</button></div>
<div class="scroll"><div class="col"><div class="dh">${icon(p)}<div><h1 tabindex="-1" id="dt">${p.t}</h1><p>${p.s}</p></div></div>
<div class="btns">${p.live && p.live !== '#' ? `<a class="cta"${linkAttrs(p.live)}>View live</a>` : ''}<a class="cta g"${linkAttrs(p.repo)}>Source</a></div>
<div class="strip">${p.i.map(([a, b, c]) => `<div class="cx"><small>${a}</small><b>${b}</b><small>${c}</small></div>`).join('')}</div>
<h2 class="sh">Preview</h2><div class="shots">${(p.shots || [1, 2, 3]).map((s) => (s.src ? `<img class="shot im" src="${s.src}" alt="${s.alt}">` : `<div class="shot">Screenshot</div>`)).join('')}</div>
<h2 class="sh">What I built</h2><p class="${p.wMore ? 'sel' : 'clamp sel'}" id="wb">${p.w}</p>${p.wMore ? `<p class="sel" id="wb-more" hidden>${p.wMore}</p>` : ''}<button class="more" id="more">more</button>
<h2 class="sh">What’s New<button data-vh>Version History</button></h2><div class="vh"><div class="l"><b>Version ${p.v[0][0]}</b><span>${p.v[0][1]}</span></div><p class="sel">${p.v[0][3]}</p></div>
<h2 class="sh">Results</h2><div class="res">${p.r.map(([a, b]) => `<div class="rc"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<h2 class="sh">Information</h2><div class="group"><div class="row">Technology stack<span class="v">${p.stack}</span></div>${p.live && p.live !== '#' ? `<div class="row">Live site<a class="v"${linkAttrs(p.live)} style="color:var(--blue)">${p.liveText || 'Open site'}</a></div>` : ''}<div class="row">Source repository<a class="v"${linkAttrs(p.repo)} style="color:var(--blue)">${p.repoText || 'Repository'}</a></div></div>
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
  scheduleFeaturedAutoplay();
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
  scheduleFeaturedAutoplay();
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
    scheduleFeaturedAutoplay();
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

async function copyEmail() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(person.email);
    } else {
      const input = document.createElement('textarea');
      input.value = person.email;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.append(input);
      input.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Copy failed');
      } finally {
        input.remove();
      }
    }
    toast('Copied to clipboard');
  } catch {
    toast('Couldn’t copy email');
  }
}

const VH = (id) =>
  `<div class="group">${P[id].v.map(([n, , d, t]) => `<div class="row s vh"><div class="l"><b>Version ${n}</b><span>${d}</span></div><p class="sel">${t}</p></div>`).join('')}</div>`;

/* 5. Appearance ---------------------------------------------------------- */
const isDark = () => root.dataset.theme === 'dark';
const appearanceModes = ['light', 'dark'];

function syncAppearance() {
  const mode = root.dataset.theme;
  const d = isDark();
  appearanceModes.forEach((m) => {
    const b = $(`pv-${m[0]}`);
    b.setAttribute('aria-checked', m === mode);
    b.tabIndex = m === mode ? 0 : -1;
  });
  $('theme-color').content = d ? '#000000' : '#f2f2f7';
}

function setMode(m) {
  root.dataset.theme = m;
  syncAppearance();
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

const featuredCarouselElement = document.querySelector('.featured-carousel');
let featuredPointerStart = null, suppressFeaturedClickUntil = 0;
featuredCarouselElement.addEventListener('pointerdown', (e) => {
  const card = e.target.closest('.feat');
  if (featuredTransitioning || e.pointerType !== 'touch' || !e.isPrimary || card !== featuredCards[featuredIndex]) return;
  featuredPointerStart = { id: e.pointerId, x: e.clientX, y: e.clientY };
});
document.addEventListener('pointerup', (e) => {
  if (!featuredPointerStart || e.pointerId !== featuredPointerStart.id) return;
  const dx = e.clientX - featuredPointerStart.x, dy = e.clientY - featuredPointerStart.y;
  featuredPointerStart = null;
  if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
  const direction = dx < 0 ? 1 : -1;
  if (selectFeaturedProject(featuredIndex + direction, direction)) {
    suppressFeaturedClickUntil = performance.now() + 500;
  }
}, { passive: true });
document.addEventListener('pointercancel', (e) => {
  if (featuredPointerStart && e.pointerId === featuredPointerStart.id) featuredPointerStart = null;
}, { passive: true });
featuredCarouselElement.addEventListener('click', (e) => {
  if (!e.target.closest('.feat') || performance.now() >= suppressFeaturedClickUntil) return;
  e.preventDefault();
  e.stopPropagation();
  suppressFeaturedClickUntil = 0;
}, true);
featuredTrackElement.addEventListener('transitionend', (e) => {
  if (e.target !== featuredTrackElement || e.propertyName !== 'transform') return;
  if (featuredWrapResetPosition !== null) {
    featuredTrackElement.classList.add('no-transition');
    featuredTrackElement.style.transform = `translateX(-${featuredWrapResetPosition * 100}%)`;
    featuredTrackElement.offsetWidth;
    featuredTrackElement.classList.remove('no-transition');
    featuredWrapResetPosition = null;
  }
  featuredTransitioning = false;
  featuredCarouselElement.removeAttribute('aria-busy');
  scheduleFeaturedAutoplay();
});
featuredCarouselElement.addEventListener('pointerenter', (e) => {
  if (e.pointerType !== 'mouse') return;
  featuredCarouselHovered = true;
  scheduleFeaturedAutoplay();
});
featuredCarouselElement.addEventListener('pointerleave', (e) => {
  if (e.pointerType !== 'mouse') return;
  featuredCarouselHovered = false;
  scheduleFeaturedAutoplay();
});
featuredCarouselElement.addEventListener('focusin', () => {
  featuredCarouselFocused = true;
  scheduleFeaturedAutoplay();
});
featuredCarouselElement.addEventListener('focusout', (e) => {
  featuredCarouselFocused = featuredCarouselElement.contains(e.relatedTarget);
  scheduleFeaturedAutoplay();
});
document.addEventListener('visibilitychange', scheduleFeaturedAutoplay);
featuredMotionPreference.addEventListener('change', (e) => {
  if (e.matches) {
    featuredAutoplayPaused = true;
    updateFeaturedRotationControl();
  }
  scheduleFeaturedAutoplay();
});

document.addEventListener('click', (e) => {
  const q = (s) => e.target.closest(s);
  if (q('[data-ph]')) { e.preventDefault(); toast('Placeholder link'); return; }
  if (q('[data-copy-email]')) { copyEmail(); return; }
  // Add to Contacts is a real .vcf link on your own site; inside the claude.ai preview frame downloads are blocked
  if (q('[data-vcf]')) { if (self !== top) { e.preventDefault(); toast('Works on your own site'); } return; }
  if (q('[data-share]')) {
    const d = { title: P[curId].t + ' – ' + person.name, url: location.href };
    const copyLink = () => {
      if (typeof navigator.clipboard?.writeText !== 'function') {
        toast('Sharing isn’t available here');
        return;
      }
      navigator.clipboard.writeText(location.href).then(
        () => toast('Link copied'),
        () => toast('Sharing isn’t available here')
      );
    };
    if (typeof navigator.share === 'function') {
      navigator.share(d).catch((err) => {
        if (err && err.name === 'AbortError') return;
        copyLink();
      });
    } else {
      copyLink();
    }
    return;
  }
  if (q('[data-vh]')) return openSheet(q('[data-vh]'), 'Version History', VH(curId));
  if (q('[data-nav]')) return go(q('[data-nav]').dataset.nav);
  if (featuredTransitioning && q('.featured-carousel .feat')) { e.preventDefault(); return; }
  let b;
  if ((b = q('[data-featured-prev]'))) { selectFeaturedProject(featuredIndex - 1, -1); return; }
  if ((b = q('[data-featured-next]'))) { selectFeaturedProject(featuredIndex + 1, 1); return; }
  if ((b = q('[data-featured-index]'))) { selectFeaturedProject(Number(b.dataset.featuredIndex)); return; }
  if ((b = q('[data-featured-rotation]'))) {
    featuredAutoplayPaused = !featuredAutoplayPaused;
    if (!featuredAutoplayPaused) featuredCarouselFocused = false;
    updateFeaturedRotationControl();
    scheduleFeaturedAutoplay();
    return;
  }
  if ((b = q('[data-go]'))) return go(b.dataset.go);
  if ((b = q('[data-open]'))) { origin = b.classList.contains('feat') ? b : null; location.hash = '#' + b.dataset.open; return; }
  if (q('[data-back]')) { deep ? (location.hash = '#' + prevTab) : history.back(); return; }
  if (q('#close') || e.target === scrim) return closeSheet();
  if (q('#copy')) {
    navigator.clipboard?.writeText(person.email).then(() => toast('Copied'), () => toast('Copy isn’t available here'));
    return;
  }
  if (q('#more')) {
    const continuation = $('wb-more');
    if (continuation) {
      continuation.hidden = !continuation.hidden;
      $('more').textContent = continuation.hidden ? 'more' : 'less';
      return;
    }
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
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !sheet.hidden) closeSheet();
  const carousel = e.target.closest?.('.featured-carousel');
  if (carousel && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    e.preventDefault();
    const direction = e.key === 'ArrowRight' ? 1 : -1;
    selectFeaturedProject(featuredIndex + direction, direction, Boolean(e.target.closest?.('.feat')));
    return;
  }
  const button = e.target.closest?.('[data-mode]');
  if (!button || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
  e.preventDefault();
  const current = appearanceModes.indexOf(button.dataset.mode);
  const direction = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
  const mode = appearanceModes[(current + direction + appearanceModes.length) % appearanceModes.length];
  setMode(mode);
  $(`pv-${mode[0]}`).focus();
});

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
