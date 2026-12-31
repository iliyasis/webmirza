import * as THREE from 'three';
import { add, anchor, basic, damp, group, rbox, seeded, standard } from './utils.js';
import { createCharacter } from './Character.js';

function canvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function monitorTexture() {
  return canvasTexture(768, 480, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1d2648');
    bg.addColorStop(0.55, '#3d3774');
    bg.addColorStop(1, '#6b4d92');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    // soft glow blobs
    const glow = ctx.createRadialGradient(w * 0.8, h * 0.2, 10, w * 0.8, h * 0.2, 260);
    glow.addColorStop(0, 'rgba(255,190,120,0.45)');
    glow.addColorStop(1, 'rgba(255,190,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // desktop icons
    [[700, 70, '#f6b45c'], [700, 150, '#67c3cb'], [700, 230, '#ee8a6e']].forEach(([x, y, c]) => {
      roundRect(ctx, x - 22, y - 20, 44, 40, 12);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fill();
      roundRect(ctx, x - 12, y - 12, 24, 12, 5);
      ctx.fillStyle = c;
      ctx.fill();
      roundRect(ctx, x - 12, y + 4, 24, 6, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fill();
    });

    // main window
    roundRect(ctx, 46, 58, 560, 330, 26);
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.stroke();
    // title bar
    roundRect(ctx, 46, 58, 560, 48, 26);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fill();
    [['#ee8a6e', 78], ['#f6b45c', 104], ['#67c3cb', 130]].forEach(([c, x]) => {
      ctx.beginPath();
      ctx.arc(x, 82, 8, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = '#fff8ea';
    ctx.font = '600 21px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillText('WebMirza OS', 160, 89);

    // hero pane
    roundRect(ctx, 76, 132, 250, 150, 20);
    ctx.fillStyle = 'rgba(255,230,180,0.16)';
    ctx.fill();
    ctx.fillStyle = '#ffe9b8';
    ctx.font = '700 40px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillText('Hello!', 100, 190);
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '500 19px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillText('pick a project', 100, 224);
    ctx.fillText('and poke around', 100, 250);
    roundRect(ctx, 100, 262, 112, 8, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fill();

    // code pane
    roundRect(ctx, 346, 132, 234, 214, 20);
    ctx.fillStyle = 'rgba(15,20,40,0.55)';
    ctx.fill();
    const bars = [
      [26, '#f6b45c', 70], [26 + 22, '#8c9ad0', 40], [26 + 22, '#67c3cb', 110], [26 + 44, '#ee8a6e', 86],
      [26 + 66, '#8c9ad0', 56], [26 + 66, '#f6b45c', 96], [26 + 88, '#67c3cb', 64], [26 + 110, '#8c9ad0', 118],
    ];
    bars.forEach(([y, c, ww]) => {
      roundRect(ctx, 370, 152 + y, ww, 10, 5);
      ctx.fillStyle = c;
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // lower strip
    roundRect(ctx, 76, 302, 504, 60, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ['#f6b45c', '#67c3cb', '#ee8a6e', '#b39ae8'].forEach((c, i) => {
      roundRect(ctx, 96 + i * 118, 318, 96, 28, 12);
      ctx.fillStyle = c;
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // taskbar
    roundRect(ctx, 46, 420, 676, 42, 21);
    ctx.fillStyle = 'rgba(12,16,36,0.6)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(74, 441, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#ee8a6e';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '500 17px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillText('start', 94, 447);
    ctx.fillText('12:30', 650, 447);
  });
}

function corkTexture() {
  return canvasTexture(640, 340, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#d3a169');
    g.addColorStop(1, '#b98555');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    let s = 11;
    const rnd = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 0.6 + rnd() * 2.2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,236,200,0.16)' : 'rgba(80,50,25,0.16)';
      ctx.fill();
    }
    // soft inner shadow
    const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.65);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(60,30,10,0.28)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
  });
}

function posterTexture() {
  return canvasTexture(300, 420, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2f3f74');
    g.addColorStop(0.6, '#57508f');
    g.addColorStop(1, '#e58a72');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // planet
    ctx.beginPath();
    ctx.arc(160, 170, 62, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd48a';
    ctx.fill();
    ctx.save();
    ctx.translate(160, 170);
    ctx.rotate(-0.4);
    ctx.beginPath();
    ctx.ellipse(0, 0, 104, 26, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#fff3d0';
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#fff6e6';
    [[44, 60, 3], [240, 50, 2], [70, 120, 2], [250, 130, 3], [40, 230, 2], [230, 270, 2]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#fff6e6';
    ctx.textAlign = 'center';
    ctx.font = '700 38px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillText('stay', 150, 318);
    ctx.fillText('curious', 150, 360);
    ctx.font = '600 15px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillStyle = 'rgba(255,246,230,0.75)';
    ctx.fillText('webmirza', 150, 394);
  });
}

function windowTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#6fb4e6');
    g.addColorStop(0.55, '#b9def5');
    g.addColorStop(1, '#ffe1bd');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    [[58, 170, 34, 16], [90, 158, 30, 20], [124, 172, 36, 15], [188, 96, 26, 12], [210, 88, 22, 14], [90, 82, 20, 10]].forEach(([x, y, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

function shadowize(obj) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return obj;
}

export function createRoom(options) {
  const { tier = 'high', shadows = true, appearance = {}, reducedMotion = false } = options;
  const root = group(null, { name: 'room' });
  const rand = seeded(4242);

  // ---------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight(0xfff1dd, 0x8a6b57, 0.9);
  root.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0d8, 1.75);
  key.position.set(4.2, 7.5, 6.5);
  key.target.position.set(0, 1.1, -0.8);
  key.castShadow = shadows;
  if (shadows) {
    const size = tier === 'high' ? 2048 : 1024;
    key.shadow.mapSize.set(size, size);
    key.shadow.camera.left = -6.5;
    key.shadow.camera.right = 6.5;
    key.shadow.camera.top = 6.5;
    key.shadow.camera.bottom = -5;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 26;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.03;
  }
  root.add(key);
  root.add(key.target);

  // ------------------------------------------------------------------ theme tracks
  const colorTracks = [];
  const scalarTracks = [];
  const opacityTracks = [];
  const trackColor = (mat, prop, dayHex, nightHex) => {
    colorTracks.push({ mat, prop, day: new THREE.Color(dayHex), night: new THREE.Color(nightHex) });
    mat[prop].set(dayHex);
  };
  const trackScalar = (obj, prop, day, night) => {
    scalarTracks.push({ obj, prop, day, night });
    obj[prop] = day;
  };
  const trackOpacity = (mat, day, night) => {
    opacityTracks.push({ mat, day, night });
    mat.opacity = day;
  };

  // ------------------------------------------------------------------ shell
  const wallMat = standard(0xf6e6cf, { roughness: 0.95 });
  const wallAccent = standard(0xecd7b8, { roughness: 0.95 });
  const trimMat = standard(0xfff6e8, { roughness: 0.9 });
  const woodMat = standard(0xc48e5f, { roughness: 0.88 });
  const woodDark = standard(0x9d6f4c, { roughness: 0.9 });
  const coralMat = standard(0xe88366, { roughness: 0.85 });
  const tealMat = standard(0x3f7f86, { roughness: 0.7 });
  const mustardMat = standard(0xecb049, { roughness: 0.75 });
  const creamMat = standard(0xfff3e0, { roughness: 0.9 });

  const shell = group(root);
  // floor planks
  const plankColors = [0xd9a877, 0xd09d6c, 0xddb083, 0xd5a271];
  for (let i = 0; i < 8; i++) {
    add(shell, rbox(1.1, 0.14, 5.5, 0.05, 2), standard(plankColors[i % 4], { roughness: 0.86 }), {
      pos: [-3.85 + i * 1.1, -0.07, 0], cast: false, receive: true,
    });
  }
  // base slab edge
  add(shell, rbox(8.86, 0.2, 5.72, 0.08, 2), woodDark, { pos: [0, -0.2, 0], cast: false, receive: true });

  // walls
  add(shell, rbox(8.86, 4.62, 0.3, 0.1, 2), wallMat, { pos: [0, 2.31, -2.64], receive: true });
  add(shell, rbox(0.3, 4.62, 5.6, 0.1, 2), wallMat, { pos: [-4.26, 2.31, 0.06], receive: true });
  // top trims of the cutaway
  add(shell, rbox(8.98, 0.16, 0.42, 0.07), trimMat, { pos: [0, 4.64, -2.64] });
  add(shell, rbox(0.42, 0.16, 5.72, 0.07), trimMat, { pos: [-4.26, 4.64, 0.06] });
  add(shell, rbox(0.34, 4.68, 0.34, 0.1), trimMat, { pos: [-4.26, 2.32, -2.64] });

  // wainscot panels + baseboards
  const wainMat = standard(0xefdcc0, { roughness: 0.95 });
  add(shell, rbox(8.2, 0.86, 0.06, 0.03), wainMat, { pos: [0, 0.56, -2.475], receive: true });
  add(shell, rbox(0.06, 0.86, 5.2, 0.03), wainMat, { pos: [-4.085, 0.56, 0.08], receive: true });
  add(shell, rbox(8.3, 0.2, 0.1, 0.05), trimMat, { pos: [0, 0.1, -2.44] });
  add(shell, rbox(0.1, 0.2, 5.3, 0.05), trimMat, { pos: [-4.05, 0.1, 0.08] });
  add(shell, rbox(8.3, 0.07, 0.09, 0.03), trimMat, { pos: [0, 1.0, -2.445] });
  add(shell, rbox(0.09, 0.07, 5.3, 0.03), trimMat, { pos: [-4.055, 1.0, 0.08] });

  // cutaway front edge walls (thin low stubs for depth)
  add(shell, rbox(8.9, 0.28, 0.24, 0.08), trimMat, { pos: [0, -0.02, 2.78] });
  add(shell, rbox(0.24, 0.28, 5.6, 0.08), trimMat, { pos: [4.33, -0.02, 0.02] });

  // rug
  const rug = group(root);
  add(rug, new THREE.CircleGeometry(2.05, 44), standard(0xf0b28c, { roughness: 0.98 }), { pos: [0.15, 0.012, -0.15], rot: [-Math.PI / 2, 0, 0], receive: true, cast: false });
  add(rug, new THREE.RingGeometry(1.35, 1.72, 44), standard(0xfbe6c8, { roughness: 0.98 }), { pos: [0.15, 0.018, -0.15], rot: [-Math.PI / 2, 0, 0], receive: true, cast: false });
  add(rug, new THREE.CircleGeometry(0.72, 36), standard(0xe58c70, { roughness: 0.98 }), { pos: [0.15, 0.024, -0.15], rot: [-Math.PI / 2, 0, 0], receive: true, cast: false });

  // ------------------------------------------------------------------ window
  const windowGroup = group(root, { pos: [-2.5, 2.62, -2.46] });
  windowGroup.userData.hotspotId = 'window';
  add(windowGroup, rbox(1.72, 1.9, 0.16, 0.09, 3), trimMat, { pos: [0, 0, 0.04] });
  const windowSkyMat = new THREE.MeshBasicMaterial({ map: windowTexture() });
  trackColor(windowSkyMat, 'color', 0xffffff, 0x6f7bd4);
  add(windowGroup, new THREE.PlaneGeometry(1.36, 1.54), windowSkyMat, { pos: [0, 0, 0.125] });
  // sun / moon inside the window picture
  const skySunMat = new THREE.MeshBasicMaterial({ color: 0xfff3c2, transparent: true, opacity: 0.95, depthWrite: false });
  trackOpacity(skySunMat, 0.95, 0);
  add(windowGroup, new THREE.CircleGeometry(0.22, 26), skySunMat, { pos: [0.34, 0.36, 0.132] });
  const skyMoonMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc, transparent: true, opacity: 0, depthWrite: false });
  trackOpacity(skyMoonMat, 0, 1);
  add(windowGroup, new THREE.CircleGeometry(0.19, 26), skyMoonMat, { pos: [-0.3, 0.4, 0.134] });
  add(windowGroup, new THREE.CircleGeometry(0.06, 18), new THREE.MeshBasicMaterial({ color: 0xdfd8c8, transparent: true, opacity: 0 }), { pos: [-0.24, 0.44, 0.135] });
  const windowStarMats = [];
  [[-0.45, 0.15, 0.03], [-0.05, 0.5, 0.022], [0.45, 0.05, 0.026], [0.12, 0.2, 0.018], [-0.5, -0.25, 0.02], [0.25, -0.35, 0.016]].forEach(([x, y, r]) => {
    const m = new THREE.MeshBasicMaterial({ color: 0xfff8e0, transparent: true, opacity: 0, depthWrite: false });
    trackOpacity(m, 0, 0.95);
    windowStarMats.push(m);
    add(windowGroup, new THREE.CircleGeometry(r, 10), m, { pos: [x, y, 0.136] });
  });
  // mullions
  add(windowGroup, rbox(0.075, 1.6, 0.08, 0.03), trimMat, { pos: [0, 0, 0.17] });
  add(windowGroup, rbox(1.42, 0.075, 0.08, 0.03), trimMat, { pos: [0, 0.02, 0.17] });
  // glass sheen
  add(windowGroup, rbox(1.36, 1.54, 0.02, 0.02), new THREE.MeshStandardMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.16, roughness: 0.1, depthWrite: false }), { pos: [0, 0, 0.155] });
  // sill + curtains
  add(windowGroup, rbox(2.0, 0.15, 0.4, 0.07), trimMat, { pos: [0, -1.02, 0.2] });
  add(windowGroup, new THREE.CylinderGeometry(0.035, 0.035, 2.25, 10), woodDark, { pos: [0, 1.08, 0.22], rot: [0, 0, Math.PI / 2] });
  [-1, 1].forEach((side) => {
    const curtain = add(windowGroup, rbox(0.34, 2.0, 0.1, 0.09, 3), coralMat, { pos: [side * 0.92, 0.02, 0.24], cast: true });
    curtain.rotation.y = side * -0.14;
    add(windowGroup, new THREE.SphereGeometry(0.07, 12, 10), woodMat, { pos: [side * 1.1, 1.08, 0.22] });
    add(windowGroup, rbox(0.24, 0.3, 0.05, 0.04), coralMat, { pos: [side * 0.72, 0.36, 0.26], rot: [0, 0, side * -0.2], cast: false });
  });
  // tiny cactus on the sill
  add(windowGroup, new THREE.CylinderGeometry(0.09, 0.075, 0.16, 12), standard(0xd98565, { roughness: 0.9 }), { pos: [-0.62, -0.87, 0.19] });
  add(windowGroup, new THREE.CapsuleGeometry(0.06, 0.16, 4, 10), standard(0x7dab6f, { roughness: 0.9 }), { pos: [-0.62, -0.66, 0.19] });
  add(windowGroup, new THREE.CapsuleGeometry(0.04, 0.08, 4, 8), standard(0x7dab6f, { roughness: 0.9 }), { pos: [-0.54, -0.72, 0.19], rot: [0, 0, -0.8] });

  // ------------------------------------------------------------------ poster
  const poster = group(root, { pos: [-0.95, 2.7, -2.46] });
  add(poster, rbox(0.72, 0.96, 0.06, 0.04), woodDark, { pos: [0, 0, 0.03] });
  add(poster, new THREE.PlaneGeometry(0.62, 0.86), new THREE.MeshBasicMaterial({ map: posterTexture() }), { pos: [0, 0, 0.065] });

  // ------------------------------------------------------------------ corkboard
  const board = group(root, { pos: [0.95, 3.07, -2.46] });
  board.userData.hotspotId = 'board';
  add(board, rbox(2.42, 1.28, 0.08, 0.06, 2), woodMat, { pos: [0, 0, 0.02] });
  add(board, new THREE.PlaneGeometry(2.24, 1.1), new THREE.MeshStandardMaterial({ map: corkTexture(), roughness: 0.95 }), { pos: [0, 0, 0.066] });
  const noteColors = [0xfff2b8, 0xffd9c9, 0xc9ecf0, 0xe2d6ff, 0xd4efc4, 0xffe6f0, 0xfff8ea];
  const noteSpecs = [
    [-0.85, 0.26, 0.13, 0.34, 0.34], [-0.42, 0.3, -0.08, 0.3, 0.3], [0.0, 0.2, 0.06, 0.36, 0.42],
    [0.5, 0.3, -0.12, 0.28, 0.3], [0.86, 0.18, 0.1, 0.32, 0.36], [-0.7, -0.26, 0.05, 0.42, 0.3],
    [-0.18, -0.28, -0.06, 0.34, 0.3], [0.36, -0.24, 0.09, 0.38, 0.32], [0.84, -0.3, -0.05, 0.28, 0.28],
  ];
  noteSpecs.forEach(([x, y, rot, w, h], i) => {
    const note = group(board, { pos: [x, y, 0.08 + (i % 3) * 0.006], rot: [0, 0, rot] });
    add(note, rbox(w, h, 0.016, 0.012, 2), standard(noteColors[i % noteColors.length], { roughness: 0.92 }), { pos: [0, 0, 0], cast: false });
    add(note, new THREE.SphereGeometry(0.032, 10, 8), standard([0xe0705a, 0x3f7f86, 0xecb049][i % 3], { roughness: 0.5 }), { pos: [0, h * 0.28, 0.032], cast: false });
    // scribbled lines
    for (let l = 0; l < 3; l++) {
      add(note, rbox(w * (0.62 - l * 0.1), 0.022, 0.008, 0.006, 1), standard(0x6b6072, { roughness: 0.9 }), { pos: [-w * 0.05, h * 0.06 - l * 0.07, 0.016], cast: false });
    }
  });
  // one tiny polaroid
  const photo = group(board, { pos: [0.02, -0.02, 0.1], rot: [0, 0, -0.06] });
  add(photo, rbox(0.34, 0.4, 0.02, 0.02, 2), standard(0xfffdf8, { roughness: 0.85 }), { cast: false });
  add(photo, rbox(0.26, 0.22, 0.012, 0.015, 2), standard(0x8fc7e8, { roughness: 0.85 }), { pos: [0, 0.06, 0.018], cast: false });
  add(photo, new THREE.CircleGeometry(0.06, 16), new THREE.MeshBasicMaterial({ color: 0xffd47c }), { pos: [0.05, 0.09, 0.026], cast: false });
  add(photo, rbox(0.3, 0.07, 0.03, 0.03, 2), standard(0x79b06b, { roughness: 0.9 }), { pos: [0, -0.12, 0.012], cast: false });
  add(photo, new THREE.SphereGeometry(0.03, 8, 8), tealMat, { pos: [0, 0.215, 0.03], cast: false });

  // ------------------------------------------------------------------ bookshelf (left wall, faces +x)
  const shelf = group(root, { pos: [-3.86, 0, -0.9], rot: [0, Math.PI / 2, 0] });
  shelf.userData.hotspotId = 'robot';
  const shelfWood = standard(0xb9835a, { roughness: 0.9 });
  const shelfBack = standard(0x8f674a, { roughness: 0.95 });
  add(shelf, rbox(1.8, 2.3, 0.06, 0.04), shelfBack, { pos: [0, 1.15, -0.2], cast: false, receive: true });
  [-0.86, 0.86].forEach((x) => add(shelf, rbox(0.1, 2.34, 0.46, 0.04), shelfWood, { pos: [x, 1.17, 0], cast: true, receive: true }));
  [0.05, 0.62, 1.19, 1.76, 2.32].forEach((y) => add(shelf, rbox(1.76, 0.09, 0.46, 0.035), shelfWood, { pos: [0, y, 0], cast: true, receive: true }));
  // books
  const bookPalette = [0xe8795a, 0xecb049, 0x3f7f86, 0x7c6bd6, 0x8fbd7a, 0xf29bb0, 0xfff1dc, 0x5d7bb8, 0xd98a5f];
  const shelfLevels = [0.095, 0.665, 1.235, 1.805];
  shelfLevels.forEach((baseY, row) => {
    let x = -0.74 + rand() * 0.06;
    const count = 6 + Math.floor(rand() * 4);
    for (let i = 0; i < count && x < 0.72; i++) {
      const w = 0.07 + rand() * 0.07;
      const h = 0.32 + rand() * 0.18;
      const d = 0.26 + rand() * 0.08;
      const mat = standard(bookPalette[Math.floor(rand() * bookPalette.length)], { roughness: 0.88 });
      const b = add(shelf, rbox(w, h, d, 0.02, 2), mat, { pos: [x + w / 2, baseY + h / 2, 0.03], cast: true, receive: true });
      if (rand() > 0.72) {
        b.rotation.z = (rand() - 0.5) * 0.24;
        b.position.x += 0.04;
      }
      x += w + 0.012 + (rand() > 0.85 ? 0.08 : 0);
    }
    // horizontal stack / object on some shelves
    if (row === 1) {
      add(shelf, rbox(0.62, 0.08, 0.28, 0.03), standard(0x7c6bd6, { roughness: 0.85 }), { pos: [0.36, baseY + 0.06, 0.04], cast: true });
      add(shelf, new THREE.CylinderGeometry(0.12, 0.1, 0.2, 14), standard(0xe88366, { roughness: 0.8 }), { pos: [0.4, baseY + 0.3, 0.03], cast: true });
      add(shelf, new THREE.IcosahedronGeometry(0.16, 1), standard(0x7dab6f, { roughness: 0.9, flatShading: true }), { pos: [0.4, baseY + 0.52, 0.03], cast: true });
    }
    if (row === 2) {
      add(shelf, new THREE.SphereGeometry(0.13, 16, 12), standard(0x8fd0e8, { roughness: 0.25 }), { pos: [0.42, baseY + 0.15, 0.04], cast: true });
      add(shelf, new THREE.TorusGeometry(0.16, 0.028, 8, 24), standard(0xecb049, { roughness: 0.5 }), { pos: [0.42, baseY + 0.15, 0.04], rot: [Math.PI / 2, 0, 0], cast: true });
    }
    if (row === 3) {
      const trophy = group(shelf, { pos: [0.36, baseY, 0.03] });
      add(trophy, rbox(0.26, 0.07, 0.2, 0.03), woodDark, { pos: [0, 0.035, 0] });
      add(trophy, new THREE.CylinderGeometry(0.03, 0.05, 0.14, 10), standard(0xf0b74d, { roughness: 0.35, metalness: 0.4 }), { pos: [0, 0.14, 0] });
      add(trophy, new THREE.CylinderGeometry(0.13, 0.06, 0.18, 14), standard(0xf0b74d, { roughness: 0.35, metalness: 0.4 }), { pos: [0, 0.3, 0] });
    }
  });
  // plant on top of the shelf
  add(shelf, new THREE.CylinderGeometry(0.17, 0.13, 0.26, 14), standard(0xe88366, { roughness: 0.88 }), { pos: [-0.3, 2.48, 0.02], cast: true });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = add(shelf, new THREE.SphereGeometry(0.17, 12, 10), standard(i % 2 ? 0x7dab6f : 0x93c482, { roughness: 0.9, flatShading: true }), {
      pos: [-0.3 + Math.cos(a) * 0.16, 2.72 + (i % 2) * 0.12, 0.02 + Math.sin(a) * 0.12], scale: [1, 1.25, 1], rot: [0, a, 0.3], cast: true,
    });
    leaf.castShadow = false;
  }

  // ------------------------------------------------------------------ desk
  const desk = group(root);
  add(desk, rbox(3.2, 0.14, 1.3, 0.07, 3), woodMat, { pos: [0.95, 1.0, -1.86], cast: true, receive: true });
  add(desk, rbox(3.2, 0.06, 1.22, 0.03, 2), creamMat, { pos: [0.95, 0.955, -1.86], cast: false, receive: true });
  // legs
  [[-0.48, -2.36], [-0.48, -1.36]].forEach(([x, z]) => add(desk, new THREE.CylinderGeometry(0.055, 0.045, 0.95, 10), woodDark, { pos: [x, 0.475, z], cast: true }));
  // drawer pedestal
  add(desk, rbox(0.78, 0.9, 1.08, 0.06, 3), tealMat, { pos: [2.14, 0.47, -1.9], cast: true, receive: true });
  [0.68, 0.4, 0.12].forEach((y) => {
    add(desk, rbox(0.66, 0.22, 0.06, 0.04, 2), standard(0x4f939a, { roughness: 0.7 }), { pos: [2.14, y, -1.34], cast: false });
    add(desk, rbox(0.2, 0.045, 0.05, 0.02), mustardMat, { pos: [2.14, y + 0.02, -1.3], cast: false });
  });
  // small stack of books on the left edge of the desk
  add(desk, rbox(0.5, 0.09, 0.38, 0.03), standard(0x7c6bd6, { roughness: 0.85 }), { pos: [-0.3, 1.12, -2.15], rot: [0, 0.15, 0], cast: true });
  add(desk, rbox(0.44, 0.08, 0.34, 0.03), standard(0xe8795a, { roughness: 0.85 }), { pos: [-0.28, 1.2, -2.15], rot: [0, -0.1, 0], cast: true });

  // --- monitor
  const monitor = group(root, { pos: [0.95, 1.07, -2.02] });
  monitor.userData.hotspotId = 'monitor';
  add(monitor, new THREE.CylinderGeometry(0.3, 0.34, 0.06, 26), standard(0xdfe3ec, { roughness: 0.55 }), { pos: [0, 0.03, 0], cast: true, receive: true });
  add(monitor, rbox(0.13, 0.42, 0.1, 0.05), standard(0xdadfe8, { roughness: 0.55 }), { pos: [0, 0.27, -0.04], cast: true });
  const screenPivot = group(monitor, { pos: [0, 0.68, 0.0], rot: [-0.04, -0.05, 0] });
  add(screenPivot, rbox(1.56, 1.0, 0.1, 0.07, 4), standard(0x2f3550, { roughness: 0.5 }), { cast: true });
  const screenMat = new THREE.MeshBasicMaterial({ map: monitorTexture() });
  trackColor(screenMat, 'color', 0xd9dbe6, 0xffffff);
  add(screenPivot, new THREE.PlaneGeometry(1.4, 0.84), screenMat, { pos: [0, 0.01, 0.054] });
  add(screenPivot, new THREE.CircleGeometry(0.018, 10), basic(0x8fd0e8), { pos: [0, -0.45, 0.054] });
  const monitorLight = new THREE.PointLight(0x8fd8ff, 0.9, 5.5, 2);
  monitorLight.position.set(0, 0.72, 0.75);
  monitor.add(monitorLight);

  // --- keyboard + mouse
  add(root, rbox(0.86, 0.05, 0.3, 0.04), standard(0xf1e9dc, { roughness: 0.7 }), { pos: [0.92, 1.1, -1.42], rot: [0, 0.03, 0], cast: true });
  [0, 1, 2].forEach((r) => add(root, rbox(0.74, 0.022, 0.05, 0.02), standard(0xd9cfc0, { roughness: 0.8 }), { pos: [0.92, 1.13, -1.5 + r * 0.075], cast: false }));
  add(root, new THREE.SphereGeometry(0.085, 14, 10), standard(0xf6efe4, { roughness: 0.65 }), { pos: [1.56, 1.12, -1.44], scale: [1, 0.62, 1.45], cast: true });

  // --- mug
  const mug = group(root, { pos: [0.12, 1.07, -1.52] });
  add(mug, new THREE.CylinderGeometry(0.115, 0.1, 0.22, 18), coralMat, { pos: [0, 0.11, 0], cast: true });
  add(mug, new THREE.CylinderGeometry(0.095, 0.095, 0.02, 16), standard(0x6b4630, { roughness: 0.4 }), { pos: [0, 0.21, 0], cast: false });
  add(mug, new THREE.TorusGeometry(0.085, 0.028, 8, 18, Math.PI * 1.2), coralMat, { pos: [0.13, 0.12, 0], rot: [0, 0, -Math.PI * 0.6], cast: true });

  // --- notebook (hotspot)
  const notebook = group(root, { pos: [-0.22, 1.09, -1.55], rot: [0, 0.22, 0] });
  notebook.userData.hotspotId = 'notebook';
  add(notebook, rbox(1.04, 0.035, 0.42, 0.02, 2), coralMat, { pos: [0, 0.012, 0], cast: true });
  const pageMat = standard(0xfff7e6, { roughness: 0.9 });
  const pageL = add(notebook, rbox(0.48, 0.035, 0.38, 0.02, 2), pageMat, { pos: [-0.25, 0.05, 0], cast: false });
  pageL.rotation.z = 0.06;
  const pageR = add(notebook, rbox(0.48, 0.035, 0.38, 0.02, 2), pageMat, { pos: [0.25, 0.05, 0], cast: false });
  pageR.rotation.z = -0.06;
  add(notebook, rbox(0.03, 0.03, 0.4, 0.012, 2), tealMat, { pos: [0, 0.055, 0], cast: false });
  for (let i = 0; i < 3; i++) {
    add(notebook, rbox(0.3, 0.012, 0.025, 0.006, 1), standard(0x7d718a, { roughness: 0.9 }), { pos: [-0.27, 0.077, -0.1 + i * 0.085], cast: false });
    add(notebook, rbox(0.24, 0.012, 0.025, 0.006, 1), standard(0x7d718a, { roughness: 0.9 }), { pos: [0.25, 0.077, -0.1 + i * 0.085], cast: false });
  }
  add(notebook, new THREE.CylinderGeometry(0.028, 0.028, 0.62, 10), mustardMat, { pos: [0.05, 0.1, 0.13], rot: [0, 0.35, Math.PI / 2], cast: true });
  add(notebook, new THREE.ConeGeometry(0.028, 0.09, 10), standard(0xf6dab2, { roughness: 0.8 }), { pos: [0.4, 0.1, 0.005], rot: [0, 0.35, -Math.PI / 2], cast: false });

  // --- robot buddy (hotspot)
  const robot = group(root, { pos: [2.08, 1.07, -1.88], rot: [0, -0.32, 0] });
  robot.userData.hotspotId = 'robot';
  const robotTeal = standard(0x5fb2ba, { roughness: 0.55 });
  const robotDark = standard(0x3a747c, { roughness: 0.6 });
  add(robot, rbox(0.42, 0.07, 0.34, 0.04), robotDark, { pos: [0, 0.035, 0], cast: true });
  [-1, 1].forEach((s) => add(robot, rbox(0.12, 0.1, 0.2, 0.05), robotDark, { pos: [s * 0.13, 0.1, 0.02], cast: true }));
  add(robot, rbox(0.42, 0.36, 0.34, 0.12, 4), creamMat, { pos: [0, 0.36, 0], cast: true });
  add(robot, rbox(0.36, 0.32, 0.12, 0.1, 3), creamMat, { pos: [0, 0.36, 0.06], cast: false });
  add(robot, new THREE.SphereGeometry(0.075, 12, 10), coralMat, { pos: [0, 0.44, 0.19], cast: false });
  add(robot, new THREE.SphereGeometry(0.04, 10, 8), mustardMat, { pos: [-0.1, 0.32, 0.19], cast: false });
  add(robot, new THREE.SphereGeometry(0.04, 10, 8), standard(0x7c6bd6, { roughness: 0.6 }), { pos: [0.1, 0.32, 0.19], cast: false });
  [-1, 1].forEach((s) => {
    const arm = add(robot, new THREE.CapsuleGeometry(0.065, 0.2, 5, 10), robotTeal, { pos: [s * 0.3, 0.36, 0.02], rot: [0, 0, s * -0.75], cast: true });
    arm.castShadow = false;
  });
  const robotHead = group(robot, { pos: [0, 0.72, 0] });
  add(robotHead, rbox(0.5, 0.36, 0.38, 0.13, 4), robotTeal, { cast: true });
  add(robotHead, rbox(0.38, 0.22, 0.06, 0.08, 3), standard(0x233154, { roughness: 0.4 }), { pos: [0, 0.0, 0.175], cast: false });
  const robotEyeMat = new THREE.MeshBasicMaterial({ color: 0x8cf0f0 });
  trackColor(robotEyeMat, 'color', 0x7fdcdc, 0xa8fbff);
  [-1, 1].forEach((s) => {
    const eye = add(robotHead, new THREE.SphereGeometry(0.055, 12, 10), robotEyeMat, { pos: [s * 0.085, 0.01, 0.2], scale: [1, 1.25, 0.5], cast: false });
    eye.userData.eye = true;
  });
  add(robotHead, rbox(0.11, 0.03, 0.04, 0.015), robotEyeMat, { pos: [0, -0.07, 0.2], cast: false });
  [-1, 1].forEach((s) => add(robotHead, new THREE.CylinderGeometry(0.07, 0.07, 0.08, 12), robotDark, { pos: [s * 0.27, 0, 0], rot: [0, 0, Math.PI / 2], cast: false }));
  add(robotHead, new THREE.CylinderGeometry(0.02, 0.02, 0.16, 8), robotDark, { pos: [0, 0.25, 0], cast: false });
  const robotTip = add(robotHead, new THREE.SphereGeometry(0.055, 12, 10), mustardMat, { pos: [0, 0.35, 0], cast: false });
  const robotEyes = robotHead.children.filter((c) => c.userData.eye);
  const robotLight = new THREE.PointLight(0x8fe6ff, 0.6, 2.2, 2);
  robotLight.position.set(0, 0.72, 0.5);
  robot.add(robotLight);

  // --- desk lamp
  const lamp = group(root, { pos: [2.34, 1.07, -2.18] });
  add(lamp, new THREE.CylinderGeometry(0.16, 0.19, 0.06, 20), tealMat, { pos: [0, 0.03, 0], cast: true });
  add(lamp, new THREE.CylinderGeometry(0.03, 0.03, 0.62, 10), tealMat, { pos: [0.02, 0.36, 0], rot: [0, 0, 0.14], cast: true });
  add(lamp, new THREE.CylinderGeometry(0.028, 0.028, 0.62, 10), tealMat, { pos: [-0.2, 0.86, 0.08], rot: [0.3, 0, 1.1], cast: true });
  const shade = add(lamp, new THREE.ConeGeometry(0.24, 0.3, 20, 1, true), standard(0xecb049, { roughness: 0.6, side: THREE.DoubleSide }), { pos: [-0.42, 1.0, 0.16], rot: [0.25, 0, 0.5], cast: true });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff0c8 });
  trackColor(bulbMat, 'color', 0xffe6b8, 0xfff6d8);
  add(lamp, new THREE.SphereGeometry(0.1, 16, 12), bulbMat, { pos: [-0.44, 0.93, 0.17], cast: false });
  const lampLight = new THREE.PointLight(0xffbe6e, 1.1, 8, 2);
  lampLight.position.set(-0.55, 0.82, 0.35);
  root.add(lampLight);
  // light cone helper
  const lampConeMat = new THREE.MeshBasicMaterial({ color: 0xffd58a, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  trackOpacity(lampConeMat, 0.06, 0.2);
  const cone = add(lamp, new THREE.ConeGeometry(0.95, 1.7, 24, 1, true), lampConeMat, { pos: [-0.78, 0.12, 0.68], rot: [0.12, 0, 0.42], cast: false });
  cone.renderOrder = 4;

  // --- framed photo on desk (left of monitor)
  const frame = group(root, { pos: [-0.42, 1.07, -1.98], rot: [0, 0.36, 0] });
  add(frame, rbox(0.34, 0.42, 0.05, 0.03), woodMat, { pos: [0, 0.21, 0], rot: [-0.1, 0, 0], cast: true });
  add(frame, rbox(0.26, 0.3, 0.02, 0.02), standard(0xfff1d6, { roughness: 0.9 }), { pos: [0, 0.22, 0.025], rot: [-0.1, 0, 0], cast: false });
  add(frame, new THREE.IcosahedronGeometry(0.07, 1), standard(0xf1a35d, { roughness: 0.9 }), { pos: [0.0, 0.2, 0.045], cast: false });
  add(frame, new THREE.SphereGeometry(0.05, 10, 8), standard(0xf1a35d, { roughness: 0.9 }), { pos: [0.03, 0.27, 0.05], scale: [1, 0.9, 0.5], cast: false });

  // ------------------------------------------------------------------ character (Mini Mirza)
  const character = createCharacter({ hoodieColor: appearance.hoodie_color || '#e3a43b' });
  character.group.position.set(-1.5, 0, -0.62);
  character.group.rotation.y = 0.34;
  root.add(character.group);

  // ------------------------------------------------------------------ bean bag + floor lamp + plant
  const beanBag = group(root, { pos: [3.05, 0, 1.15] });
  const beanMat = standard(0xecb049, { roughness: 0.95 });
  add(beanBag, new THREE.SphereGeometry(0.68, 24, 18), beanMat, { pos: [0, 0.36, 0], scale: [1.15, 0.62, 1.05], cast: true, receive: true });
  add(beanBag, new THREE.SphereGeometry(0.5, 20, 14), standard(0xf2be5c, { roughness: 0.95 }), { pos: [-0.1, 0.62, -0.2], scale: [1.05, 0.5, 0.9], rot: [0.2, 0, -0.15], cast: true });
  const cushion = add(beanBag, rbox(0.62, 0.16, 0.5, 0.12, 3), coralMat, { pos: [-0.5, 0.2, 0.42], rot: [0.1, 0.5, 0.12], cast: true });
  cushion.receiveShadow = true;

  // floor lamp near the right back corner
  const floorLamp = group(root, { pos: [3.7, 0, -1.7] });
  add(floorLamp, new THREE.CylinderGeometry(0.26, 0.3, 0.07, 20), woodDark, { pos: [0, 0.035, 0], cast: true });
  add(floorLamp, new THREE.CylinderGeometry(0.035, 0.04, 2.25, 10), woodDark, { pos: [0, 1.15, 0], cast: true });
  const floorShadeMat = standard(0xf3d7a6, { roughness: 0.9, side: THREE.DoubleSide });
  trackColor(floorShadeMat, 'emissive', 0x4a3418, 0xffb866);
  const floorShade = add(floorLamp, new THREE.CylinderGeometry(0.24, 0.42, 0.5, 22, 1, true), floorShadeMat, { pos: [0, 2.38, 0], cast: true });
  floorShade.receiveShadow = false;
  const floorBulbMat = new THREE.MeshBasicMaterial({ color: 0xfff0c8 });
  add(floorLamp, new THREE.SphereGeometry(0.13, 14, 10), floorBulbMat, { pos: [0, 2.24, 0], cast: false });
  const floorLight = new THREE.PointLight(0xffb866, 0.8, 8, 2);
  floorLight.position.set(3.5, 2.2, -1.5);
  root.add(floorLight);

  // plant near the left wall front
  const plant = group(root, { pos: [-3.45, 0, 1.95] });
  add(plant, new THREE.CylinderGeometry(0.34, 0.26, 0.55, 18), standard(0xe6d3ba, { roughness: 0.9 }), { pos: [0, 0.275, 0], cast: true, receive: true });
  add(plant, new THREE.CylinderGeometry(0.29, 0.29, 0.05, 18), standard(0x6b4f3d, { roughness: 1 }), { pos: [0, 0.55, 0], cast: false });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const h = 0.7 + (i % 3) * 0.22;
    const leaf = add(plant, new THREE.ConeGeometry(0.14, h, 8), standard(i % 2 ? 0x6f9e69 : 0x83b477, { roughness: 0.92, flatShading: true }), {
      pos: [Math.cos(a) * 0.2, 0.58 + h * 0.42, Math.sin(a) * 0.2], rot: [Math.sin(a) * 0.32, a, -Math.cos(a) * 0.32], scale: [1, 1, 0.45], cast: true,
    });
    leaf.castShadow = i % 2 === 0;
  }

  // floor stack of books by the bean bag
  [[0xe8795a, 0.06, 0.02], [0x7c6bd6, 0.04, -0.1], [0xf0b74d, 0.08, 0.07]].forEach(([c, rot, x], i) => {
    add(root, rbox(0.56 - i * 0.05, 0.1, 0.42, 0.03), standard(c, { roughness: 0.86 }), { pos: [2.15 + x, 0.055 + i * 0.1, 1.75], rot: [0, rot, 0], cast: true, receive: true });
  });

  // ------------------------------------------------------------------ fairy lights
  const fairyHolder = group(root);
  const fairyMat = new THREE.MeshBasicMaterial({ color: 0xffe4a8 });
  trackColor(fairyMat, 'color', 0xffdf9e, 0xfff3c4);
  const fairySpheres = [];
  const curvePts = [];
  const lightsCount = 13;
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    curvePts.push(new THREE.Vector3(-4.0 + t * 8.0, 4.1 - Math.sin(t * Math.PI) * 0.75 + Math.sin(t * Math.PI * 3) * 0.06, 1.15 - t * 0.55));
  }
  const curve = new THREE.CatmullRomCurve3(curvePts);
  add(fairyHolder, new THREE.TubeGeometry(curve, 34, 0.018, 6, false), standard(0x5b4a55, { roughness: 0.9 }), { cast: false });
  for (let i = 0; i < lightsCount; i++) {
    const p = curve.getPoint((i + 0.6) / (lightsCount + 0.2));
    const bulb = add(fairyHolder, new THREE.SphereGeometry(0.075, 12, 10), fairyMat, { pos: [p.x, p.y - 0.07, p.z], cast: false });
    bulb.userData.phase = i * 1.37;
    fairySpheres.push(bulb);
    add(fairyHolder, new THREE.CylinderGeometry(0.03, 0.035, 0.06, 8), tealMat, { pos: [p.x, p.y - 0.005, p.z], cast: false });
  }
  const fairyLight = new THREE.PointLight(0xffc98a, 0.5, 9, 2);
  fairyLight.position.set(0, 3.6, 0.6);
  root.add(fairyLight);

  // ------------------------------------------------------------------ anchors
  anchor(root, 'character', -1.5, 3.05, -0.62);
  anchor(root, 'monitor', 0.95, 2.38, -2.0);
  anchor(root, 'robot', 2.08, 1.98, -1.86);
  anchor(root, 'board', 0.95, 3.93, -2.4);
  anchor(root, 'notebook', -0.22, 1.62, -1.55);
  anchor(root, 'window', -2.5, 3.88, -2.36);

  // ------------------------------------------------------------------ interactivity
  const interactive = [character.group, monitor, robot, board, notebook, windowGroup, shelf];
  const anchors = {};
  root.traverse((o) => {
    if (o.name && o.name.startsWith('anchor:')) anchors[o.name.slice(7)] = o;
  });

  let dayFactor = 1;
  let hoverId = '';

  function setDayFactor(f) {
    dayFactor = f;
    const night = 1 - f;
    for (const tr of colorTracks) tr.mat[tr.prop].copy(tr.night).lerp(tr.day, f);
    for (const tr of scalarTracks) tr.obj[tr.prop] = tr.night + (tr.day - tr.night) * f;
    for (const tr of opacityTracks) tr.mat.opacity = tr.night + (tr.day - tr.night) * f;

    hemi.color.set(0x7d80cc).lerp(new THREE.Color(0xfff1dd), f);
    hemi.groundColor.set(0x2d2748).lerp(new THREE.Color(0x8a6b57), f);
    hemi.intensity = 0.42 + 0.48 * f;
    key.color.set(0x9ea9ff).lerp(new THREE.Color(0xfff0d8), f);
    key.intensity = 0.5 + 1.25 * f;
    lampLight.intensity = 1.0 + 7.5 * night;
    floorLight.intensity = 0.6 + 4.2 * night;
    monitorLight.intensity = 0.7 + 1.4 * (0.35 + night * 0.65);
    robotLight.intensity = 0.35 + 0.75 * night;
    fairyLight.intensity = 0.45 + 2.2 * night;
    lampConeMat.opacity = 0.05 + 0.16 * night;
    floorShadeMat.emissiveIntensity = 0.2 + 0.8 * night;
  }

  function update(dt, t) {
    character.update(dt, t, { hover: hoverId === 'character' });
    // robot idle
    robotHead.position.y = 0.72 + Math.sin(t * 1.8) * 0.012;
    robotHead.rotation.z = Math.sin(t * 1.1) * 0.05 + (hoverId === 'robot' ? 0.12 : 0);
    robotHead.rotation.y = Math.sin(t * 0.7 + 1) * 0.14;
    robotTip.position.y = 0.35 + Math.sin(t * 2.6) * 0.02;
    // robot blink
    const blinkCycle = (t % 4.4);
    const blink = blinkCycle > 4.15 ? 0.15 + Math.abs(blinkCycle - 4.28) * 5 : 1;
    robotEyes.forEach((e) => { e.scale.y = clampNum(blink, 0.15, 1) * 1.25; });

    // monitor gentle flicker
    const flicker = 0.97 + Math.sin(t * 7.3) * 0.015 + Math.sin(t * 2.1) * 0.015;
    screenMat.color.setScalar((dayFactor < 0.5 ? 1 : 0.86) * flicker);
    // (hue stays neutral; the colour track handles day/night warmth via scalar)
    if (dayFactor < 0.5) {
      screenMat.color.setRGB(flicker, flicker, flicker);
    } else {
      const v = 0.84 * flicker;
      screenMat.color.setRGB(v * 0.93, v * 0.94, v);
    }

    // fairy lights twinkle
    fairySpheres.forEach((b) => {
      const tw = 0.86 + Math.sin(t * 2.2 + b.userData.phase) * 0.14;
      const boost = 1 + (1 - dayFactor) * 0.25;
      b.scale.setScalar(tw * boost);
    });
    // robot eyes glow pulse at night
    const eyePulse = 0.85 + Math.sin(t * 2.4) * 0.15;
    robotEyeMat.color.setRGB(0.5 * eyePulse, 0.92 * eyePulse, 0.95 * eyePulse);

    // hover hint: tiny bounce for hovered hotspot
    const target = anchors[hoverId] ? 1 : 0;
    hoverBounce = damp(hoverBounce, target, 8, dt);
    // (markers handle most of the feedback; the character waves in its update)
  }

  function setHover(id) {
    hoverId = id || '';
  }

  function setHoodieColor(hex) {
    character.setHoodieColor(hex);
  }

  function dispose() {
    root.traverse((o) => {
      if (o.isMesh) {
        o.geometry?.dispose?.();
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          if (!m) return;
          if (m.map && m.map.isCanvasTexture) m.map.dispose();
          m.dispose?.();
        });
      }
    });
  }

  return {
    name: 'room',
    group: root,
    interactive,
    anchors,
    character,
    update,
    setDayFactor,
    setHover,
    setHoodieColor,
    dispose,
  };
}

let hoverBounce = 0;

function clampNum(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
