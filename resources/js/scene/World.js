import * as THREE from 'three';
import gsap from 'gsap';
import { createSky } from './Sky.js';
import { createIsland } from './Island.js';
import { createRoom } from './Room.js';
import { clamp } from './utils.js';

const FOV = 38;
const TAN = Math.tan((FOV * Math.PI) / 360);

/**
 * Camera rig per space. `zoom` multiplies the aspect-fitted base distance so
 * every room/island fits small and large screens alike.
 */
const SPACES = {
  exterior: {
    target: [0, -1.05, 0],
    theta: 0.16, elev: 0.3, zoom: 1, ox: 0, oy: 0, oz: 0,
    fitW: 5.65, fitH: 5.3,
    thetaRange: [-1.0, 1.0], elevRange: [0.05, 0.62], zoomRange: [0.82, 1.32],
  },
  interior: {
    target: [0.1, 1.82, -0.5],
    theta: 0.2, elev: 0.1, zoom: 1, ox: 0, oy: 0, oz: 0,
    fitW: 5.0, fitH: 3.15,
    thetaRange: [-0.5, 0.58], elevRange: [0.0, 0.36], zoomRange: [0.84, 1.26],
  },
};

/** Focus presets: where the camera drifts when a hotspot is opened. */
const FOCUS = {
  exterior: {
    door: { theta: -0.04, elev: 0.19, zoom: 0.84, ox: -0.3, oy: 0.75, oz: -0.3 },
    mailbox: { theta: -0.32, elev: 0.2, zoom: 0.95, ox: -1.35, oy: 0.75, oz: 0.45 },
    telescope: { theta: 0.34, elev: 0.2, zoom: 0.95, ox: 1.25, oy: 0.8, oz: 0.4 },
    radio: { theta: -0.2, elev: 0.22, zoom: 0.95, ox: -0.95, oy: 0.65, oz: 0.1 },
    cat: { theta: 0.08, elev: 0.2, zoom: 0.87, ox: 0.55, oy: 0.35, oz: 0.25 },
  },
  interior: {
    character: { theta: 0.13, elev: 0.08, zoom: 0.86, ox: -1.1, oy: -0.3, oz: 0.1 },
    monitor: { theta: 0.1, elev: 0.08, zoom: 0.88, ox: 0.55, oy: -0.05, oz: -0.5 },
    robot: { theta: 0.2, elev: 0.09, zoom: 0.88, ox: 1.15, oy: -0.3, oz: -0.45 },
    board: { theta: 0.06, elev: 0.12, zoom: 0.95, ox: 0.65, oy: 0.75, oz: -0.3 },
    notebook: { theta: 0.13, elev: 0.13, zoom: 0.85, ox: -0.25, oy: -0.35, oz: -0.35 },
    window: { theta: -0.12, elev: 0.1, zoom: 0.93, ox: -1.5, oy: 0.4, oz: -0.3 },
  },
};

function collectAnchors(root) {
  const map = {};
  root.traverse((o) => {
    if (o.name && o.name.startsWith('anchor:')) map[o.name.slice(7)] = o;
  });
  return map;
}

function findHotspot(object) {
  let cur = object;
  while (cur) {
    if (cur.userData && cur.userData.hotspotId) return cur.userData.hotspotId;
    cur = cur.parent;
  }
  return null;
}

