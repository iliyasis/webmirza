import { createWorld } from './scene/World.js';
import { createAmbient } from './audio.js';

/* ------------------------------------------------------------------ helpers */

const ICON_PATHS = {
  door: '<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><circle cx="14.5" cy="12" r="1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  telescope: '<path d="m4 14 14-9 3 5-14 9z"/><path d="m8 15 1 5"/><path d="m17 5 3-2"/><path d="M10.5 12.5 15 19"/><path d="M6.5 13.8 5 18.5"/>',
  radio: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="m8 8 8-5"/><circle cx="8" cy="14" r="2.5"/><path d="M14 12h4M14 16h4"/>',
  cat: '<path d="M5 9 4 4l4 3a8 8 0 0 1 8 0l4-3-1 5a7 7 0 1 1-14 0z"/><path d="M9 12h.01M15 12h.01M10 15c1.2 1 2.8 1 4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  monitor: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  notebook: '<path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M8 8h8M8 12h6"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M4 12h16"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  github: '<path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V20"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 8v.01M12 17v-3.5a2.5 2.5 0 0 1 5 0V17M12 11v6"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>',
  volume: '<path d="M4 10v4h3l4 3.5v-11L7 10z"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a8 8 0 0 1 0 11"/>',
};

function svgIcon(name, cls = '') {
  const body = ICON_PATHS[name] || ICON_PATHS.sparkles;
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function paragraphs(text) {
  return String(text || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function isHttp(url) {
  return /^https?:\/\//i.test(String(url || ''));
}

function externalAttrs(url) {
  return isHttp(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
}

function readJson(id) {
  const el = document.getElementById(id);
  if (!el) return null;
  try {
    return JSON.parse(el.textContent || 'null');
  } catch (e) {
    return null;
  }
}

const root = document.documentElement;
const payload = readJson('site-data');
const staticContent = document.getElementById('static-content');
const loader = document.getElementById('site-loader');
const shell = document.getElementById('site-shell');
const panel = document.getElementById('panel');
const panelInner = document.getElementById('panel-inner');
const toastStack = document.getElementById('toast-stack');
const sceneRoot = document.getElementById('scene-root');
const markerLayer = document.getElementById('hotspot-layer');
const veil = document.getElementById('scene-veil');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const themeToggle = document.getElementById('theme-toggle');
const soundToggle = document.getElementById('sound-toggle');
const header = document.getElementById('site-header');

if (!payload) {
  // Nothing sensible to boot.
  root.classList.add('mode-fallback');
} else {
  boot().catch((err) => {
    console.error('[wm] boot failed', err);
    enterFallback();
  });
}

/* ------------------------------------------------------------------ boot */

async function boot() {
  const L = payload.locale;
  const ui = payload.ui || {};
  const t = (key) => (ui[key] ?? key);
  const loc = (field, fallback = '') => {
    if (field == null) return fallback;
    if (typeof field === 'string') return field || fallback;
    const v = field[L];
    if (typeof v === 'string' && v.trim() !== '') return v;
    const en = field.en;
    return typeof en === 'string' && en !== '' ? en : fallback;
  };

  const params = new URLSearchParams(location.search);
  const liteRequested = params.get('lite') === '1';
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // WebGL probe
  let hasWebGL = false;
  try {
    const c = document.createElement('canvas');
    hasWebGL = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { hasWebGL = false; }

  // Static chrome that works in every mode (mobile menu, no-op links in fallback)
  bindMenu();

  if (liteRequested || !hasWebGL) {
    enterFallback();
    return;
  }

  loaderStart(t);

  // Wait for fonts so canvas textures and first 3D frame use the right faces.
  try {
    await Promise.race([document.fonts.ready, new Promise((res) => setTimeout(res, 1200))]);
  } catch (e) { /* noop */ }

  const tier = pickQuality(params);
  const ambient = createAmbient();

  /**
   * Screen-space rectangle the 3D scene should occupy. On wide screens the hero
   * copy takes one side; when a panel is open the scene glides into the space
   * beside it. On tall (portrait) screens the copy sits above the scene.
   */
  function sceneSafeRect() {
    const w = window.innerWidth || root.clientWidth;
    const h = window.innerHeight || root.clientHeight;
    const rtl = (root.dir || 'ltr') === 'rtl';
    const panelOpen = document.body.classList.contains('panel-open');
    const bottomPad = 64;

    if (panelOpen) {
      if (w > 900) {
        const inset = Math.max(12, Math.min(30, w * 0.022));
        const pw = Math.min(panel && panel.dataset.kind === 'projects' ? 1020 : 560, w - 28);
        const free = w - pw - inset - 28;
        if (free >= 400) {
          if (rtl) return { left: inset + pw + 18, right: w - 16, top: 76, bottom: h - bottomPad };
          return { left: 16, right: w - inset - pw - 18, top: 76, bottom: h - bottomPad };
        }
      }
      return { left: 8, right: w - 8, top: 68, bottom: h - 44 };
    }

    const inner = document.querySelector('.hero__inner');
    const rect = inner ? inner.getBoundingClientRect() : null;
    if (rect && rect.width > 10 && rect.height > 10) {
      const cx = (rect.left + rect.right) / 2;
      const topLayout = Math.abs(cx - w / 2) < Math.max(18, w * 0.03) && rect.width > w * 0.5;
      if (topLayout) {
        const top = Math.max(96, Math.min(rect.bottom + 8, h * 0.62));
        return { left: 8, right: w - 8, top, bottom: h - 54 };
      }
      const gap = 26;
      if (cx < w / 2) return { left: rect.right + gap, right: w - 14, top: 70, bottom: h - bottomPad };
      return { left: 14, right: rect.left - gap, top: 70, bottom: h - bottomPad };
    }
    return { left: 0, right: w, top: 0, bottom: h };
  }

  let world;
  try {
    world = createWorld({
      sceneRoot, markerLayer, veil, payload, tier, reducedMotion,
      getSafeRect: () => sceneSafeRect(),
      initialTime: root.dataset.time === 'night' ? 'night' : 'day',
      onHotspot: (id) => handleHotspot(id),
      onHover: (id) => { /* hover state handled inside the world */ },
      onSpaceChange: (space) => {
        ambient.setSpace(space);
        if (space === 'interior') {
          if (pendingOnEnter) {
            const fn = pendingOnEnter;
            pendingOnEnter = null;
            fn();
          }
        } else {
          pendingOnEnter = null;
        }
      },
      onFirstFrame: () => finishBoot(),
    });
  } catch (err) {
    console.error('[wm] WebGL init failed', err);
    enterFallback();
    return;
  }

  // ----- markers (labels + icons from UI strings) -----
  const markerDefs = [
    { id: 'door', label: t('hs_door'), icon: svgIcon('door') },
    { id: 'mailbox', label: t('hs_mailbox'), icon: svgIcon('mail') },
    { id: 'telescope', label: t('hs_telescope'), icon: svgIcon('telescope') },
    { id: 'radio', label: t('hs_radio'), icon: svgIcon('radio') },
    { id: 'cat', label: t('hs_cat'), icon: svgIcon('cat') },
    { id: 'character', label: t('hs_character'), icon: svgIcon('user') },
    { id: 'monitor', label: t('hs_monitor'), icon: svgIcon('monitor') },
    { id: 'robot', label: t('hs_robot'), icon: svgIcon('sparkles') },
    { id: 'board', label: t('hs_board'), icon: svgIcon('map') },
    { id: 'notebook', label: t('hs_notebook'), icon: svgIcon('notebook') },
    { id: 'window', label: t('hs_window'), icon: svgIcon('window') },
  ];
  world.setMarkers(markerDefs);

  /* ---------------------------------------------------------------- state */

  let panelKind = null;       // 'about' | 'projects' | 'skills' | 'journey' | 'contact' | 'more' | 'now' | null
  let panelProject = null;    // slug when a project detail is open inside the OS
  let osFolder = 'all';
  let lastFocus = null;
  let pendingOnEnter = null;
  let soundOn = false;
  let currentTime = root.dataset.time === 'night' ? 'night' : 'day';
  let catBubbleTimer = 0;
  let catLineIndex = -1;
  let booted = false;

  // Apply appearance tweaks that come from content
  world.setHoodieColor((payload.appearance && payload.appearance.hoodie_color) || '#e3a43b');
  if (payload.appearance && payload.appearance.show_cat === false) {
    world.setCatVisible(false);
  }
  writeThemeButton();

  // Deep link: start inside the workshop with the projects window open.
  const initialProject = payload.initialProject || '';
  if (initialProject) {
    world.enter('interior', { instant: true });
  }

  world.start();

  /* ---------------------------------------------------------------- loader */

  function loaderStart(tFn) {
    const textEl = loader ? loader.querySelector('[data-loader-text]') : null;
    const barEl = loader ? loader.querySelector('[data-loader-bar]') : null;
    if (!loader) return;
    let step = 0;
    let progress = 8;
    const lines = ['loading_1', 'loading_2', 'loading_3', 'loading_4'];
    if (barEl) barEl.style.width = progress + '%';
    const tick = () => {
      if (!loader || loader.dataset.done === '1') return;
      step = Math.min(lines.length - 1, Math.floor(step + 1));
      if (textEl) textEl.textContent = tFn(lines[Math.min(3, step)]);
      progress = Math.min(86, progress + 14 + Math.random() * 12);
      if (barEl) barEl.style.width = progress.toFixed(0) + '%';
    };
    loader.dataset.timer = String(window.setInterval(tick, 850));
    if (textEl) textEl.textContent = tFn('loading_1');
  }

  function loaderFinish() {
    if (!loader) return;
    loader.dataset.done = '1';
    window.clearInterval(Number(loader.dataset.timer || 0));
    const barEl = loader.querySelector('[data-loader-bar]');
    if (barEl) barEl.style.width = '100%';
    loader.classList.add('is-done');
    window.setTimeout(() => { loader.hidden = true; }, 700);
  }

  /* ---------------------------------------------------------------- boot finish */

  function finishBoot() {
    if (booted) return;
    booted = true;
    window.__wmBooted = true;
    root.classList.remove('mode-loading', 'mode-fallback');
    root.classList.add('mode-3d');
    loaderFinish();
    // The shell (and hero copy) only becomes measurable once mode-3d is on.
    world.relayout(false);
    spawnCatBubble();

    if (initialProject) {
      const exists = payload.projects.some((p) => p.slug === initialProject);
      if (exists) openPanel('projects', { project: initialProject });
      else openPanel('projects');
    }
  }

  /* ---------------------------------------------------------------- hotspots */

  function handleHotspot(id) {
    if (!id) {
      // Clicking empty scenery just dismisses the panel / speech bubble.
      hideCatBubble();
      if (panelKind) closePanel();
      return;
    }
    hideCatBubble();
    switch (id) {
      case 'door':
        closePanel({ silent: true });
        if (world.getSpace() === 'exterior') {
          world.enter('interior');
          pendingOnEnter = () => openPanel('about', { focus: 'character' });
        } else {
          openPanel('about');
        }
        break;
      case 'mailbox':
        openPanel('contact', { focus: 'mailbox' });
        break;
      case 'telescope':
        openPanel('now', { focus: 'telescope' });
        break;
      case 'radio':
        toggleSound(true);
        break;
      case 'cat':
        showCatBubble();
        break;
      case 'character':
        openPanel('about', { focus: 'character' });
        break;
      case 'monitor':
        openPanel('projects', { focus: 'monitor' });
        break;
      case 'robot':
        openPanel('skills', { focus: 'robot' });
        break;
      case 'board':
        openPanel('journey', { focus: 'board' });
        break;
      case 'notebook':
        openPanel('more', { focus: 'notebook' });
        break;
      case 'window':
        closePanel({ silent: true });
        world.enter('exterior');
        break;
      default:
        break;
    }
  }

  function gotoSection(key) {
    hideCatBubble();
    if (key === 'home') {
      closePanel({ silent: true });
      if (world.getSpace() === 'interior') world.enter('exterior');
      return;
    }
    if (key === 'contact') {
      openPanel('contact');
      return;
    }
    if (key === 'more') {
      openPanel('more');
      return;
    }
    const kinds = { about: 'about', projects: 'projects', skills: 'skills', journey: 'journey' };
    const kind = kinds[key];
    if (!kind) return;
    if (world.getSpace() === 'exterior') {
      world.enter('interior');
      pendingOnEnter = () => openPanel(kind, { focus: kind === 'about' ? 'character' : kind === 'projects' ? 'monitor' : kind === 'skills' ? 'robot' : 'board' });
    } else {
      openPanel(kind);
    }
  }

  /* ---------------------------------------------------------------- panel */

  function openPanel(kind, opts = {}) {
    if (world.getSpace() === 'interior' || ['about', 'projects', 'skills', 'journey', 'now', 'more', 'contact'].includes(kind)) {
      // all panels can open in either space
    }
    if (!panelKind) lastFocus = document.activeElement;
    panelKind = kind;
    if (kind === 'projects') {
      panelProject = opts.project || null;
      if (opts.project) osFolder = 'all';
    }
    renderPanel();
    panel.hidden = false;
    panel.dataset.kind = kind;
    document.body.classList.add('panel-open');
    requestAnimationFrame(() => panel.classList.add('is-open'));
    world.relayout(true);

    // camera focus
    const focusTarget = opts.focus || defaultFocus(kind);
    if (focusTarget) world.focus(focusTarget); else world.resetFocus();
    world.setActive(focusTarget || '');

    // header nav highlight
    const navKey = kind === 'now' ? 'skills' : kind;
    document.querySelectorAll('.nav-link').forEach((btn) => {
      const active = btn.dataset.section === navKey;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
    });

    // move focus inside the panel for keyboard + screen reader users
    const focusEl = panel.querySelector('[data-panel-focus]') || panel.querySelector('.panel__close');
    if (focusEl) window.setTimeout(() => { try { focusEl.focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 80);
  }

  function defaultFocus(kind) {
    switch (kind) {
      case 'about': return 'character';
      case 'projects': return 'monitor';
      case 'skills': return 'robot';
      case 'journey': return 'board';
      case 'contact': return world.getSpace() === 'exterior' ? 'mailbox' : null;
      case 'more': return 'notebook';
      default: return null;
    }
  }

  function closePanel(opts = {}) {
    if (!panelKind) return;
    panelKind = null;
    panelProject = null;
    panel.classList.remove('is-open');
    document.body.classList.remove('panel-open');
    panel.removeAttribute('data-kind');
    world.relayout(true);
    world.resetFocus();
    world.setActive('');
    document.querySelectorAll('.nav-link').forEach((btn) => {
      btn.classList.remove('is-active');
      btn.removeAttribute('aria-current');
    });
    window.setTimeout(() => {
      if (!panelKind) {
        panel.hidden = true;
        panelInner.innerHTML = '';
      }
    }, 320);
    if (!opts.silent && lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
    lastFocus = null;
  }

  function renderPanel() {
    if (!panelKind) return;
    if (panelKind === 'projects') {
      panelInner.innerHTML = renderOS();
      return;
    }
    const view = renderGeneric(panelKind);
    panelInner.innerHTML = view;
  }

  /* ---------------------------------------------------------------- panel views */

  function sectionByKey(key) {
    return (payload.sections || []).find((s) => s.key === key) || null;
  }

  function chrome(title, eyebrow, bodyHtml, extraClass = '') {
    return `
      <div class="panel__card ${extraClass}">
        <header class="panel__head">
          <div class="panel__heading">
            ${eyebrow ? `<p class="panel__eyebrow"><span class="eyebrow-dot"></span>${esc(eyebrow)}</p>` : ''}
            <h2 class="panel__title" id="panel-title" tabindex="-1" data-panel-focus>${esc(title)}</h2>
          </div>
          <button type="button" class="panel__close" data-close-panel aria-label="${esc(t('close'))}">${svgIcon('x')}</button>
        </header>
        <div class="panel__body">${bodyHtml}</div>
      </div>`;
  }

  function renderGeneric(kind) {
    switch (kind) {
      case 'about': return renderAbout();
      case 'skills': return renderSkills();
      case 'journey': return renderJourney();
      case 'contact': return renderContact();
      case 'more': return renderMore();
      case 'now': return renderNow();
      default: return '';
    }
  }

  function renderAbout() {
    const s = sectionByKey('about');
    if (!s) return '';
    const facts = (s.facts || []).filter((f) => loc(f.label) || loc(f.value));
    const body = `
      <p class="panel__lead">${esc(loc(s.intro))}</p>
      <div class="prose">${paragraphs(loc(s.body)).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      ${facts.length ? `
        <h3 class="panel__subtitle">${esc(t('about_facts'))}</h3>
        <ul class="facts">
          ${facts.map((f) => `<li><span>${esc(loc(f.label))}</span><strong>${esc(loc(f.value))}</strong></li>`).join('')}
        </ul>` : ''}
      <div class="panel__actions">
        ${payload.resume ? `<a class="btn btn--primary btn--small" href="${esc(payload.resume)}" target="_blank" rel="noopener">${svgIcon('download')}<span>${esc(t('resume'))}</span></a>` : ''}
        <button type="button" class="btn btn--ghost btn--small" data-goto="contact">${svgIcon('send')}<span>${esc(t('contact_direct'))}</span></button>
      </div>`;
    return chrome(loc(s.title), loc(s.eyebrow), body);
  }

  function renderNow() {
    const skills = sectionByKey('skills');
    const items = skills ? skills.learning || [] : [];
    const body = `
      <div class="now__sky" aria-hidden="true">
        <span class="now__star now__star--a"></span><span class="now__star now__star--b"></span><span class="now__star now__star--c"></span>
        <span class="now__orbit">${svgIcon('telescope')}</span>
      </div>
      <p class="panel__lead">${esc(t('now_intro'))}</p>
      ${items.length ? `
        <ol class="now__list">
          ${items.map((it, i) => `
            <li>
              <span class="now__num">${String(i + 1).padStart(2, '0')}</span>
              <div><strong>${esc(loc(it.title))}</strong><p>${esc(loc(it.note))}</p></div>
            </li>`).join('')}
        </ol>` : `<p class="empty">${esc(t('now_empty'))}</p>`}
      <div class="panel__actions">
        <button type="button" class="btn btn--ghost btn--small" data-goto="skills">${svgIcon('sparkles')}<span>${esc(loc(skills ? skills.nav : { en: 'Skills' }))}</span></button>
      </div>`;
    return chrome(t('now_title'), t('now_eyebrow'), body, 'panel__card--now');
  }

  function renderSkills() {
    const s = sectionByKey('skills');
    if (!s) return '';
    const groups = (s.groups || []).filter((g) => loc(g.name) || (g.tags || []).length);
    const learning = s.learning || [];
    const body = `
      <p class="panel__lead">${esc(loc(s.intro))}</p>
      <div class="skill-groups">
        ${groups.map((g) => `
          <section class="skill-group">
            <h3>${esc(loc(g.name))}</h3>
            <div class="tag-row">${(g.tags || []).map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}</div>
          </section>`).join('')}
      </div>
      ${learning.length ? `
        <section class="learning">
          <h3 class="learning__title">${svgIcon('telescope')}<span>${esc(t('skills_learning'))}</span></h3>
          <ul class="learning__list">
            ${learning.map((item) => `
              <li><strong>${esc(loc(item.title))}</strong><p>${esc(loc(item.note))}</p></li>`).join('')}
          </ul>
        </section>` : ''}`;
    return chrome(loc(s.title), loc(s.eyebrow), body);
  }

  function renderJourney() {
    const s = sectionByKey('journey');
    if (!s) return '';
    const kindLabels = {
      education: t('journey_education'), work: t('journey_work'),
      learning: t('journey_learning'), milestone: t('journey_milestone'),
    };
    const items = s.items || [];
    const body = `
      <p class="panel__lead">${esc(loc(s.intro))}</p>
      <ol class="timeline">
        ${items.map((it) => `
          <li class="timeline__item timeline__item--${esc(it.kind)}">
            <span class="timeline__dot" aria-hidden="true"></span>
            <div class="timeline__top">
              <span class="chip">${esc(loc(it.period))}</span>
              <span class="timeline__kind">${esc(kindLabels[it.kind] || it.kind)}</span>
            </div>
            <h3>${esc(loc(it.title))}</h3>
            <p class="timeline__place">${esc(loc(it.place))}</p>
            <p>${esc(loc(it.description))}</p>
          </li>`).join('')}
      </ol>`;
    return chrome(loc(s.title), loc(s.eyebrow), body);
  }

  function renderContact() {
    const s = sectionByKey('contact');
    if (!s) return '';
    const socials = (s.socials || []).filter((so) => so.url && isHttp(so.url));
    const formHtml = s.form_enabled ? `
      <form class="contact-form" data-contact-form novalidate>
        <input type="hidden" name="_contact_token" value="${esc(payload.contactToken)}">
        <input type="hidden" name="locale" value="${esc(L)}">
        <div class="hp-field" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-row">
          <label class="field"><span>${esc(t('contact_name'))}</span>
            <input type="text" name="name" required maxlength="120" autocomplete="name" placeholder="${esc(t('contact_placeholder_name'))}">
          </label>
          <label class="field"><span>${esc(t('contact_email'))}</span>
            <input type="email" name="email" required maxlength="190" autocomplete="email" placeholder="${esc(t('contact_placeholder_email'))}">
          </label>
        </div>
        <label class="field"><span>${esc(t('contact_subject'))}</span>
          <input type="text" name="subject" maxlength="190" placeholder="${esc(t('contact_placeholder_subject'))}">
        </label>
        <label class="field"><span>${esc(t('contact_message'))}</span>
          <textarea name="message" rows="4" required maxlength="6000" placeholder="${esc(t('contact_message'))}"></textarea>
        </label>
        <div class="form-foot">
          <button class="btn btn--primary" type="submit" data-submit>
            ${svgIcon('send')}<span data-submit-label>${esc(t('contact_send'))}</span>
          </button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </div>
      </form>` : `<p class="contact-off">${svgIcon('info')}<span>${esc(t('contact_off'))}</span></p>`;

    const body = `
      <p class="panel__lead">${esc(loc(s.intro))}</p>
      <div class="contact-grid">
        <div class="contact-info">
          ${s.email ? `
            <span class="contact-label">${esc(t('contact_direct'))}</span>
            <a class="contact-email" href="mailto:${esc(s.email)}">${esc(s.email)}${svgIcon('arrow-up-right')}</a>` : ''}
          ${socials.length ? `
            <span class="contact-label">${esc(t('contact_find'))}</span>
            <div class="socials">
              ${socials.map((so) => `<a href="${esc(so.url)}" target="_blank" rel="noopener noreferrer">${svgIcon(so.icon || 'link')}<span>${esc(so.label || so.url)}</span></a>`).join('')}
            </div>` : ''}
          ${loc(s.note) ? `<p class="contact-note">${svgIcon('clock')}<span>${esc(loc(s.note))}</span></p>` : ''}
        </div>
        ${formHtml}
      </div>`;
    return chrome(loc(s.title), loc(s.eyebrow), body);
  }

  function renderMore() {
    const customs = payload.customSections || [];
    if (!customs.length) {
      return chrome(t('more_nav'), t('more_title'), `<p class="empty">${esc(t('more_empty'))}</p>`);
    }
    const blocks = customs.map((cs) => {
      const items = cs.items || [];
      let itemsHtml = '';
      if (cs.type === 'links') {
        const links = items.filter((it) => it.url && isHttp(it.url));
        if (links.length) {
          itemsHtml = `<div class="link-list">${links.map((it) => `
            <a href="${esc(it.url)}"${externalAttrs(it.url)}>
              <span><strong>${esc(loc(it.title))}</strong>${loc(it.subtitle) ? `<small>${esc(loc(it.subtitle))}</small>` : ''}</span>
              ${svgIcon('arrow-up-right')}
            </a>`).join('')}</div>`;
        }
      } else if (cs.type === 'timeline') {
        if (items.length) {
          itemsHtml = `<ol class="timeline timeline--compact">${items.map((it) => `
            <li class="timeline__item">
              <span class="timeline__dot" aria-hidden="true"></span>
              ${loc(it.subtitle) ? `<span class="chip">${esc(loc(it.subtitle))}</span>` : ''}
              <h4>${esc(loc(it.title))}</h4>
              ${loc(it.body) ? `<p>${esc(loc(it.body))}</p>` : ''}
              ${it.url && isHttp(it.url) ? `<a class="text-link" href="${esc(it.url)}"${externalAttrs(it.url)}>${esc(t('open'))}${svgIcon('arrow-up-right')}</a>` : ''}
            </li>`).join('')}</ol>`;
        }
      } else if (cs.type === 'text') {
        if (items.length) {
          itemsHtml = `<div class="plain-items">${items.map((it) => `
            <div>
              <h4>${esc(loc(it.title))}</h4>
              ${loc(it.subtitle) ? `<p class="plain-items__sub">${esc(loc(it.subtitle))}</p>` : ''}
              ${loc(it.body) ? `<p>${esc(loc(it.body))}</p>` : ''}
              ${it.url && isHttp(it.url) ? `<a class="text-link" href="${esc(it.url)}"${externalAttrs(it.url)}>${esc(t('open'))}${svgIcon('arrow-up-right')}</a>` : ''}
            </div>`).join('')}</div>`;
        }
      } else if (items.length) {
        itemsHtml = `<div class="note-cards">${items.map((it) => `
          <article class="note-card">
            <h4>${esc(loc(it.title))}</h4>
            ${loc(it.subtitle) ? `<p class="note-card__sub">${esc(loc(it.subtitle))}</p>` : ''}
            ${loc(it.body) ? `<p>${esc(loc(it.body))}</p>` : ''}
            ${it.url && isHttp(it.url) ? `<a class="text-link" href="${esc(it.url)}"${externalAttrs(it.url)}>${esc(t('open'))}${svgIcon('arrow-up-right')}</a>` : ''}
          </article>`).join('')}</div>`;
      }
      return `
        <section class="note-section note-section--${esc(cs.type)}">
          <p class="note-section__eyebrow"><span class="eyebrow-dot"></span>${esc(loc(cs.eyebrow))}</p>
          <h3>${esc(loc(cs.title))}</h3>
          ${loc(cs.intro) ? `<p class="note-section__intro">${esc(loc(cs.intro))}</p>` : ''}
          <div class="prose">${paragraphs(loc(cs.body)).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          ${itemsHtml}
        </section>`;
    }).join('');
    return chrome(t('more_nav'), t('more_title'), `<div class="notes-wrap">${blocks}</div>`);
  }

  /* ---------------------------------------------------------------- projects OS */

  function osProjects() {
    return payload.projects || [];
  }

  function projectById(slug) {
    return osProjects().find((p) => p.slug === slug) || null;
  }

  function filteredProjects(folder) {
    const all = osProjects();
    if (folder === 'trash') return all.filter((p) => p.status === 'archived');
    return all.filter((p) => p.status !== 'archived' && (folder === 'all' || p.folder === folder));
  }

  function folderLabel(key) {
    return { all: t('os_all'), web: t('folder_web'), ai: t('folder_ai'), experiments: t('folder_experiments'), trash: t('folder_archive') }[key] || key;
  }

  function statusLabel(status) {
    return { live: t('status_live'), wip: t('status_wip'), archived: t('status_archived') }[status] || status;
  }

  function nowTime() {
    try {
      return new Intl.DateTimeFormat(L === 'fa' ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' }).format(new Date());
    } catch (e) {
      return '';
    }
  }

  function renderOS() {
    const projectsSection = sectionByKey('projects');
    const osTitle = projectsSection ? loc(projectsSection.os_title, 'WebMirza OS') : 'WebMirza OS';
    const project = panelProject ? projectById(panelProject) : null;
    const folderKeys = ['all', 'web', 'ai', 'experiments', 'trash'];
    const counts = {};
    folderKeys.forEach((k) => { counts[k] = filteredProjects(k).length; });

    const sideHtml = folderKeys.map((k) => `
      <button type="button" class="os__folder${(!project && osFolder === k) ? ' is-active' : ''}" data-os-folder="${k}">
        <span class="os__folder-icon">${svgIcon(k === 'trash' ? 'trash' : k === 'all' ? 'layers' : 'folder')}</span>
        <span class="os__folder-name">${esc(folderLabel(k))}</span>
        <span class="os__folder-count">${counts[k]}</span>
      </button>`).join('');

    let mainHtml;
    if (project) {
      const cover = project.cover || '';
      const demo = project.demo_url || '';
      const github = project.github_url || '';
      const tech = project.tech || [];
      mainHtml = `
        <div class="os__detail" data-panel-focus tabindex="-1">
          <div class="os__detail-bar">
            <button type="button" class="os__back" data-os-back>${svgIcon('arrow-left', 'flip-rtl')}<span>${esc(t('back'))}</span></button>
            <span class="os__path">C:\\webmirza\\projects\\${esc(project.slug)}</span>
          </div>
          <div class="os__cover">
            ${cover ? `<img src="${esc(cover)}" alt="${esc(loc(project.title))}" width="800" height="600">` : ''}
          </div>
          <div class="os__meta">
            <span class="status-pill status-pill--${esc(project.status)}">${esc(statusLabel(project.status))}</span>
            ${project.featured ? `<span class="os__badge os__badge--star">${svgIcon('star')}${esc(t('featured'))}</span>` : ''}
            <span class="os__badge">${esc(folderLabel(project.folder))}</span>
            ${project.year ? `<span class="os__badge">${esc(project.year)}</span>` : ''}
          </div>
          <h3 class="os__detail-title">${esc(loc(project.title))}</h3>
          <p class="os__detail-summary">${esc(loc(project.summary))}</p>
          <div class="os__detail-text prose">${paragraphs(loc(project.description)).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          ${tech.length ? `
            <div class="os__tech">
              <span class="os__tech-label">${esc(t('built_with'))}</span>
              <div class="tag-row">${tech.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}</div>
            </div>` : ''}
          <div class="os__links">
            ${demo && isHttp(demo) ? `<a class="btn btn--primary btn--small" href="${esc(demo)}"${externalAttrs(demo)}>${svgIcon('external')}<span>${esc(t('visit'))}</span></a>` : ''}
            ${github && isHttp(github) ? `<a class="btn btn--ghost btn--small" href="${esc(github)}"${externalAttrs(github)}>${svgIcon('github')}<span>${esc(t('view_code'))}</span></a>` : ''}
            <a class="btn btn--ghost btn--small" href="${esc(payload.urls.projects + '/' + encodeURIComponent(project.slug))}">${svgIcon('arrow-up-right')}<span>${esc(t('open_in_os'))} · ${esc(t('project'))}</span></a>
          </div>
        </div>`;
    } else {
      const list = filteredProjects(osFolder);
      const hint = osFolder === 'trash' ? `<p class="os__hint">${esc(t('os_trash_hint'))}</p>` : '';
      const cards = list.length ? `
        <div class="os__grid">
          ${list.map((p, i) => `
            <button type="button" class="os-card" data-os-project="${esc(p.slug)}" style="--i:${i}">
              <span class="os-card__cover">
                ${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async" width="800" height="600">` : ''}
                <span class="status-pill status-pill--${esc(p.status)}">${esc(statusLabel(p.status))}</span>
              </span>
              <span class="os-card__body">
                <span class="os-card__meta">${esc(folderLabel(p.folder))}${p.year ? ` · ${esc(p.year)}` : ''}</span>
                <strong class="os-card__title">${esc(loc(p.title))}</strong>
                <span class="os-card__summary">${esc(loc(p.summary))}</span>
                <span class="os-card__foot">
                  <span class="os-card__tags">${(p.tech || []).slice(0, 3).map((tag) => `<span>${esc(tag)}</span>`).join('')}</span>
                  <span class="os-card__open">${svgIcon('arrow-right', 'flip-rtl')}</span>
                </span>
              </span>
            </button>`).join('')}
        </div>` : `<p class="os__empty">${svgIcon('folder')}<span>${esc(t('os_empty'))}</span></p>`;
      mainHtml = `
        <div class="os__list" data-panel-focus tabindex="-1">
          <div class="os__list-head">
            <h3>${esc(folderLabel(osFolder))}</h3>
            ${hint}
          </div>
          ${cards}
        </div>`;
    }

    return `
      <div class="os panel__card panel__card--os">
        <div class="os__bar">
          <span class="os__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="os__title">${svgIcon('monitor')}<span>${esc(osTitle)}</span></span>
          <span class="os__clock">${esc(nowTime())}</span>
          <button type="button" class="panel__close panel__close--os" data-close-panel aria-label="${esc(t('close'))}">${svgIcon('x')}</button>
        </div>
        <div class="os__body">
          <aside class="os__side" aria-label="${esc(folderLabel('all'))}">
            <div class="os__side-title">${esc(t('projects'))}</div>
            ${sideHtml}
            <div class="os__side-note">
              ${svgIcon('sparkles')}
              <span>${esc(loc(projectsSection ? projectsSection.intro : { en: '' }))}</span>
            </div>
          </aside>
          <section class="os__main" aria-label="${esc(osTitle)}">
            ${mainHtml}
          </section>
        </div>
        <div class="os__task" aria-hidden="true">
          <span class="os__start"><i></i>${esc(payload.brand)}</span>
          <span class="os__task-tab">${svgIcon('folder')}${esc(project ? loc(project.title) : folderLabel(osFolder))}</span>
          <span class="os__task-spacer"></span>
          <span>${esc(osTitle)}</span>
        </div>
      </div>`;
  }

  /* ---------------------------------------------------------------- panel events */

  panelInner.addEventListener('click', (ev) => {
    const target = ev.target instanceof Element ? ev.target : null;
    if (!target) return;
    if (target.closest('[data-close-panel]')) {
      closePanel();
      return;
    }
    const goto = target.closest('[data-goto]');
    if (goto) {
      gotoSection(goto.dataset.goto);
      return;
    }
    const folderBtn = target.closest('[data-os-folder]');
    if (folderBtn) {
      osFolder = folderBtn.dataset.osFolder || 'all';
      panelProject = null;
      renderPanel();
      world.focus('monitor');
      const focusEl = panel.querySelector('[data-panel-focus]');
      if (focusEl) focusEl.focus({ preventScroll: true });
      return;
    }
    const projectBtn = target.closest('[data-os-project]');
    if (projectBtn) {
      panelProject = projectBtn.dataset.osProject;
      renderPanel();
      const focusEl = panel.querySelector('[data-panel-focus]');
      if (focusEl) focusEl.focus({ preventScroll: true });
      return;
    }
    if (target.closest('[data-os-back]')) {
      panelProject = null;
      renderPanel();
      const focusEl = panel.querySelector('[data-panel-focus]');
      if (focusEl) focusEl.focus({ preventScroll: true });
    }
  });

  panelInner.addEventListener('submit', (ev) => {
    const form = ev.target;
    if (!(form instanceof HTMLFormElement) || !form.matches('form[data-contact-form]')) return;
    ev.preventDefault();
    submitContact(form);
  });

  async function submitContact(form) {
    const status = form.querySelector('[data-form-status]');
    const btn = form.querySelector('[data-submit]');
    const label = form.querySelector('[data-submit-label]');
    const fields = {
      name: form.elements.namedItem('name'),
      email: form.elements.namedItem('email'),
      message: form.elements.namedItem('message'),
    };
    const showStatus = (msg, kind) => {
      if (!status) return;
      status.textContent = msg;
      status.dataset.kind = kind || '';
    };
    // soft validation before sending
    const name = fields.name && fields.name.value ? fields.name.value.trim() : '';
    const email = fields.email && fields.email.value ? fields.email.value.trim() : '';
    const message = fields.message && fields.message.value ? fields.message.value.trim() : '';
    if (!name || !email || !message) {
      showStatus(t('contact_required'), 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus(t('contact_invalid_email'), 'error');
      return;
    }
    const data = new FormData(form);
    data.set('expect', 'json');
    if (btn) btn.disabled = true;
    if (label) label.textContent = t('contact_sending');
    showStatus('', '');
    try {
      const res = await fetch(payload.urls.contact, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        credentials: 'same-origin',
      });
      let json = null;
      try { json = await res.json(); } catch (e) { json = null; }
      if (json && json.ok) {
        const success = document.createElement('div');
        success.className = 'contact-success';
        success.setAttribute('role', 'status');
        success.innerHTML = `<span class="contact-success__icon">${svgIcon('check')}</span><h3>${esc(t('contact_success'))}</h3>`;
        const grid = form.closest('.contact-grid');
        if (grid) grid.classList.add('is-sent');
        form.replaceWith(success);
        return;
      }
      const code = json && json.code ? json.code : 'server';
      const map = {
        rate: t('contact_rate'),
        required: t('contact_required'),
        email: t('contact_invalid_email'),
        expired: t('contact_error'),
        length: t('contact_error'),
        server: t('contact_error'),
      };
      showStatus(map[code] || t('contact_error'), 'error');
    } catch (e) {
      showStatus(t('contact_error'), 'error');
    } finally {
      if (btn) btn.disabled = false;
      if (label) label.textContent = t('contact_send');
    }
  }

  /* ---------------------------------------------------------------- cat bubble */

  function spawnCatBubble() {
    if (document.getElementById('cat-bubble')) return;
    const el = document.createElement('div');
    el.id = 'cat-bubble';
    el.className = 'cat-bubble';
    el.hidden = true;
    el.innerHTML = `
      <span class="cat-bubble__tail" aria-hidden="true"></span>
      <span class="cat-bubble__cat" aria-hidden="true">${svgIcon('cat')}</span>
      <p class="cat-bubble__text" data-cat-text></p>
      <button type="button" class="cat-bubble__btn" data-cat-pet>${svgIcon('sparkles')}<span>${esc(t('cat_pet'))}</span></button>`;
    shell.appendChild(el);
    el.querySelector('[data-cat-pet]').addEventListener('click', () => nextCatLine(true));
  }

  function nextCatLine(forceNext) {
    const lines = [t('cat_1'), t('cat_2'), t('cat_3'), t('cat_4'), t('cat_5')];
    let idx;
    if (forceNext) idx = (catLineIndex + 1 + Math.floor(Math.random() * (lines.length - 1))) % lines.length;
    else idx = Math.floor(Math.random() * lines.length);
    if (idx === catLineIndex && lines.length > 1) idx = (idx + 1) % lines.length;
    catLineIndex = idx;
    const el = document.getElementById('cat-bubble');
    if (el) {
      const text = el.querySelector('[data-cat-text]');
      if (text) text.textContent = lines[idx];
      el.classList.remove('is-pop');
      void el.offsetWidth;
      el.classList.add('is-pop');
    }
    // let the cat react with a happy hop
    if (world.getSpace() === 'exterior') world.setHover('cat', true);
  }

  function showCatBubble() {
    const el = document.getElementById('cat-bubble');
    if (!el) return;
    nextCatLine(false);
    el.hidden = false;
    el.classList.add('is-open');
    window.clearTimeout(catBubbleTimer);
    catBubbleTimer = window.setTimeout(hideCatBubble, 9000);
  }

  function hideCatBubble() {
    const el = document.getElementById('cat-bubble');
    if (!el || el.hidden) return;
    el.classList.remove('is-open');
    window.clearTimeout(catBubbleTimer);
    window.setTimeout(() => { if (el && !el.classList.contains('is-open')) el.hidden = true; }, 260);
    if (world.getSpace() === 'exterior') world.setHover(null, false);
  }

  /* ---------------------------------------------------------------- theme + sound */

  function writeThemeButton() {
    if (!themeToggle) return;
    const label = currentTime === 'night' ? t('theme_to_day') : t('theme_to_night');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
    themeToggle.setAttribute('aria-pressed', currentTime === 'night' ? 'true' : 'false');
  }

  function toggleTheme() {
    currentTime = world.toggleTime();
    root.dataset.time = currentTime;
    try { localStorage.setItem('wm_time', currentTime); } catch (e) { /* noop */ }
    writeThemeButton();
  }

  async function toggleSound(forceOn = false) {
    if (!soundToggle) return;
    if (forceOn === true && soundOn) {
      toast(t('toast_sound_on'), 'sound');
      return;
    }
    const next = forceOn === true ? true : !soundOn;
    const result = await ambient.setEnabled(next);
    if (result.ok) {
      soundOn = next;
      soundToggle.classList.toggle('is-on', soundOn);
      soundToggle.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      const label = soundOn ? t('sound_off') : t('sound_on');
      soundToggle.setAttribute('aria-label', label);
      soundToggle.setAttribute('title', label);
      world.setSound(soundOn);
      toast(soundOn ? t('toast_sound_on') : t('toast_sound_off'), soundOn ? 'sound' : 'info');
      return;
    }
    // failed: keep UI off
    soundOn = false;
    soundToggle.classList.remove('is-on');
    soundToggle.setAttribute('aria-pressed', 'false');
    world.setSound(false);
    if (result.reason === 'unsupported') toast(t('toast_audio_unsupported'), 'error');
    else toast(t('toast_sound_autoplay'), 'info');
  }

  function toast(message, kind = 'info') {
    if (!toastStack) return;
    const el = document.createElement('div');
    el.className = `toast toast--${kind}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="toast__icon">${svgIcon(kind === 'error' ? 'info' : kind === 'sound' ? 'radio' : 'sparkles')}</span><span class="toast__text">${esc(message)}</span>`;
    toastStack.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-in'));
    window.setTimeout(() => {
      el.classList.remove('is-in');
      el.classList.add('is-out');
      window.setTimeout(() => el.remove(), 420);
    }, 4200);
  }

  /* ---------------------------------------------------------------- header controls */

  themeToggle && themeToggle.addEventListener('click', toggleTheme);
  soundToggle && soundToggle.addEventListener('click', () => toggleSound());

  document.querySelectorAll('[data-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.section;
      closeMenu();
      if (!key) return;
      gotoSection(key);
    });
  });

  document.querySelectorAll('[data-action="home"]').forEach((el) => {
    el.addEventListener('click', (ev) => {
      ev.preventDefault();
      closeMenu();
      hideCatBubble();
      closePanel({ silent: true });
      if (world.getSpace() === 'interior') {
        world.enter('exterior');
      } else {
        world.resetFocus();
      }
    });
  });

  document.querySelectorAll('[data-action="close-menu"]').forEach((el) => el.addEventListener('click', closeMenu));

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (mobileMenu && !mobileMenu.hidden) closeMenu();
      else if (panelKind) closePanel();
    }
  });

  window.addEventListener('pagehide', () => {
    try { ambient.dispose(); } catch (e) { /* noop */ }
  });

  /* expose a little for debugging in the console */
  window.__wm = { world, openPanel, closePanel, gotoSection };

  /* ---------------------------------------------------------------- mobile menu */

  function bindMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.addEventListener('click', () => {
      if (mobileMenu.hidden) openMenu(); else closeMenu();
    });
  }

  function openMenu() {
    mobileMenu.hidden = false;
    requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    const first = mobileMenu.querySelector('.mobile-nav-link');
    if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 120);
  }

  function closeMenu() {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.classList.remove('is-open');
    menuToggle && menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    window.setTimeout(() => { mobileMenu.hidden = true; }, 280);
  }
}

/* ------------------------------------------------------------------ quality + fallback */

function pickQuality(params) {
  const forced = (params.get('quality') || '').toLowerCase();
  if (['high', 'mid', 'low'].includes(forced)) return forced;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  if (coarse || uaMobile) return 'low';
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  if (cores <= 4 || mem <= 4) return 'mid';
  return 'high';
}

function enterFallback() {
  if (loader) loader.hidden = true;
  document.documentElement.classList.remove('mode-loading');
  document.documentElement.classList.add('mode-fallback');
  if (shell) shell.hidden = true;
  if (staticContent) staticContent.hidden = false;
  if (markerLayer) markerLayer.innerHTML = '';
}
