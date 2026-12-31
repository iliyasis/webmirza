import * as THREE from 'three';
import {
  add, anchor, basic, blobShadow, group, paintGeometry, radialTexture,
  ribbonGeometry, rbox, seeded, standard,
} from './utils.js';

const DAY = {
  hemiSky: 0xd9efff, hemiGround: 0xbfa78e, hemi: 1.05,
  sun: 0xfff0cf, sunIntensity: 2.35,
  windowEmissive: 0.55, windowColor: 0xffe7ae,
  lantern: 0.9, fireflies: 0,
  cloud: 0xfff9f0, rockWarm: 0xffffff,
};
const NIGHT = {
  hemiSky: 0x6f79d8, hemiGround: 0x3a3158, hemi: 0.62,
  sun: 0x9fb3ff, sunIntensity: 1.05,
  windowEmissive: 2.4, windowColor: 0xffd183,
  lantern: 2.8, fireflies: 1,
  cloud: 0x8a8fc4, rockWarm: 0x8f96d6,
};

function makeTree(rand, scale, colors) {
  const tree = group();
  const trunkMat = standard(0x8b5e45, { roughness: 0.95 });
  const trunk = add(tree, new THREE.CylinderGeometry(0.17, 0.26, 1.5, 9), trunkMat, {
    pos: [0, 0.75, 0], cast: true, receive: true,
  });
  trunk.rotation.z = (rand() - 0.5) * 0.09;
  const canopyPivot = group(tree, { pos: [0, 1.5, 0] });
  const mats = colors.map((c) => standard(c, { roughness: 0.95, flatShading: true }));
  const blobs = [
    { g: new THREE.IcosahedronGeometry(0.95, 1), m: 0, p: [0, 0.55, 0], s: [1.05, 0.95, 1.0] },
    { g: new THREE.IcosahedronGeometry(0.72, 1), m: 1, p: [0.65, 0.42, 0.18], s: [1, 0.95, 1] },
    { g: new THREE.IcosahedronGeometry(0.7, 1), m: 2, p: [-0.6, 0.36, 0.1], s: [1, 0.95, 1] },
    { g: new THREE.IcosahedronGeometry(0.62, 1), m: 1, p: [-0.05, 1.02, -0.2], s: [1.05, 0.9, 1] },
  ];
  blobs.forEach((b) => {
    const mesh = add(canopyPivot, b.g, mats[b.m], { pos: b.p, scale: b.s, cast: true, receive: true });
    mesh.rotation.set(rand() * 3, rand() * 3, rand() * 3);
  });
  tree.scale.setScalar(scale);
  return { tree, canopyPivot, trunk };
}

function createCloud(rand, material, scale = 1, puffs = 5) {
  const cloud = group();
  for (let i = 0; i < puffs; i++) {
    const g = new THREE.IcosahedronGeometry(0.9 + rand() * 0.55, 2);
    const mesh = add(cloud, g, material, {
      pos: [(i - (puffs - 1) / 2) * 0.95 + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.6],
      scale: [1.25, 0.72, 0.95],
      cast: false, receive: false,
    });
    mesh.rotation.y = rand() * 3;
  }
  // flatter silhouette underneath
  add(cloud, new THREE.IcosahedronGeometry(1.1, 2), material, { pos: [0, -0.2, 0], scale: [2.4, 0.42, 1.25], cast: false, receive: false });
  cloud.scale.setScalar(scale);
  return cloud;
}