export function createWorld(options) {
  const {
    sceneRoot, markerLayer, veil, payload, tier = 'high', reducedMotion = false,
    onHotspot = () => {}, onHover = () => {}, onSpaceChange = () => {}, onFirstFrame = () => {},
    onHoverObject = () => {}, getSafeRect = null, initialTime = null,
  } = options;

  const appearance = payload.appearance || {};
  const shadows = tier !== 'low' && !options.disableShadows;
  const dprCap = tier === 'high' ? 2 : tier === 'mid' ? 1.6 : 1;

  // ------------------------------------------------------------- renderer
  const renderer = new THREE.WebGLRenderer({ antialias: tier !== 'low', powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.shadowMap.enabled = shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'scene-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  sceneRoot.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 320);

  // ------------------------------------------------------------- content
  const sky = createSky();
  scene.add(sky.group);
  const island = createIsland({ tier, shadows, appearance, reducedMotion });
  scene.add(island.group);
  const room = createRoom({ tier, shadows, appearance, reducedMotion });
  scene.add(room.group);
  room.group.visible = false;

  const anchorsBySpace = {
    exterior: collectAnchors(island.group),
    interior: room.anchors || collectAnchors(room.group),
  };
  const interactiveBySpace = { exterior: island.interactive, interior: room.interactive };

  // ------------------------------------------------------------- state
  let activeSpace = 'exterior';
  let width = 1;
  let height = 1;
  let fit = { exterior: 16, interior: 11 };
  const fitTarget = { exterior: 16, interior: 11 };
  // Screen-space rectangle the scene should occupy (leaves room for the hero
  // copy on wide screens and for the copy above the scene on tall screens).
  const view = { dx: 0, dy: 0 };
  const viewTarget = { dx: 0, dy: 0 };
  const rig = {
    theta: SPACES.exterior.theta, elev: SPACES.exterior.elev, zoom: SPACES.exterior.zoom,
    ox: 0, oy: 0, oz: 0,
  };
  const dayState = { value: 1 };
  let timeMode = (initialTime === 'night' || initialTime === 'day')
    ? initialTime
    : (appearance.time_mode === 'night' ? 'night' : 'day');
  let hoveredId = '';
  let activeId = '';
  let markers = [];
  const markerEls = new Map();
  let dragging = false;
  let dragMoved = 0;
  let lastX = 0;
  let lastY = 0;
  let activePointer = null;
  let rafId = 0;
  let running = false;
  let paused = false;
  let lastTime = 0;
  let elapsed = 0;
  let frames = 0;
  let firstFrameSent = false;
  let hoverThrottle = 0;
  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const tmpVec = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();

  // ------------------------------------------------------------- camera helpers
  function safeRect() {
    const full = { left: 0, top: 0, right: width, bottom: height };
    if (typeof getSafeRect !== 'function') return full;
    let r = null;
    try { r = getSafeRect(); } catch (e) { r = null; }
    if (!r) return full;
    const left = clamp(r.left, 0, width);
    const right = clamp(r.right, 0, width);
    const top = clamp(r.top, 0, height);
    const bottom = clamp(r.bottom, 0, height);
    if (right - left < Math.min(220, width * 0.35) || bottom - top < Math.min(180, height * 0.35)) return full;
    return { left, top, right, bottom };
  }

  function computeFit() {
    const safe = safeRect();
    const availW = Math.max(40, safe.right - safe.left);
    const availH = Math.max(40, safe.bottom - safe.top);
    for (const key of Object.keys(SPACES)) {
      const s = SPACES[key];
      // Distance needed so fitW/fitH world half-extents fit the safe rectangle.
      const dW = (s.fitW * height) / (TAN * availW);
      const dH = (s.fitH * height) / (TAN * availH);
      fitTarget[key] = Math.max(dW, dH);
    }
    viewTarget.dx = (safe.left + safe.right) / 2 - width / 2;
    viewTarget.dy = (safe.top + safe.bottom) / 2 - height / 2;
  }

  function snapLayout() {
    gsap.killTweensOf(fit);
    gsap.killTweensOf(view);
    fit.exterior = fitTarget.exterior;
    fit.interior = fitTarget.interior;
    view.dx = viewTarget.dx;
    view.dy = viewTarget.dy;
    applyViewOffset();
  }

  /**
   * Re-measure the safe rectangle after layout changes (panel opening, hero
   * hiding, orientation change). Optionally glides the scene to its new spot.
   */
  function relayout(animate = false) {
    if (width <= 1) return;
    computeFit();
    if (!animate || reducedMotion) {
      snapLayout();
      updateCamera();
      if (markerEls.size) updateMarkers();
      return;
    }
    gsap.killTweensOf(fit);
    gsap.killTweensOf(view);
    gsap.to(fit, {
      exterior: fitTarget.exterior, interior: fitTarget.interior,
      duration: 0.7, ease: 'power3.inOut', overwrite: 'auto',
    });
    gsap.to(view, {
      dx: viewTarget.dx, dy: viewTarget.dy,
      duration: 0.7, ease: 'power3.inOut', overwrite: 'auto',
      onUpdate: applyViewOffset,
    });
  }

  function applyViewOffset() {
    camera.aspect = width / Math.max(1, height);
    // Shifting the frustum by (-dx, -dy) moves the scene by (+dx, +dy) on screen.
    camera.setViewOffset(width, height, -view.dx, -view.dy, width, height);
    camera.updateProjectionMatrix();
  }

  function updateCamera() {
    const s = SPACES[activeSpace];
    const r = fit[activeSpace] * rig.zoom;
    const ce = Math.cos(rig.elev);
    tmpTarget.set(s.target[0] + rig.ox, s.target[1] + rig.oy, s.target[2] + rig.oz);
    camera.position.set(
      tmpTarget.x + Math.sin(rig.theta) * ce * r,
      tmpTarget.y + Math.sin(rig.elev) * r,
      tmpTarget.z + Math.cos(rig.theta) * ce * r
    );
    camera.lookAt(tmpTarget);
  }

  function resize(force = false) {
    const w = sceneRoot.clientWidth || window.innerWidth;
    const h = sceneRoot.clientHeight || window.innerHeight;
    if (!force && w === width && h === height) return;
    width = w;
    height = h;
    renderer.setSize(w, h, false);
    computeFit();
    snapLayout();
    clampRig();
    updateCamera();
    if (markerEls.size) updateMarkers();
  }

  function clampRig() {
    const s = SPACES[activeSpace];
    rig.theta = clamp(rig.theta, s.thetaRange[0], s.thetaRange[1]);
    rig.elev = clamp(rig.elev, s.elevRange[0], s.elevRange[1]);
    rig.zoom = clamp(rig.zoom, s.zoomRange[0], s.zoomRange[1]);
  }

  function baseRig(space) {
    const s = SPACES[space];
    return { theta: s.theta, elev: s.elev, zoom: s.zoom, ox: 0, oy: 0, oz: 0 };
  }

  // ------------------------------------------------------------- time of day
  function applyDay(value) {
    dayState.value = value;
    sky.setDayFactor(value);
    island.setDayFactor(value);
    room.setDayFactor(value);
  }

  function setTimeMode(mode, instant = false) {
    const target = mode === 'night' ? 0 : 1;
    timeMode = target === 0 ? 'night' : 'day';
    document.documentElement.dataset.time = timeMode;
    gsap.killTweensOf(dayState);
    if (instant) {
      applyDay(target);
      return;
    }
    gsap.to(dayState, { value: target, duration: 1.5, ease: 'power2.inOut', onUpdate: () => applyDay(dayState.value) });
  }

  function toggleTime() {
    setTimeMode(timeMode === 'night' ? 'day' : 'night');
    return timeMode;
  }

  // ------------------------------------------------------------- spaces
  function applySpaceVisibility(space) {
    island.group.visible = space === 'exterior';
    room.group.visible = space === 'interior';
  }

  function commitSpace(space) {
    activeSpace = space;
    applySpaceVisibility(space);
    gsap.killTweensOf(rig);
    Object.assign(rig, baseRig(space));
    setHover(null, false);
    onSpaceChange(space);
    updateCamera();
    if (markerLayer) markerLayer.dataset.space = space;
  }

  function enter(space, opts = {}) {
    const next = space === 'interior' ? 'interior' : 'exterior';
    if (next === activeSpace) return;
    if (opts.instant || !veil) {
      commitSpace(next);
      return;
    }
    gsap.killTweensOf(veil);
    veil.style.pointerEvents = 'auto';
    gsap.timeline({ defaults: { ease: 'power2.inOut' } })
      .to(veil, { opacity: 1, duration: 0.32, ease: 'power2.in' })
      .add(() => commitSpace(next))
      .to(veil, { opacity: 0, duration: 0.5, ease: 'power2.out' }, '+=0.08')
      .add(() => { veil.style.pointerEvents = 'none'; });
  }

  function focus(id) {
    const preset = (FOCUS[activeSpace] || {})[id];
    if (!preset) return;
    gsap.to(rig, { ...preset, duration: 1.05, ease: 'power3.inOut', overwrite: 'auto' });
  }

  function resetFocus() {
    gsap.to(rig, { ...baseRig(activeSpace), duration: 0.9, ease: 'power2.inOut', overwrite: 'auto' });
  }

  // ------------------------------------------------------------- markers
  function buildMarkers() {
    if (!markerLayer) return;
    markerLayer.innerHTML = '';
    markerEls.clear();
    for (const m of markers) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot';
      btn.dataset.id = m.id;
      btn.setAttribute('aria-label', m.label);
      const pulse = document.createElement('span');
      pulse.className = 'hotspot__pulse';
      pulse.setAttribute('aria-hidden', 'true');
      const icon = document.createElement('span');
      icon.className = 'hotspot__icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = m.icon || '';
      const label = document.createElement('span');
      label.className = 'hotspot__label';
      label.textContent = m.label;
      btn.append(pulse, icon, label);
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onHotspot(m.id);
      });
      btn.addEventListener('pointerenter', () => { if (!dragging) setHover(m.id, true); });
      btn.addEventListener('pointerleave', () => { if (hoveredId === m.id) setHover(null, false); });
      btn.addEventListener('focus', () => setHover(m.id, true));
      btn.addEventListener('blur', () => { if (hoveredId === m.id) setHover(null, false); });
      markerLayer.appendChild(btn);
      markerEls.set(m.id, btn);
    }
    updateMarkers();
  }

  function setMarkers(list) {
    markers = Array.isArray(list) ? list : [];
    buildMarkers();
  }

  function updateMarkers() {
    if (!markerLayer || !markerEls.size) return;
    const anchors = anchorsBySpace[activeSpace];
    for (const m of markers) {
      const el = markerEls.get(m.id);
      if (!el) continue;
      const a = anchors[m.id];
      if (!a) {
        el.hidden = true;
        continue;
      }
      a.getWorldPosition(tmpVec);
      tmpVec.project(camera);
      const behind = tmpVec.z > 1 || tmpVec.z < -1;
      const x = (tmpVec.x * 0.5 + 0.5) * width;
      const y = (-tmpVec.y * 0.5 + 0.5) * height;
      const off = x < -40 || x > width + 40 || y < -40 || y > height + 40;
      if (behind || off) {
        el.hidden = true;
      } else {
        el.hidden = false;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    }
  }

  function setActive(id) {
    activeId = id || '';
    markerEls.forEach((el, key) => el.classList.toggle('is-active', key === activeId));
  }

  // ------------------------------------------------------------- hover
  function setHover(id, fromMarker = false) {
    const next = id || null;
    if (next === (hoveredId || null)) {
      if (!fromMarker) onHoverObject(next);
      return;
    }
    hoveredId = next || '';
    markerEls.forEach((el, key) => el.classList.toggle('is-hover', key === hoveredId));
    canvas.style.cursor = dragging ? 'grabbing' : (hoveredId ? 'pointer' : 'grab');
    room.setHover(activeSpace === 'interior' ? hoveredId : '');
    onHover(hoveredId || null);
    onHoverObject(hoveredId || null);
  }

  // ------------------------------------------------------------- pointer events
  function setPointerNdc(ev) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick(ev) {
    setPointerNdc(ev);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(interactiveBySpace[activeSpace], true);
    for (const hit of hits) {
      const id = findHotspot(hit.object);
      if (id) return id;
    }
    return null;
  }

  function onPointerDown(ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    dragging = true;
    activePointer = ev.pointerId;
    dragMoved = 0;
    lastX = ev.clientX;
    lastY = ev.clientY;
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ }
    canvas.style.cursor = 'grabbing';
    gsap.killTweensOf(rig);
  }

  function onPointerMove(ev) {
    if (dragging && ev.pointerId === activePointer) {
      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      const s = SPACES[activeSpace];
      rig.theta -= dx * 0.0042;
      rig.elev += dy * 0.003;
      rig.theta = clamp(rig.theta, s.thetaRange[0], s.thetaRange[1]);
      rig.elev = clamp(rig.elev, s.elevRange[0], s.elevRange[1]);
      return;
    }
    if (ev.pointerType === 'touch') return;
    const now = performance.now();
    if (now - hoverThrottle < 70) return;
    hoverThrottle = now;
    const id = pick(ev);
    setHover(id, false);
  }

  function onPointerUp(ev) {
    if (!dragging || ev.pointerId !== activePointer) return;
    dragging = false;
    activePointer = null;
    try { canvas.releasePointerCapture(ev.pointerId); } catch (e) { /* noop */ }
    canvas.style.cursor = hoveredId ? 'pointer' : 'grab';
    if (dragMoved < 7) {
      const id = pick(ev) || (ev.target && ev.target.closest ? (ev.target.closest('.hotspot')?.dataset.id || null) : null);
      // null = clicked empty scenery; the app uses it to dismiss panels/bubbles.
      onHotspot(id || null);
    }
  }

  function onPointerCancel() {
    dragging = false;
    activePointer = null;
    canvas.style.cursor = hoveredId ? 'pointer' : 'grab';
  }

  function onPointerLeave() {
    if (!dragging) setHover(null, false);
  }

  function onWheel(ev) {
    ev.preventDefault();
    gsap.killTweensOf(rig);
    const s = SPACES[activeSpace];
    const factor = Math.exp((ev.deltaMode === 1 ? ev.deltaY * 18 : ev.deltaY) * 0.0009);
    rig.zoom = clamp(rig.zoom * factor, s.zoomRange[0], s.zoomRange[1]);
  }

  function onContextLost(ev) {
    ev.preventDefault();
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerCancel);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
  const onResize = () => resize();
  canvas.addEventListener('webglcontextlost', onContextLost);
  window.addEventListener('resize', onResize);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => resize());
    ro.observe(sceneRoot);
  }

  // ------------------------------------------------------------- render loop
  function frame(now) {
    if (!running || paused) return;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;

    sky.update(dt, elapsed);
    if (activeSpace === 'exterior') island.update(dt, elapsed);
    else room.update(dt, elapsed);

    updateCamera();
    renderer.render(scene, camera);
    updateMarkers();

    if (!firstFrameSent) {
      firstFrameSent = true;
      onFirstFrame();
    }
    frames++;
  }

  function start() {
    resize();
    applySpaceVisibility(activeSpace);
    Object.assign(rig, baseRig(activeSpace));
    applyDay(dayState.value);
    updateCamera();
    running = true;
    paused = false;
    lastTime = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    paused = false;
    cancelAnimationFrame(rafId);
  }

  // Freeze the loop while the tab is in the background, resume without a time jump.
  function onVisibilityChange() {
    if (!running) return;
    if (document.hidden) {
      if (paused) return;
      paused = true;
      cancelAnimationFrame(rafId);
    } else if (paused) {
      paused = false;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  function dispose() {
    stop();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('resize', onResize);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerCancel);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('wheel', onWheel);
    gsap.killTweensOf(rig);
    gsap.killTweensOf(dayState);
    room.dispose();
    renderer.dispose();
  }

  // Apply the initial time of day immediately (before first frame).
  resize();
  setTimeMode(timeMode, true);
  canvas.style.cursor = 'grab';

  return {
    start, stop, dispose, resize, relayout,
    enter, focus, resetFocus, setActive, setMarkers,
    setTimeMode, toggleTime, getTimeMode: () => timeMode,
    setSound: (on) => island.setSound(on),
    setCatVisible: (v) => {
      island.setCatVisible(v);
      if (!v && hoveredId === 'cat') setHover(null, false);
    },
    setHoodieColor: (hex) => room.setHoodieColor(hex),
    setHover,
    getSpace: () => activeSpace,
    getRenderer: () => renderer,
  };
}
