import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/** Deterministic pseudo-random generator so the island looks the same every load. */
export function seeded(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function standard(color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
    metalness: 0.0,
    ...extra,
  });
}

export function basic(color, extra = {}) {
  return new THREE.MeshBasicMaterial({ color, ...extra });
}

/** Rounded toy-like box. */
export function rbox(w, h, d, radius = 0.08, segments = 3) {
  return new RoundedBoxGeometry(w, h, d, segments, Math.min(radius, w / 2, h / 2, d / 2));
}

export function roundedRectShape(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Add a mesh to a parent with optional transform shorthands.
 */
export function add(parent, geometry, material, options = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  const { pos, rot, scale, cast, receive, name } = options;
  if (pos) mesh.position.set(pos[0], pos[1], pos[2]);
  if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
  if (scale) {
    if (Array.isArray(scale)) mesh.scale.set(scale[0], scale[1], scale[2]);
    else mesh.scale.setScalar(scale);
  }
  if (cast !== undefined) mesh.castShadow = cast;
  if (receive !== undefined) mesh.receiveShadow = receive;
  if (name) mesh.name = name;
  parent.add(mesh);
  return mesh;
}

export function group(parent, options = {}) {
  const g = new THREE.Group();
  const { pos, rot, scale, name } = options;
  if (pos) g.position.set(pos[0], pos[1], pos[2]);
  if (rot) g.rotation.set(rot[0], rot[1], rot[2]);
  if (scale !== undefined) {
    if (Array.isArray(scale)) g.scale.set(scale[0], scale[1], scale[2]);
    else g.scale.setScalar(scale);
  }
  if (name) g.name = name;
  if (parent) parent.add(g);
  return g;
}

export function anchor(parent, id, x, y, z) {
  const a = new THREE.Object3D();
  a.name = 'anchor:' + id;
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}

/** Radial glow texture for sun, fireflies, fairy lights. */
export function radialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', size = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * A soft blob shadow for low-quality mode (no shadow maps).
 */
export function blobShadow(parent, radiusX = 1, radiusZ = 1, y = 0.01, opacity = 0.22, x = 0, z = 0) {
  const tex = radialTexture('rgba(25,20,40,0.9)', 'rgba(25,20,40,0)', 128);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radiusX * 2, radiusZ * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.renderOrder = 1;
  parent.add(mesh);
  return mesh;
}

/** Ribbon mesh following points, used for the waterfall. */
export function ribbonGeometry(points, width, segments = 30, axis = new THREE.Vector3(1, 0, 0)) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const positions = [];
  const uvs = [];
  const indices = [];
  const side = axis.clone().normalize();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPoint(t);
    const w = typeof width === 'function' ? width(t) : width;
    const half = side.clone().multiplyScalar(w * 0.5);
    positions.push(p.x - half.x, p.y - half.y, p.z - half.z);
    positions.push(p.x + half.x, p.y + half.y, p.z + half.z);
    uvs.push(0, t, 1, t);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Smooth vertex colouring helper (used for rocks). */
export function paintGeometry(geometry, colorA, colorB, axis = 'y', power = 1) {
  const pos = geometry.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const a = new THREE.Color(colorA);
  const b = new THREE.Color(colorB);
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const v = pos.getComponent(i, axis === 'x' ? 0 : axis === 'z' ? 2 : 1);
    min = Math.min(min, v);
    max = Math.max(max, v);
  }
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const v = pos.getComponent(i, axis === 'x' ? 0 : axis === 'z' ? 2 : 1);
    const t = Math.pow(clamp((v - min) / (max - min || 1), 0, 1), power);
    c.copy(a).lerp(b, t);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}