function waterfallMaterial(speed = 1) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uSpeed: { value: speed }, uOpacity: { value: 1 } },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform float uTime;
      uniform float uSpeed;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
        float flow = sin(vUv.y * 38.0 + uTime * 7.5 * uSpeed + vUv.x * 5.0) * 0.5 + 0.5;
        float flow2 = sin(vUv.y * 13.0 + uTime * 3.1 * uSpeed + 1.7) * 0.5 + 0.5;
        vec3 col = mix(vec3(0.48, 0.78, 0.94), vec3(0.93, 0.99, 1.0), flow * 0.55 + flow2 * 0.28);
        float bottomFade = 1.0 - smoothstep(0.66, 1.0, vUv.y);
        float topFade = smoothstep(0.0, 0.06, vUv.y);
        float alpha = (0.46 + flow * 0.36) * edge * bottomFade * topFade * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }`,
  });
}

export function createIsland(options) {
  const { tier = 'high', shadows = true, appearance = {}, reducedMotion = false } = options;
  const groupRoot = group(null, { name: 'islandEnv' });
  const floatGroup = group(groupRoot, { name: 'islandFloat' });
  const rand = seeded(20261);

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight(DAY.hemiSky, DAY.hemiGround, DAY.hemi);
  groupRoot.add(hemi);
  const sun = new THREE.DirectionalLight(DAY.sun, DAY.sunIntensity);
  sun.position.set(-6.5, 11, 7.5);
  sun.castShadow = shadows;
  if (shadows) {
    const size = tier === 'high' ? 2048 : 1024;
    sun.shadow.mapSize.set(size, size);
    sun.shadow.camera.left = -7.5;
    sun.shadow.camera.right = 7.5;
    sun.shadow.camera.top = 7.5;
    sun.shadow.camera.bottom = -7.5;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 32;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.025;
  }
  groupRoot.add(sun);
  const bounce = new THREE.DirectionalLight(0xa9cfff, 0.35);
  bounce.position.set(5, 3, -6);
  groupRoot.add(bounce);

  // ---------- theme bookkeeping ----------
  const colorTracks = [];
  const scalarTracks = [];
  const trackColor = (obj, prop, dayHex, nightHex) => {
    const day = new THREE.Color(dayHex);
    const night = new THREE.Color(nightHex);
    colorTracks.push({ obj, prop, day, night });
    obj[prop].copy(day);
  };
  const trackScalar = (obj, prop, day, night) => {
    scalarTracks.push({ obj, prop, day, night });
    obj[prop] = day;
  };

  // ---------- island body ----------
  // Dirt rim under the grass
  const dirtMat = standard(0xa97b5f, { roughness: 1 });
  add(floatGroup, new THREE.CylinderGeometry(4.92, 4.62, 0.52, 36, 2), dirtMat, { pos: [0, -0.05, 0], receive: true, cast: false });
  // Grass cap
  const grassMat = standard(0x8fbe74, { roughness: 0.96 });
  add(floatGroup, new THREE.CylinderGeometry(5.22, 5.0, 0.28, 48, 1), grassMat, { pos: [0, 0.06, 0], receive: true, cast: false });
  const grassTop = standard(0x9dca80, { roughness: 1 });
  add(floatGroup, new THREE.CircleGeometry(5.03, 48), grassTop, { pos: [0, 0.201, 0], rot: [-Math.PI / 2, 0, 0], receive: true, cast: false });

  // Underside rock with gentle chunky deformation and vertex colouring
  const rockGeo = new THREE.CylinderGeometry(4.62, 0.42, 5.7, 15, 5, false);
  {
    const pos = rockGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      if (r > 0.01) {
        const a = Math.atan2(z, x);
        const f = 1 + 0.1 * Math.sin(a * 3 + y * 1.1) + 0.055 * Math.sin(a * 5 - y * 2.0);
        pos.setX(i, x * f);
        pos.setZ(i, z * f);
      }
    }
    rockGeo.computeVertexNormals();
    paintGeometry(rockGeo, 0xc48c6c, 0x6a527e, 'y', 0.85);
  }
  const rockMat = standard(0xffffff, { vertexColors: true, roughness: 0.95, flatShading: true });
  const rock = add(floatGroup, rockGeo, rockMat, { pos: [0, -3.14, 0], cast: false, receive: true });
  rock.renderOrder = 0;

  // hanging chunks
  const chunkMat = standard(0x91708c, { roughness: 1, flatShading: true });
  const chunks = [
    [[0.9, -5.3, 0.4], 0.65], [[-1.0, -5.0, -0.4], 0.5], [[0.1, -5.75, -0.5], 0.42],
    [[2.4, -4.0, 1.2], 0.5], [[-2.2, -3.8, -1.0], 0.55],
  ];
  chunks.forEach(([p, s]) => {
    const m = add(floatGroup, new THREE.IcosahedronGeometry(1, 0), chunkMat, { pos: p, scale: [s * 0.8, s * 1.35, s * 0.8], cast: false });
    m.rotation.set(rand() * 3, rand() * 3, rand() * 3);
  });

  // Soft "mist" beneath the island
  const mistTex = radialTexture('rgba(255,255,255,0.75)', 'rgba(255,255,255,0)', 128);
  const mistMat = new THREE.MeshBasicMaterial({ map: mistTex, transparent: true, opacity: 0.28, depthWrite: false });
  [[0, -6.6, 0, 7.5], [-4, -4.7, 2.5, 4.2], [4.5, -5.0, -1.5, 4]].forEach(([x, y, z, s]) => {
    add(floatGroup, new THREE.PlaneGeometry(1, 1), mistMat, { pos: [x, y, z], scale: [s, s * 0.55, 1], rot: [-Math.PI / 2, 0, 0], cast: false, receive: false });
  });

  // ---------- pond + waterfall ----------
  const pondGroup = group(floatGroup);
  const pondMat = standard(0x68bcd8, { roughness: 0.22, metalness: 0.05, transparent: true, opacity: 0.94 });
  add(pondGroup, new THREE.CircleGeometry(1, 42), pondMat, { pos: [3.42, 0.207, 0.56], rot: [-Math.PI / 2, 0, 0], scale: [0.98, 0.7, 1], receive: true });
  add(pondGroup, new THREE.CircleGeometry(1, 36), basic(0x9adcf0, { transparent: true, opacity: 0.55 }), { pos: [3.3, 0.212, 0.49], rot: [-Math.PI / 2, 0, 0], scale: [0.55, 0.34, 1] });
  const stoneMat = standard(0xd7c0a8, { roughness: 0.95, flatShading: true });
  for (let i = 0; i < 11; i++) {
    const a = 0.25 + (i / 11) * Math.PI * 1.65;
    const sx = 3.42 + Math.cos(a) * 0.98 * (0.95 + rand() * 0.1);
    const sz = 0.56 + Math.sin(a) * 0.72 * (0.95 + rand() * 0.1);
    const s = 0.1 + rand() * 0.075;
    add(pondGroup, new THREE.IcosahedronGeometry(s, 0), stoneMat, { pos: [sx, 0.25, sz], scale: [1.25, 0.75, 1], rot: [rand() * 3, rand() * 3, rand() * 3] });
  }
  // lily pads
  const padMat = standard(0x6fa463, { roughness: 0.9, side: THREE.DoubleSide });
  [[3.15, 0.6, 0.16], [3.6, 0.48, 0.12], [3.4, 0.78, 0.1]].forEach(([x, z, s]) => {
    add(pondGroup, new THREE.CircleGeometry(s, 18, 0.5, Math.PI * 1.8), padMat, { pos: [x, 0.222, z], rot: [-Math.PI / 2, 0, rand() * 3] });
  });
  add(pondGroup, new THREE.IcosahedronGeometry(0.055, 0), standard(0xfff2f6, { roughness: 0.6 }), { pos: [3.15, 0.27, 0.6] });

  const fallMat = waterfallMaterial(1);
  const fallHlMat = waterfallMaterial(1.35);
  fallHlMat.uniforms.uOpacity.value = 0.6;
  const fallPoints = [
    [4.05, 0.225, 0.86], [4.5, 0.2, 1.02], [4.78, -0.25, 1.14],
    [4.9, -1.7, 1.2], [4.82, -3.6, 1.26], [4.62, -5.15, 1.32],
  ];
  const fallMesh = add(floatGroup, ribbonGeometry(fallPoints, (t) => 0.46 + t * 0.12, 34, new THREE.Vector3(0.85, 0, 0.52)), fallMat, { cast: false, receive: false });
  fallMesh.renderOrder = 2;
  const fallHi = add(floatGroup, ribbonGeometry(fallPoints.map(([x, y, z]) => [x - 0.1, y + 0.01, z - 0.06]), 0.14, 34, new THREE.Vector3(0.85, 0, 0.52)), fallHlMat, { cast: false, receive: false });
  fallHi.renderOrder = 3;
  // mist at the bottom
  const fallMistMat = new THREE.MeshBasicMaterial({ map: mistTex, transparent: true, opacity: 0.42, depthWrite: false });
  [[4.55, -5.25, 1.35, 2.6], [5.1, -5.05, 1.2, 2.0]].forEach(([x, y, z, s]) => {
    add(floatGroup, new THREE.PlaneGeometry(1, 1), fallMistMat, { pos: [x, y, z], scale: [s, s * 0.55, 1], rot: [-Math.PI / 2, 0, 0], cast: false, receive: false });
  });

  // ---------- stepping stones & path lights ----------
  const pathMat = standard(0xf2e0c2, { roughness: 0.95 });
  const pathPositions = [
    [-0.48, 0.3, 0.34, 0.36], [-0.34, 0.72, 0.3, 0.3], [-0.05, 1.14, 0.32, 0.3], [-0.32, 1.58, 0.28, 0.28], [0.05, 2.02, 0.32, 0.3], [0.32, 2.48, 0.34, 0.3], [0.42, 2.94, 0.28, 0.26],
  ];
  pathPositions.forEach(([x, z, sx, sz], i) => {
    add(floatGroup, new THREE.CylinderGeometry(1, 1, 0.06, 17), i % 2 ? pathMat : standard(0xeed9b8, { roughness: 0.95 }), {
      pos: [x, 0.225, z], scale: [sx, 1, sz], rot: [0, rand() * 3, 0], receive: true, cast: false,
    });
  });
  // tiny lantern posts
  const lanternGlassMat = standard(0xffe5a8, { roughness: 0.4, emissive: 0xffc36b, emissiveIntensity: 0.9 });
  trackScalar(lanternGlassMat, 'emissiveIntensity', 0.55, 2.6);
  trackColor(lanternGlassMat, 'color', 0xfff0c8, 0xffd48a);
  const lanternPosts = [[-0.95, 0.86], [0.92, 2.24]];
  lanternPosts.forEach(([x, z], i) => {
    add(floatGroup, new THREE.CylinderGeometry(0.035, 0.045, 0.52, 7), standard(0x6d5a50, { roughness: 0.9 }), { pos: [x, 0.45, z], cast: true });
    add(floatGroup, rbox(0.19, 0.22, 0.19, 0.06), lanternGlassMat, { pos: [x, 0.79, z], cast: false });
    add(floatGroup, new THREE.ConeGeometry(0.17, 0.13, 8), standard(0x6d5a50, { roughness: 0.9 }), { pos: [x, 0.96, z], cast: true });
  });
  const lanternLight = new THREE.PointLight(0xffb867, 0.9, 5.5, 2);
  lanternLight.position.set(-0.1, 1.15, 1.5);
  groupRoot.add(lanternLight);

  // ---------- house ----------
  const house = group(floatGroup, { pos: [0, 0.2, -1.3] });
  const wallMat = standard(0xf7e7cc, { roughness: 0.92 });
  const wallTrimMat = standard(0xe4cfae, { roughness: 0.95 });
  const roofMat = standard(0xdd8061, { roughness: 0.88 });
  const roofDarkMat = standard(0xb96049, { roughness: 0.9 });
  const woodMat = standard(0x8d6048, { roughness: 0.9 });
  add(house, rbox(2.95, 2.02, 2.2, 0.16, 4), wallMat, { pos: [0, 1.03, 0], cast: true, receive: true });
  add(house, rbox(3.07, 0.2, 2.32, 0.08, 2), wallTrimMat, { pos: [0, 0.12, 0], cast: false, receive: true });

  // Gable ends
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-1.48, 0);
  gableShape.lineTo(1.48, 0);
  gableShape.lineTo(0, 1.34);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.2, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
  add(house, gableGeo, wallMat, { pos: [0, 2.02, 0.92], cast: true, receive: true });
  const gableBack = add(house, gableGeo, wallMat, { pos: [0, 2.02, -1.12], cast: false, receive: true });

  // Roof slabs
  const roofLen = 2.12;
  const roofAngle = 0.735;
  const roofHalfSpan = Math.cos(roofAngle) * roofLen * 0.5;
  const roofRise = Math.sin(roofAngle) * roofLen * 0.5;
  const roofY = 2.02 + roofRise + 0.02;
  [-1, 1].forEach((side) => {
    add(house, rbox(roofLen, 0.24, 2.72, 0.12, 4), roofMat, {
      pos: [side * roofHalfSpan, roofY, 0.02], rot: [0, 0, -side * roofAngle], cast: true, receive: true,
    });
  });
  const ridge = add(house, new THREE.CylinderGeometry(0.14, 0.14, 2.78, 14), roofDarkMat, { pos: [0, 3.4, 0.02], rot: [Math.PI / 2, 0, 0], cast: true });
  ridge.receiveShadow = true;

  // chimney
  add(house, rbox(0.4, 1.15, 0.4, 0.08), standard(0xc8755a, { roughness: 0.92 }), { pos: [0.93, 2.92, -0.48], cast: true });
  add(house, rbox(0.54, 0.16, 0.54, 0.07), standard(0xad5e49, { roughness: 0.92 }), { pos: [0.93, 3.52, -0.48], cast: true });

  // Door (interactive)
  const doorGroup = group(house, { name: 'door' });
  doorGroup.userData.hotspotId = 'door';
  const doorZ = 1.13;
  add(doorGroup, rbox(0.88, 1.45, 0.16, 0.3, 4), woodMat, { pos: [-0.56, 0.78, doorZ - 0.02], cast: true, receive: true });
  const doorMat = standard(0x3e7d85, { roughness: 0.72 });
  add(doorGroup, rbox(0.68, 1.26, 0.12, 0.26, 4), doorMat, { pos: [-0.56, 0.73, doorZ + 0.06], cast: true, receive: true });
  add(doorGroup, rbox(0.28, 0.34, 0.05, 0.08), standard(0x4d9299, { roughness: 0.72 }), { pos: [-0.56, 0.96, doorZ + 0.13], cast: false });
  const knobMat = standard(0xf3c55a, { roughness: 0.35, metalness: 0.35 });
  add(doorGroup, new THREE.SphereGeometry(0.055, 14, 12), knobMat, { pos: [-0.32, 0.72, doorZ + 0.16], cast: true });
  add(doorGroup, rbox(1.06, 0.14, 0.5, 0.06), pathMat, { pos: [-0.56, 0.09, doorZ + 0.28], cast: false, receive: true });

  // Window
  const windowMat = standard(DAY.windowColor, { roughness: 0.45, emissive: 0xffbf60, emissiveIntensity: DAY.windowEmissive });
  trackColor(windowMat, 'color', DAY.windowColor, NIGHT.windowColor);
  trackScalar(windowMat, 'emissiveIntensity', DAY.windowEmissive, NIGHT.windowEmissive);
  const winX = 0.62;
  const winY = 1.2;
  add(house, rbox(0.92, 0.86, 0.14, 0.2, 3), standard(0xf8ecd8, { roughness: 0.85 }), { pos: [winX, winY, 1.09], cast: true, receive: true });
  add(house, rbox(0.7, 0.64, 0.08, 0.14, 3), windowMat, { pos: [winX, winY, 1.165], cast: false });
  add(house, rbox(0.055, 0.64, 0.06, 0.02), standard(0xe9d5b4, { roughness: 0.9 }), { pos: [winX, winY, 1.2], cast: false });
  add(house, rbox(0.7, 0.055, 0.06, 0.02), standard(0xe9d5b4, { roughness: 0.9 }), { pos: [winX, winY, 1.2], cast: false });
  add(house, rbox(1.02, 0.14, 0.3, 0.06), woodMat, { pos: [winX, 0.67, 1.24], cast: true });
  // flowers in the window box
  const flowerColors = [0xf4978c, 0xffd178, 0xf6b3c8, 0xffe7a3];
  for (let i = 0; i < 5; i++) {
    const fx = winX - 0.34 + i * 0.17;
    add(house, new THREE.CylinderGeometry(0.012, 0.012, 0.15, 5), standard(0x6d9c5c, { roughness: 0.9 }), { pos: [fx, 0.77, 1.25], cast: false });
    add(house, new THREE.IcosahedronGeometry(0.07, 1), standard(flowerColors[i % 4], { roughness: 0.8 }), { pos: [fx, 0.86, 1.26], cast: false });
  }
  // attic window
  add(house, new THREE.CylinderGeometry(0.3, 0.3, 0.12, 26), standard(0xf8ecd8, { roughness: 0.85 }), { pos: [0, 2.7, 1.17], rot: [Math.PI / 2, 0, 0], cast: false });
  add(house, new THREE.CylinderGeometry(0.22, 0.22, 0.1, 26), windowMat, { pos: [0, 2.7, 1.21], rot: [Math.PI / 2, 0, 0], cast: false });
  add(house, rbox(0.045, 0.44, 0.05, 0.02), standard(0xe9d5b4, { roughness: 0.9 }), { pos: [0, 2.7, 1.27], cast: false });
  add(house, rbox(0.44, 0.045, 0.05, 0.02), standard(0xe9d5b4, { roughness: 0.9 }), { pos: [0, 2.7, 1.27], cast: false });

  // little wall lamp over door
  add(house, new THREE.CylinderGeometry(0.03, 0.03, 0.26, 6), standard(0x6d5a50, { roughness: 0.9 }), { pos: [-1.2, 1.94, 1.24], rot: [Math.PI / 2, 0, 0], cast: false });
  add(house, new THREE.SphereGeometry(0.12, 14, 12), lanternGlassMat, { pos: [-1.2, 1.94, 1.38], cast: false });
  const houseLight = new THREE.PointLight(0xffbb6e, 1, 6, 2);
  houseLight.position.set(0.55, 1.45, -0.05);
  groupRoot.add(houseLight);

  // anchor for door marker
  anchor(floatGroup, 'door', -0.56, 1.92, -0.05);

  // ---------- trees ----------
  const treeSpecs = [
    { pos: [-3.5, 0.18, -0.95], scale: 1.08, colors: [0x6f9f68, 0x82b376, 0x93c482] },
    { pos: [3.62, 0.18, -1.72], scale: 1.0, colors: [0x6f9f68, 0x86b87a, 0x9bcb87] },
    { pos: [-2.72, 0.18, 2.14], scale: 0.74, colors: [0x7da96d, 0x8fbd7d, 0xa5d18d] },
    { pos: [1.86, 0.18, -3.0], scale: 0.76, colors: [0x6b9b68, 0x80b177, 0x92c283] },
  ];
  const trees = treeSpecs.map((spec) => {
    const t = makeTree(rand, spec.scale, spec.colors);
    t.tree.position.set(...spec.pos);
    t.tree.rotation.y = rand() * 6;
    t.phase = rand() * 6;
    floatGroup.add(t.tree);
    return t;
  });

  // ---------- mailbox (interactive) ----------
  const mailbox = group(floatGroup, { name: 'mailbox', pos: [-2.35, 0.2, 2.28] });
  mailbox.userData.hotspotId = 'mailbox';
  mailbox.rotation.y = 0.24;
  add(mailbox, rbox(0.13, 0.95, 0.13, 0.04), woodMat, { pos: [0, 0.48, 0], cast: true });
  add(mailbox, rbox(0.82, 0.5, 0.56, 0.22, 4), standard(0xe37c62, { roughness: 0.75 }), { pos: [0, 1.08, 0], cast: true });
  add(mailbox, rbox(0.72, 0.13, 0.46, 0.06), standard(0xf39d82, { roughness: 0.75 }), { pos: [0, 1.3, 0], cast: true });
  add(mailbox, rbox(0.035, 0.36, 0.035, 0.015), standard(0xf3c55a, { roughness: 0.5 }), { pos: [0.38, 1.18, 0.12], cast: true });
  add(mailbox, rbox(0.19, 0.1, 0.035, 0.02), standard(0xf3c55a, { roughness: 0.5 }), { pos: [0.46, 1.33, 0.12], cast: true });
  add(mailbox, rbox(0.34, 0.045, 0.045, 0.02), standard(0x5d4a42, { roughness: 0.8 }), { pos: [0, 1.04, 0.29], cast: false });
  anchor(floatGroup, 'mailbox', -2.35, 1.85, 2.28);

  // ---------- radio on a stump (interactive) ----------
  const radio = group(floatGroup, { name: 'radio', pos: [-1.76, 0.18, 0.78] });
  radio.userData.hotspotId = 'radio';
  const stumpMat = standard(0xa67656, { roughness: 0.95 });
  add(radio, new THREE.CylinderGeometry(0.36, 0.42, 0.46, 12), stumpMat, { pos: [0, 0.23, 0], cast: true, receive: true });
  add(radio, new THREE.CylinderGeometry(0.37, 0.37, 0.05, 14), standard(0xc5946f, { roughness: 0.95 }), { pos: [0, 0.47, 0], cast: false });
  const radioBody = group(radio, { pos: [0, 0.47, 0] });
  add(radioBody, rbox(0.68, 0.46, 0.3, 0.11, 4), standard(0xecad48, { roughness: 0.62 }), { pos: [0, 0.28, 0], cast: true });
  add(radioBody, rbox(0.5, 0.3, 0.06, 0.1), standard(0xf8d27f, { roughness: 0.6 }), { pos: [-0.03, 0.3, 0.15], cast: false });
  const dialMat = standard(0xfff2cd, { roughness: 0.5 });
  add(radioBody, new THREE.CylinderGeometry(0.115, 0.115, 0.04, 20), dialMat, { pos: [-0.16, 0.3, 0.185], rot: [Math.PI / 2, 0, 0], cast: false });
  add(radioBody, new THREE.CylinderGeometry(0.06, 0.06, 0.045, 16), standard(0xd97b58, { roughness: 0.6 }), { pos: [-0.16, 0.3, 0.2], rot: [Math.PI / 2, 0, 0], cast: false });
  [0.16, 0.28].forEach((y, i) => add(radioBody, rbox(0.22, 0.045, 0.045, 0.02), standard(0x8b5f3f, { roughness: 0.8 }), { pos: [0.15, y, 0.17], cast: false }));
  add(radioBody, new THREE.SphereGeometry(0.045, 12, 10), standard(0xd97b58, { roughness: 0.6 }), { pos: [0.25, 0.17, 0.18], cast: false });
  const antenna = add(radioBody, new THREE.CylinderGeometry(0.014, 0.018, 0.72, 6), standard(0x765441, { roughness: 0.8 }), { pos: [0.25, 0.72, -0.05], rot: [0.15, 0, -0.26], cast: true });
  // glowing sound waves, visible only while ambient sound is on
  const soundRingMat = basic(0xfff0c0, { transparent: true, opacity: 0 });
  const soundRing1 = add(radioBody, new THREE.TorusGeometry(0.2, 0.016, 8, 32), soundRingMat, { pos: [0.06, 0.92, 0.05], rot: [0, 0.4, 0], cast: false });
  const soundRing2 = add(radioBody, new THREE.TorusGeometry(0.29, 0.012, 8, 32), soundRingMat, { pos: [0.06, 0.98, 0.05], rot: [0, 0.4, 0], cast: false });
  anchor(floatGroup, 'radio', -1.76, 1.72, 0.78);

  // ---------- telescope (interactive) ----------
  const telescope = group(floatGroup, { name: 'telescope', pos: [2.28, 0.2, 2.42] });
  telescope.userData.hotspotId = 'telescope';
  telescope.rotation.y = -0.35;
  const telWoodMat = standard(0x765b4a, { roughness: 0.88 });
  add(telescope, new THREE.CylinderGeometry(0.035, 0.05, 1.15, 7), telWoodMat, { pos: [0.04, 0.55, 0.28], rot: [0.32, 0, -0.06], cast: true });
  add(telescope, new THREE.CylinderGeometry(0.035, 0.05, 1.15, 7), telWoodMat, { pos: [-0.16, 0.55, 0.0], rot: [-0.22, 0, 0.2], cast: true });
  add(telescope, new THREE.CylinderGeometry(0.035, 0.05, 1.15, 7), telWoodMat, { pos: [0.22, 0.55, -0.02], rot: [-0.16, 0, -0.24], cast: true });
  const scopePivot = group(telescope, { pos: [0, 1.22, 0.02], rot: [0, 0, 0.58] });
  scopePivot.rotation.z = 0.6;
  scopePivot.rotation.y = -0.15;
  add(scopePivot, new THREE.CylinderGeometry(0.16, 0.2, 1.05, 18), standard(0x557db8, { roughness: 0.55 }), { pos: [0, 0, 0], rot: [0, 0, Math.PI / 2], cast: true });
  add(scopePivot, new THREE.CylinderGeometry(0.215, 0.19, 0.22, 18), standard(0xf0b74d, { roughness: 0.55 }), { pos: [0.55, 0, 0], rot: [0, 0, Math.PI / 2], cast: true });
  add(scopePivot, new THREE.CylinderGeometry(0.17, 0.17, 0.16, 18), standard(0x3c598c, { roughness: 0.55 }), { pos: [-0.56, 0, 0], rot: [0, 0, Math.PI / 2], cast: true });
  add(scopePivot, new THREE.CylinderGeometry(0.07, 0.07, 0.2, 12), standard(0x3c598c, { roughness: 0.55 }), { pos: [-0.68, -0.13, 0], rot: [0, 0, Math.PI / 2], cast: true });
  add(scopePivot, new THREE.CylinderGeometry(0.035, 0.035, 0.38, 8), standard(0xf0b74d, { roughness: 0.55 }), { pos: [0.1, 0.22, 0], cast: true });
  add(telescope, new THREE.SphereGeometry(0.1, 14, 12), standard(0xd59a3d, { roughness: 0.55 }), { pos: [0, 1.22, 0.02], cast: true });
  anchor(floatGroup, 'telescope', 2.3, 2.05, 2.42);

  // ---------- radio's little book stack near the stump ----------
  const stack = group(floatGroup, { pos: [-2.55, 0.2, 0.3] });
  const bookColors = [0x7c6bd6, 0xe8896c, 0x4f8d95];
  bookColors.forEach((c, i) => {
    const m = add(stack, rbox(0.52 - i * 0.04, 0.11, 0.38 - i * 0.02, 0.03), standard(c, { roughness: 0.85 }), { pos: [i * 0.03, 0.06 + i * 0.11, 0], rot: [0, i * 0.25, 0], cast: true });
    m.receiveShadow = true;
  });

  // ---------- cat (interactive + toggleable) ----------
  const cat = group(floatGroup, { name: 'cat', pos: [0.86, 0.22, 1.72], rot: [0, -0.55, 0] });
  cat.userData.hotspotId = 'cat';
  const catOrange = standard(0xf1a35d, { roughness: 0.9 });
  const catLight = standard(0xffe0bd, { roughness: 0.9 });
  const catDark = standard(0x4a3c3f, { roughness: 0.8 });
  add(cat, new THREE.SphereGeometry(0.3, 18, 14), catOrange, { pos: [0, 0.23, 0], scale: [1.25, 0.78, 0.9], cast: true });
  add(cat, new THREE.SphereGeometry(0.21, 16, 12), catLight, { pos: [0.12, 0.25, 0.14], scale: [0.9, 0.75, 0.6], cast: false });
  const catHead = group(cat, { pos: [0.33, 0.36, 0.16] });
  add(catHead, new THREE.SphereGeometry(0.2, 18, 14), catOrange, { pos: [0, 0, 0], scale: [1, 0.92, 0.95], cast: true });
  add(catHead, new THREE.SphereGeometry(0.1, 12, 10), catLight, { pos: [0.1, -0.05, 0.14], scale: [1, 0.72, 0.6], cast: false });
  const earGeo = new THREE.ConeGeometry(0.09, 0.19, 4);
  [-1, 1].forEach((s) => {
    add(catHead, earGeo, catOrange, { pos: [s * 0.11, 0.17, -0.01], rot: [0, 0.6, -s * 0.18], cast: true });
    add(catHead, new THREE.SphereGeometry(0.024, 8, 8), catDark, { pos: [s * 0.075, 0.03, 0.185], cast: false });
  });
  add(catHead, new THREE.SphereGeometry(0.018, 8, 8), standard(0xf08b8b, { roughness: 0.7 }), { pos: [0, -0.015, 0.205], cast: false });
  // closed sleepy eyes
  [-1, 1].forEach((s) => add(catHead, new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI), catDark, { pos: [s * 0.075, 0.04, 0.185], rot: [0, 0, Math.PI], cast: false }));
  const catTail = group(cat, { pos: [-0.34, 0.2, -0.04] });
  add(catTail, new THREE.CapsuleGeometry(0.055, 0.32, 4, 8), catOrange, { pos: [-0.14, 0.03, 0.02], rot: [0, 0, 1.2], cast: true });
  add(catTail, new THREE.SphereGeometry(0.075, 10, 8), catLight, { pos: [-0.3, 0.08, 0.03], cast: false });
  // paws
  add(cat, new THREE.SphereGeometry(0.075, 10, 8), catLight, { pos: [0.22, 0.06, 0.2], scale: [1.2, 0.6, 1], cast: false });
  add(cat, new THREE.SphereGeometry(0.075, 10, 8), catLight, { pos: [0.1, 0.065, 0.26], scale: [1.2, 0.6, 1], cast: false });
  anchor(floatGroup, 'cat', 0.86, 1.02, 1.72);

  // ---------- meadow details: grass, flowers, bushes, rocks ----------
  const grassGeo = new THREE.ConeGeometry(0.045, 0.28, 3);
  grassGeo.translate(0, 0.14, 0);
  const grassCount = tier === 'low' ? 70 : tier === 'mid' ? 130 : 200;
  const grassInst = new THREE.InstancedMesh(grassGeo, standard(0x77a966, { roughness: 0.95, flatShading: true }), grassCount);
  const dummy = new THREE.Object3D();
  let placed = 0;
  let guard = 0;
  while (placed < grassCount && guard++ < 3000) {
    const a = rand() * Math.PI * 2;
    const r = 2.5 + Math.sqrt(rand()) * 2.45;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    // keep the path mostly clear
    if (Math.abs(x + 0.1) < 0.45 && z > -0.1 && z < 3.0) continue;
    dummy.position.set(x, 0.2, z);
    dummy.rotation.set(0, rand() * 3, (rand() - 0.5) * 0.35);
    const s = 0.7 + rand() * 0.75;
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    grassInst.setMatrixAt(placed++, dummy.matrix);
  }
  grassInst.count = placed;
  grassInst.instanceMatrix.needsUpdate = true;
  grassInst.receiveShadow = true;
  grassInst.frustumCulled = false;
  floatGroup.add(grassInst);

  // bushes
  const bushMatA = standard(0x74a368, { roughness: 0.95, flatShading: true });
  const bushMatB = standard(0x88b779, { roughness: 0.95, flatShading: true });
  [[-3.75, 0.35, 1.15, 0.62], [-3.2, 0.3, 1.75, 0.45], [4.15, 0.32, -0.35, 0.55], [1.25, 0.28, -3.55, 0.5], [3.9, 0.3, 2.75, 0.5], [-1.2, 0.3, -3.45, 0.55]].forEach(([x, y, z, s], i) => {
    const b = group(floatGroup, { pos: [x, y, z] });
    add(b, new THREE.IcosahedronGeometry(s, 1), i % 2 ? bushMatA : bushMatB, { pos: [0, 0, 0], scale: [1.25, 0.85, 1], cast: true, receive: true });
    add(b, new THREE.IcosahedronGeometry(s * 0.7, 1), i % 2 ? bushMatB : bushMatA, { pos: [s * 0.7, -0.05, 0.12], scale: [1.1, 0.85, 1], cast: true, receive: true });
  });

  // flowers
  const flowerMats = [0xf4978c, 0xffd178, 0xf6b3c8, 0xfff0d8, 0xb39ae8].map((c) => standard(c, { roughness: 0.8 }));
  const stemMat = standard(0x6d9c5c, { roughness: 0.9 });
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2;
    const r = 2.7 + Math.sqrt(rand()) * 2.15;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const f = group(floatGroup, { pos: [x, 0.2, z] });
    const h = 0.18 + rand() * 0.16;
    add(f, new THREE.CylinderGeometry(0.013, 0.016, h, 5), stemMat, { pos: [0, h / 2, 0], cast: false });
    add(f, new THREE.IcosahedronGeometry(0.06, 1), flowerMats[i % flowerMats.length], { pos: [0, h + 0.02, 0], cast: false });
  }

  // rocks around the rim
  const rimRockMat = standard(0xcab8a4, { roughness: 0.95, flatShading: true });
  for (let i = 0; i < 10; i++) {
    const a = rand() * Math.PI * 2;
    const r = 4.55 + rand() * 0.35;
    const s = 0.14 + rand() * 0.2;
    add(floatGroup, new THREE.IcosahedronGeometry(s, 0), rimRockMat, {
      pos: [Math.cos(a) * r, 0.24, Math.sin(a) * r], scale: [1.2, 0.75, 1], rot: [rand() * 3, rand() * 3, rand() * 3], cast: true, receive: true,
    });
  }

  // ---------- smoke particles ----------
  const smoke = [];
  const smokeOrigin = new THREE.Vector3(0.93, 3.68 + 0.2, -0.48 - 1.3);
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.17, 1),
      new THREE.MeshBasicMaterial({ color: 0xfff7ea, transparent: true, opacity: 0, depthWrite: false })
    );
    m.userData.phase = i / 7;
    m.userData.drift = (rand() - 0.5) * 0.6;
    floatGroup.add(m);
    smoke.push(m);
  }

  // ---------- fireflies ----------
  const fireflyCount = tier === 'low' ? 16 : 30;
  const fireflyPositions = new Float32Array(fireflyCount * 3);
  const fireflySeeds = [];
  for (let i = 0; i < fireflyCount; i++) {
    fireflySeeds.push({
      x: (rand() - 0.5) * 9.5,
      y: 0.8 + rand() * 3.3,
      z: (rand() - 0.5) * 8.0 - 0.2,
      phase: rand() * 10,
      speed: 0.35 + rand() * 0.55,
      amp: 0.25 + rand() * 0.5,
    });
  }
  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));
  const fireflyMat = new THREE.PointsMaterial({
    size: 0.22, map: radialTexture('rgba(255,244,184,1)', 'rgba(255,224,120,0)', 64),
    transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
    sizeAttenuation: true, color: 0xffe8a3,
  });
  const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
  fireflies.frustumCulled = false;
  groupRoot.add(fireflies);

  // ---------- clouds ----------
  const cloudMat = standard(DAY.cloud, { roughness: 1 });
  trackColor(cloudMat, 'color', DAY.cloud, NIGHT.cloud);
  const cloudHolder = group(groupRoot, { name: 'clouds' });
  const clouds = [];
  if (appearance.show_clouds !== false) {
    // drifting clouds far behind the island (never between camera and house)
    const count = tier === 'low' ? 5 : 8;
    for (let i = 0; i < count; i++) {
      const c = createCloud(rand, cloudMat, 0.62 + rand() * 0.55, 4 + Math.floor(rand() * 2));
      const a = Math.PI * (0.12 + (i / count) * 0.76 + (rand() - 0.5) * 0.06);
      const radius = 11 + rand() * 5;
      c.position.set(Math.cos(a) * radius * 1.25, 1.0 + rand() * 5.6, -Math.sin(a) * radius);
      c.userData = { speed: 0.1 + rand() * 0.14, range: 2.2, baseX: c.position.x, phase: rand() * 6, bob: 0.05 + rand() * 0.05 };
      cloudHolder.add(c);
      clouds.push(c);
    }
    // fluffy sea of clouds far below the floating rock
    const seaCount = tier === 'low' ? 12 : 20;
    for (let i = 0; i < seaCount; i++) {
      const c = createCloud(rand, cloudMat, 1.0 + rand() * 0.75, 5);
      const angle = (i / seaCount) * Math.PI * 2 + rand() * 0.4;
      const radius = 6 + rand() * 7.5;
      c.position.set(Math.cos(angle) * radius * 1.15, -9.3 + rand() * 0.8, Math.sin(angle) * radius);
      c.userData = { speed: 0.04 + rand() * 0.05, range: 2.6, baseX: c.position.x, phase: rand() * 6, bob: 0.04, sea: true };
      cloudHolder.add(c);
      clouds.push(c);
    }
  }

  // ---------- floating mini islets ----------
  const islets = [];
  const isletSpecs = [
    { pos: [-6.6, 1.3, -1.6], s: 0.75 }, { pos: [6.7, 0.2, -2.5], s: 0.9 }, { pos: [-5.9, -1.6, 2.6], s: 0.55 }, { pos: [6.2, -1.2, 2.9], s: 0.6 },
  ];
  isletSpecs.forEach((spec, i) => {
    const g = group(groupRoot, { pos: spec.pos, scale: spec.s });
    add(g, new THREE.CylinderGeometry(1.15, 0.12, 1.7, 9, 3), rockMat, { pos: [0, -0.85, 0], cast: false });
    // vertex colours on the shared rock geometry won't fit this geometry; use a tinted material
    g.children[0].material = standard(0x97738b, { roughness: 1, flatShading: true });
    add(g, new THREE.CylinderGeometry(1.25, 1.1, 0.22, 18), grassMat, { pos: [0, 0.03, 0], cast: false });
    add(g, new THREE.IcosahedronGeometry(0.42, 1), standard(i % 2 ? 0x82b376 : 0x94c482, { roughness: 0.95, flatShading: true }), { pos: [0.1, 0.5, 0], cast: false });
    g.userData = { baseY: spec.pos[1], phase: rand() * 6 };
    islets.push(g);
  });

  // ---------- interactivity roots ----------
  const interactive = [doorGroup, mailbox, radio, telescope, cat];

  // ---------- animate ----------
  let soundOn = false;
  let soundLevel = 0;
  let dayFactor = 1;

  function update(dt, t) {
    const time = reducedMotion ? t * 0.35 : t;
    if (!reducedMotion) {
      floatGroup.position.y = Math.sin(time * 0.55) * 0.065;
      floatGroup.rotation.z = Math.sin(time * 0.32) * 0.006;
    }
    fallMat.uniforms.uTime.value = time;
    fallHlMat.uniforms.uTime.value = time;

    trees.forEach((tr, i) => {
      tr.canopyPivot.rotation.z = Math.sin(time * 0.9 + tr.phase) * 0.035;
      tr.canopyPivot.rotation.x = Math.cos(time * 0.7 + tr.phase + i) * 0.022;
    });

    // cat nap
    catHead.position.y = 0.36 + Math.sin(time * 1.7) * 0.012;
    catHead.rotation.z = Math.sin(time * 0.6) * 0.06;
    catTail.rotation.y = Math.sin(time * 1.1) * 0.22;
    catBodyBreath(cat, time);

    // clouds drift
    clouds.forEach((c) => {
      const u = c.userData;
      c.position.x += u.speed * dt * (u.sea ? 1 : 2.2);
      if (c.position.x > u.baseX + u.range) c.position.x = u.baseX - u.range;
      c.position.y += Math.sin(time * 0.3 + u.phase) * 0.0009 * u.bob * 100;
      c.rotation.y += dt * 0.006;
    });

    islets.forEach((g) => {
      g.position.y = g.userData.baseY + Math.sin(time * 0.8 + g.userData.phase) * 0.22;
      g.rotation.y = Math.sin(time * 0.3 + g.userData.phase) * 0.08;
    });

    // smoke
    smoke.forEach((m) => {
      const p = (time * 0.14 + m.userData.phase) % 1;
      m.position.set(
        smokeOrigin.x + Math.sin(p * 5.2 + m.userData.phase * 9) * 0.24 + m.userData.drift * p,
        smokeOrigin.y + p * 2.1,
        smokeOrigin.z + Math.cos(p * 4.1 + m.userData.phase * 7) * 0.16
      );
      const s = 0.55 + p * 2.5;
      m.scale.setScalar(s);
      m.material.opacity = Math.sin(Math.min(p, 1) * Math.PI) * 0.55 * (1 - p * 0.35);
      m.rotation.set(p * 2, p * 3, p);
    });

    // fireflies
    if (appearance.show_fireflies !== false) {
      const pos = fireflyGeo.attributes.position;
      for (let i = 0; i < fireflyCount; i++) {
        const f = fireflySeeds[i];
        pos.setXYZ(
          i,
          f.x + Math.sin(time * f.speed + f.phase) * f.amp,
          f.y + Math.sin(time * f.speed * 1.4 + f.phase * 2.1) * 0.32,
          f.z + Math.cos(time * f.speed * 0.85 + f.phase * 0.7) * f.amp
        );
      }
      pos.needsUpdate = true;
      fireflyMat.opacity = fireflyMat.opacity; // managed in setDayFactor
    }

    // radio glow
    soundLevel += ((soundOn ? 1 : 0) - soundLevel) * Math.min(1, dt * 5);
    soundRingMat.opacity = soundLevel * (0.45 + Math.sin(time * 5) * 0.2);
    const pulse = 1 + soundLevel * (0.12 + Math.sin(time * 4.2) * 0.06);
    soundRing1.scale.setScalar(pulse);
    soundRing2.scale.setScalar(1 + soundLevel * (0.2 + Math.sin(time * 4.2 + 1) * 0.08));
    soundRing1.visible = soundRing2.visible = soundLevel > 0.02;
    antenna.rotation.z = -0.26 + Math.sin(time * 2.2) * 0.015 * (0.3 + soundLevel);
  }

  function catBodyBreath(catGroup, time) {
    // gentle squash/stretch without touching the group transform
    const body = catGroup.children[0];
    if (body) body.scale.y = 0.78 * (1 + Math.sin(time * 1.7) * 0.022);
  }

  function setDayFactor(f) {
    dayFactor = f;
    for (const tr of colorTracks) tr.obj[tr.prop].copy(tr.night).lerp(tr.day, f);
    for (const tr of scalarTracks) tr.obj[tr.prop] = tr.night + (tr.day - tr.night) * f;
    const night = 1 - f;
    hemi.color.set(DAY.hemiSky).lerp(new THREE.Color(NIGHT.hemiSky), night);
    hemi.groundColor.set(DAY.hemiGround).lerp(new THREE.Color(NIGHT.hemiGround), night);
    hemi.intensity = NIGHT.hemi + (DAY.hemi - NIGHT.hemi) * f;
    sun.color.set(DAY.sun).lerp(new THREE.Color(NIGHT.sun), night);
    sun.intensity = NIGHT.sunIntensity + (DAY.sunIntensity - NIGHT.sunIntensity) * f;
    bounce.color.set(0xa9cfff).lerp(new THREE.Color(0x6a74ff), night);
    bounce.intensity = 0.2 + 0.28 * night;
    houseLight.intensity = 0.4 + 7.5 * night;
    lanternLight.intensity = 0.6 + 5.5 * night;
    fireflyMat.opacity = night * (appearance.show_fireflies === false ? 0 : 0.95);
    fireflies.visible = night > 0.03 && appearance.show_fireflies !== false;
    fallMat.uniforms.uOpacity.value = 0.92 - night * 0.25;
    fallHlMat.uniforms.uOpacity.value = 0.55 - night * 0.2;
    rockMat.color.set(0xffffff).lerp(new THREE.Color(0xb9c0ff), night * 0.35);
  }

  function setSound(on) {
    soundOn = !!on;
  }

  function setCatVisible(visible) {
    cat.visible = !!visible;
    if (visible) cat.scale.setScalar(1);
  }
  setCatVisible(appearance.show_cat !== false);

  if (appearance.show_fireflies === false) {
    fireflies.visible = false;
    fireflyMat.opacity = 0;
  }

  return {
    name: 'island',
    group: groupRoot,
    interactive,
    update,
    setDayFactor,
    setSound,
    setCatVisible,
    getDayFactor: () => dayFactor,
  };
}
